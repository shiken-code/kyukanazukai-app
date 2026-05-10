import { ScrollView, Text, View, Pressable } from "react-native";
import { useState } from "react";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import {
  basicRules,
  verbConjugations,
  kanjiPairs,
  repeatMarks,
  hentaiKanaExamples,
  classicalSamples,
  conjugationTerms
} from "@/lib/learning-data";

type TabType = "rules" | "conjugation" | "kanji" | "repeat" | "hentai" | "classical";

/**
 * 学習資料画面 - 旧仮名遣いの学習用資料
 */
export default function LearningScreen() {
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<TabType>("rules");

  const renderRulesTab = () => (
    <View className="gap-4">
      {basicRules.map((rule, idx) => (
        <View
          key={idx}
          className="p-4 rounded-lg border"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface
          }}
        >
          <Text
            className="text-base font-bold mb-2"
            style={{ color: colors.foreground }}
          >
            {rule.title}
          </Text>
          <Text
            className="text-sm mb-3"
            style={{ color: colors.muted }}
          >
            {rule.description}
          </Text>
          <View className="gap-1">
            {rule.examples.map((example, exIdx) => (
              <Text
                key={exIdx}
                className="text-sm"
                style={{ color: colors.foreground }}
              >
                • {example}
              </Text>
            ))}
          </View>
        </View>
      ))}
    </View>
  );

  const renderConjugationTab = () => (
    <View className="gap-4">
      {verbConjugations.map((verb, idx) => (
        <View
          key={idx}
          className="p-4 rounded-lg border"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface
          }}
        >
          <Text
            className="text-base font-bold mb-1"
            style={{ color: colors.foreground }}
          >
            {verb.type}
          </Text>
          <Text
            className="text-sm mb-3"
            style={{ color: colors.muted }}
          >
            基本形: {verb.baseForm}
          </Text>

          <View className="gap-2">
            <View className="flex-row justify-between gap-2">
              <View className="flex-1">
                <Text
                  className="text-xs font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  未然形
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.foreground }}
                >
                  {verb.conjugations.mizenkei}
                </Text>
              </View>
              <View className="flex-1">
                <Text
                  className="text-xs font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  連用形
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.foreground }}
                >
                  {verb.conjugations.renyoukei}
                </Text>
              </View>
              <View className="flex-1">
                <Text
                  className="text-xs font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  終止形
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.foreground }}
                >
                  {verb.conjugations.shuushikei}
                </Text>
              </View>
            </View>

            <View className="flex-row justify-between gap-2">
              <View className="flex-1">
                <Text
                  className="text-xs font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  連体形
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.foreground }}
                >
                  {verb.conjugations.rentaikei}
                </Text>
              </View>
              <View className="flex-1">
                <Text
                  className="text-xs font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  已然形
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.foreground }}
                >
                  {verb.conjugations.kazenkai}
                </Text>
              </View>
              <View className="flex-1">
                <Text
                  className="text-xs font-semibold mb-1"
                  style={{ color: colors.muted }}
                >
                  命令形
                </Text>
                <Text
                  className="text-sm"
                  style={{ color: colors.foreground }}
                >
                  {verb.conjugations.meireikei}
                </Text>
              </View>
            </View>
          </View>
        </View>
      ))}
    </View>
  );

  const renderKanjiTab = () => (
    <View className="gap-3">
      {kanjiPairs.map((pair, idx) => (
        <View
          key={idx}
          className="p-3 rounded-lg flex-row justify-between items-center border"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface
          }}
        >
          <Text
            className="text-lg font-semibold"
            style={{ color: colors.foreground }}
          >
            {pair.modern}
          </Text>
          <Text
            className="text-sm"
            style={{ color: colors.muted }}
          >
            →
          </Text>
          <Text
            className="text-lg font-semibold"
            style={{ color: colors.primary }}
          >
            {pair.historical}
          </Text>
        </View>
      ))}
    </View>
  );

  const renderRepeatTab = () => (
    <View className="gap-4">
      {repeatMarks.map((mark, idx) => (
        <View
          key={idx}
          className="p-4 rounded-lg border"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface
          }}
        >
          <View className="flex-row items-center gap-2 mb-2">
            <Text
              className="text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              {mark.character}
            </Text>
            <Text
              className="text-base font-bold"
              style={{ color: colors.foreground }}
            >
              {mark.name}
            </Text>
          </View>
          <Text
            className="text-sm mb-2"
            style={{ color: colors.muted }}
          >
            {mark.usage}
          </Text>
          <Text
            className="text-sm"
            style={{ color: colors.foreground }}
          >
            例: {mark.example}
          </Text>
        </View>
      ))}
    </View>
  );

  const renderHentaiTab = () => (
    <View className="gap-4">
      {hentaiKanaExamples.map((hentai, idx) => (
        <View
          key={idx}
          className="p-4 rounded-lg border"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface
          }}
        >
          <Text
            className="text-lg font-bold mb-2"
            style={{ color: colors.primary }}
          >
            「{hentai.kana}」の異体字
          </Text>
          <Text
            className="text-sm mb-3"
            style={{ color: colors.muted }}
          >
            {hentai.description}
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {hentai.variants.map((variant, vIdx) => (
              <View
                key={vIdx}
                className="px-3 py-1 rounded border"
                style={{
                  borderColor: colors.border,
                  backgroundColor: colors.background
                }}
              >
                <Text
                  className="text-sm font-semibold"
                  style={{ color: colors.foreground }}
                >
                  {variant}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );

  const renderClassicalTab = () => (
    <View className="gap-4">
      {classicalSamples.map((sample, idx) => (
        <View
          key={idx}
          className="p-4 rounded-lg border"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface
          }}
        >
          <Text
            className="text-base font-bold mb-1"
            style={{ color: colors.foreground }}
          >
            {sample.title}
          </Text>
          <Text
            className="text-sm mb-3"
            style={{ color: colors.muted }}
          >
            著者: {sample.author}
          </Text>
          <Text
            className="text-sm mb-2"
            style={{ color: colors.foreground }}
          >
            {sample.historical}
          </Text>
          <Text
            className="text-xs"
            style={{ color: colors.muted }}
          >
            {sample.explanation}
          </Text>
        </View>
      ))}
    </View>
  );

  const tabs: Array<{ id: TabType; label: string }> = [
    { id: "rules", label: "基本ルール" },
    { id: "conjugation", label: "活用表" },
    { id: "kanji", label: "旧字体" },
    { id: "repeat", label: "踊り字" },
    { id: "hentai", label: "変体仮名" },
    { id: "classical", label: "古典サンプル" }
  ];

  return (
    <ScreenContainer className="p-4">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 gap-4">
          {/* ヘッダー */}
          <View className="items-center gap-2 mb-2">
            <Text
              className="text-3xl font-bold"
              style={{ color: colors.foreground }}
            >
              学習資料
            </Text>
            <Text
              className="text-sm"
              style={{ color: colors.muted }}
            >
              旧仮名遣いの参考資料
            </Text>
          </View>

          {/* タブボタン */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="gap-2"
            contentContainerStyle={{ gap: 8 }}
          >
            {tabs.map((tab) => (
              <Pressable
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={({ pressed }) => [
                  {
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 8,
                    backgroundColor:
                      activeTab === tab.id ? colors.primary : colors.surface,
                    borderColor: colors.border,
                    borderWidth: 1,
                    opacity: pressed ? 0.8 : 1
                  }
                ]}
              >
                <Text
                  className="text-sm font-semibold"
                  style={{
                    color:
                      activeTab === tab.id
                        ? colors.background
                        : colors.foreground
                  }}
                >
                  {tab.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {/* コンテンツ */}
          <View className="flex-1">
            {activeTab === "rules" && renderRulesTab()}
            {activeTab === "conjugation" && renderConjugationTab()}
            {activeTab === "kanji" && renderKanjiTab()}
            {activeTab === "repeat" && renderRepeatTab()}
            {activeTab === "hentai" && renderHentaiTab()}
            {activeTab === "classical" && renderClassicalTab()}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
