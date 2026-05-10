import { ScrollView, Text, View, Pressable, Switch, Alert } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

/**
 * 設定画面 - アプリの設定管理
 */
export default function SettingsScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === "dark");
  const [historyCount, setHistoryCount] = useState(0);

  useEffect(() => {
    loadHistoryCount();
  }, []);

  const loadHistoryCount = async () => {
    try {
      const history = await AsyncStorage.getItem("conversionHistory");
      if (history) {
        const items = JSON.parse(history);
        setHistoryCount(Array.isArray(items) ? items.length : 0);
      }
    } catch (error) {
      console.error("Error loading history count:", error);
    }
  };

  const handleClearHistory = async () => {
    Alert.alert(
      "履歴をクリア",
      "変換履歴をすべて削除してもよろしいですか？",
      [
        {
          text: "キャンセル",
          onPress: () => {},
          style: "cancel"
        },
        {
          text: "削除",
          onPress: async () => {
            try {
              await AsyncStorage.removeItem("conversionHistory");
              setHistoryCount(0);
              Alert.alert("完了", "履歴をクリアしました");
            } catch (error) {
              Alert.alert("エラー", "履歴のクリアに失敗しました");
            }
          },
          style: "destructive"
        }
      ]
    );
  };

  const handleAbout = () => {
    Alert.alert(
      "旧仮名遣い変換・明治浪漫録",
      "バージョン: 1.0.0\n\n現代文を歴史的仮名遣い（旧仮名遣い）に変換するアプリです。\n\n明治時代の美学を反映したデザインで、古典文学の学習や歴史的な文献の理解を支援します。"
    );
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
              設定
            </Text>
            <Text
              className="text-sm"
              style={{ color: colors.muted }}
            >
              アプリの設定を管理
            </Text>
          </View>

          {/* 表示設定セクション */}
          <View className="gap-3">
            <Text
              className="text-lg font-bold"
              style={{ color: colors.foreground }}
            >
              表示設定
            </Text>
            <View
              className="p-4 rounded-lg border flex-row justify-between items-center"
              style={{
                borderColor: colors.border,
                backgroundColor: colors.surface
              }}
            >
              <View className="flex-1">
                <Text
                  className="text-base font-semibold"
                  style={{ color: colors.foreground }}
                >
                  ダークモード
                </Text>
                <Text
                  className="text-sm mt-1"
                  style={{ color: colors.muted }}
                >
                  {isDarkMode ? "有効" : "無効"}
                </Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{ false: colors.border, true: colors.primary }}
              />
            </View>
          </View>

          {/* データ管理セクション */}
          <View className="gap-3">
            <Text
              className="text-lg font-bold"
              style={{ color: colors.foreground }}
            >
              データ管理
            </Text>

            <View
              className="p-4 rounded-lg border"
              style={{
                borderColor: colors.border,
                backgroundColor: colors.surface
              }}
            >
              <View className="flex-row justify-between items-center mb-3">
                <Text
                  className="text-base font-semibold"
                  style={{ color: colors.foreground }}
                >
                  変換履歴
                </Text>
                <Text
                  className="text-base font-bold"
                  style={{ color: colors.primary }}
                >
                  {historyCount}件
                </Text>
              </View>
              <Pressable
                onPress={handleClearHistory}
                style={({ pressed }) => [
                  {
                    paddingVertical: 10,
                    paddingHorizontal: 12,
                    borderRadius: 6,
                    backgroundColor: colors.error,
                    opacity: pressed ? 0.8 : 1
                  }
                ]}
              >
                <Text className="text-white text-sm font-semibold text-center">
                  履歴をクリア
                </Text>
              </Pressable>
            </View>
          </View>

          {/* 学習情報セクション */}
          <View className="gap-3">
            <Text
              className="text-lg font-bold"
              style={{ color: colors.foreground }}
            >
              学習情報
            </Text>

            <View
              className="p-4 rounded-lg border gap-3"
              style={{
                borderColor: colors.border,
                backgroundColor: colors.surface
              }}
            >
              <View>
                <Text
                  className="text-sm font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  収録されている旧字体
                </Text>
                <Text
                  className="text-2xl font-bold"
                  style={{ color: colors.primary }}
                >
                  200+
                </Text>
              </View>

              <View>
                <Text
                  className="text-sm font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  動詞活用表
                </Text>
                <Text
                  className="text-2xl font-bold"
                  style={{ color: colors.primary }}
                >
                  7種類
                </Text>
              </View>

              <View>
                <Text
                  className="text-sm font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  古典文学サンプル
                </Text>
                <Text
                  className="text-2xl font-bold"
                  style={{ color: colors.primary }}
                >
                  4作品
                </Text>
              </View>
            </View>
          </View>

          {/* 情報セクション */}
          <View className="gap-3">
            <Text
              className="text-lg font-bold"
              style={{ color: colors.foreground }}
            >
              情報
            </Text>

            <Pressable
              onPress={handleAbout}
              style={({ pressed }) => [
                {
                  padding: 12,
                  borderRadius: 8,
                  borderColor: colors.border,
                  borderWidth: 1,
                  backgroundColor: colors.surface,
                  opacity: pressed ? 0.8 : 1
                }
              ]}
            >
              <Text
                className="text-base font-semibold"
                style={{ color: colors.foreground }}
              >
                このアプリについて
              </Text>
              <Text
                className="text-sm mt-1"
                style={{ color: colors.muted }}
              >
                バージョン情報と説明
              </Text>
            </Pressable>
          </View>

          {/* 使用方法 */}
          <View className="gap-3 mb-4">
            <Text
              className="text-lg font-bold"
              style={{ color: colors.foreground }}
            >
              使用方法
            </Text>

            <View
              className="p-4 rounded-lg"
              style={{ backgroundColor: colors.surface }}
            >
              <Text
                className="text-sm leading-relaxed"
                style={{ color: colors.foreground }}
              >
                <Text className="font-bold">1. 変換タブ</Text>
                {"\n"}現代文を入力して「変換する」ボタンをタップすると、旧仮名遣いに変換されます。
                {"\n\n"}
                <Text className="font-bold">2. 履歴タブ</Text>
                {"\n"}過去の変換結果を確認できます。タップして詳細を表示、削除することができます。
                {"\n\n"}
                <Text className="font-bold">3. 学習タブ</Text>
                {"\n"}旧仮名遣いの基本ルール、活用表、旧字体などの学習資料を参照できます。
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
