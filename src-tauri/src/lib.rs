use sysinfo::{ System, ProcessRefreshKind, RefreshKind };

use tokio::process::Command;

const CREATE_NO_WINDOW: u32 = 0x08000000;

fn kill_all_winws_process (name: &str) -> Result<u32, String> {
    let mut system = System::new();
    
    // Обновляем только информацию о процессах
    system.refresh_specifics(
    RefreshKind::nothing().with_processes(ProcessRefreshKind::everything()),
    );
    
    let processes: Vec<_> = system.processes()
        .iter()
        .filter(|(_, p)| p.name().eq_ignore_ascii_case(name))
        .collect();
    
    if processes.is_empty() {
        return Err(format!("Процессы '{}' не найдены", name));
    }
    
    let mut killed = 0;
    for (_, process) in processes {
        if process.kill() {
            killed += 1;
        } else {
            eprintln!("Не удалось завершить процесс (PID:)");
        }
    }
    
    Ok(killed)
}

#[tauri::command]
async fn run_bat_script(bat_file_name: String) -> Result<(), String> {
    let _ = kill_all_winws_process("winws.exe");
    
    Command::new("cmd.exe")
        .args(&["/C", "start", "/b", &format!("zapret\\{}", bat_file_name)])
        .creation_flags(CREATE_NO_WINDOW)
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![run_bat_script])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
