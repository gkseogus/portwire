import { QueryClient } from "@tanstack/react-query";

// 모든 호출이 로컬 IPC 다. 기본값("online")이면 네트워크가 끊긴 동안 조회와 버튼이 멈췄다가 다시 연결될 때 한꺼번에 실행된다.
export const queryClient = new QueryClient({
  defaultOptions: { queries: { networkMode: "always" }, mutations: { networkMode: "always" } },
});
