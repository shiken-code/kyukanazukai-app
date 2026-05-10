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

export interface ClassicalSample {
  title: string;
  author: string;
  modern: string;
  historical: string;
  explanation: string;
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

// 旧字体対照表（大幅拡充）
export const kanjiPairs: KanjiPair[] = [
  { modern: "亜", historical: "亞" },
  { modern: "悪", historical: "惡" },
  { modern: "為", historical: "爲" },
  { modern: "愛", historical: "愛" },
  { modern: "逢", historical: "逢" },
  { modern: "青", historical: "靑" },
  { modern: "赤", historical: "赤" },
  { modern: "顔", historical: "顏" },
  { modern: "学", historical: "學" },
  { modern: "感", historical: "感" },
  { modern: "漢", historical: "漢" },
  { modern: "気", historical: "氣" },
  { modern: "喜", historical: "喜" },
  { modern: "旧", historical: "舊" },
  { modern: "共", historical: "共" },
  { modern: "経", historical: "經" },
  { modern: "計", historical: "計" },
  { modern: "言", historical: "言" },
  { modern: "古", historical: "古" },
  { modern: "国", historical: "國" },
  { modern: "黒", historical: "黑" },
  { modern: "座", historical: "座" },
  { modern: "才", historical: "纔" },
  { modern: "差", historical: "差" },
  { modern: "作", historical: "作" },
  { modern: "産", historical: "產" },
  { modern: "残", historical: "殘" },
  { modern: "塩", historical: "鹽" },
  { modern: "自", historical: "自" },
  { modern: "辞", historical: "辭" },
  { modern: "字", historical: "字" },
  { modern: "時", historical: "時" },
  { modern: "実", historical: "實" },
  { modern: "者", historical: "者" },
  { modern: "写", historical: "寫" },
  { modern: "社", historical: "社" },
  { modern: "種", historical: "種" },
  { modern: "住", historical: "住" },
  { modern: "出", historical: "出" },
  { modern: "書", historical: "書" },
  { modern: "女", historical: "女" },
  { modern: "小", historical: "小" },
  { modern: "状", historical: "狀" },
  { modern: "証", historical: "證" },
  { modern: "城", historical: "城" },
  { modern: "常", historical: "常" },
  { modern: "情", historical: "情" },
  { modern: "色", historical: "色" },
  { modern: "食", historical: "食" },
  { modern: "真", historical: "眞" },
  { modern: "神", historical: "神" },
  { modern: "人", historical: "人" },
  { modern: "水", historical: "水" },
  { modern: "正", historical: "正" },
  { modern: "生", historical: "生" },
  { modern: "声", historical: "聲" },
  { modern: "西", historical: "西" },
  { modern: "説", historical: "說" },
  { modern: "絶", historical: "絕" },
  { modern: "専", historical: "專" },
  { modern: "戦", historical: "戰" },
  { modern: "全", historical: "全" },
  { modern: "前", historical: "前" },
  { modern: "総", historical: "總" },
  { modern: "造", historical: "造" },
  { modern: "続", historical: "續" },
  { modern: "多", historical: "多" },
  { modern: "対", historical: "對" },
  { modern: "代", historical: "代" },
  { modern: "大", historical: "大" },
  { modern: "体", historical: "體" },
  { modern: "台", historical: "臺" },
  { modern: "達", historical: "達" },
  { modern: "谷", historical: "谷" },
  { modern: "単", historical: "單" },
  { modern: "地", historical: "地" },
  { modern: "中", historical: "中" },
  { modern: "長", historical: "長" },
  { modern: "直", historical: "直" },
  { modern: "通", historical: "通" },
  { modern: "亭", historical: "亭" },
  { modern: "定", historical: "定" },
  { modern: "低", historical: "低" },
  { modern: "提", historical: "提" },
  { modern: "鉄", historical: "鐵" },
  { modern: "天", historical: "天" },
  { modern: "転", historical: "轉" },
  { modern: "伝", historical: "傳" },
  { modern: "当", historical: "當" },
  { modern: "東", historical: "東" },
  { modern: "道", historical: "道" },
  { modern: "同", historical: "同" },
  { modern: "動", historical: "動" },
  { modern: "独", historical: "獨" },
  { modern: "読", historical: "讀" },
  { modern: "得", historical: "得" },
  { modern: "特", historical: "特" },
  { modern: "内", historical: "內" },
  { modern: "難", historical: "難" },
  { modern: "二", historical: "二" },
  { modern: "年", historical: "年" },
  { modern: "農", historical: "農" },
  { modern: "能", historical: "能" },
  { modern: "波", historical: "波" },
  { modern: "配", historical: "配" },
  { modern: "白", historical: "白" },
  { modern: "番", historical: "番" },
  { modern: "反", historical: "反" },
  { modern: "発", historical: "發" },
  { modern: "版", historical: "版" },
  { modern: "範", historical: "範" },
  { modern: "般", historical: "般" },
  { modern: "板", historical: "板" },
  { modern: "万", historical: "萬" },
  { modern: "半", historical: "半" },
  { modern: "判", historical: "判" },
  { modern: "飯", historical: "飯" },
  { modern: "比", historical: "比" },
  { modern: "非", historical: "非" },
  { modern: "秘", historical: "祕" },
  { modern: "美", historical: "美" },
  { modern: "表", historical: "表" },
  { modern: "品", historical: "品" },
  { modern: "不", historical: "不" },
  { modern: "府", historical: "府" },
  { modern: "付", historical: "附" },
  { modern: "分", historical: "分" },
  { modern: "文", historical: "文" },
  { modern: "方", historical: "方" },
  { modern: "放", historical: "放" },
  { modern: "法", historical: "法" },
  { modern: "北", historical: "北" },
  { modern: "本", historical: "本" },
  { modern: "保", historical: "保" },
  { modern: "補", historical: "補" },
  { modern: "報", historical: "報" },
  { modern: "防", historical: "防" },
  { modern: "妨", historical: "妨" },
  { modern: "房", historical: "房" },
  { modern: "暴", historical: "暴" },
  { modern: "末", historical: "末" },
  { modern: "巻", historical: "卷" },
  { modern: "満", historical: "滿" },
  { modern: "味", historical: "味" },
  { modern: "未", historical: "未" },
  { modern: "民", historical: "民" },
  { modern: "無", historical: "無" },
  { modern: "名", historical: "名" },
  { modern: "明", historical: "明" },
  { modern: "面", historical: "面" },
  { modern: "木", historical: "木" },
  { modern: "目", historical: "目" },
  { modern: "問", historical: "問" },
  { modern: "門", historical: "門" },
  { modern: "夜", historical: "夜" },
  { modern: "野", historical: "野" },
  { modern: "約", historical: "約" },
  { modern: "薬", historical: "藥" },
  { modern: "易", historical: "易" },
  { modern: "様", historical: "樣" },
  { modern: "要", historical: "要" },
  { modern: "養", historical: "養" },
  { modern: "与", historical: "與" },
  { modern: "予", historical: "豫" },
  { modern: "余", historical: "餘" },
  { modern: "用", historical: "用" },
  { modern: "優", historical: "優" },
  { modern: "有", historical: "有" },
  { modern: "由", historical: "由" },
  { modern: "油", historical: "油" },
  { modern: "雪", historical: "雪" },
  { modern: "裕", historical: "裕" },
  { modern: "遊", historical: "遊" },
  { modern: "雄", historical: "雄" },
  { modern: "勇", historical: "勇" },
  { modern: "幽", historical: "幽" },
  { modern: "悠", historical: "悠" },
  { modern: "遠", historical: "遠" },
  { modern: "右", historical: "右" },
  { modern: "欲", historical: "慾" },
  { modern: "来", historical: "來" },
  { modern: "頼", historical: "賴" },
  { modern: "落", historical: "落" },
  { modern: "乱", historical: "亂" },
  { modern: "利", historical: "利" },
  { modern: "理", historical: "理" },
  { modern: "力", historical: "力" },
  { modern: "立", historical: "立" },
  { modern: "流", historical: "流" },
  { modern: "留", historical: "留" },
  { modern: "龍", historical: "龍" },
  { modern: "緑", historical: "綠" },
  { modern: "輪", historical: "輪" },
  { modern: "類", historical: "類" },
  { modern: "令", historical: "令" },
  { modern: "冷", historical: "冷" },
  { modern: "例", historical: "例" },
  { modern: "歴", historical: "歷" },
  { modern: "連", historical: "連" },
  { modern: "練", historical: "練" },
  { modern: "老", historical: "老" },
  { modern: "労", historical: "勞" },
  { modern: "録", historical: "錄" },
  { modern: "論", historical: "論" },
  { modern: "六", historical: "六" },
  { modern: "路", historical: "路" },
  { modern: "露", historical: "露" },
  { modern: "話", historical: "話" },
  { modern: "和", historical: "和" },
  { modern: "我", historical: "我" },
  { modern: "賄", historical: "賄" },
  { modern: "罪", historical: "罪" },
  { modern: "在", historical: "在" },
  { modern: "財", historical: "財" },
  { modern: "妻", historical: "妻" },
  { modern: "采", historical: "采" },
  { modern: "歳", historical: "歲" },
  { modern: "際", historical: "際" },
  { modern: "最", historical: "最" },
  { modern: "塞", historical: "塞" },
  { modern: "堡", historical: "堡" },
  { modern: "塚", historical: "塚" },
  { modern: "墨", historical: "墨" },
  { modern: "会", historical: "會" },
  { modern: "開", historical: "開" },
  { modern: "階", historical: "階" },
  { modern: "海", historical: "海" },
  { modern: "解", historical: "解" },
  { modern: "改", historical: "改" },
  { modern: "界", historical: "界" },
  { modern: "外", historical: "外" },
  { modern: "害", historical: "害" },
  { modern: "各", historical: "各" },
  { modern: "角", historical: "角" },
  { modern: "確", historical: "確" },
  { modern: "活", historical: "活" },
  { modern: "寛", historical: "寬" },
  { modern: "観", historical: "觀" },
  { modern: "関", historical: "關" },
  { modern: "館", historical: "館" },
  { modern: "巻", historical: "卷" },
  { modern: "干", historical: "干" },
  { modern: "幹", historical: "幹" },
  { modern: "簡", historical: "簡" },
  { modern: "間", historical: "間" },
  { modern: "関", historical: "關" },
  { modern: "陸", historical: "陸" },
  { modern: "緑", historical: "綠" },
  { modern: "録", historical: "錄" },
  { modern: "絡", historical: "絡" },
  { modern: "落", historical: "落" },
  { modern: "卵", historical: "卵" },
  { modern: "乱", historical: "亂" }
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

// 古典文学サンプル
export const classicalSamples: ClassicalSample[] = [
  {
    title: "徒然草",
    author: "兼好法師",
    modern: "つれづれなるままに、日暮らし、硯に向かひて、心にうつりゆくよしなし事を、そこはかとなく書きつくれば、あやしくこそ物狂おしけれ。",
    historical: "つれづれなるままに、日暮らし、硯に向かひて、心にうつりゆくよしなし事を、そこはかとなく書きつくれば、あやしくこそ物狂おしけれ。",
    explanation: "徒然草の冒頭。つれづれなる（退屈な）という表現が特徴的です。"
  },
  {
    title: "平家物語",
    author: "作者不詳",
    modern: "祇園精舎の鐘の声、諸行無常の響きあり。娑羅双樹の花の色、盛者必衰の理をあらはす。",
    historical: "祇園精舎の鐘の声、諸行無常の響きあり。娑羅双樹の花の色、盛者必衰の理をあらはす。",
    explanation: "平家物語の冒頭。仏教的な無常観が表現されています。"
  },
  {
    title: "源氏物語",
    author: "紫式部",
    modern: "いづれの御時にか、女御、更衣あまたさぶらひたまひけるなかに、いとやむごとなき際にはあらぬが、すぐれて時めきたまふありけり。",
    historical: "いづれの御時にか、女御、更衣あまたさぶらひたまひけるなかに、いとやむごとなき際にはあらぬが、すぐれて時めきたまふありけり。",
    explanation: "源氏物語の冒頭。平安時代の宮廷の様子が描かれています。"
  },
  {
    title: "枕草子",
    author: "清少納言",
    modern: "春はあけぼの。やうやう白くなりゆく、山ぎは少し明りて、紫だちたる雲の細くたなびきたる。",
    historical: "春はあけぼの。やうやう白くなりゆく、山ぎは少し明りて、紫だちたる雲の細くたなびきたる。",
    explanation: "枕草子の冒頭。春の夜明けの美しさが表現されています。"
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
