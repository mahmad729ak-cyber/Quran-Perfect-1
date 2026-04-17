import { Verse } from "./quranData";

interface QuranJsonVerse {
  id: number;
  text: string;
  translation: string;
}

interface QuranJsonSurah {
  id: number;
  name: string;
  verses: QuranJsonVerse[];
}

const memoryCache = new Map<number, Verse[]>();
let urduPromise: Promise<QuranJsonSurah[]> | null = null;
let englishPromise: Promise<QuranJsonSurah[]> | null = null;

function getUrduData(): Promise<QuranJsonSurah[]> {
  if (!urduPromise) {
    urduPromise = import("quran-json/dist/quran_ur.json").then(
      (m: { default: QuranJsonSurah[] }) => m.default
    );
  }
  return urduPromise;
}

function getEnglishData(): Promise<QuranJsonSurah[]> {
  if (!englishPromise) {
    englishPromise = import("quran-json/dist/quran_en.json").then(
      (m: { default: QuranJsonSurah[] }) => m.default
    );
  }
  return englishPromise;
}

export async function loadSurahVerses(surahNumber: number): Promise<Verse[]> {
  if (memoryCache.has(surahNumber)) {
    return memoryCache.get(surahNumber)!;
  }

  const [urduData, englishData] = await Promise.all([
    getUrduData(),
    getEnglishData(),
  ]);

  const urduSurah = urduData[surahNumber - 1];
  const englishSurah = englishData[surahNumber - 1];

  if (!urduSurah?.verses?.length) return [];

  const verses: Verse[] = urduSurah.verses.map((v, i) => ({
    number: v.id,
    arabic: v.text,
    urdu: v.translation,
    english: englishSurah?.verses[i]?.translation ?? "",
  }));

  memoryCache.set(surahNumber, verses);
  return verses;
}
