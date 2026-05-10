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

    // 旧仮名遣いに変換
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
 * 旧仮名遣い変換ロジック
 * 複数の変換ルールを適用して現代文を歴史的仮名遣いに変換
 */
function performConversion(text: string): string {
  let result = text;

  // 複合的な変換ルール（順序が重要）
  const replacements: Array<[RegExp, string]> = [
    // 1. 「える」「いる」系の下一段活用動詞を「へる」「ゐる」に
    [/([^ぁ-ん])える/g, "$1へる"],
    [/^える/g, "へる"],
    [/([^ぁ-ん])いる/g, "$1ゐる"],
    [/^いる/g, "ゐる"],

    // 2. 「を」を「を」のまま保持（助詞として）、語中では「お」に
    [/([ぁ-ん])を([ぁ-ん])/g, "$1お$2"],

    // 3. 「わ」行の変換（語中語尾）
    [/わ([あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろ])/g, "は$1"],
    [/([あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろ])わ/g, "$1は"],

    // 4. 「う」を「ふ」に（ハ行四段活用動詞の語尾）
    [/([かきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろ])う$/gm, "$1ふ"],
    [/([かきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろ])う([、。！？\s])/g, "$1ふ$2"],

    // 5. 「ゐ」「ゑ」の保持（既に含まれている場合）
    // これらは古い文献で見られるため、そのまま保持

    // 6. 「こと」を「こと」のまま保持
    // 特別な処理は不要

    // 7. 「ん」の処理（撥音便）
    [/んで/g, "んで"],
    [/んだ/g, "んだ"],

    // 8. 「ー」を「ー」のまま保持

    // 9. 「ない」を「ない」のまま保持（古い形式では「なし」だが、ここでは保持）

    // 10. 「ます」を「ます」のまま保持
  ];

  for (const [pattern, replacement] of replacements) {
    result = result.replace(pattern, replacement);
  }

  return result;
}

export default router;
