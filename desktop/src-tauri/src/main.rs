// Esconde a janela da consola no Windows
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("erro ao abrir o jogo");
}
