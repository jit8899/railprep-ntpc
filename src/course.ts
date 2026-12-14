export const subjects = ["गणित", "रीजनिंग", "सामान्य जागरूकता"];
export const english = [
  "Mathematics",
  "General Intelligence & Reasoning",
  "General Awareness",
];
export const colors = ["#6854e9", "#1686d9", "#0caa84", "#ef8829"];
export const hues = ["#eeebff", "#e5f4ff", "#dcf8ef", "#fff0df"];
export const official =
  "https://rrbbhopal.gov.in/Final%20CEN%2006_2025_21-10-2025_Publish.pdf#page=";
export const trend = "https://www.pyqarena.com/rrb-ntpc-graduate-pyq/";
export function paper(s: number, stage: number) {
  return (
    "https://cdn.qmaths.in/pdfs/rrb-ntpc-graduate-2025/cbt" +
    stage +
    "/topics/v1/RRB-NTPC-Graduate-2025-CBT" +
    stage +
    "-" +
    (s === 2 && stage === 2 ? "BN" : "EN") +
    "-" +
    ["Mathematics", "General-Intelligence-and-Reasoning", "General-Awareness"][
      s
    ] +
    "-TopicWise.pdf#page=2"
  );
}
type Tuple = [
  string,
  number,
  string,
  string,
  string,
  number[]?,
  number?,
  string?,
];
// PYQArena counts follow recruitment cycles CEN 05/2024, 06/2025, in that order.
// The second stage column refers to one CEN 06/2025 QMaths paper only.
const records: Tuple[] = [
  [
    "profit",
    0,
    "लाभ, हानि और छूट",
    "Profit, Loss & Discount",
    "क्रय मूल्य और विक्रय मूल्य|लाभ व हानि प्रतिशत|अंकित मूल्य और छूट|क्रमिक छूट और मिश्रित प्रश्न",
    [140, 77],
  ],
  [
    "analogy",
    1,
    "सादृश्यता",
    "Analogy",
    "शब्द और अर्थ का संबंध|संख्या युग्म|अक्षर युग्म|मिश्रित सादृश्य प्रश्न",
    [235, 144],
    5,
  ],
  [
    "polity",
    2,
    "भारतीय राजव्यवस्था और संविधान",
    "Indian Polity & Constitution",
    "संविधान सभा व प्रस्तावना|मौलिक अधिकार, कर्तव्य और नीति निदेशक तत्व|संसद, राष्ट्रपति व मंत्रिपरिषद|राज्य सरकार और स्थानीय शासन|न्यायपालिका और संवैधानिक संस्थाएँ|संशोधन व अनुसूचियाँ",
    [226, 144],
    4,
    "भारतीय संविधान",
  ],
  [
    "ratio",
    0,
    "अनुपात और समानुपात",
    "Ratio, Proportion & Partnership",
    "अनुपात का सरलीकरण|समानुपात और मिश्रित अनुपात|प्रत्यक्ष और व्युत्क्रम अनुपात|साझेदारी",
    [107, 68],
  ],
  [
    "series",
    1,
    "संख्या और अक्षर श्रृंखला",
    "Series",
    "लुप्त संख्या|गलत पद की पहचान|वर्णमाला श्रृंखला|मिश्रित पैटर्न",
    [187, 96],
    4,
  ],
  [
    "computer",
    2,
    "कंप्यूटर और अनुप्रयोग",
    "Computers & IT",
    "हार्डवेयर और मेमोरी|ऑपरेटिंग सिस्टम और सॉफ्टवेयर|Office और शॉर्टकट|इंटरनेट और नेटवर्किंग|कंप्यूटर संक्षिप्तियाँ",
    [234, 96],
    4,
    "कंप्यूटर सॉफ्टवेयर",
  ],
  [
    "percent",
    0,
    "प्रतिशत",
    "Percentage",
    "भिन्न और प्रतिशत में रूपांतरण|वृद्धि और कमी|क्रमिक परिवर्तन|आय, व्यय और चुनाव के प्रश्न",
    [],
    3,
  ],
  [
    "coding",
    1,
    "कोडिंग-डिकोडिंग",
    "Coding-Decoding",
    "अक्षर स्थान और शिफ्ट|संख्या और संकेत कोड|काल्पनिक भाषा|शर्त आधारित कोड",
    [142, 47],
  ],
  [
    "geo",
    2,
    "भारत का भूगोल",
    "Indian Geography",
    "पर्वत और मैदान|नदियाँ और बाँध|जलवायु और मिट्टी|कृषि, उद्योग व खनिज|जनसंख्या और सामाजिक भूगोल",
    [199, 66],
    3,
  ],
  [
    "number",
    0,
    "संख्या पद्धति",
    "Number System",
    "प्राकृतिक, पूर्ण और परिमेय संख्याएँ|विभाज्यता के नियम|अभाज्य गुणनखंड|शेषफल और इकाई अंक|लघुत्तम समापवर्त्य (LCM)|महत्तम समापवर्तक (HCF)",
  ],
  [
    "simple",
    0,
    "सरलीकरण",
    "Simplification",
    "BODMAS और कोष्ठक|दशमलव और आवर्ती दशमलव|भिन्न और मिश्र भिन्न|वर्गमूल व घनमूल",
    [106, 49],
  ],
  [
    "average",
    0,
    "औसत",
    "Average",
    "साधारण औसत|भारित औसत|नए मान और बदला हुआ औसत",
    [94, 57],
  ],
  [
    "interest",
    0,
    "साधारण और चक्रवृद्धि ब्याज",
    "Simple & Compound Interest",
    "मूलधन, दर और समय|साधारण ब्याज|वार्षिक व अर्धवार्षिक चक्रवृद्धि ब्याज|SI और CI का अंतर",
    [90, 47],
  ],
  [
    "work",
    0,
    "समय और कार्य",
    "Time & Work",
    "दक्षता और कार्य दर|संयुक्त कार्य|मज़दूरी|पाइप और टंकी",
    [],
    3,
    "समय और कार्य",
  ],
  [
    "speed",
    0,
    "समय, चाल और दूरी",
    "Time, Speed & Distance",
    "इकाई रूपांतरण और औसत चाल|सापेक्ष चाल|ट्रेन और प्लेटफ़ॉर्म|नाव और धारा",
    [95, 48],
  ],
  [
    "algebra",
    0,
    "प्रारंभिक बीजगणित",
    "Algebra",
    "बीजीय व्यंजक और सर्वसमिकाएँ|गुणनखंड|रैखिक समीकरण|घातांक और करणी|आयु संबंधी प्रश्न",
    [133, 58],
  ],
  [
    "geometry",
    0,
    "ज्यामिति",
    "Geometry",
    "रेखाएँ और कोण|त्रिभुज व समरूपता|चतुर्भुज और बहुभुज|वृत्त और स्पर्श रेखा|निर्देशांक के मूल सिद्धांत",
  ],
  [
    "mensuration",
    0,
    "क्षेत्रमिति",
    "Mensuration",
    "परिमाप और क्षेत्रफल|वृत्त और त्रिज्यखंड|घन और घनाभ|बेलन, शंकु और गोला|मिश्रित ठोस व पृष्ठीय क्षेत्रफल",
    [115, 55],
  ],
  [
    "trig",
    0,
    "त्रिकोणमिति",
    "Trigonometry",
    "त्रिकोणमितीय अनुपात|मानक कोण और पूरक कोण|सर्वसमिकाएँ|ऊँचाई और दूरी",
  ],
  [
    "stats",
    0,
    "सांख्यिकी और आँकड़े",
    "Statistics & Data Interpretation",
    "माध्य, माध्यिका और बहुलक|परास और विचलन|आवृत्ति सारणी और आँकड़ों की तुलना",
    [97, 46],
  ],
  [
    "odd",
    1,
    "समानता और असमानता",
    "Classification",
    "विषम शब्द|विषम संख्या|अक्षर समूहों का वर्गीकरण",
    [94, 48],
  ],
  [
    "symbols",
    1,
    "गणितीय संक्रियाएँ",
    "Mathematical Operations",
    "चिह्नों की अदला-बदली|नई संक्रियाएँ|समीकरण संतुलन",
    [],
    7,
  ],
  [
    "blood",
    1,
    "रक्त संबंध",
    "Blood Relations",
    "पीढ़ियाँ और परिवार वृक्ष|कूटबद्ध रिश्ते|कथन आधारित संबंध",
  ],
  [
    "direction",
    1,
    "दिशा और मानचित्र",
    "Directions & Maps",
    "दिशा और मोड़|न्यूनतम दूरी|मानचित्र पर स्थान और मार्ग",
  ],
  [
    "arrange",
    1,
    "बैठने की व्यवस्था",
    "Seating Arrangement",
    "रेखीय पंक्ति|वृत्ताकार बैठक|आमने-सामने पंक्तियाँ",
    [94, 48],
    3,
  ],
  [
    "puzzle",
    1,
    "पहेलियाँ",
    "Puzzles",
    "मंज़िल आधारित पहेली|दिन और समय का क्रम|समूह और मिलान|कई शर्तों वाली पहेली",
    [113, 71],
  ],
  [
    "logic",
    1,
    "विश्लेषणात्मक तर्क",
    "Analytical Reasoning",
    "क्रम और रैंकिंग|अक्षर, अंक और प्रतीक श्रृंखला|अंक परिवर्तन और अनुक्रम|शब्द पुनर्व्यवस्था (Jumbling)",
  ],
  [
    "venn",
    1,
    "न्यायवाक्य और वेन आरेख",
    "Syllogism & Venn Diagrams",
    "सभी, कुछ और कोई नहीं|संभव निष्कर्ष|समूहों के बीच संबंध|वेन आरेख से गणना",
  ],
  [
    "statement",
    1,
    "कथन और निर्णय",
    "Statements & Decision Making",
    "कथन और निष्कर्ष|कथन और कार्यवाही|तार्किक निर्णय|आँकड़ों की पर्याप्तता",
  ],
  [
    "charts",
    1,
    "ग्राफ़ की व्याख्या",
    "Interpretation of Graphs",
    "बार ग्राफ़|पाई चार्ट|रेखा ग्राफ़ और तुलना",
  ],
  [
    "current",
    2,
    "समसामयिक घटनाएँ",
    "Current Affairs",
    "राष्ट्रीय घटनाएँ|अंतरराष्ट्रीय घटनाएँ|नियुक्तियाँ और पुरस्कार|चर्चित व्यक्ति और महत्वपूर्ण दिवस|अर्थव्यवस्था और तकनीक की खबरें",
  ],
  [
    "history",
    2,
    "प्राचीन और मध्यकालीन भारत",
    "Ancient & Medieval History",
    "सिंधु सभ्यता और वैदिक काल|बौद्ध व जैन धर्म|मौर्य, गुप्त और दक्षिण के राज्य|सल्तनत और मुगल काल|भक्ति और सूफी आंदोलन",
    [95, 53],
    0,
    "प्राचीन इतिहास",
  ],
  [
    "modern",
    2,
    "आधुनिक भारत और स्वतंत्रता संग्राम",
    "Modern History",
    "औपनिवेशिक शासन|1857 और समाज सुधार|कांग्रेस और राष्ट्रीय आंदोलन|गांधी युग|आज़ादी और विभाजन",
    [143, 68],
  ],
  [
    "culture",
    2,
    "भारतीय कला और संस्कृति",
    "Art & Culture",
    "नृत्य और संगीत|चित्रकला, शिल्प और त्योहार|भारतीय साहित्य व लेखक|स्मारक और प्रमुख स्थान",
  ],
  [
    "world",
    2,
    "विश्व और भौतिक भूगोल",
    "World Geography",
    "पृथ्वी, अक्षांश और देशांतर|जलवायु और महासागर|महाद्वीप, देश और राजधानियाँ|विश्व का सामाजिक और आर्थिक भूगोल",
  ],
  [
    "economy",
    2,
    "भारतीय अर्थव्यवस्था",
    "Indian Economy",
    "राष्ट्रीय आय व GDP|बैंकिंग और RBI|बजट और कर|मुद्रास्फीति व रोज़गार|आर्थिक सुधार और विकास",
    [127, 74],
  ],
  [
    "physics",
    2,
    "भौतिक विज्ञान",
    "Physics · Class 10",
    "गति, बल और ऊर्जा|ऊष्मा और ध्वनि|प्रकाश और दृष्टि|विद्युत और चुंबकत्व",
    [],
    4,
  ],
  [
    "chem",
    2,
    "रसायन विज्ञान",
    "Chemistry · Class 10",
    "परमाणु और आवर्त सारणी|रासायनिक अभिक्रियाएँ|अम्ल, क्षार और लवण|धातु, अधातु और कार्बन",
    [],
    3,
  ],
  [
    "bio",
    2,
    "जीव विज्ञान",
    "Life Science · Class 10",
    "कोशिका और ऊतक|जीवन प्रक्रियाएँ|मानव शरीर और स्वास्थ्य|आनुवंशिकता और विकास",
  ],
  [
    "tech",
    2,
    "विज्ञान और प्रौद्योगिकी",
    "Science & Technology",
    "भारतीय अंतरिक्ष कार्यक्रम|भारत का परमाणु ऊर्जा कार्यक्रम|आविष्कार और वैज्ञानिक खोजें|नई प्रौद्योगिकियाँ",
  ],
  [
    "environment",
    2,
    "पर्यावरण और जैव विविधता",
    "Environment & Ecology",
    "पारिस्थितिकी तंत्र|भारत की वनस्पति और जीव-जंतु|अभयारण्य व राष्ट्रीय उद्यान|भारत व विश्व के पर्यावरणीय मुद्दे",
  ],
  [
    "games",
    2,
    "खेल और व्यक्तित्व",
    "Games & Sports",
    "प्रतियोगिताएँ और ट्रॉफियाँ|खिलाड़ी और खेल शब्दावली|भारत व विश्व की प्रसिद्ध हस्तियाँ",
  ],
  [
    "gov",
    2,
    "योजनाएँ और संगठन",
    "Programmes & Organisations",
    "प्रमुख सरकारी योजनाएँ|भारत के सरकारी और सार्वजनिक उपक्रम|संयुक्त राष्ट्र और उसकी संस्थाएँ|अंतरराष्ट्रीय संगठन और मुख्यालय",
  ],
  [
    "transport",
    2,
    "परिवहन और सामान्य ज्ञान",
    "Transport & General Knowledge",
    "भारतीय रेलवे और रेल मंडल|सड़क, जल और वायु परिवहन|प्रचलित संक्षिप्त रूप",
  ],
];
export const chapters = records.map(
  ([id, s, hi, en, items, pair = [], single = 0, part = ""]) => ({
    id,
    s,
    hi,
    en,
    pair,
    single,
    part,
    topics: items
      .split("|")
      .map((name, i) => ({ id: id + "-" + i, name, s, chapter: hi })),
  }),
);
export type Chapter = (typeof chapters)[number];
export function priority(c: Chapter, stage: number) {
  return stage === 1 ? c.pair[0] >= 90 && c.pair[1] >= 45 : c.single >= 3;
}
export const topics = chapters.flatMap((c) => c.topics);
export type Session = {
  id: string;
  start: string;
  end: string;
  sub: number;
  title: string;
  done: boolean;
};
export type Score = {
  id: string;
  day: string;
  sub: number;
  title: string;
  total: number;
  correct: number;
  wrong: number;
};
export type Mark = { day: string; reviews: string[]; next: string };
export type Stage = {
  done: Record<string, Mark>;
  plans: Record<string, Session[]>;
  scores: Score[];
};
export type Data = {
  stages: Record<number, Stage>;
  stage: number;
  name: string;
};
export function initial(): Data {
  return {
    stage: 1,
    name: "विद्यार्थी",
    stages: {
      1: { done: {}, plans: {}, scores: [] },
      2: { done: {}, plans: {}, scores: [] },
    },
  };
}
export function today() {
  return new Date(Date.now() + 19800000).toISOString().slice(0, 10);
}
export function shift(day: string, n: number) {
  return new Date(Date.parse(day + "T00:00:00Z") + 86400000 * n)
    .toISOString()
    .slice(0, 10);
}
export function format(day: string, short = false) {
  return new Intl.DateTimeFormat(
    "hi-IN-u-nu-latn",
    short
      ? { day: "numeric", month: "short", timeZone: "UTC" }
      : {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        },
  ).format(new Date(day + "T00:00:00Z"));
}
export function defaults(day: string, stage: number): Session[] {
  const index = Math.floor(Date.parse(day) / 86400000);
  const times = [
    ["07:00", "08:00"],
    ["09:00", "10:00"],
    ["16:00", "17:00"],
    ["19:00", "19:30"],
  ];
  return times.map(([start, end], i) => {
    const pool = chapters.filter((c) => c.s === i && priority(c, stage));
    const title = i === 3 ? "दिन भर का रिवीजन" : pool[index % pool.length].hi;
    return { id: "base" + i, start, end, sub: i, title, done: false };
  });
}
export const net = (s: Score) =>
  Math.round((s.correct - s.wrong / 3) * 100) / 100;
export const pct = (a: number, b: number) =>
  b
    ? a > 0 && a < b
      ? Math.max(1, Math.min(99, Math.round((a * 100) / b)))
      : Math.round((a * 100) / b)
    : 0;
export const intervals = [1, 3, 7, 15, 30];
export function review(mark: Mark, date: string, undo = false): Mark {
  const reviews = undo ? mark.reviews.slice(0, -1) : [...mark.reviews, date];
  return {
    ...mark,
    reviews,
    next: shift(
      reviews.at(-1) || mark.day,
      intervals[Math.min(4, reviews.length)],
    ),
  };
}
