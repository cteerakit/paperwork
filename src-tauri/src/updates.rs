//! Updating the app (src/components/DesktopUpdate.tsx).
//!
//! The page can only ask whether there is an update and install it. Where updates come from and the
//! key they must be signed with are fixed in tauri.conf.json.

use std::sync::Mutex;

use tauri::{ipc::Channel, AppHandle, State};
use tauri_plugin_updater::{Update, UpdaterExt};

/// The update found by the last check.
#[derive(Default)]
pub struct PendingUpdate(Mutex<Option<Update>>);

/// Whether a newer version is available.
#[tauri::command]
pub async fn check_for_update(app: AppHandle, pending: State<'_, PendingUpdate>) -> Result<bool, String> {
    let update = app.updater().map_err(to_string)?.check().await.map_err(to_string)?;
    let available = update.is_some();
    *pending.0.lock().unwrap() = update;
    Ok(available)
}

/// Downloads the update, reporting progress from 0 to 1, then installs it and restarts the app.
#[tauri::command]
pub async fn install_update(
    app: AppHandle,
    pending: State<'_, PendingUpdate>,
    on_progress: Channel<f64>,
) -> Result<(), String> {
    // Cloned, not taken, so the user can try again if the download fails.
    let update = pending.0.lock().unwrap().clone().ok_or("no update")?;
    let mut downloaded = 0;
    let mut reported = 0;
    let report = |chunk: usize, total: Option<u64>| {
        downloaded += chunk as u64;
        let Some(total) = total.filter(|total| *total > 0) else { return };
        // Chunks are small: report whole percents only.
        let percent = downloaded * 100 / total;
        if percent > reported {
            reported = percent;
            let _ = on_progress.send(percent as f64 / 100.0);
        }
    };
    // On Windows this ends the app; the installer starts the new version.
    update.download_and_install(report, || {}).await.map_err(to_string)?;
    app.restart()
}

fn to_string(error: tauri_plugin_updater::Error) -> String {
    error.to_string()
}
