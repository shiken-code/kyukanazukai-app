import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

export interface ConversionHistoryItem {
  id: string;
  modern: string;
  historical: string;
  timestamp: number;
}

const STORAGE_KEY = "kyukanazukai_history";

/**
 * 変換履歴を管理するカスタムフック
 * AsyncStorageを使用してローカルに履歴を保存
 */
export function useConversionHistory() {
  const [history, setHistory] = useState<ConversionHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 初期化時に履歴を読み込む
  useEffect(() => {
    loadHistory();
  }, []);

  // 履歴をAsyncStorageから読み込む
  const loadHistory = useCallback(async () => {
    try {
      setIsLoading(true);
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as ConversionHistoryItem[];
        // 新しい順にソート
        setHistory(parsed.sort((a, b) => b.timestamp - a.timestamp));
      } else {
        setHistory([]);
      }
    } catch (error) {
      console.error("Failed to load history:", error);
      setHistory([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 履歴に追加
  const addToHistory = useCallback(
    async (modern: string, historical: string) => {
      try {
        const newItem: ConversionHistoryItem = {
          id: Date.now().toString(),
          modern,
          historical,
          timestamp: Date.now()
        };

        const updated = [newItem, ...history];
        setHistory(updated);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error("Failed to add to history:", error);
      }
    },
    [history]
  );

  // 履歴から削除
  const removeFromHistory = useCallback(
    async (id: string) => {
      try {
        const updated = history.filter((item) => item.id !== id);
        setHistory(updated);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error("Failed to remove from history:", error);
      }
    },
    [history]
  );

  // 全履歴削除
  const clearHistory = useCallback(async () => {
    try {
      setHistory([]);
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Failed to clear history:", error);
    }
  }, []);

  return {
    history,
    isLoading,
    addToHistory,
    removeFromHistory,
    clearHistory,
    loadHistory
  };
}
