/**
 * 旧仮名遣い変換API
 * サーバー側のLLMを使用して現代文を旧仮名遣いに変換
 */

interface ConversionResponse {
  success: boolean;
  modern: string;
  historical: string;
  explanation?: string;
  error?: string;
}

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://127.0.0.1:3000";

/**
 * 現代文を旧仮名遣いに変換
 * @param modernText 現代文のテキスト
 * @returns 変換結果
 */
export async function convertToHistoricalKana(
  modernText: string
): Promise<ConversionResponse> {
  try {
    if (!modernText.trim()) {
      return {
        success: false,
        modern: modernText,
        historical: "",
        error: "テキストを入力してください"
      };
    }

    console.log("[Conversion API] Starting conversion request");
    console.log("[Conversion API] API_BASE_URL:", API_BASE_URL);
    console.log("[Conversion API] Input text:", modernText);

    const url = `${API_BASE_URL}/api/convert-kana`;
    console.log("[Conversion API] Full URL:", url);

    const requestBody = JSON.stringify({
      text: modernText.trim()
    });
    console.log("[Conversion API] Request body:", requestBody);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: requestBody
    });

    console.log("[Conversion API] Response status:", response.status);
    console.log("[Conversion API] Response headers:", {
      contentType: response.headers.get("content-type"),
      contentLength: response.headers.get("content-length")
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[Conversion API] Error response body:", errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    const data = (await response.json()) as ConversionResponse;
    console.log("[Conversion API] Success response:", data);
    return data;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("[Conversion API] Error:", errorMessage);
    console.error("[Conversion API] Full error object:", error);
    
    // ネットワークエラーの詳細判定
    if (error instanceof TypeError) {
      console.error("[Conversion API] TypeError - likely network issue");
      if (errorMessage.includes("Failed to fetch")) {
        console.error("[Conversion API] Network request failed - check if server is running");
      }
    }
    
    return {
      success: false,
      modern: modernText,
      historical: "",
      error: `変換に失敗しました: ${errorMessage}`
    };
  }
}

/**
 * テキストの一部を旧仮名遣いに変換
 * @param text テキスト
 * @param startIndex 開始インデックス
 * @param endIndex 終了インデックス
 * @returns 変換結果
 */
export async function convertPartialText(
  text: string,
  startIndex: number,
  endIndex: number
): Promise<ConversionResponse> {
  const selectedText = text.substring(startIndex, endIndex);
  return convertToHistoricalKana(selectedText);
}

/**
 * 複数の文を一括変換
 * @param sentences 文の配列
 * @returns 変換結果の配列
 */
export async function convertMultipleSentences(
  sentences: string[]
): Promise<ConversionResponse[]> {
  return Promise.all(
    sentences.map((sentence) => convertToHistoricalKana(sentence))
  );
}
