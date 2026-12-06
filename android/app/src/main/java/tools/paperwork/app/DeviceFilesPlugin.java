package tools.paperwork.app;

import android.content.ContentResolver;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.OpenableColumns;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Logger;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import androidx.activity.result.ActivityResult;
import android.app.Activity;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Files moving between Paperwork and the rest of the device.
 *
 * Incoming: PDFs opened with ("Open with Paperwork") or shared to the app. Each file is copied into the app's
 * cache, because the permission to read another app's content:// URI ends with the activity. The page
 * reads the copies with fetch() (src/lib/platform/nativeFiles.ts) and then asks for them to be deleted.
 *
 * Outgoing: saveAs() opens the system "Save as" screen for a result, since Android's share sheet has
 * no "save to device" entry.
 */
@CapacitorPlugin(name = "DeviceFiles")
public class DeviceFilesPlugin extends Plugin {

    private static final String DIR = "incoming";

    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final List<JSObject> pending = new ArrayList<>();

    @Override
    public void load() {
        handle(getActivity().getIntent());
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        handle(intent);
    }

    private void handle(Intent intent) {
        List<Uri> uris = urisOf(intent);
        if (uris.isEmpty()) return;
        // Don't receive the same files again when the activity is recreated with this intent.
        getActivity().setIntent(new Intent(Intent.ACTION_MAIN));
        executor.execute(() -> {
            File batch = new File(new File(getContext().getCacheDir(), DIR), UUID.randomUUID().toString());
            List<JSObject> received = new ArrayList<>();
            for (int i = 0; i < uris.size(); i++) {
                // One folder per file keeps the original name even when two shared files share it.
                JSObject file = copy(uris.get(i), new File(batch, String.valueOf(i)));
                if (file != null) received.add(file);
            }
            if (received.isEmpty()) return;
            synchronized (pending) {
                pending.addAll(received);
            }
            notifyListeners("received", new JSObject(), true);
        });
    }

    @SuppressWarnings("deprecation")
    private static List<Uri> urisOf(Intent intent) {
        List<Uri> uris = new ArrayList<>();
        if (intent == null || intent.getAction() == null) return uris;
        switch (intent.getAction()) {
            case Intent.ACTION_VIEW:
                if (intent.getData() != null) uris.add(intent.getData());
                break;
            case Intent.ACTION_SEND: {
                Uri uri = Build.VERSION.SDK_INT >= 33
                    ? intent.getParcelableExtra(Intent.EXTRA_STREAM, Uri.class)
                    : intent.getParcelableExtra(Intent.EXTRA_STREAM);
                if (uri != null) uris.add(uri);
                break;
            }
            case Intent.ACTION_SEND_MULTIPLE: {
                List<Uri> list = Build.VERSION.SDK_INT >= 33
                    ? intent.getParcelableArrayListExtra(Intent.EXTRA_STREAM, Uri.class)
                    : intent.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
                if (list != null) uris.addAll(list);
                break;
            }
            default:
                break;
        }
        return uris;
    }

    /** Copies one PDF into its own folder. Returns null for anything that isn't a readable PDF. */
    private JSObject copy(Uri uri, File folder) {
        ContentResolver resolver = getContext().getContentResolver();
        String name = displayName(resolver, uri);
        String type = resolver.getType(uri);
        boolean pdf = "application/pdf".equals(type) || name.toLowerCase().endsWith(".pdf");
        if (!pdf) return null;
        if (!name.toLowerCase().endsWith(".pdf")) name += ".pdf";
        File target = new File(folder, name.replaceAll("[\\\\/]", "_"));
        try {
            if (!folder.isDirectory() && !folder.mkdirs()) return null;
            try (InputStream in = resolver.openInputStream(uri); OutputStream out = new FileOutputStream(target)) {
                if (in == null) return null;
                byte[] buffer = new byte[64 * 1024];
                int read;
                while ((read = in.read(buffer)) != -1) out.write(buffer, 0, read);
            }
        } catch (Exception e) {
            Logger.error("DeviceFiles", "Couldn't read " + uri, e);
            //noinspection ResultOfMethodCallIgnored
            target.delete();
            return null;
        }
        JSObject file = new JSObject();
        file.put("name", name);
        file.put("path", target.getAbsolutePath());
        return file;
    }

    private static String displayName(ContentResolver resolver, Uri uri) {
        if ("content".equals(uri.getScheme())) {
            try (Cursor cursor = resolver.query(uri, new String[] { OpenableColumns.DISPLAY_NAME }, null, null, null)) {
                if (cursor != null && cursor.moveToFirst()) {
                    String name = cursor.getString(0);
                    if (name != null && !name.isEmpty()) return name;
                }
            } catch (Exception ignored) {
                // Fall back to the last path segment.
            }
        }
        String segment = uri.getLastPathSegment();
        return segment != null && !segment.isEmpty() ? segment : "document.pdf";
    }

    /** The files received since the last call. */
    @PluginMethod
    public void take(PluginCall call) {
        JSArray files = new JSArray();
        synchronized (pending) {
            for (JSObject file : pending) files.put(file);
            pending.clear();
        }
        JSObject result = new JSObject();
        result.put("files", files);
        call.resolve(result);
    }

    /** Deletes the copies of files that have been read, keeping any still waiting to be taken. */
    @PluginMethod
    public void clear(PluginCall call) {
        executor.execute(() -> {
            List<String> waiting = new ArrayList<>();
            synchronized (pending) {
                for (JSObject file : pending) waiting.add(new File(file.getString("path")).getParentFile().getParent());
            }
            File[] batches = new File(getContext().getCacheDir(), DIR).listFiles();
            if (batches != null) {
                for (File batch : batches) {
                    if (!waiting.contains(batch.getAbsolutePath())) deleteRecursively(batch);
                }
            }
            call.resolve();
        });
    }

    private static void deleteRecursively(File file) {
        File[] children = file.listFiles();
        if (children != null) for (File child : children) deleteRecursively(child);
        //noinspection ResultOfMethodCallIgnored
        file.delete();
    }

    /** Lets the user pick where to save a file from the app's cache. Resolves { saved }. */
    @PluginMethod
    public void saveAs(PluginCall call) {
        String path = call.getString("path");
        String name = call.getString("name");
        if (path == null || name == null) {
            call.reject("path and name are required");
            return;
        }
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT)
            .addCategory(Intent.CATEGORY_OPENABLE)
            .setType(call.getString("mimeType", "application/octet-stream"))
            .putExtra(Intent.EXTRA_TITLE, name);
        startActivityForResult(call, intent, "savePicked");
    }

    @ActivityCallback
    private void savePicked(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri target = result.getData() != null ? result.getData().getData() : null;
        if (result.getResultCode() != Activity.RESULT_OK || target == null) {
            JSObject cancelled = new JSObject();
            cancelled.put("saved", false);
            call.resolve(cancelled);
            return;
        }
        File source = new File(call.getString("path"));
        executor.execute(() -> {
            try (
                InputStream in = new FileInputStream(source);
                OutputStream out = getContext().getContentResolver().openOutputStream(target, "wt")
            ) {
                if (out == null) throw new java.io.IOException("Can't write to " + target);
                byte[] buffer = new byte[64 * 1024];
                int read;
                while ((read = in.read(buffer)) != -1) out.write(buffer, 0, read);
                JSObject saved = new JSObject();
                saved.put("saved", true);
                call.resolve(saved);
            } catch (Exception e) {
                call.reject("Couldn't save the file", e);
            }
        });
    }
}
