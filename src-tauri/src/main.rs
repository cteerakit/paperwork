// No console window next to the app in Windows release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod files;
mod updates;

use std::path::Path;
use tauri::Manager;

fn main() {
    tauri::Builder::default()
        // First, so a second launch hands its files over before anything else starts.
        .plugin(tauri_plugin_single_instance::init(|app, args, cwd| {
            files::receive(app, files::from_args(args.into_iter().skip(1), Path::new(&cwd)));
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.unminimize();
                let _ = window.set_focus();
            }
        }))
        .plugin(tauri_plugin_dialog::init())
        // Opens links that leave the app in the default browser.
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .manage(files::OpenedFiles::default())
        .manage(updates::PendingUpdate::default())
        .invoke_handler(tauri::generate_handler![
            files::take_opened_files,
            files::read_opened_file,
            files::save_file,
            updates::check_for_update,
            updates::install_update
        ])
        .setup(|app| {
            // Windows and Linux pass "Open with" files as arguments; macOS sends RunEvent::Opened.
            let cwd = std::env::current_dir().unwrap_or_default();
            let args = std::env::args_os().skip(1).map(|arg| arg.to_string_lossy().into_owned());
            files::receive(app.handle(), files::from_args(args, &cwd));
            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("failed to start Paperwork")
        .run(|_app, _event| {
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Opened { urls } = _event {
                files::receive(_app, urls.iter().filter_map(|url| url.to_file_path().ok()).collect());
            }
        });
}
