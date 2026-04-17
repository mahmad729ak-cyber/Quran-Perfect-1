export interface Verse {
  number: number;
  arabic: string;
  urdu: string;
  english: string;
}

export interface Surah {
  number: number;
  name: string;
  nameArabic: string;
  nameUrdu: string;
  meaning: string;
  verses: number;
  para: number;
  revelation: "Makki" | "Madani";
  hasBismillah: boolean;
  verseData?: Verse[];
}

export interface Para {
  number: number;
  name: string;
  nameUrdu: string;
  startSurah: number;
  startVerse: number;
  endSurah: number;
  endVerse: number;
}

export const PARAS: Para[] = [
  { number: 1, name: "Alif Lam Meem", nameUrdu: "الم", startSurah: 1, startVerse: 1, endSurah: 2, endVerse: 141 },
  { number: 2, name: "Sayaqool", nameUrdu: "سَيَقُولُ", startSurah: 2, startVerse: 142, endSurah: 2, endVerse: 252 },
  { number: 3, name: "Tilkar Rusul", nameUrdu: "تِلْكَ الرُّسُلُ", startSurah: 2, startVerse: 253, endSurah: 3, endVerse: 92 },
  { number: 4, name: "Lan Tanaloo", nameUrdu: "لَنْ تَنَالُوا", startSurah: 3, startVerse: 93, endSurah: 4, endVerse: 23 },
  { number: 5, name: "Wal Mohsanat", nameUrdu: "وَالْمُحْصَنَاتُ", startSurah: 4, startVerse: 24, endSurah: 4, endVerse: 147 },
  { number: 6, name: "La Yuhibbullah", nameUrdu: "لَا يُحِبُّ اللَّهُ", startSurah: 4, startVerse: 148, endSurah: 5, endVerse: 81 },
  { number: 7, name: "Wa Iza Samiu", nameUrdu: "وَإِذَا سَمِعُوا", startSurah: 5, startVerse: 82, endSurah: 6, endVerse: 110 },
  { number: 8, name: "Wa Lau Annana", nameUrdu: "وَلَوْ أَنَّنَا", startSurah: 6, startVerse: 111, endSurah: 7, endVerse: 87 },
  { number: 9, name: "Qalal Malao", nameUrdu: "قَالَ الْمَلَأُ", startSurah: 7, startVerse: 88, endSurah: 8, endVerse: 40 },
  { number: 10, name: "Wa Alamu", nameUrdu: "وَاعْلَمُوا", startSurah: 8, startVerse: 41, endSurah: 9, endVerse: 92 },
  { number: 11, name: "Yatazeroon", nameUrdu: "يَعْتَذِرُونَ", startSurah: 9, startVerse: 93, endSurah: 11, endVerse: 5 },
  { number: 12, name: "Wa Ma Min Dabbah", nameUrdu: "وَمَا مِنْ دَابَّةٍ", startSurah: 11, startVerse: 6, endSurah: 12, endVerse: 52 },
  { number: 13, name: "Wa Ma Ubarrio", nameUrdu: "وَمَا أُبَرِّئُ", startSurah: 12, startVerse: 53, endSurah: 14, endVerse: 52 },
  { number: 14, name: "Rubama", nameUrdu: "رُبَمَا", startSurah: 15, startVerse: 1, endSurah: 16, endVerse: 128 },
  { number: 15, name: "Subhanallazi", nameUrdu: "سُبْحَانَ الَّذِي", startSurah: 17, startVerse: 1, endSurah: 18, endVerse: 74 },
  { number: 16, name: "Qal Alam", nameUrdu: "قَالَ أَلَمْ", startSurah: 18, startVerse: 75, endSurah: 20, endVerse: 135 },
  { number: 17, name: "Aqtarabo", nameUrdu: "اقْتَرَبَ", startSurah: 21, startVerse: 1, endSurah: 22, endVerse: 78 },
  { number: 18, name: "Qad Aflaha", nameUrdu: "قَدْ أَفْلَحَ", startSurah: 23, startVerse: 1, endSurah: 25, endVerse: 20 },
  { number: 19, name: "Wa Qalallazina", nameUrdu: "وَقَالَ الَّذِينَ", startSurah: 25, startVerse: 21, endSurah: 27, endVerse: 55 },
  { number: 20, name: "Amman Khalaq", nameUrdu: "أَمَّنْ خَلَقَ", startSurah: 27, startVerse: 56, endSurah: 29, endVerse: 45 },
  { number: 21, name: "Utlu Ma Oohiya", nameUrdu: "اتْلُ مَا أُوحِيَ", startSurah: 29, startVerse: 46, endSurah: 33, endVerse: 30 },
  { number: 22, name: "Wa Man Yaqnut", nameUrdu: "وَمَنْ يَقْنُتْ", startSurah: 33, startVerse: 31, endSurah: 36, endVerse: 27 },
  { number: 23, name: "Wa Mali", nameUrdu: "وَمَا لِيَ", startSurah: 36, startVerse: 28, endSurah: 39, endVerse: 31 },
  { number: 24, name: "Faman Azlam", nameUrdu: "فَمَنْ أَظْلَمُ", startSurah: 39, startVerse: 32, endSurah: 41, endVerse: 46 },
  { number: 25, name: "Ilahe Yuruddu", nameUrdu: "إِلَيْهِ يُرَدُّ", startSurah: 41, startVerse: 47, endSurah: 45, endVerse: 37 },
  { number: 26, name: "Ha Meem", nameUrdu: "حم", startSurah: 46, startVerse: 1, endSurah: 51, endVerse: 30 },
  { number: 27, name: "Qala Fama Khatbukum", nameUrdu: "قَالَ فَمَا خَطْبُكُمْ", startSurah: 51, startVerse: 31, endSurah: 57, endVerse: 29 },
  { number: 28, name: "Qad Sami Allah", nameUrdu: "قَدْ سَمِعَ اللَّهُ", startSurah: 58, startVerse: 1, endSurah: 66, endVerse: 12 },
  { number: 29, name: "Tabarakallazi", nameUrdu: "تَبَارَكَ الَّذِي", startSurah: 67, startVerse: 1, endSurah: 77, endVerse: 50 },
  { number: 30, name: "Amma", nameUrdu: "عَمَّ", startSurah: 78, startVerse: 1, endSurah: 114, endVerse: 6 },
];

export const SURAHS_META: Surah[] = [
  { number: 1, name: "Al-Fatiha", nameArabic: "الفاتحة", nameUrdu: "الفاتحہ", meaning: "The Opening", verses: 7, para: 1, revelation: "Makki", hasBismillah: true },
  { number: 2, name: "Al-Baqarah", nameArabic: "البقرة", nameUrdu: "البقرہ", meaning: "The Cow", verses: 286, para: 1, revelation: "Madani", hasBismillah: true },
  { number: 3, name: "Ali 'Imran", nameArabic: "آل عمران", nameUrdu: "آل عمران", meaning: "Family of Imran", verses: 200, para: 3, revelation: "Madani", hasBismillah: true },
  { number: 4, name: "An-Nisa", nameArabic: "النساء", nameUrdu: "النساء", meaning: "The Women", verses: 176, para: 4, revelation: "Madani", hasBismillah: true },
  { number: 5, name: "Al-Ma'idah", nameArabic: "المائدة", nameUrdu: "المائدہ", meaning: "The Table Spread", verses: 120, para: 6, revelation: "Madani", hasBismillah: true },
  { number: 6, name: "Al-An'am", nameArabic: "الأنعام", nameUrdu: "الانعام", meaning: "The Cattle", verses: 165, para: 7, revelation: "Makki", hasBismillah: true },
  { number: 7, name: "Al-A'raf", nameArabic: "الأعراف", nameUrdu: "الاعراف", meaning: "The Heights", verses: 206, para: 8, revelation: "Makki", hasBismillah: true },
  { number: 8, name: "Al-Anfal", nameArabic: "الأنفال", nameUrdu: "الانفال", meaning: "The Spoils of War", verses: 75, para: 9, revelation: "Madani", hasBismillah: true },
  { number: 9, name: "At-Tawbah", nameArabic: "التوبة", nameUrdu: "التوبہ", meaning: "The Repentance", verses: 129, para: 10, revelation: "Madani", hasBismillah: false },
  { number: 10, name: "Yunus", nameArabic: "يونس", nameUrdu: "یونس", meaning: "Jonah", verses: 109, para: 11, revelation: "Makki", hasBismillah: true },
  { number: 11, name: "Hud", nameArabic: "هود", nameUrdu: "ہود", meaning: "Hud", verses: 123, para: 11, revelation: "Makki", hasBismillah: true },
  { number: 12, name: "Yusuf", nameArabic: "يوسف", nameUrdu: "یوسف", meaning: "Joseph", verses: 111, para: 12, revelation: "Makki", hasBismillah: true },
  { number: 13, name: "Ar-Ra'd", nameArabic: "الرعد", nameUrdu: "الرعد", meaning: "The Thunder", verses: 43, para: 13, revelation: "Madani", hasBismillah: true },
  { number: 14, name: "Ibrahim", nameArabic: "إبراهيم", nameUrdu: "ابراہیم", meaning: "Abraham", verses: 52, para: 13, revelation: "Makki", hasBismillah: true },
  { number: 15, name: "Al-Hijr", nameArabic: "الحجر", nameUrdu: "الحجر", meaning: "The Rocky Tract", verses: 99, para: 14, revelation: "Makki", hasBismillah: true },
  { number: 16, name: "An-Nahl", nameArabic: "النحل", nameUrdu: "النحل", meaning: "The Bee", verses: 128, para: 14, revelation: "Makki", hasBismillah: true },
  { number: 17, name: "Al-Isra", nameArabic: "الإسراء", nameUrdu: "الاسراء", meaning: "The Night Journey", verses: 111, para: 15, revelation: "Makki", hasBismillah: true },
  { number: 18, name: "Al-Kahf", nameArabic: "الكهف", nameUrdu: "الکہف", meaning: "The Cave", verses: 110, para: 15, revelation: "Makki", hasBismillah: true },
  { number: 19, name: "Maryam", nameArabic: "مريم", nameUrdu: "مریم", meaning: "Mary", verses: 98, para: 16, revelation: "Makki", hasBismillah: true },
  { number: 20, name: "Ta-Ha", nameArabic: "طه", nameUrdu: "طہ", meaning: "Ta-Ha", verses: 135, para: 16, revelation: "Makki", hasBismillah: true },
  { number: 21, name: "Al-Anbiya", nameArabic: "الأنبياء", nameUrdu: "الانبیاء", meaning: "The Prophets", verses: 112, para: 17, revelation: "Makki", hasBismillah: true },
  { number: 22, name: "Al-Hajj", nameArabic: "الحج", nameUrdu: "الحج", meaning: "The Pilgrimage", verses: 78, para: 17, revelation: "Madani", hasBismillah: true },
  { number: 23, name: "Al-Mu'minun", nameArabic: "المؤمنون", nameUrdu: "المومنون", meaning: "The Believers", verses: 118, para: 18, revelation: "Makki", hasBismillah: true },
  { number: 24, name: "An-Nur", nameArabic: "النور", nameUrdu: "النور", meaning: "The Light", verses: 64, para: 18, revelation: "Madani", hasBismillah: true },
  { number: 25, name: "Al-Furqan", nameArabic: "الفرقان", nameUrdu: "الفرقان", meaning: "The Criterion", verses: 77, para: 18, revelation: "Makki", hasBismillah: true },
  { number: 26, name: "Ash-Shu'ara", nameArabic: "الشعراء", nameUrdu: "الشعراء", meaning: "The Poets", verses: 227, para: 19, revelation: "Makki", hasBismillah: true },
  { number: 27, name: "An-Naml", nameArabic: "النمل", nameUrdu: "النمل", meaning: "The Ant", verses: 93, para: 19, revelation: "Makki", hasBismillah: true },
  { number: 28, name: "Al-Qasas", nameArabic: "القصص", nameUrdu: "القصص", meaning: "The Stories", verses: 88, para: 20, revelation: "Makki", hasBismillah: true },
  { number: 29, name: "Al-Ankabut", nameArabic: "العنكبوت", nameUrdu: "العنکبوت", meaning: "The Spider", verses: 69, para: 20, revelation: "Makki", hasBismillah: true },
  { number: 30, name: "Ar-Rum", nameArabic: "الروم", nameUrdu: "الروم", meaning: "The Romans", verses: 60, para: 21, revelation: "Makki", hasBismillah: true },
  { number: 31, name: "Luqman", nameArabic: "لقمان", nameUrdu: "لقمان", meaning: "Luqman", verses: 34, para: 21, revelation: "Makki", hasBismillah: true },
  { number: 32, name: "As-Sajdah", nameArabic: "السجدة", nameUrdu: "السجدہ", meaning: "The Prostration", verses: 30, para: 21, revelation: "Makki", hasBismillah: true },
  { number: 33, name: "Al-Ahzab", nameArabic: "الأحزاب", nameUrdu: "الاحزاب", meaning: "The Combined Forces", verses: 73, para: 21, revelation: "Madani", hasBismillah: true },
  { number: 34, name: "Saba", nameArabic: "سبأ", nameUrdu: "سبا", meaning: "Sheba", verses: 54, para: 22, revelation: "Makki", hasBismillah: true },
  { number: 35, name: "Fatir", nameArabic: "فاطر", nameUrdu: "فاطر", meaning: "Originator", verses: 45, para: 22, revelation: "Makki", hasBismillah: true },
  { number: 36, name: "Ya-Sin", nameArabic: "يس", nameUrdu: "یسین", meaning: "Ya Sin", verses: 83, para: 22, revelation: "Makki", hasBismillah: true },
  { number: 37, name: "As-Saffat", nameArabic: "الصافات", nameUrdu: "الصافات", meaning: "Those Who Set The Ranks", verses: 182, para: 23, revelation: "Makki", hasBismillah: true },
  { number: 38, name: "Sad", nameArabic: "ص", nameUrdu: "ص", meaning: "The Letter Sad", verses: 88, para: 23, revelation: "Makki", hasBismillah: true },
  { number: 39, name: "Az-Zumar", nameArabic: "الزمر", nameUrdu: "الزمر", meaning: "The Troops", verses: 75, para: 23, revelation: "Makki", hasBismillah: true },
  { number: 40, name: "Ghafir", nameArabic: "غافر", nameUrdu: "غافر", meaning: "The Forgiver", verses: 85, para: 24, revelation: "Makki", hasBismillah: true },
  { number: 41, name: "Fussilat", nameArabic: "فصلت", nameUrdu: "فصلت", meaning: "Explained In Detail", verses: 54, para: 24, revelation: "Makki", hasBismillah: true },
  { number: 42, name: "Ash-Shuraa", nameArabic: "الشورى", nameUrdu: "الشوری", meaning: "The Consultation", verses: 53, para: 25, revelation: "Makki", hasBismillah: true },
  { number: 43, name: "Az-Zukhruf", nameArabic: "الزخرف", nameUrdu: "الزخرف", meaning: "The Ornaments of Gold", verses: 89, para: 25, revelation: "Makki", hasBismillah: true },
  { number: 44, name: "Ad-Dukhan", nameArabic: "الدخان", nameUrdu: "الدخان", meaning: "The Smoke", verses: 59, para: 25, revelation: "Makki", hasBismillah: true },
  { number: 45, name: "Al-Jathiyah", nameArabic: "الجاثية", nameUrdu: "الجاثیہ", meaning: "The Crouching", verses: 37, para: 25, revelation: "Makki", hasBismillah: true },
  { number: 46, name: "Al-Ahqaf", nameArabic: "الأحقاف", nameUrdu: "الاحقاف", meaning: "The Wind-Curved Sandhills", verses: 35, para: 26, revelation: "Makki", hasBismillah: true },
  { number: 47, name: "Muhammad", nameArabic: "محمد", nameUrdu: "محمد", meaning: "Muhammad", verses: 38, para: 26, revelation: "Madani", hasBismillah: true },
  { number: 48, name: "Al-Fath", nameArabic: "الفتح", nameUrdu: "الفتح", meaning: "The Victory", verses: 29, para: 26, revelation: "Madani", hasBismillah: true },
  { number: 49, name: "Al-Hujurat", nameArabic: "الحجرات", nameUrdu: "الحجرات", meaning: "The Rooms", verses: 18, para: 26, revelation: "Madani", hasBismillah: true },
  { number: 50, name: "Qaf", nameArabic: "ق", nameUrdu: "قٓ", meaning: "The Letter Qaf", verses: 45, para: 26, revelation: "Makki", hasBismillah: true },
  { number: 51, name: "Adh-Dhariyat", nameArabic: "الذاريات", nameUrdu: "الذاریات", meaning: "The Winnowing Winds", verses: 60, para: 26, revelation: "Makki", hasBismillah: true },
  { number: 52, name: "At-Tur", nameArabic: "الطور", nameUrdu: "الطور", meaning: "The Mount", verses: 49, para: 27, revelation: "Makki", hasBismillah: true },
  { number: 53, name: "An-Najm", nameArabic: "النجم", nameUrdu: "النجم", meaning: "The Star", verses: 62, para: 27, revelation: "Makki", hasBismillah: true },
  { number: 54, name: "Al-Qamar", nameArabic: "القمر", nameUrdu: "القمر", meaning: "The Moon", verses: 55, para: 27, revelation: "Makki", hasBismillah: true },
  { number: 55, name: "Ar-Rahman", nameArabic: "الرحمن", nameUrdu: "الرحمن", meaning: "The Beneficent", verses: 78, para: 27, revelation: "Madani", hasBismillah: true },
  { number: 56, name: "Al-Waqi'ah", nameArabic: "الواقعة", nameUrdu: "الواقعہ", meaning: "The Inevitable", verses: 96, para: 27, revelation: "Makki", hasBismillah: true },
  { number: 57, name: "Al-Hadid", nameArabic: "الحديد", nameUrdu: "الحدید", meaning: "The Iron", verses: 29, para: 27, revelation: "Madani", hasBismillah: true },
  { number: 58, name: "Al-Mujadila", nameArabic: "المجادلة", nameUrdu: "المجادلہ", meaning: "The Pleading Woman", verses: 22, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 59, name: "Al-Hashr", nameArabic: "الحشر", nameUrdu: "الحشر", meaning: "The Exile", verses: 24, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 60, name: "Al-Mumtahanah", nameArabic: "الممتحنة", nameUrdu: "الممتحنہ", meaning: "She that is to be examined", verses: 13, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 61, name: "As-Saf", nameArabic: "الصف", nameUrdu: "الصف", meaning: "The Ranks", verses: 14, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 62, name: "Al-Jumu'ah", nameArabic: "الجمعة", nameUrdu: "الجمعہ", meaning: "The Congregation, Friday", verses: 11, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 63, name: "Al-Munafiqun", nameArabic: "المنافقون", nameUrdu: "المنافقون", meaning: "The Hypocrites", verses: 11, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 64, name: "At-Taghabun", nameArabic: "التغابن", nameUrdu: "التغابن", meaning: "The Mutual Disillusion", verses: 18, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 65, name: "At-Talaq", nameArabic: "الطلاق", nameUrdu: "الطلاق", meaning: "The Divorce", verses: 12, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 66, name: "At-Tahrim", nameArabic: "التحريم", nameUrdu: "التحریم", meaning: "The Prohibition", verses: 12, para: 28, revelation: "Madani", hasBismillah: true },
  { number: 67, name: "Al-Mulk", nameArabic: "الملك", nameUrdu: "الملک", meaning: "The Sovereignty", verses: 30, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 68, name: "Al-Qalam", nameArabic: "القلم", nameUrdu: "القلم", meaning: "The Pen", verses: 52, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 69, name: "Al-Haqqah", nameArabic: "الحاقة", nameUrdu: "الحاقہ", meaning: "The Reality", verses: 52, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 70, name: "Al-Ma'arij", nameArabic: "المعارج", nameUrdu: "المعارج", meaning: "The Ascending Stairways", verses: 44, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 71, name: "Nuh", nameArabic: "نوح", nameUrdu: "نوح", meaning: "Noah", verses: 28, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 72, name: "Al-Jinn", nameArabic: "الجن", nameUrdu: "الجن", meaning: "The Jinn", verses: 28, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 73, name: "Al-Muzzammil", nameArabic: "المزمل", nameUrdu: "المزمل", meaning: "The Enshrouded One", verses: 20, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 74, name: "Al-Muddaththir", nameArabic: "المدثر", nameUrdu: "المدثر", meaning: "The Cloaked One", verses: 56, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 75, name: "Al-Qiyamah", nameArabic: "القيامة", nameUrdu: "القیامہ", meaning: "The Resurrection", verses: 40, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 76, name: "Al-Insan", nameArabic: "الإنسان", nameUrdu: "الانسان", meaning: "The Human", verses: 31, para: 29, revelation: "Madani", hasBismillah: true },
  { number: 77, name: "Al-Mursalat", nameArabic: "المرسلات", nameUrdu: "المرسلات", meaning: "The Emissaries", verses: 50, para: 29, revelation: "Makki", hasBismillah: true },
  { number: 78, name: "An-Naba", nameArabic: "النبأ", nameUrdu: "النبا", meaning: "The Tidings", verses: 40, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 79, name: "An-Nazi'at", nameArabic: "النازعات", nameUrdu: "النازعات", meaning: "Those who drag forth", verses: 46, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 80, name: "Abasa", nameArabic: "عبس", nameUrdu: "عبس", meaning: "He Frowned", verses: 42, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 81, name: "At-Takwir", nameArabic: "التكوير", nameUrdu: "التکویر", meaning: "The Overthrowing", verses: 29, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 82, name: "Al-Infitar", nameArabic: "الانفطار", nameUrdu: "الانفطار", meaning: "The Cleaving", verses: 19, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 83, name: "Al-Mutaffifin", nameArabic: "المطففين", nameUrdu: "المطففین", meaning: "The Defrauding", verses: 36, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 84, name: "Al-Inshiqaq", nameArabic: "الانشقاق", nameUrdu: "الانشقاق", meaning: "The Sundering", verses: 25, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 85, name: "Al-Buruj", nameArabic: "البروج", nameUrdu: "البروج", meaning: "The Mansions of the Stars", verses: 22, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 86, name: "At-Tariq", nameArabic: "الطارق", nameUrdu: "الطارق", meaning: "The Morning Star", verses: 17, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 87, name: "Al-A'la", nameArabic: "الأعلى", nameUrdu: "الاعلی", meaning: "The Most High", verses: 19, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 88, name: "Al-Ghashiyah", nameArabic: "الغاشية", nameUrdu: "الغاشیہ", meaning: "The Overwhelming", verses: 26, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 89, name: "Al-Fajr", nameArabic: "الفجر", nameUrdu: "الفجر", meaning: "The Dawn", verses: 30, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 90, name: "Al-Balad", nameArabic: "البلد", nameUrdu: "البلد", meaning: "The City", verses: 20, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 91, name: "Ash-Shams", nameArabic: "الشمس", nameUrdu: "الشمس", meaning: "The Sun", verses: 15, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 92, name: "Al-Layl", nameArabic: "الليل", nameUrdu: "اللیل", meaning: "The Night", verses: 21, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 93, name: "Ad-Duhaa", nameArabic: "الضحى", nameUrdu: "الضحی", meaning: "The Morning Hours", verses: 11, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 94, name: "Ash-Sharh", nameArabic: "الشرح", nameUrdu: "الانشراح", meaning: "The Relief", verses: 8, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 95, name: "At-Tin", nameArabic: "التين", nameUrdu: "التین", meaning: "The Fig", verses: 8, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 96, name: "Al-Alaq", nameArabic: "العلق", nameUrdu: "العلق", meaning: "The Clot", verses: 19, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 97, name: "Al-Qadr", nameArabic: "القدر", nameUrdu: "القدر", meaning: "The Power", verses: 5, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 98, name: "Al-Bayyinah", nameArabic: "البينة", nameUrdu: "البینہ", meaning: "The Clear Proof", verses: 8, para: 30, revelation: "Madani", hasBismillah: true },
  { number: 99, name: "Az-Zalzalah", nameArabic: "الزلزلة", nameUrdu: "الزلزلہ", meaning: "The Earthquake", verses: 8, para: 30, revelation: "Madani", hasBismillah: true },
  { number: 100, name: "Al-Adiyat", nameArabic: "العاديات", nameUrdu: "العادیات", meaning: "The Courser", verses: 11, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 101, name: "Al-Qari'ah", nameArabic: "القارعة", nameUrdu: "القارعہ", meaning: "The Calamity", verses: 11, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 102, name: "At-Takathur", nameArabic: "التكاثر", nameUrdu: "التکاثر", meaning: "The Rivalry in World Increase", verses: 8, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 103, name: "Al-Asr", nameArabic: "العصر", nameUrdu: "العصر", meaning: "The Declining Day", verses: 3, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 104, name: "Al-Humazah", nameArabic: "الهمزة", nameUrdu: "الہمزہ", meaning: "The Traducer", verses: 9, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 105, name: "Al-Fil", nameArabic: "الفيل", nameUrdu: "الفیل", meaning: "The Elephant", verses: 5, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 106, name: "Quraysh", nameArabic: "قريش", nameUrdu: "قریش", meaning: "Quraysh", verses: 4, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 107, name: "Al-Ma'un", nameArabic: "الماعون", nameUrdu: "الماعون", meaning: "The Small Kindnesses", verses: 7, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 108, name: "Al-Kawthar", nameArabic: "الكوثر", nameUrdu: "الکوثر", meaning: "The Abundance", verses: 3, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 109, name: "Al-Kafirun", nameArabic: "الكافرون", nameUrdu: "الکافرون", meaning: "The Disbelievers", verses: 6, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 110, name: "An-Nasr", nameArabic: "النصر", nameUrdu: "النصر", meaning: "The Divine Support", verses: 3, para: 30, revelation: "Madani", hasBismillah: true },
  { number: 111, name: "Al-Masad", nameArabic: "المسد", nameUrdu: "المسد", meaning: "The Palm Fiber", verses: 5, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 112, name: "Al-Ikhlas", nameArabic: "الإخلاص", nameUrdu: "الاخلاص", meaning: "The Sincerity", verses: 4, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 113, name: "Al-Falaq", nameArabic: "الفلق", nameUrdu: "الفلق", meaning: "The Daybreak", verses: 5, para: 30, revelation: "Makki", hasBismillah: true },
  { number: 114, name: "An-Nas", nameArabic: "الناس", nameUrdu: "الناس", meaning: "Mankind", verses: 6, para: 30, revelation: "Makki", hasBismillah: true },
];

export const VERSE_DATA: Record<number, Verse[]> = {
  1: [
    { number: 1, arabic: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ", urdu: "تمام تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا پالنے والا ہے", english: "All praise is for Allah—Lord of all worlds" },
    { number: 2, arabic: "ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", urdu: "بڑا مہربان، نہایت رحم والا", english: "the Most Compassionate, Most Merciful" },
    { number: 3, arabic: "مَـٰلِكِ يَوْمِ ٱلدِّينِ", urdu: "روزِ جزاء کا مالک", english: "Master of the Day of Judgment" },
    { number: 4, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", urdu: "ہم تیری ہی عبادت کرتے ہیں اور تجھ سے ہی مدد مانگتے ہیں", english: "You ˹alone˺ we worship and You ˹alone˺ we ask for help" },
    { number: 5, arabic: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", urdu: "ہمیں سیدھی راہ دکھا", english: "Guide us along the Straight Path" },
    { number: 6, arabic: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ", urdu: "ان لوگوں کی راہ جن پر تو نے انعام فرمایا", english: "the Path of those You have blessed" },
    { number: 7, arabic: "غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ", urdu: "نہ ان کی جن پر غضب ہوا اور نہ گمراہوں کی", english: "not those you are displeased with, or those who are astray" },
  ],
  97: [
    { number: 1, arabic: "إِنَّآ أَنزَلْنَـٰهُ فِى لَيْلَةِ ٱلْقَدْرِ", urdu: "بے شک ہم نے اسے شبِ قدر میں نازل کیا", english: "Indeed, We sent this ˹Quran˺ down on the Night of Glory" },
    { number: 2, arabic: "وَمَآ أَدْرَىٰكَ مَا لَيْلَةُ ٱلْقَدْرِ", urdu: "اور تمہیں کیا معلوم کہ شبِ قدر کیا ہے", english: "And what will make you realize what the Night of Glory is?" },
    { number: 3, arabic: "لَيْلَةُ ٱلْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ", urdu: "شبِ قدر ہزار مہینوں سے بہتر ہے", english: "The Night of Glory is better than a thousand months" },
    { number: 4, arabic: "تَنَزَّلُ ٱلْمَلَـٰٓئِكَةُ وَٱلرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ", urdu: "اس رات فرشتے اور روح (جبریل) اپنے رب کی اجازت سے ہر حکم لے کر اترتے ہیں", english: "That night the angels and the ˹holy˺ spirit descend, by the permission of their Lord, for every ˹decreed˺ matter" },
    { number: 5, arabic: "سَلَـٰمٌ هِىَ حَتَّىٰ مَطْلَعِ ٱلْفَجْرِ", urdu: "وہ رات طلوعِ فجر تک سلامتی ہے", english: "It is all peace until the break of dawn" },
  ],
  99: [
    { number: 1, arabic: "إِذَا زُلْزِلَتِ ٱلْأَرْضُ زِلْزَالَهَا", urdu: "جب زمین اپنی پوری جھٹکی سے ہلا دی جائے گی", english: "When the earth is shaken with its ˹ultimate˺ quaking" },
    { number: 2, arabic: "وَأَخْرَجَتِ ٱلْأَرْضُ أَثْقَالَهَا", urdu: "اور زمین اپنے بوجھ باہر نکال دے گی", english: "and the earth throws out its burdens" },
    { number: 3, arabic: "وَقَالَ ٱلْإِنسَـٰنُ مَا لَهَا", urdu: "اور انسان کہے گا: اسے کیا ہو گیا؟", english: "and humanity cries, 'What is wrong with it?'" },
    { number: 4, arabic: "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا", urdu: "اس دن وہ اپنی خبریں بیان کرے گی", english: "On that Day the earth will report all its news" },
    { number: 5, arabic: "بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا", urdu: "کیونکہ تیرے رب نے اسے حکم دیا ہوگا", english: "because your Lord has inspired it ˹to do so˺" },
    { number: 6, arabic: "يَوْمَئِذٍ يَصْدُرُ ٱلنَّاسُ أَشْتَاتًا لِّيُرَوْا۟ أَعْمَـٰلَهُمْ", urdu: "اس دن لوگ گروہوں میں الگ الگ نکلیں گے تاکہ انہیں ان کے اعمال دکھائے جائیں", english: "On that Day people will proceed in separate groups to be shown ˹the consequences of˺ their deeds" },
    { number: 7, arabic: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُۥ", urdu: "تو جس نے ذرہ برابر بھلائی کی ہوگی وہ اسے دیکھ لے گا", english: "Whoever does an atom's weight of good will see it" },
    { number: 8, arabic: "وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُۥ", urdu: "اور جس نے ذرہ برابر برائی کی ہوگی وہ اسے دیکھ لے گا", english: "And whoever does an atom's weight of evil will see it" },
  ],
  103: [
    { number: 1, arabic: "وَٱلْعَصْرِ", urdu: "زمانے کی قسم", english: "By the ˹passage of˺ time!" },
    { number: 2, arabic: "إِنَّ ٱلْإِنسَـٰنَ لَفِى خُسْرٍ", urdu: "بے شک انسان گھاٹے میں ہے", english: "Surely humanity is in ˹great˺ loss" },
    { number: 3, arabic: "إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ", urdu: "سوائے ان لوگوں کے جو ایمان لائے اور نیک عمل کیے اور ایک دوسرے کو حق کی نصیحت کی اور صبر کی نصیحت کی", english: "except those who have faith, do good, and urge each other to the truth, and urge each other to perseverance" },
  ],
  108: [
    { number: 1, arabic: "إِنَّآ أَعْطَيْنَـٰكَ ٱلْكَوْثَرَ", urdu: "بے شک ہم نے آپ کو کوثر عطا کی", english: "Indeed, We have granted you ˹O Prophet˺ abundant goodness" },
    { number: 2, arabic: "فَصَلِّ لِرَبِّكَ وَٱنْحَرْ", urdu: "سو آپ اپنے رب کے لیے نماز پڑھیں اور قربانی کریں", english: "So pray and sacrifice to your Lord ˹alone˺" },
    { number: 3, arabic: "إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ", urdu: "بے شک آپ کا دشمن ہی بے نسل ہے", english: "Only the one who hates you is truly cut off ˹from any goodness˺" },
  ],
  109: [
    { number: 1, arabic: "قُلْ يَـٰٓأَيُّهَا ٱلْكَـٰفِرُونَ", urdu: "کہو: اے کافرو!", english: "Say: O you disbelievers!" },
    { number: 2, arabic: "لَآ أَعْبُدُ مَا تَعْبُدُونَ", urdu: "میں ان کی عبادت نہیں کرتا جن کی تم عبادت کرتے ہو", english: "I do not worship what you worship" },
    { number: 3, arabic: "وَلَآ أَنتُمْ عَـٰبِدُونَ مَآ أَعْبُدُ", urdu: "اور نہ تم اس کی عبادت کرتے ہو جس کی میں عبادت کرتا ہوں", english: "nor do you worship what I worship" },
    { number: 4, arabic: "وَلَآ أَنَا۠ عَابِدٌ مَّا عَبَدتُّمْ", urdu: "اور نہ میں نے کبھی ان کی عبادت کی جن کی تم نے عبادت کی", english: "I will never worship what you worship" },
    { number: 5, arabic: "وَلَآ أَنتُمْ عَـٰبِدُونَ مَآ أَعْبُدُ", urdu: "اور نہ تم اس کی عبادت کرتے ہو جس کی میں عبادت کرتا ہوں", english: "nor will you ever worship what I worship" },
    { number: 6, arabic: "لَكُمْ دِينُكُمْ وَلِىَ دِينِ", urdu: "تمہارا دین تمہارے لیے اور میرا دین میرے لیے", english: "You have your way, and I have my Way" },
  ],
  110: [
    { number: 1, arabic: "إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ", urdu: "جب اللہ کی مدد اور فتح آ جائے", english: "When Allah's ˹ultimate˺ help comes and the victory ˹over Mecca is achieved˺" },
    { number: 2, arabic: "وَرَأَيْتَ ٱلنَّاسَ يَدْخُلُونَ فِى دِينِ ٱللَّهِ أَفْوَاجًا", urdu: "اور تم لوگوں کو اللہ کے دین میں فوج در فوج داخل ہوتے دیکھو", english: "and you ˹O Prophet˺ see the people embracing Allah's Way in crowds" },
    { number: 3, arabic: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَٱسْتَغْفِرْهُ ۚ إِنَّهُۥ كَانَ تَوَّابًۢا", urdu: "تو اپنے رب کی تعریف کے ساتھ تسبیح کرو اور اس سے مغفرت مانگو، بے شک وہ بڑا توبہ قبول کرنے والا ہے", english: "then glorify the praises of your Lord and seek His forgiveness, for He is truly the Accepter of Repentance" },
  ],
  111: [
    { number: 1, arabic: "تَبَّتْ يَدَآ أَبِى لَهَبٍ وَتَبَّ", urdu: "ابو لہب کے دونوں ہاتھ ٹوٹ جائیں اور وہ ہلاک ہو جائے", english: "May the hands of Abu Lahab perish, and he ˹himself˺ perish!" },
    { number: 2, arabic: "مَآ أَغْنَىٰ عَنْهُ مَالُهُۥ وَمَا كَسَبَ", urdu: "اس کے مال اور جو کچھ اس نے کمایا اس نے اسے کوئی فائدہ نہ دیا", english: "Neither his wealth nor ˹worldly˺ gains will save him" },
    { number: 3, arabic: "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ", urdu: "وہ عنقریب شعلوں والی آگ میں داخل ہوگا", english: "He will burn in a flaming Fire" },
    { number: 4, arabic: "وَٱمْرَأَتُهُۥ حَمَّالَةَ ٱلْحَطَبِ", urdu: "اور اس کی بیوی بھی جو لکڑیاں اٹھانے والی ہے", english: "and ˹so will˺ his wife, the carrier of ˹thorny˺ firewood" },
    { number: 5, arabic: "فِى جِيدِهَا حَبْلٌ مِّن مَّسَدٍ", urdu: "اس کی گردن میں کھجور کی چھال کی رسی ہوگی", english: "around her neck will be a rope of palm-fibre" },
  ],
  112: [
    { number: 1, arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", urdu: "کہو: وہ اللہ ایک ہے", english: "Say: He is Allah, the One and Only" },
    { number: 2, arabic: "ٱللَّهُ ٱلصَّمَدُ", urdu: "اللہ بے نیاز ہے", english: "Allah—the Sustainer ˹needed by all˺" },
    { number: 3, arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", urdu: "نہ اس نے کسی کو جنا اور نہ وہ جنا گیا", english: "He has never had offspring, nor was He born" },
    { number: 4, arabic: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ", urdu: "اور اس کا کوئی ہمسر نہیں", english: "And there is none comparable to Him" },
  ],
  113: [
    { number: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", urdu: "کہو: میں پناہ مانگتا ہوں صبح کے رب کی", english: "Say: I seek refuge in the Lord of the daybreak" },
    { number: 2, arabic: "مِن شَرِّ مَا خَلَقَ", urdu: "ہر اس چیز کے شر سے جو اس نے پیدا کی", english: "from the evil of whatever He has created" },
    { number: 3, arabic: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", urdu: "اور رات کی تاریکی کے شر سے جب وہ چھا جائے", english: "and from the evil of the night when it grows dark" },
    { number: 4, arabic: "وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ فِى ٱلْعُقَدِ", urdu: "اور گانٹھوں میں پھونکنے والیوں کے شر سے", english: "and from the evil of those ˹witches˺ who blow on knots" },
    { number: 5, arabic: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ", urdu: "اور حسد کرنے والے کے شر سے جب وہ حسد کرے", english: "and from the evil of an envier when they envy" },
  ],
  114: [
    { number: 1, arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", urdu: "کہو: میں پناہ مانگتا ہوں لوگوں کے رب کی", english: "Say: I seek refuge in the Lord of humankind" },
    { number: 2, arabic: "مَلِكِ ٱلنَّاسِ", urdu: "لوگوں کے بادشاہ کی", english: "the Master of humankind" },
    { number: 3, arabic: "إِلَـٰهِ ٱلنَّاسِ", urdu: "لوگوں کے معبود کی", english: "the God of humankind" },
    { number: 4, arabic: "مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ", urdu: "وسوسہ ڈالنے والے پیچھے ہٹنے والے کے شر سے", english: "from the evil of the lurking whisperer" },
    { number: 5, arabic: "ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ", urdu: "جو لوگوں کے سینوں میں وسوسہ ڈالتا ہے", english: "who whispers into the hearts of humankind" },
    { number: 6, arabic: "مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ", urdu: "جنوں میں سے بھی اور انسانوں میں سے بھی", english: "from among jinn and humankind" },
  ],
  107: [
    { number: 1, arabic: "أَرَءَيْتَ ٱلَّذِى يُكَذِّبُ بِٱلدِّينِ", urdu: "کیا تم نے اسے دیکھا جو دینِ جزاء کو جھٹلاتا ہے؟", english: "Have you seen the one who denies the ˹final˺ Judgment?" },
    { number: 2, arabic: "فَذَٰلِكَ ٱلَّذِى يَدُعُّ ٱلْيَتِيمَ", urdu: "وہ وہی ہے جو یتیم کو دھکے دیتا ہے", english: "That is the one who repulses the orphan" },
    { number: 3, arabic: "وَلَا يَحُضُّ عَلَىٰ طَعَامِ ٱلْمِسْكِينِ", urdu: "اور مسکین کو کھانا دینے کی ترغیب نہیں دیتا", english: "and does not encourage the feeding of the poor" },
    { number: 4, arabic: "فَوَيْلٌ لِّلْمُصَلِّينَ", urdu: "پس ہلاکت ہو ان نمازیوں کے لیے", english: "So woe to those ˹negligent˺ who pray" },
    { number: 5, arabic: "ٱلَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ", urdu: "جو اپنی نماز سے غافل ہیں", english: "˹yet˺ are unmindful of their prayers" },
    { number: 6, arabic: "ٱلَّذِينَ هُمْ يُرَآءُونَ", urdu: "جو دکھاوا کرتے ہیں", english: "those who ˹only˺ want to be seen" },
    { number: 7, arabic: "وَيَمْنَعُونَ ٱلْمَاعُونَ", urdu: "اور معمولی چیزیں دینے سے روکتے ہیں", english: "and refuse to give ˹even the simplest˺ aid" },
  ],
  106: [
    { number: 1, arabic: "لِإِيلَـٰفِ قُرَيْشٍ", urdu: "قریش کی مانوسیت کے لیے", english: "˹At least˺ for ˹the favour of˺ making Quraysh habitually secure" },
    { number: 2, arabic: "إِۦلَـٰفِهِمْ رِحْلَةَ ٱلشِّتَآءِ وَٱلصَّيْفِ", urdu: "انہیں جاڑے اور گرمی کے سفر سے مانوس کرنے کے لیے", english: "˹making them˺ secure in their trading caravans in winter and summer" },
    { number: 3, arabic: "فَلْيَعْبُدُوا۟ رَبَّ هَـٰذَا ٱلْبَيْتِ", urdu: "انہیں چاہیے کہ اس گھر کے رب کی عبادت کریں", english: "let them worship the Lord of this ˹Sacred˺ House" },
    { number: 4, arabic: "ٱلَّذِىٓ أَطْعَمَهُم مِّن جُوعٍ وَءَامَنَهُم مِّنْ خَوْفٍۭ", urdu: "جس نے انہیں بھوک سے بچایا کر کھانا دیا اور خوف سے نجات دے کر امن دیا", english: "Who has fed them against hunger and made them secure against fear" },
  ],
  105: [
    { number: 1, arabic: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَـٰبِ ٱلْفِيلِ", urdu: "کیا تم نے نہیں دیکھا تیرے رب نے ہاتھی والوں کے ساتھ کیا کیا؟", english: "Have you not seen ˹O Prophet˺ how your Lord dealt with the Army of the Elephant?" },
    { number: 2, arabic: "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِى تَضْلِيلٍ", urdu: "کیا اس نے ان کی چال کو ناکام نہیں بنا دیا؟", english: "Did He not frustrate their scheme?" },
    { number: 3, arabic: "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ", urdu: "اور ان پر جھنڈ کے جھنڈ پرندے بھیجے", english: "He sent against them flocks of birds" },
    { number: 4, arabic: "تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ", urdu: "جو ان پر سنگِ گل کے پتھر پھینکتے تھے", english: "pelting them with stones of baked clay" },
    { number: 5, arabic: "فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍۭ", urdu: "تو اللہ نے انہیں کھائے ہوئے بھوسے کی طرح کر دیا", english: "leaving them like chewed-up straw" },
  ],
  104: [
    { number: 1, arabic: "وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ", urdu: "ہلاکت ہے ہر اس شخص کے لیے جو طعنے دیتا ہے عیب لگاتا ہے", english: "Woe to every backbiter, slanderer" },
    { number: 2, arabic: "ٱلَّذِى جَمَعَ مَالًا وَعَدَّدَهُۥ", urdu: "جس نے مال جمع کیا اور اسے گنتا رہا", english: "who amasses wealth ˹greedily˺ and counts it ˹repeatedly˺" },
    { number: 3, arabic: "يَحْسَبُ أَنَّ مَالَهُۥٓ أَخْلَدَهُۥ", urdu: "وہ سمجھتا ہے کہ اس کا مال اسے ہمیشہ کی زندگی دے گا", english: "thinking that his wealth will make him immortal" },
    { number: 4, arabic: "كَلَّا ۖ لَيُنۢبَذَنَّ فِى ٱلْحُطَمَةِ", urdu: "ہرگز نہیں، وہ ضرور کچل دینے والی جگہ میں پھینکا جائے گا", english: "But no! He will certainly be thrown into the Crusher" },
    { number: 5, arabic: "وَمَآ أَدْرَىٰكَ مَا ٱلْحُطَمَةُ", urdu: "اور تمہیں کیا معلوم کہ کچل دینے والی جگہ کیا ہے؟", english: "And what will make you realize what the Crusher is?" },
    { number: 6, arabic: "نَارُ ٱللَّهِ ٱلْمُوقَدَةُ", urdu: "وہ اللہ کی بھڑکائی ہوئی آگ ہے", english: "It is Allah's kindled Fire" },
    { number: 7, arabic: "ٱلَّتِى تَطَّلِعُ عَلَى ٱلْأَفْـِٔدَةِ", urdu: "جو دلوں تک پہنچتی ہے", english: "which rages over the hearts" },
    { number: 8, arabic: "إِنَّهَا عَلَيْهِم مُّؤْصَدَةٌ", urdu: "بے شک وہ ان پر بند کر دی جائے گی", english: "Surely it will be sealed over them" },
    { number: 9, arabic: "فِى عَمَدٍ مُّمَدَّدَةٍ", urdu: "لمبے لمبے ستونوں میں", english: "in ˹towering˺ columns" },
  ],
  102: [
    { number: 1, arabic: "أَلْهَىٰكُمُ ٱلتَّكَاثُرُ", urdu: "زیادتی کی چاہ نے تمہیں غافل کر دیا", english: "Competition for more ˹gains˺ diverts you ˹from Allah˺" },
    { number: 2, arabic: "حَتَّىٰ زُرْتُمُ ٱلْمَقَابِرَ", urdu: "یہاں تک کہ تم قبروں پر پہنچ گئے", english: "until you end up in ˹your˺ graves" },
    { number: 3, arabic: "كَلَّا سَوْفَ تَعْلَمُونَ", urdu: "ہرگز نہیں، تمہیں عنقریب معلوم ہو جائے گا", english: "But no! You will soon come to know" },
    { number: 4, arabic: "ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ", urdu: "پھر ہرگز نہیں، تمہیں ضرور معلوم ہو جائے گا", english: "Again, no! You will soon come to know" },
    { number: 5, arabic: "كَلَّا لَوْ تَعْلَمُونَ عِلْمَ ٱلْيَقِينِ", urdu: "ہرگز نہیں، اگر تم یقینی علم کے ساتھ جانتے", english: "Indeed, if you ˹only˺ knew with ˹such˺ certainty ˹of faith˺" },
    { number: 6, arabic: "لَتَرَوُنَّ ٱلْجَحِيمَ", urdu: "تو ضرور جہنم کو دیکھتے", english: "you would certainly see the Hellfire" },
    { number: 7, arabic: "ثُمَّ لَتَرَوُنَّهَا عَيْنَ ٱلْيَقِينِ", urdu: "پھر تم اسے یقین کی آنکھ سے دیکھتے", english: "then you will certainly see it with the eye of certainty" },
    { number: 8, arabic: "ثُمَّ لَتُسْـَٔلُنَّ يَوْمَئِذٍ عَنِ ٱلنَّعِيمِ", urdu: "پھر اس دن تم سے نعمتوں کے بارے میں ضرور پوچھا جائے گا", english: "Then, on that Day, you will definitely be questioned about ˹your worldly˺ pleasures" },
  ],
  101: [
    { number: 1, arabic: "ٱلْقَارِعَةُ", urdu: "وہ کھٹکھٹانے والی", english: "The Striking Disaster!" },
    { number: 2, arabic: "مَا ٱلْقَارِعَةُ", urdu: "کھٹکھٹانے والی کیا ہے؟", english: "What is the Striking Disaster?" },
    { number: 3, arabic: "وَمَآ أَدْرَىٰكَ مَا ٱلْقَارِعَةُ", urdu: "اور تمہیں کیا معلوم کہ کھٹکھٹانے والی کیا ہے؟", english: "And what will make you realize what the Striking Disaster is?" },
    { number: 4, arabic: "يَوْمَ يَكُونُ ٱلنَّاسُ كَٱلْفَرَاشِ ٱلْمَبْثُوثِ", urdu: "جس دن لوگ بکھرے ہوئے پتنگوں کی طرح ہوں گے", english: "˹It will occur˺ on the Day people will be like scattered moths" },
    { number: 5, arabic: "وَتَكُونُ ٱلْجِبَالُ كَٱلْعِهْنِ ٱلْمَنفُوشِ", urdu: "اور پہاڑ دھنکی ہوئی اون کی طرح ہوں گے", english: "and the mountains will be like ˹tufts of˺ carded wool" },
    { number: 6, arabic: "فَأَمَّا مَن ثَقُلَتْ مَوَٰزِينُهُۥ", urdu: "تو جس کا پلہ بھاری ہوگا", english: "As for those whose scales are heavy ˹with good deeds˺" },
    { number: 7, arabic: "فَهُوَ فِى عِيشَةٍ رَّاضِيَةٍ", urdu: "وہ خوشحال زندگی میں ہوگا", english: "they will be in a life of bliss" },
    { number: 8, arabic: "وَأَمَّا مَنْ خَفَّتْ مَوَٰزِينُهُۥ", urdu: "اور جس کا پلہ ہلکا ہوگا", english: "But as for those whose scales are light" },
    { number: 9, arabic: "فَأُمُّهُۥ هَاوِيَةٌ", urdu: "تو اس کا ٹھکانہ ہاویہ ہے", english: "their home will be the abyss" },
    { number: 10, arabic: "وَمَآ أَدْرَىٰكَ مَا هِيَهْ", urdu: "اور تمہیں کیا معلوم کہ وہ کیا ہے؟", english: "And what will make you realize what that is?" },
    { number: 11, arabic: "نَارٌ حَامِيَةٌۢ", urdu: "وہ دہکتی ہوئی آگ ہے", english: "A scorching Fire" },
  ],
  100: [
    { number: 1, arabic: "وَٱلْعَـٰدِيَـٰتِ ضَبْحًا", urdu: "تیز دوڑنے والے ہانپتے گھوڑوں کی قسم", english: "By the galloping, panting horses" },
    { number: 2, arabic: "فَٱلْمُورِيَـٰتِ قَدْحًا", urdu: "پھر پتھروں پر چنگاریاں اڑانے والوں کی", english: "striking sparks of fire" },
    { number: 3, arabic: "فَٱلْمُغِيرَٰتِ صُبْحًا", urdu: "پھر صبح کو یکایک حملہ کرنے والوں کی", english: "and launching raids at dawn" },
    { number: 4, arabic: "فَأَثَرْنَ بِهِۦ نَقْعًا", urdu: "پس اس حملے میں گرد اڑاتے ہیں", english: "raising a cloud of dust" },
    { number: 5, arabic: "فَوَسَطْنَ بِهِۦ جَمْعًا", urdu: "پھر اس (گرد) کے ذریعے لشکر کے درمیان گھس جاتے ہیں", english: "and penetrating into the midst of the enemy" },
    { number: 6, arabic: "إِنَّ ٱلْإِنسَـٰنَ لِرَبِّهِۦ لَكَنُودٌ", urdu: "بے شک انسان اپنے رب کا بڑا ناشکرا ہے", english: "Surely humanity is ungrateful to their Lord" },
    { number: 7, arabic: "وَإِنَّهُۥ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ", urdu: "اور وہ خود اس پر گواہ ہے", english: "and they are ˹themselves˺ a witness to this" },
    { number: 8, arabic: "وَإِنَّهُۥ لِحُبِّ ٱلْخَيْرِ لَشَدِيدٌ", urdu: "اور وہ مال کی محبت میں بڑا سخت ہے", english: "and they are truly extreme in their love of ˹worldly˺ gains" },
    { number: 9, arabic: "أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِى ٱلْقُبُورِ", urdu: "تو کیا وہ نہیں جانتا جب قبروں میں جو ہے اسے نکالا جائے گا", english: "Do they not know that when the contents of the graves are brought out" },
    { number: 10, arabic: "وَحُصِّلَ مَا فِى ٱلصُّدُورِ", urdu: "اور دلوں میں جو ہے ظاہر کر دیا جائے گا", english: "and the secrets of the hearts are laid bare" },
    { number: 11, arabic: "إِنَّ رَبَّهُم بِهِمْ يَوْمَئِذٍ لَّخَبِيرٌ", urdu: "بے شک ان کا رب اس دن ان سے خوب باخبر ہے", english: "˹they will find that˺ their Lord is truly All-Aware of them on that Day" },
  ],
};

export function getAudioUrl(surahNumber: number, verseNumber: number): string {
  const surah = String(surahNumber).padStart(3, "0");
  const verse = String(verseNumber).padStart(3, "0");
  return `https://everyayah.com/data/Alafasy_128kbps/${surah}${verse}.mp3`;
}

export function getSurahVerses(surahNumber: number): Verse[] {
  if (VERSE_DATA[surahNumber]) {
    return VERSE_DATA[surahNumber];
  }
  const surah = SURAHS_META.find(s => s.number === surahNumber);
  if (!surah) return [];
  return Array.from({ length: surah.verses }, (_, i) => ({
    number: i + 1,
    arabic: `﴿ آیت ${i + 1} ﴾`,
    urdu: `آیت نمبر ${i + 1} - مکمل متن جلد آ رہا ہے`,
    english: `Verse ${i + 1} - Full text coming soon`,
  }));
}
