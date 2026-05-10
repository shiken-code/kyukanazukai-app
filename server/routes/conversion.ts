/**
 * 旧仮名遣い変換API
 * LLMを使用して現代文を歴史的仮名遣いに変換
 */

import { Router, Request, Response } from "express";

const router = Router();

/**
 * POST /api/convert-kana
 * 現代文を旧仮名遣いに変換
 */
router.post("/convert-kana", async (req: Request, res: Response) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        success: false,
        modern: text || "",
        historical: "",
        error: "テキストが指定されていません"
      });
    }

    if (text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        modern: text,
        historical: "",
        error: "空のテキストは変換できません"
      });
    }

    // LLMを使用して変換
    // ここでは、サーバーの組み込みLLM機能を使用
    const prompt = `現代日本語を歴史的仮名遣い（旧仮名遣い）に変換してください。

【変換ルール】
1. 語中語尾の「わいうえお」は「はひふへほ」に変換
2. 語尾の「う」は「ふ」に変換（ハ行四段活用動詞）
3. 「える」は「へる」に変換（下一段活用動詞）
4. 「ゐ」は「ひ」、「ゑ」は「へ」に変換

【入力】
${text}

【出力】
変換後のテキストのみを出力してください。説明は不要です。`;

    // TODO: サーバーのLLM機能を実装
    // 現在はプレースホルダー実装
    const historicalText = performConversion(text);

    return res.json({
      success: true,
      modern: text,
      historical: historicalText,
      explanation: "変換が完了しました"
    });
  } catch (error) {
    console.error("Conversion error:", error);
    return res.status(500).json({
      success: false,
      modern: req.body.text || "",
      historical: "",
      error: "変換処理中にエラーが発生しました"
    });
  }
});

/**
 * 簡易的な旧仮名遣い変換（プレースホルダー）
 * 実際の実装ではLLMを使用
 */
function performConversion(text: string): string {
  let result = text;

  // 基本的な変換ルール
  const replacements: Array<[RegExp, string]> = [
    // 語尾の「う」を「ふ」に（ハ行四段活用動詞）
    [/([かきくけこ])う$/gm, "$1ふ"],
    [/([さしすせそ])う$/gm, "$1ふ"],
    [/([たちつてと])う$/gm, "$1ふ"],
    [/([なにぬねの])う$/gm, "$1ふ"],
    [/([はひふへほ])う$/gm, "$1ふ"],
    [/([ままみむめも])う$/gm, "$1ふ"],
    [/([やゆよ])う$/gm, "$1ふ"],
    [/([らりるれろ])う$/gm, "$1ふ"],
    [/([わをん])う$/gm, "$1ふ"],

    // 語中語尾の「わ」を「は」に
    [/わ([ない])/g, "は$1"],
    [/わ([ます])/g, "は$1"],

    // 「える」を「へる」に
    [/える/g, "へる"],

    // 「ゐ」を「ひ」に
    [/ゐ/g, "ひ"],

    // 「ゑ」を「へ」に
    [/ゑ/g, "へ"],

    // 「を」を「ほ」に（語中語尾）
    [/を([ない])/g, "ほ$1"],
  ];

  for (const [pattern, replacement] of replacements) {
    result = result.replace(pattern, replacement);
  }

  return result;
}

export default router;
