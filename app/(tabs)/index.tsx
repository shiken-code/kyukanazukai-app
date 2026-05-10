import { ScrollView, Text, View, TextInput, Pressable, Alert } from "react-native";
import { useState } from "react";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";

import { ScreenContainer } from "@/components/screen-container";
import { convertToHistoricalKana } from "@/lib/conversion-api";
import { useConversionHistory } from "@/hooks/use-conversion-history";
import { useColors } from "@/hooks/use-colors";

/**
 * ホーム画面 - 旧仮名遣い変換
 * 現代文を歴史的仮名遣いに変換する主要機能
 */
export default function HomeScreen() {
  const colors = useColors();
  const [modernText, setModernText] = useState("");
  const [historicalText, setHistoricalText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { addToHistory } = useConversionHistory();

  const handleConvert = async () => {
    if (!modernText.trim()) {
      setError("テキストを入力してください");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const result = await convertToHistoricalKana(modernText);

      if (result.success) {
        setHistoricalText(result.historical);
        await Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Success
        );
      } else {
        setError(result.error || "変換に失敗しました");
        await Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Error
        );
      }
    } catch (err) {
      setError("エラーが発生しました");
      await Haptics.notificationAsync(
        Haptics.NotificationFeedbackType.Error
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!historicalText) {
      Alert.alert("コピーするテキストがありません");
      return;
    }

    try {
      await Clipboard.setStringAsync(historicalText);
      Alert.alert("コピーしました", "旧仮名遣いテキストをコピーしました");
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (err) {
      Alert.alert("エラー", "コピーに失敗しました");
    }
  };

  const handleSave = async () => {
    if (!modernText.trim() || !historicalText.trim()) {
      Alert.alert("保存できません", "変換結果がありません");
      return;
    }

    try {
      await addToHistory(modernText, historicalText);
      Alert.alert("保存しました", "履歴に追加されました");
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (err) {
      Alert.alert("エラー", "保存に失敗しました");
    }
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 gap-6">
          {/* ヘッダー */}
          <View className="items-center gap-2 mb-2">
            <Text
              className="text-3xl font-bold"
              style={{ color: colors.foreground }}
            >
              旧仮名遣い変換
            </Text>
            <Text
              className="text-sm"
              style={{ color: colors.muted }}
            >
              現代文を歴史的仮名遣いに変換します
            </Text>
          </View>

          {/* 入力エリア */}
          <View className="gap-2">
            <Text
              className="text-sm font-semibold"
              style={{ color: colors.foreground }}
            >
              現代文を入力
            </Text>
            <TextInput
              className="p-3 rounded-lg border"
              style={{
                borderColor: colors.border,
                backgroundColor: colors.surface,
                color: colors.foreground,
                minHeight: 100
              }}
              placeholder="現代文を入力してください"
              placeholderTextColor={colors.muted}
              value={modernText}
              onChangeText={setModernText}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* エラーメッセージ */}
          {error ? (
            <View
              className="p-3 rounded-lg"
              style={{ backgroundColor: colors.error }}
            >
              <Text className="text-white text-sm">{error}</Text>
            </View>
          ) : null}

          {/* 変換ボタン */}
          <Pressable
            onPress={handleConvert}
            disabled={isLoading}
            style={({ pressed }) => [
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.8 : 1,
                transform: [{ scale: pressed ? 0.97 : 1 }]
              }
            ]}
            className="p-4 rounded-lg items-center"
          >
            <Text className="text-white font-semibold text-base">
              {isLoading ? "変換中..." : "変換する"}
            </Text>
          </Pressable>

          {/* 結果表示エリア */}
          {historicalText ? (
            <View className="gap-3">
              <View className="gap-2">
                <Text
                  className="text-sm font-semibold"
                  style={{ color: colors.foreground }}
                >
                  旧仮名遣い
                </Text>
                <View
                  className="p-4 rounded-lg border"
                  style={{
                    borderColor: colors.border,
                    backgroundColor: colors.surface
                  }}
                >
                  <Text
                    className="text-base leading-relaxed"
                    style={{ color: colors.foreground }}
                  >
                    {historicalText}
                  </Text>
                </View>
              </View>

              {/* アクションボタン */}
              <View className="gap-2">
                <Pressable
                  onPress={handleCopy}
                  style={({ pressed }) => [
                    {
                      backgroundColor: colors.primary,
                      opacity: pressed ? 0.8 : 1
                    }
                  ]}
                  className="p-3 rounded-lg items-center"
                >
                  <Text className="text-white font-semibold">コピー</Text>
                </Pressable>

                <Pressable
                  onPress={handleSave}
                  style={({ pressed }) => [
                    {
                      backgroundColor: colors.primary,
                      opacity: pressed ? 0.8 : 1
                    }
                  ]}
                  className="p-3 rounded-lg items-center"
                >
                  <Text className="text-white font-semibold">履歴に保存</Text>
                </Pressable>
              </View>
            </View>
          ) : null}

          {/* 使い方ガイド */}
          <View
            className="p-4 rounded-lg gap-2"
            style={{ backgroundColor: colors.surface }}
          >
            <Text
              className="text-sm font-semibold"
              style={{ color: colors.foreground }}
            >
              使い方
            </Text>
            <Text
              className="text-xs leading-relaxed"
              style={{ color: colors.muted }}
            >
              1. 上のテキストボックスに現代文を入力してください{"\n"}
              2. 「変換する」ボタンをタップします{"\n"}
              3. 旧仮名遣いに変換された結果が表示されます{"\n"}
              4. 「コピー」で結果をコピー、「履歴に保存」で保存できます
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
