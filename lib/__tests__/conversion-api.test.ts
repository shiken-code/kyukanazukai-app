import { describe, it, expect, beforeEach, vi } from "vitest";
import { convertToHistoricalKana } from "../conversion-api";

// APIレスポンスをモック
global.fetch = vi.fn();

describe("Conversion API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should convert modern Japanese to historical kana", async () => {
    const mockResponse = {
      success: true,
      modern: "言う",
      historical: "言ふ",
      explanation: "変換が完了しました"
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    });

    const result = await convertToHistoricalKana("言う");

    expect(result.success).toBe(true);
    expect(result.modern).toBe("言う");
    expect(result.historical).toBe("言ふ");
  });

  it("should handle empty text", async () => {
    const result = await convertToHistoricalKana("");

    expect(result.success).toBe(false);
    expect(result.error).toBe("テキストを入力してください");
  });

  it("should handle whitespace-only text", async () => {
    const result = await convertToHistoricalKana("   ");

    expect(result.success).toBe(false);
    expect(result.error).toBe("テキストを入力してください");
  });

  it("should handle API errors gracefully", async () => {
    (global.fetch as any).mockRejectedValueOnce(new Error("Network error"));

    const result = await convertToHistoricalKana("テスト");

    expect(result.success).toBe(false);
    expect(result.error).toBe("変換に失敗しました。もう一度お試しください。");
  });

  it("should handle HTTP errors", async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 500
    });

    const result = await convertToHistoricalKana("テスト");

    expect(result.success).toBe(false);
    expect(result.error).toBe("変換に失敗しました。もう一度お試しください。");
  });

  it("should preserve the original modern text", async () => {
    const modernText = "これは試験です";
    const mockResponse = {
      success: true,
      modern: modernText,
      historical: "これは試験です",
      explanation: "変換が完了しました"
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    });

    const result = await convertToHistoricalKana(modernText);

    expect(result.modern).toBe(modernText);
  });
});
