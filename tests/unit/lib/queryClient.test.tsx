import { afterEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { onlineManager, QueryClientProvider } from "@tanstack/react-query";
import App from "@/App";
import { MESSAGES } from "@/contents/widget";
import { queryClient } from "@/lib/queryClient";
import { makeGroup, makeService, makeSnapshot, mockCommands } from "@tests/helpers/fixtures";

afterEach(() => {
  onlineManager.setOnline(true);
  queryClient.clear();
});

describe("queryClient", () => {
  it("네트워크가 끊겨도 서버 상태를 조회하고 숨기기 버튼이 바로 동작한다", async () => {
    const calls = mockCommands({
      get_services: () => makeSnapshot([makeGroup("acme", [makeService({ group: "acme" })])]),
    });
    onlineManager.setOnline(false);
    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>,
    );

    await userEvent.click(screen.getByRole("button", { name: MESSAGES.hide }));
    await waitFor(() => expect(calls).toContainEqual({ cmd: "plugin:app|app_hide", args: {} }));
    expect(await screen.findByRole("heading", { name: "acme" })).toBeInTheDocument();
  });
});
