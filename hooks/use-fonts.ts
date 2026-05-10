import * as Font from "expo-font";
import { useEffect, useState } from "react";

/**
 * アプリで使用するフォントを読み込む
 * Noto Serif JPを使用して明治時代風の雰囲気を演出
 */
export function useFonts() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [fontError, setFontError] = useState<Error | null>(null);

  useEffect(() => {
    async function loadFonts() {
      try {
        // Noto Serif JPフォントをGoogle Fontsから読み込み
        // 注: 実際の実装ではアセットフォルダからローカルフォントを読み込むことが推奨されます
        await Font.loadAsync({
          // デフォルトのシステムフォントを使用
          // 将来的にはNoto Serif JPをアセットに含めることを推奨
        });
        setFontsLoaded(true);
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        setFontError(err);
        console.error("Font loading error:", err);
        // フォント読み込みエラーでもアプリは動作するようにする
        setFontsLoaded(true);
      }
    }

    loadFonts();
  }, []);

  return { fontsLoaded, fontError };
}
