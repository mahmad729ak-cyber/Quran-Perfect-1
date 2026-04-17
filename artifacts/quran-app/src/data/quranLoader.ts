import { Verse, VERSE_DATA, SURAHS_META } from "./quranData";

const memoryCache = new Map<number, Verse[]>();

function getStorageKey(surahNumber: number) {
  return `quran_verses_${surahNumber}_v1`;
}

function loadFromStorage(surahNumber: number): Verse[] | null {
  try {
    const raw = sessionStorage.getItem(getStorageKey(surahNumber));
    if (raw) return JSON.parse(raw) as Verse[];
  } catch {
    // ignore
  }
  return null;
}

function saveToStorage(surahNumber: number, verses: Verse[]) {
  try {
    sessionStorage.setItem(getStorageKey(surahNumber), JSON.stringify(verses));
  } catch {
    // ignore
  }
}

export async function loadSurahVerses(surahNumber: number): Promise<Verse[]> {
  if (memoryCache.has(surahNumber)) {
    return memoryCache.get(surahNumber)!;
  }

  if (VERSE_DATA[surahNumber]) {
    memoryCache.set(surahNumber, VERSE_DATA[surahNumber]);
    return VERSE_DATA[surahNumber];
  }

  const cached = loadFromStorage(surahNumber);
  if (cached && cached.length > 0) {
    memoryCache.set(surahNumber, cached);
    return cached;
  }

  const surah = SURAHS_META.find(s => s.number === surahNumber);
  if (!surah) return [];

  try {
    const [arabicRes, urduRes, englishRes] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`),
      fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/ur.junagarhi`),
      fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/en.sahih`),
    ]);

    if (!arabicRes.ok || !urduRes.ok || !englishRes.ok) {
      throw new Error("fetch failed");
    }

    const [arabicData, urduData, englishData] = await Promise.all([
      arabicRes.json(),
      urduRes.json(),
      englishRes.json(),
    ]);

    const arabicAyahs: { numberInSurah: number; text: string }[] = arabicData.data.ayahs;
    const urduAyahs: { numberInSurah: number; text: string }[] = urduData.data.ayahs;
    const englishAyahs: { numberInSurah: number; text: string }[] = englishData.data.ayahs;

    const verses: Verse[] = arabicAyahs.map((a, i) => ({
      number: a.numberInSurah,
      arabic: a.text,
      urdu: urduAyahs[i]?.text ?? "",
      english: englishAyahs[i]?.text ?? "",
    }));

    saveToStorage(surahNumber, verses);
    memoryCache.set(surahNumber, verses);
    return verses;
  } catch {
    const fallback: Verse[] = Array.from({ length: surah.verses }, (_, i) => ({
      number: i + 1,
      arabic: `آیت ${i + 1}`,
      urdu: `آیت نمبر ${i + 1}`,
      english: `Verse ${i + 1}`,
    }));
    return fallback;
  }
}
