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

    const response = await fetch(`${API_BASE_URL}/api/convert-kana`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: modernText.trim()
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = (await response.json()) as ConversionResponse;
    return data;
  } catch (error) {
    console.error("Conversion API error:", error);
    return {
      success: false,
      modern: modernText,
      historical: "",
      error: "変換に失敗しました。もう一度お試しください。"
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
