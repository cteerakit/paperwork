//! Files going in and out of the page (src/lib/platform/desktopFiles.ts).
//!
//! The page never names a path. It can read only the PDFs the system opened with Paperwork, once
//! each, and write only where the user pointed the Save dialog. So a script that got into the page
//! still couldn't browse the disk.

use std::{
    collections::HashMap,
    fs,
    path::{Path, PathBuf},
    sync::Mutex,
};

use serde::Serialize;
use tauri::{
    ipc::{InvokeBody, Request, Response},
    AppHandle, Emitter, Manager, State, WebviewWindow,
};
use tauri_plugin_dialog::DialogExt;

#[derive(Default)]
pub struct OpenedFiles(Mutex<Queue>);

#[derive(Default)]
struct Queue {
    next_id: u32,
    /// Received, but not yet announced to the page.
    waiting: Vec<OpenedFile>,
    /// Announced to the page, which may read each one once.
    readable: HashMap<u32, PathBuf>,
}

#[derive(Clone)]
struct OpenedFile {
    id: u32,
    path: PathBuf,
}

#[derive(Serialize)]
pub struct OpenedFileInfo {
    id: u32,
    name: String,
}

fn is_pdf(path: &Path) -> bool {
    path.extension().is_some_and(|ext| ext.eq_ignore_ascii_case("pdf"))
}

/// The PDFs among the command-line arguments. `cwd` is where the command ran, for relative paths.
pub fn from_args(args: impl Iterator<Item = String>, cwd: &Path) -> Vec<PathBuf> {
    args.filter(|arg| !arg.starts_with('-'))
        // Linux file managers may pass file:// URLs.
        .map(|arg| match tauri::Url::parse(&arg) {
            Ok(url) if url.scheme() == "file" => url.to_file_path().unwrap_or_default(),
            _ => cwd.join(arg),
        })
        .collect()
}

/// Queues files the system opened with Paperwork and tells the page, if it has loaded yet.
pub fn receive(app: &AppHandle, paths: Vec<PathBuf>) {
    let paths: Vec<_> = paths.into_iter().filter(|path| is_pdf(path)).collect();
    if paths.is_empty() {
        return;
    }
    {
        let state = app.state::<OpenedFiles>();
        let mut queue = state.0.lock().unwrap();
        for path in paths {
            let id = queue.next_id;
            queue.next_id += 1;
            queue.waiting.push(OpenedFile { id, path });
        }
    }
    let _ = app.emit("files-opened", ());
}

/// The files received since the last call.
#[tauri::command]
pub fn take_opened_files(state: State<'_, OpenedFiles>) -> Vec<OpenedFileInfo> {
    let mut queue = state.0.lock().unwrap();
    let files = std::mem::take(&mut queue.waiting);
    files
        .into_iter()
        .map(|OpenedFile { id, path }| {
            let name = path.file_name().unwrap_or_default().to_string_lossy().into_owned();
            queue.readable.insert(id, path);
            OpenedFileInfo { id, name }
        })
        .collect()
}

/// The contents of one file from `take_opened_files`, as an ArrayBuffer.
#[tauri::command]
pub async fn read_opened_file(id: u32, state: State<'_, OpenedFiles>) -> Result<Response, String> {
    let path = state.0.lock().unwrap().readable.remove(&id).ok_or("unknown file")?;
    fs::read(path).map(Response::new).map_err(|error| error.to_string())
}

/// Asks where to save, then writes the request's raw body there. The suggested name comes
/// percent-encoded in the `file-name` header, since the body is the file itself. Returns false if
/// the user cancelled.
#[tauri::command]
pub async fn save_file(window: WebviewWindow, request: Request<'_>) -> Result<bool, String> {
    let InvokeBody::Raw(bytes) = request.body() else {
        return Err("expected the file as a raw body".into());
    };
    let name = request
        .headers()
        .get("file-name")
        .and_then(|value| value.to_str().ok())
        .map(percent_decode)
        .ok_or("missing file name")?;

    let mut dialog = window.dialog().file().set_parent(&window).set_file_name(&name);
    if let Some(ext) = Path::new(&name).extension().and_then(|ext| ext.to_str()) {
        dialog = dialog.add_filter(ext.to_uppercase(), &[ext]);
    }
    // Async commands run off the main thread, so waiting for the dialog doesn't freeze the window.
    let Some(target) = dialog.blocking_save_file() else {
        return Ok(false);
    };
    let path = target.into_path().map_err(|error| error.to_string())?;
    fs::write(path, bytes).map_err(|error| error.to_string())?;
    Ok(true)
}

/// Reverses JavaScript's `encodeURIComponent`.
fn percent_decode(value: &str) -> String {
    let mut bytes = Vec::with_capacity(value.len());
    let mut rest = value.as_bytes();
    while let Some((&first, tail)) = rest.split_first() {
        let escaped = (first == b'%')
            .then(|| tail.get(..2))
            .flatten()
            .and_then(|hex| std::str::from_utf8(hex).ok())
            .and_then(|hex| u8::from_str_radix(hex, 16).ok());
        bytes.push(escaped.unwrap_or(first));
        rest = if escaped.is_some() { &tail[2..] } else { tail };
    }
    String::from_utf8_lossy(&bytes).into_owned()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn decodes_file_names() {
        assert_eq!(percent_decode("a%20b-compressed.pdf"), "a b-compressed.pdf");
        assert_eq!(percent_decode("%E0%B8%81.pdf"), "ก.pdf");
        assert_eq!(percent_decode("100%"), "100%");
    }

    #[test]
    fn resolves_arguments() {
        let cwd = std::env::temp_dir();
        let absolute = cwd.join("b.PDF");
        let url = tauri::Url::from_file_path(cwd.join("c d.pdf")).unwrap();
        let args = ["--flag".into(), "a.pdf".into(), absolute.to_string_lossy().into_owned(), url.to_string()];
        assert_eq!(
            from_args(args.into_iter(), &cwd),
            [cwd.join("a.pdf"), absolute, cwd.join("c d.pdf")]
        );
    }

    #[test]
    fn accepts_only_pdfs() {
        assert!(is_pdf(Path::new("a.PDF")));
        assert!(!is_pdf(Path::new("a.txt")));
        assert!(!is_pdf(Path::new("pdf")));
    }
}
