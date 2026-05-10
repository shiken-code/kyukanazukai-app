import {
  ScrollView,
  Text,
  View,
  FlatList,
  Pressable,
  Alert
} from "react-native";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";
import { useConversionHistory } from "@/hooks/use-conversion-history";
import { useColors } from "@/hooks/use-colors";

/**
 * 履歴画面 - 変換履歴の表示と管理
 */
export default function HistoryScreen() {
  const colors = useColors();
  const {
    history,
    isLoading,
    removeFromHistory,
    clearHistory,
    loadHistory
  } = useConversionHistory();

  // 画面がフォーカスされたときに履歴を再読み込み
  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [loadHistory])
  );

  const handleDelete = (id: string) => {
    Alert.alert("削除確認", "この履歴を削除しますか？", [
      { text: "キャンセル", style: "cancel" },
      {
        text: "削除",
        style: "destructive",
        onPress: async () => {
          await removeFromHistory(id);
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
      }
    ]);
  };

  const handleClearAll = () => {
    Alert.alert("全削除確認", "すべての履歴を削除しますか？", [
      { text: "キャンセル", style: "cancel" },
      {
        text: "削除",
        style: "destructive",
        onPress: async () => {
          await clearHistory();
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
      }
    ]);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "今";
    if (diffMins < 60) return `${diffMins}分前`;
    if (diffHours < 24) return `${diffHours}時間前`;
    if (diffDays < 7) return `${diffDays}日前`;

    return date.toLocaleDateString("ja-JP");
  };

  return (
    <ScreenContainer className="p-4">
      {/* ヘッダー */}
      <View className="gap-2 mb-4">
        <Text
          className="text-3xl font-bold"
          style={{ color: colors.foreground }}
        >
          変換履歴
        </Text>
        <Text
          className="text-sm"
          style={{ color: colors.muted }}
        >
          {history.length}件の履歴
        </Text>
      </View>

      {/* 全削除ボタン */}
      {history.length > 0 && (
        <Pressable
          onPress={handleClearAll}
          style={({ pressed }) => [
            {
              backgroundColor: colors.error,
              opacity: pressed ? 0.8 : 1
            }
          ]}
          className="p-2 rounded-lg items-center mb-4"
        >
          <Text className="text-white font-semibold text-sm">
            すべて削除
          </Text>
        </Pressable>
      )}

      {/* 履歴リスト */}
      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <Text style={{ color: colors.muted }}>読み込み中...</Text>
        </View>
      ) : history.length === 0 ? (
        <View className="flex-1 items-center justify-center gap-3">
          <Text
            className="text-lg font-semibold"
            style={{ color: colors.foreground }}
          >
            履歴がありません
          </Text>
          <Text
            className="text-sm text-center"
            style={{ color: colors.muted }}
          >
            テキストを変換して保存すると、ここに表示されます
          </Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View
              className="p-4 rounded-lg border mb-3"
              style={{
                borderColor: colors.border,
                backgroundColor: colors.surface
              }}
            >
              <View className="gap-2 mb-3">
                <View>
                  <Text
                    className="text-xs font-semibold"
                    style={{ color: colors.muted }}
                  >
                    現代文
                  </Text>
                  <Text
                    className="text-sm leading-relaxed"
                    style={{ color: colors.foreground }}
                  >
                    {item.modern}
                  </Text>
                </View>

                <View>
                  <Text
                    className="text-xs font-semibold"
                    style={{ color: colors.muted }}
                  >
                    旧仮名遣い
                  </Text>
                  <Text
                    className="text-sm leading-relaxed"
                    style={{ color: colors.foreground }}
                  >
                    {item.historical}
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center justify-between">
                <Text
                  className="text-xs"
                  style={{ color: colors.muted }}
                >
                  {formatDate(item.timestamp)}
                </Text>
                <Pressable
                  onPress={() => handleDelete(item.id)}
                  style={({ pressed }) => [
                    {
                      opacity: pressed ? 0.6 : 1
                    }
                  ]}
                >
                  <Text
                    className="text-sm font-semibold"
                    style={{ color: colors.error }}
                  >
                    削除
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </ScreenContainer>
  );
}
