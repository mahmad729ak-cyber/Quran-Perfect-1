declare module "quran-json/dist/quran_ur.json" {
  interface Verse {
    id: number;
    text: string;
    translation: string;
  }
  interface Surah {
    id: number;
    name: string;
    verses: Verse[];
  }
  const data: Surah[];
  export default data;
}

declare module "quran-json/dist/quran_en.json" {
  interface Verse {
    id: number;
    text: string;
    translation: string;
  }
  interface Surah {
    id: number;
    name: string;
    verses: Verse[];
  }
  const data: Surah[];
  export default data;
}
