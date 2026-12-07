fn main() {
    // Listing the commands makes them deny-by-default: capabilities/main.json grants them.
    tauri_build::try_build(
        tauri_build::Attributes::new().app_manifest(tauri_build::AppManifest::new().commands(&[
            "take_opened_files",
            "read_opened_file",
            "save_file",
            "check_for_update",
            "install_update",
        ])),
    )
    .expect("failed to run tauri-build");
}
