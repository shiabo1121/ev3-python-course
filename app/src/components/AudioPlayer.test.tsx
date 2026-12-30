import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AudioPlayer from "./AudioPlayer";

describe("AudioPlayer", () => {
  it("音频播放失败时不会错误显示为正在播放", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValueOnce(new Error("unsupported"));
    render(<AudioPlayer src="audio/missing.mp3" />);

    fireEvent.click(screen.getByRole("button", { name: "播放课程音频" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "播放课程音频" })).toBeInTheDocument());
  });
});
