/**
 * 旧仮名遣い学習資料データ
 * 歴史的仮名遣いの学習用データを集約
 */

export interface ConversionRule {
  modern: string;
  historical: string;
  description: string;
}

export interface VerbConjugation {
  type: string;
  baseForm: string;
  conjugations: {
    mizenkei: string;
    renyoukei: string;
    shuushikei: string;
    rentaikei: string;
    kazenkai: string;
    meireikei: string;
  };
}

export interface KanjiPair {
  modern: string;
  historical: string;
}

export interface RepeatMark {
  name: string;
  character: string;
  usage: string;
  example: string;
}

export interface HentaiKana {
  kana: string;
  variants: string[];
  description: string;
}

// 歴史的仮名遣い変換ルール
export const conversionRules: ConversionRule[] = [
  {
    modern: "わ",
    historical: "は",
    description: "語中語尾の『わ』は『は』に変換"
  },
  {
    modern: "ゐ",
    historical: "ひ",
    description: "『ゐ』は『ひ』に変換"
  },
  {
    modern: "ゑ",
    historical: "へ",
    description: "『ゑ』は『へ』に変換"
  },
  {
    modern: "を",
    historical: "ほ",
    description: "『を』は『ほ』に変換（語中語尾の場合）"
  },
  {
    modern: "う",
    historical: "ふ",
    description: "語尾の『う』は『ふ』に変換（ハ行四段活用動詞）"
  },
  {
    modern: "お",
    historical: "ほ",
    description: "語中語尾の『お』は『ほ』に変換"
  }
];

// 動詞活用表
export const verbConjugations: VerbConjugation[] = [
  {
    type: "四段活用",
    baseForm: "買ふ（かふ）",
    conjugations: {
      mizenkei: "買は",
      renyoukei: "買ひ",
      shuushikei: "買ふ",
      rentaikei: "買ふ",
      kazenkai: "買へ",
      meireikei: "買へ"
    }
  },
  {
    type: "上一段活用",
    baseForm: "ゐる（ゐる）",
    conjugations: {
      mizenkei: "ゐ",
      renyoukei: "ゐ",
      shuushikei: "ゐる",
      rentaikei: "ゐる",
      kazenkai: "ゐれ",
      meireikei: "ゐよ"
    }
  },
  {
    type: "上二段活用",
    baseForm: "閉づ（とづ）",
    conjugations: {
      mizenkei: "閉ぢ",
      renyoukei: "閉ぢ",
      shuushikei: "閉づ",
      rentaikei: "閉づる",
      kazenkai: "閉づれ",
      meireikei: "閉ぢよ"
    }
  },
  {
    type: "下一段活用",
    baseForm: "ける（ける）",
    conjugations: {
      mizenkei: "け",
      renyoukei: "け",
      shuushikei: "ける",
      rentaikei: "ける",
      kazenkai: "けれ",
      meireikei: "けよ"
    }
  },
  {
    type: "カ変活用",
    baseForm: "来（く）",
    conjugations: {
      mizenkei: "こ",
      renyoukei: "き",
      shuushikei: "く",
      rentaikei: "くる",
      kazenkai: "くれ",
      meireikei: "こ（よ）"
    }
  },
  {
    type: "サ変活用",
    baseForm: "する（する）",
    conjugations: {
      mizenkei: "せ",
      renyoukei: "し",
      shuushikei: "す",
      rentaikei: "する",
      kazenkai: "すれ",
      meireikei: "せ（よ）"
    }
  },
  {
    type: "ナ変活用",
    baseForm: "死ぬ（しぬ）",
    conjugations: {
      mizenkei: "死な",
      renyoukei: "死に",
      shuushikei: "死ぬ",
      rentaikei: "死ぬる",
      kazenkai: "死ぬれ",
      meireikei: "死ね"
    }
  }
];

// 旧字体対照表（常用漢字の一部）
export const kanjiPairs: KanjiPair[] = [
  { modern: "亜", historical: "亜" },
  { modern: "国", historical: "國" },
  { modern: "学", historical: "學" },
  { modern: "会", historical: "會" },
  { modern: "体", historical: "體" },
  { modern: "社", historical: "社" },
  { modern: "者", historical: "者" },
  { modern: "時", historical: "時" },
  { modern: "日", historical: "日" },
  { modern: "月", historical: "月" },
  { modern: "火", historical: "火" },
  { modern: "水", historical: "水" },
  { modern: "木", historical: "木" },
  { modern: "金", historical: "金" },
  { modern: "土", historical: "土" },
  { modern: "東", historical: "東" },
  { modern: "西", historical: "西" },
  { modern: "南", historical: "南" },
  { modern: "北", historical: "北" },
  { modern: "中", historical: "中" }
];

// 踊り字（繰り返し記号）
export const repeatMarks: RepeatMark[] = [
  {
    name: "同の字点",
    character: "々",
    usage: "漢字を繰り返すときに使用",
    example: "時々（ときどき）、人々（ひとびと）"
  },
  {
    name: "平仮名繰返",
    character: "ゝ",
    usage: "平仮名を繰り返すときに使用",
    example: "やゝ（やや）、ここゝ（ここ）"
  },
  {
    name: "平仮名濁点繰返",
    character: "ゞ",
    usage: "平仮名を濁らせて繰り返すときに使用",
    example: "ばゞ（ばば）"
  },
  {
    name: "片仮名繰返",
    character: "ヽ",
    usage: "片仮名を繰り返すときに使用",
    example: "ココヽ（ココ）"
  },
  {
    name: "片仮名濁点繰返",
    character: "ヾ",
    usage: "片仮名を濁らせて繰り返すときに使用",
    example: "ココヾ（ココ）"
  }
];

// 変体仮名（異体字）の例
export const hentaiKanaExamples: HentaiKana[] = [
  {
    kana: "あ",
    variants: ["𛀄", "𛀅"],
    description: "『あ』の異体字。字母『安』『阿』から派生"
  },
  {
    kana: "い",
    variants: ["𛀆", "𛀇"],
    description: "『い』の異体字。字母『以』から派生"
  },
  {
    kana: "う",
    variants: ["𛀈", "𛀉"],
    description: "『う』の異体字。字母『宇』から派生"
  },
  {
    kana: "え",
    variants: ["𛀊", "𛀋"],
    description: "『え』の異体字。字母『衣』『永』から派生"
  },
  {
    kana: "お",
    variants: ["𛀌", "𛀍"],
    description: "『お』の異体字。字母『於』『小』から派生"
  }
];

// 活用形の説明
export const conjugationTerms = {
  mizenkei: {
    name: "未然形",
    description: "動作がまだ起こっていない状態。『ない』『ぬ』などの否定や『う』『ん』などの推量に接続"
  },
  renyoukei: {
    name: "連用形",
    description: "動作の進行や継続を表す。『ている』『ていた』などに接続"
  },
  shuushikei: {
    name: "終止形",
    description: "文を終わらせる形。基本形として辞書に載る"
  },
  rentaikei: {
    name: "連体形",
    description: "名詞を修飾する形。『ている人』『いく道』などのように使用"
  },
  kazenkai: {
    name: "已然形",
    description: "『ば』『ど』などの条件を表す接続詞に接続"
  },
  meireikei: {
    name: "命令形",
    description: "命令や指示を表す"
  }
};

// 歴史的仮名遣いの基本ルール
export const basicRules = [
  {
    title: "ハ行表記の原則",
    description: "語中語尾の『ワイウエオ』は原則として『ハ行』になる",
    examples: [
      "すなわち → すなはち",
      "ついに → つひに",
      "ゆうがた → ゆふがた",
      "たとえば → たとへば",
      "おおきい → おほきい"
    ]
  },
  {
    title: "『いふ』か『いう』か",
    description: "ハ行四段活用動詞は『ふ』で表記される",
    examples: [
      "言う → 言ふ（いふ）",
      "買う → 買ふ（かふ）",
      "食う → 食ふ（くふ）",
      "問う → 問ふ（とふ）"
    ]
  },
  {
    title: "『える』か『へる』か『ゑる』か",
    description: "下一段活用動詞は『へる』で表記される。『ゑる』は『植ゑる』『据ゑる』『飢ゑる』のみ",
    examples: [
      "考える → 考へる",
      "答える → 答へる",
      "変える → 変へる",
      "植える → 植ゑる"
    ]
  }
];
