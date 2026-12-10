import { hide } from "@tauri-apps/api/app";
import { getCurrentWindow } from "@tauri-apps/api/window";

// 프레임 없는 위젯 창을 닫는다 (IPC: plugin:window|close). 위젯이 닫히면 Rust 가 열린 설정 창도 닫아 앱이 종료된다.
export const closeWidget = async (): Promise<void> => getCurrentWindow().close();

// macOS 가리기로 열린 설정 창까지 앱 전체를 숨긴다 (IPC: plugin:app|app_hide). Dock 아이콘을 누르면 macOS 가 다시 띄운다.
export const hideWidget = async (): Promise<void> => hide();
