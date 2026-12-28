export type Lesson = {
  id: string;
  japanese: string;
  reading: string;
  romaji: string;
  arabic: string;
  meaning: string;
  art: "sakura" | "tea" | "cat" | "books" | "mountain";
};

// Each phrase uses the corresponding word from the first lesson.
export const words: Lesson[] = [
  {
    id: "sakura", japanese: "桜", reading: "さくら", romaji: "Sakura",
    arabic: "ساكُرا", meaning: "زهر الكرز", art: "sakura",
  },
  {
    id: "ocha", japanese: "お茶", reading: "おちゃ", romaji: "Ocha",
    arabic: "أوتشا", meaning: "شاي", art: "tea",
  },
  {
    id: "neko", japanese: "猫", reading: "ねこ", romaji: "Neko",
    arabic: "نِيكو", meaning: "قطة", art: "cat",
  },
  {
    id: "hon", japanese: "本", reading: "ほん", romaji: "Hon",
    arabic: "هُون", meaning: "كتاب", art: "books",
  },
  {
    id: "yama", japanese: "山", reading: "やま", romaji: "Yama",
    arabic: "ياما", meaning: "جبل", art: "mountain",
  },
];

export const phrases: Lesson[] = [
  {
    id: "sakura-phrase", japanese: "桜がきれいです。", reading: "さくらがきれいです。",
    romaji: "Sakura ga kirei desu", arabic: "ساكُرا گا كِيريه دِس",
    meaning: "أزهار الكرز جميلة.", art: "sakura",
  },
  {
    id: "ocha-phrase", japanese: "お茶をください。", reading: "おちゃをください。",
    romaji: "Ocha o kudasai", arabic: "أوتشا أو كُداساي",
    meaning: "شاي من فضلك.", art: "tea",
  },
  {
    id: "neko-phrase", japanese: "猫が好きです。", reading: "ねこがすきです。",
    romaji: "Neko ga suki desu", arabic: "نِيكو گا سُكِي دِس",
    meaning: "أحب القطط.", art: "cat",
  },
  {
    id: "hon-phrase", japanese: "本を読みます。", reading: "ほんをよみます。",
    romaji: "Hon o yomimasu", arabic: "هُون أو يُومِيماس",
    meaning: "أقرأ كتابًا.", art: "books",
  },
  {
    id: "yama-phrase", japanese: "山が見えます。", reading: "やまがみえます。",
    romaji: "Yama ga miemasu", arabic: "ياما گا مِيئِماس",
    meaning: "أرى الجبل.", art: "mountain",
  },
];

export const allLessons = [...words, ...phrases];
