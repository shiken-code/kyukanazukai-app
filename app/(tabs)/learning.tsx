import { ScrollView, Text, View, Pressable } from "react-native";
import { useState } from "react";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import {
  conversionRules,
  verbConjugations,
  kanjiPairs,
  repeatMarks,
  hentaiKanaExamples,
  basicRules,
  conjugationTerms
} from "@/lib/learning-data";

type TabType = "rules" | "conjugation" | "kanji" | "repeat" | "hentai";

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
            <View className="flex-row justify-between">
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
            </View>

            <View className="flex-row justify-between">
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
            </View>

            <View className="flex-row justify-between">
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
    <View className="gap-2">
      {kanjiPairs.map((pair, idx) => (
        <View
          key={idx}
          className="p-3 rounded-lg border flex-row justify-between items-center"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface
          }}
        >
          <View className="flex-1">
            <Text
              className="text-xs font-semibold"
              style={{ color: colors.muted }}
            >
              現代
            </Text>
            <Text
              className="text-lg font-bold"
              style={{ color: colors.foreground }}
            >
              {pair.modern}
            </Text>
          </View>
          <Text
            className="text-2xl"
            style={{ color: colors.muted }}
          >
            →
          </Text>
          <View className="flex-1 items-flex-end">
            <Text
              className="text-xs font-semibold"
              style={{ color: colors.muted }}
            >
              旧字体
            </Text>
            <Text
              className="text-lg font-bold"
              style={{ color: colors.foreground }}
            >
              {pair.historical}
            </Text>
          </View>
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
          <View className="flex-row items-center gap-3 mb-2">
            <Text
              className="text-3xl font-bold"
              style={{ color: colors.primary }}
            >
              {mark.character}
            </Text>
            <View className="flex-1">
              <Text
                className="text-base font-bold"
                style={{ color: colors.foreground }}
              >
                {mark.name}
              </Text>
              <Text
                className="text-xs"
                style={{ color: colors.muted }}
              >
                {mark.usage}
              </Text>
            </View>
          </View>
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
      {hentaiKanaExamples.map((kana, idx) => (
        <View
          key={idx}
          className="p-4 rounded-lg border"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface
          }}
        >
          <View className="flex-row items-center gap-3 mb-2">
            <Text
              className="text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              {kana.kana}
            </Text>
            <Text
              className="text-sm"
              style={{ color: colors.muted }}
            >
              {kana.description}
            </Text>
          </View>
          <Text
            className="text-sm"
            style={{ color: colors.foreground }}
          >
            異体字: {kana.variants.join(" ")}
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
    { id: "hentai", label: "変体仮名" }
  ];

  return (
    <ScreenContainer className="p-4">
      {/* ヘッダー */}
      <View className="gap-2 mb-4">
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
          旧仮名遣いの知識を深める
        </Text>
      </View>

      {/* タブ */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-4 -mx-4 px-4"
      >
        <View className="flex-row gap-2">
          {tabs.map((tab) => (
            <Pressable
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={({ pressed }) => [
                {
                  backgroundColor:
                    activeTab === tab.id ? colors.primary : colors.surface,
                  opacity: pressed ? 0.8 : 1
                }
              ]}
              className="px-4 py-2 rounded-full"
            >
              <Text
                className="text-sm font-semibold"
                style={{
                  color:
                    activeTab === tab.id ? "white" : colors.foreground
                }}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* コンテンツ */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {activeTab === "rules" && renderRulesTab()}
        {activeTab === "conjugation" && renderConjugationTab()}
        {activeTab === "kanji" && renderKanjiTab()}
        {activeTab === "repeat" && renderRepeatTab()}
        {activeTab === "hentai" && renderHentaiTab()}
      </ScrollView>
    </ScreenContainer>
  );
}
