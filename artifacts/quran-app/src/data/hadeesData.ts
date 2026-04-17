export interface Hadees {
  id: number;
  arabic: string;
  urdu: string;
  english: string;
  narrator: string;
  source: string;
  topic: string;
}

export const HADEES: Hadees[] = [
  {
    id: 1,
    arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
    urdu: "اعمال کا دارومدار نیتوں پر ہے",
    english: "Actions are (judged) by intentions.",
    narrator: "حضرت عمر بن خطاب رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "نیت"
  },
  {
    id: 2,
    arabic: "الدِّينُ النَّصِيحَةُ",
    urdu: "دین خیرخواہی کا نام ہے",
    english: "Religion is sincere advice (nasihah).",
    narrator: "حضرت تمیم داری رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "دین"
  },
  {
    id: 3,
    arabic: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    urdu: "تم میں سے کوئی اس وقت تک مومن نہیں ہو سکتا جب تک اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے",
    english: "None of you truly believes until he loves for his brother what he loves for himself.",
    narrator: "حضرت انس بن مالک رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "ایمان و محبت"
  },
  {
    id: 4,
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    urdu: "جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو اسے چاہیے کہ اچھی بات کہے یا خاموش رہے",
    english: "Whoever believes in Allah and the Last Day should speak good or remain silent.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "گفتگو"
  },
  {
    id: 5,
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    urdu: "مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ ہوں",
    english: "A Muslim is one from whose tongue and hand other Muslims are safe.",
    narrator: "حضرت عبداللہ بن عمرو رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "اسلام"
  },
  {
    id: 6,
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    urdu: "تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے",
    english: "The best among you are those who learn the Quran and teach it.",
    narrator: "حضرت عثمان بن عفان رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "قرآن"
  },
  {
    id: 7,
    arabic: "طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ",
    urdu: "علم حاصل کرنا ہر مسلمان پر فرض ہے",
    english: "Seeking knowledge is an obligation upon every Muslim.",
    narrator: "حضرت انس بن مالک رضی اللہ عنہ",
    source: "سنن ابن ماجہ",
    topic: "علم"
  },
  {
    id: 8,
    arabic: "الصِّدْقُ يَهْدِي إِلَى الْبِرِّ وَالْبِرُّ يَهْدِي إِلَى الْجَنَّةِ",
    urdu: "سچائی نیکی کی طرف لے جاتی ہے اور نیکی جنت کی طرف لے جاتی ہے",
    english: "Truthfulness leads to righteousness and righteousness leads to Paradise.",
    narrator: "حضرت عبداللہ بن مسعود رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "سچائی"
  },
  {
    id: 9,
    arabic: "مَنْ لاَ يَرْحَمُ لاَ يُرْحَمُ",
    urdu: "جو رحم نہیں کرتا اس پر رحم نہیں کیا جاتا",
    english: "He who does not show mercy will not be shown mercy.",
    narrator: "حضرت جریر بن عبداللہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "رحم"
  },
  {
    id: 10,
    arabic: "الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى",
    urdu: "اوپر والا ہاتھ (دینے والا) نیچے والے ہاتھ (لینے والے) سے بہتر ہے",
    english: "The upper hand is better than the lower hand (giving is better than receiving).",
    narrator: "حضرت عبداللہ بن عمر رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "صدقہ"
  },
  {
    id: 11,
    arabic: "الْجَنَّةُ تَحْتَ أَقْدَامِ الأُمَّهَاتِ",
    urdu: "جنت ماؤں کے قدموں تلے ہے",
    english: "Paradise lies at the feet of mothers.",
    narrator: "حضرت انس بن مالک رضی اللہ عنہ",
    source: "سنن نسائی",
    topic: "والدین"
  },
  {
    id: 12,
    arabic: "مَنْ صَمَتَ نَجَا",
    urdu: "جو خاموش رہا نجات پا گیا",
    english: "Whoever remains silent is saved.",
    narrator: "حضرت عبداللہ بن عمر رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "خاموشی"
  },
  {
    id: 13,
    arabic: "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ",
    urdu: "جہاں کہیں بھی ہو اللہ سے ڈرتا رہ",
    english: "Fear Allah wherever you are.",
    narrator: "حضرت ابوذر رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "تقوی"
  },
  {
    id: 14,
    arabic: "إِنَّ اللَّهَ كَرِيمٌ يُحِبُّ الْكَرَمَ",
    urdu: "بے شک اللہ سخی ہے اور سخاوت کو پسند کرتا ہے",
    english: "Indeed Allah is generous and loves generosity.",
    narrator: "حضرت سعد بن ابی وقاص رضی اللہ عنہ",
    source: "المعجم الاوسط",
    topic: "سخاوت"
  },
  {
    id: 15,
    arabic: "خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ",
    urdu: "لوگوں میں سب سے بہتر وہ ہے جو لوگوں کو سب سے زیادہ فائدہ پہنچائے",
    english: "The best of people are those most beneficial to others.",
    narrator: "حضرت جابر بن عبداللہ رضی اللہ عنہ",
    source: "المعجم الاوسط",
    topic: "خدمتِ خلق"
  },
  {
    id: 16,
    arabic: "إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
    urdu: "اللہ تعالیٰ تمہاری صورتوں اور مالوں کو نہیں دیکھتا بلکہ تمہارے دلوں اور اعمال کو دیکھتا ہے",
    english: "Allah does not look at your appearances and your wealth, but He looks at your hearts and your deeds.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "نیت و عمل"
  },
  {
    id: 17,
    arabic: "أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ",
    urdu: "اللہ کو وہ عمل سب سے پیارا ہے جو ہمیشہ ہو، چاہے تھوڑا ہی ہو",
    english: "The most beloved deeds to Allah are the most regular, even if they are few.",
    narrator: "حضرت عائشہ رضی اللہ عنہا",
    source: "صحیح بخاری",
    topic: "عمل"
  },
  {
    id: 18,
    arabic: "التَّوْبَةُ تَجُبُّ مَا قَبْلَهَا",
    urdu: "توبہ اپنے پہلے کے گناہوں کو مٹا دیتی ہے",
    english: "Repentance erases all that comes before it.",
    narrator: "حضرت عمرو بن العاص رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "توبہ"
  },
  {
    id: 19,
    arabic: "بَلِّغُوا عَنِّي وَلَوْ آيَةً",
    urdu: "میری طرف سے (بات) پہنچاؤ، چاہے ایک آیت ہی ہو",
    english: "Convey from me even if it is one verse.",
    narrator: "حضرت عبداللہ بن عمرو رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "تبلیغ"
  },
  {
    id: 20,
    arabic: "الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا",
    urdu: "مومن مومن کے لیے دیوار کی طرح ہے جس کا ایک حصہ دوسرے کو مضبوط رکھتا ہے",
    english: "A believer to another believer is like a building, each part strengthening the other.",
    narrator: "حضرت ابوموسی اشعری رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "بھائی چارہ"
  },
  {
    id: 21,
    arabic: "إِنَّ مِنْ أَكْبَرِ الْكَبَائِرِ أَنْ يَلْعَنَ الرَّجُلُ وَالِدَيْهِ",
    urdu: "سب سے بڑے گناہوں میں سے یہ ہے کہ آدمی اپنے والدین کو لعنت کرے",
    english: "Among the greatest of sins is for a man to curse his own parents.",
    narrator: "حضرت عبداللہ بن عمرو رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "والدین"
  },
  {
    id: 22,
    arabic: "لاَ تَغْضَبْ",
    urdu: "غصہ مت کرو",
    english: "Do not get angry.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "غصہ"
  },
  {
    id: 23,
    arabic: "أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ شَهْرُ اللَّهِ الْمُحَرَّمُ",
    urdu: "رمضان کے بعد سب سے افضل روزہ اللہ کے مہینے محرم کا ہے",
    english: "The best fasting after Ramadan is the month of Allah, Muharram.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "روزہ"
  },
  {
    id: 24,
    arabic: "مَنْ أَصْبَحَ مِنْكُمْ آمِناً فِي سِرْبِهِ مُعَافىً فِي جَسَدِهِ عِنْدَهُ قُوتُ يَوْمِهِ فَكَأَنَّمَا حِيزَتْ لَهُ الدُّنْيَا",
    urdu: "جو صبح کرے اس طرح کہ اس کے گھر میں امن ہو، اس کا بدن تندرست ہو، اس کے پاس اس دن کا کھانا ہو تو گویا سارا جہاں اس کے قبضے میں آ گیا",
    english: "Whoever wakes up secure in his household, healthy in his body, and has his day's food, it is as if the whole world has been granted to him.",
    narrator: "حضرت سلمہ بن عبید اللہ رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "شکر"
  },
  {
    id: 25,
    arabic: "الدُّعَاءُ هُوَ الْعِبَادَةُ",
    urdu: "دعا ہی عبادت ہے",
    english: "Supplication (du'a) is worship.",
    narrator: "حضرت نعمان بن بشیر رضی اللہ عنہ",
    source: "سنن ابوداود",
    topic: "دعا"
  },
  {
    id: 26,
    arabic: "أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ",
    urdu: "بندہ اپنے رب کے سب سے زیادہ قریب اس وقت ہوتا ہے جب سجدے میں ہو",
    english: "The closest a servant comes to his Lord is when he is in prostration (sujud).",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "نماز"
  },
  {
    id: 27,
    arabic: "إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلاً أَنْ يُتْقِنَهُ",
    urdu: "اللہ تعالیٰ پسند کرتا ہے کہ جب تم میں سے کوئی کام کرے تو اسے پوری مہارت سے کرے",
    english: "Allah loves that when one of you does a task, he does it with excellence.",
    narrator: "حضرت عائشہ رضی اللہ عنہا",
    source: "المعجم الاوسط",
    topic: "محنت"
  },
  {
    id: 28,
    arabic: "صِلِ مَنْ قَطَعَكَ وَأَعْطِ مَنْ حَرَمَكَ وَاعْفُ عَمَّنْ ظَلَمَكَ",
    urdu: "جو تجھ سے قطع تعلق کرے اس سے تعلق رکھ، جو تجھے محروم کرے اسے دے، اور جو تجھ پر ظلم کرے اسے معاف کر",
    english: "Maintain ties with those who cut you off, give to those who deprive you, and forgive those who oppress you.",
    narrator: "حضرت عقبہ بن عامر رضی اللہ عنہ",
    source: "مسند احمد",
    topic: "صبر و معافی"
  },
  {
    id: 29,
    arabic: "مَنْ كَظَمَ غَيْظاً وَهُوَ قَادِرٌ عَلَى أَنْ يُنْفِذَهُ دَعَاهُ اللَّهُ عَلَى رُءُوسِ الْخَلاَئِقِ يَوْمَ الْقِيَامَةِ",
    urdu: "جو شخص غصہ پینے کی طاقت رکھتے ہوئے بھی غصہ پی لے، اللہ تعالیٰ قیامت کے دن تمام مخلوق کے سامنے اسے بلائے گا",
    english: "Whoever suppresses his anger while having the ability to act upon it, Allah will call him before all of creation on the Day of Judgment.",
    narrator: "حضرت معاذ بن انس رضی اللہ عنہ",
    source: "سنن ابوداود",
    topic: "غصہ"
  },
  {
    id: 30,
    arabic: "الْمُسْلِمُ أَخُو الْمُسْلِمِ لاَ يَظْلِمُهُ وَلاَ يُسْلِمُهُ",
    urdu: "مسلمان مسلمان کا بھائی ہے، نہ اس پر ظلم کرتا ہے نہ اسے بے یارومددگار چھوڑتا ہے",
    english: "A Muslim is the brother of a Muslim: he does not wrong him nor does he abandon him.",
    narrator: "حضرت عبداللہ بن عمر رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "بھائی چارہ"
  },
  {
    id: 31,
    arabic: "إِيَّاكُمْ وَالظَّنَّ فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ",
    urdu: "بدگمانی سے بچو کیونکہ بدگمانی سب سے بڑا جھوٹ ہے",
    english: "Beware of suspicion, for suspicion is the greatest lie.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "بدگمانی"
  },
  {
    id: 32,
    arabic: "الْبَرَكَةُ مَعَ أَكَابِرِكُمْ",
    urdu: "برکت تمہارے بڑوں کے ساتھ ہے",
    english: "Blessings are with your elders.",
    narrator: "حضرت عبداللہ بن عباس رضی اللہ عنہ",
    source: "المعجم الكبير",
    topic: "بزرگوں کا احترام"
  },
  {
    id: 33,
    arabic: "أَكْمَلُ الْمُؤْمِنِينَ إِيمَاناً أَحْسَنُهُمْ خُلُقاً",
    urdu: "ایمان کے اعتبار سے کامل مومن وہ ہے جو اخلاق میں سب سے اچھا ہو",
    english: "The most complete believer in faith is the one with the best character.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "اخلاق"
  },
  {
    id: 34,
    arabic: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    urdu: "پہلوان وہ نہیں جو دوسرے کو پچھاڑ دے، بلکہ اصل پہلوان وہ ہے جو غصے کے وقت اپنے آپ کو قابو میں رکھے",
    english: "The strong person is not the one who can overpower others; rather, it is the one who controls himself when angry.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "غصہ"
  },
  {
    id: 35,
    arabic: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ",
    urdu: "اپنے بھائی کے چہرے پر مسکرانا بھی صدقہ ہے",
    english: "Your smile in the face of your brother is charity.",
    narrator: "حضرت جریر بن عبداللہ رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "صدقہ"
  },
  {
    id: 36,
    arabic: "مَنْ سَلَكَ طَرِيقاً يَلْتَمِسُ فِيهِ عِلْماً سَهَّلَ اللَّهُ لَهُ طَرِيقاً إِلَى الْجَنَّةِ",
    urdu: "جو کوئی علم حاصل کرنے کے لیے کسی راستے پر چلا اللہ اس کے لیے جنت کا راستہ آسان کر دیتا ہے",
    english: "Whoever follows a path seeking knowledge, Allah makes easy for him a path to Paradise.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "علم"
  },
  {
    id: 37,
    arabic: "الصَّبْرُ ضِيَاءٌ",
    urdu: "صبر روشنی ہے",
    english: "Patience is light.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "صبر"
  },
  {
    id: 38,
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ",
    urdu: "جو اللہ اور آخرت کے دن پر ایمان رکھتا ہو وہ اپنے مہمان کا اکرام کرے",
    english: "Whoever believes in Allah and the Last Day, let him honor his guest.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "مہمان نوازی"
  },
  {
    id: 39,
    arabic: "إِنَّ مِنَ الْبَيَانِ لَسِحْراً",
    urdu: "بے شک بعض بیان جادو کا اثر رکھتے ہیں",
    english: "Indeed, some eloquence is like magic.",
    narrator: "حضرت ابن عمر رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "گفتگو"
  },
  {
    id: 40,
    arabic: "اتَّقُوا الظُّلْمَ فَإِنَّ الظُّلْمَ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ",
    urdu: "ظلم سے بچو کیونکہ ظلم قیامت کے دن اندھیرا ہوگا",
    english: "Beware of injustice, for injustice will be darkness on the Day of Judgment.",
    narrator: "حضرت جابر بن عبداللہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "ظلم"
  },
  {
    id: 41,
    arabic: "كُلُّ ابْنِ آدَمَ خَطَّاءٌ وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ",
    urdu: "ہر ابنِ آدم خطاکار ہے اور خطاکاروں میں سب سے بہتر وہ ہیں جو توبہ کریں",
    english: "Every son of Adam is a sinner, and the best of sinners are those who repent.",
    narrator: "حضرت انس بن مالک رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "توبہ"
  },
  {
    id: 42,
    arabic: "إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلاَّ مِنْ ثَلاَثَةٍ مِنْ صَدَقَةٍ جَارِيَةٍ أَوْ عِلْمٍ يُنْتَفَعُ بِهِ أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    urdu: "جب انسان مر جاتا ہے تو اس کا عمل منقطع ہو جاتا ہے مگر تین چیزوں سے نہیں: صدقہ جاریہ، علم جس سے فائدہ اٹھایا جائے، نیک اولاد جو دعا کرے",
    english: "When a person dies, all his deeds end except three: ongoing charity, beneficial knowledge, and a righteous child who prays for him.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "صدقہ جاریہ"
  },
  {
    id: 43,
    arabic: "إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ",
    urdu: "اللہ نرم ہے اور نرمی کو پسند کرتا ہے",
    english: "Allah is gentle and loves gentleness.",
    narrator: "حضرت عائشہ رضی اللہ عنہا",
    source: "صحیح بخاری",
    topic: "نرمی"
  },
  {
    id: 44,
    arabic: "خَيْرُ الأَصْحَابِ عِنْدَ اللَّهِ خَيْرُهُمْ لِصَاحِبِهِ",
    urdu: "اللہ کے نزدیک بہترین ساتھی وہ ہے جو اپنے ساتھی کے ساتھ بہترین ہو",
    english: "The best of companions in the sight of Allah is the one who is best to his companion.",
    narrator: "حضرت عبداللہ بن عمرو رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "دوستی"
  },
  {
    id: 45,
    arabic: "الإِيمَانُ بِضْعٌ وَسِتُّونَ شُعْبَةً",
    urdu: "ایمان کی ساٹھ سے زیادہ شاخیں ہیں",
    english: "Faith has over sixty branches.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "ایمان"
  },
  {
    id: 46,
    arabic: "حُسْنُ الْخُلُقِ يُذِيبُ الْخَطَايَا كَمَا يُذِيبُ الْمَاءُ الْجَلِيدَ",
    urdu: "اچھا اخلاق گناہوں کو ایسے پگھلاتا ہے جیسے پانی برف کو پگھلاتا ہے",
    english: "Good character dissolves sins just as water dissolves ice.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "مسند شہاب",
    topic: "اخلاق"
  },
  {
    id: 47,
    arabic: "إِنَّ هَذَا الدِّينَ يُسْرٌ",
    urdu: "بے شک یہ دین آسانی والا ہے",
    english: "Indeed, this religion is easy.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "دین"
  },
  {
    id: 48,
    arabic: "مَا مِنْ مُسْلِمٍ يَغْرِسُ غَرْساً إِلاَّ كَانَ مَا أُكِلَ مِنْهُ لَهُ صَدَقَةً",
    urdu: "کوئی مسلمان درخت لگائے تو جو اس میں سے کھایا جائے وہ اس کے لیے صدقہ ہے",
    english: "If a Muslim plants a tree and a person or animal eats from it, it is counted as charity for him.",
    narrator: "حضرت انس بن مالک رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "ماحول"
  },
  {
    id: 49,
    arabic: "النَّظَافَةُ مِنَ الإِيمَانِ",
    urdu: "صفائی ایمان کا حصہ ہے",
    english: "Cleanliness is part of faith.",
    narrator: "حضرت ابومالک اشعری رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "صفائی"
  },
  {
    id: 50,
    arabic: "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ",
    urdu: "جو کسی مومن کی دنیا کی تکلیف دور کرے، اللہ قیامت کے دن اس کی تکلیف دور فرمائے گا",
    english: "Whoever relieves a believer of a worldly difficulty, Allah will relieve him of a difficulty on the Day of Judgment.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "خدمت"
  },
  {
    id: 51,
    arabic: "أَحَبُّ الْبِلاَدِ إِلَى اللَّهِ مَسَاجِدُهَا",
    urdu: "اللہ کو سب سے زیادہ پسندیدہ جگہیں مساجد ہیں",
    english: "The most beloved places to Allah are the mosques.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "مسجد"
  },
  {
    id: 52,
    arabic: "الصَّلاَةُ عِمَادُ الدِّينِ",
    urdu: "نماز دین کا ستون ہے",
    english: "Prayer is the pillar of religion.",
    narrator: "حضرت معاذ بن جبل رضی اللہ عنہ",
    source: "شعب الایمان",
    topic: "نماز"
  },
  {
    id: 53,
    arabic: "اذْكُرِ اللَّهَ فَإِنَّهُ عَوْنٌ لَكَ عَلَى مَا تَطْلُبُ",
    urdu: "اللہ کو یاد کرو کیونکہ وہ تمہاری مطلوبہ چیز میں تمہاری مدد کرتا ہے",
    english: "Remember Allah, for He will help you in what you seek.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "المعجم الاوسط",
    topic: "ذکر الہی"
  },
  {
    id: 54,
    arabic: "رَأْسُ الْعَقْلِ بَعْدَ الإِيمَانِ بِاللَّهِ مُدَارَاةُ النَّاسِ",
    urdu: "اللہ پر ایمان کے بعد سب سے بڑی عقل لوگوں کے ساتھ ملنساری ہے",
    english: "The pinnacle of wisdom after faith in Allah is getting along well with people.",
    narrator: "حضرت انس بن مالک رضی اللہ عنہ",
    source: "شعب الایمان",
    topic: "عقل"
  },
  {
    id: 55,
    arabic: "الْمُؤْمِنُ مِرْآةُ الْمُؤْمِنِ",
    urdu: "مومن مومن کا آئینہ ہے",
    english: "A believer is a mirror to another believer.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "سنن ابوداود",
    topic: "بھائی چارہ"
  },
  {
    id: 56,
    arabic: "مَنْ حَسُنَ إِسْلاَمُهُ حَسُنَتْ جَمِيعُ أَعْمَالِهِ",
    urdu: "جس کا اسلام اچھا ہو اس کے سارے اعمال اچھے ہو جاتے ہیں",
    english: "Whoever perfects his Islam, all his deeds become good.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح مسلم",
    topic: "اسلام"
  },
  {
    id: 57,
    arabic: "اعْمَلْ لِدُنْيَاكَ كَأَنَّكَ تَعِيشُ أَبَداً وَاعْمَلْ لآخِرَتِكَ كَأَنَّكَ تَمُوتُ غَداً",
    urdu: "دنیا کے لیے ایسے کام کرو گویا ہمیشہ جینا ہے، اور آخرت کے لیے ایسے کام کرو گویا کل مر جانا ہے",
    english: "Work for this world as if you will live forever, and work for the hereafter as if you will die tomorrow.",
    narrator: "حضرت عبداللہ بن عمر رضی اللہ عنہ",
    source: "شعب الایمان",
    topic: "دنیا و آخرت"
  },
  {
    id: 58,
    arabic: "زُرْ غِبّاً تَزْدَدْ حُبّاً",
    urdu: "وقفے وقفے سے ملو، محبت بڑھے گی",
    english: "Visit occasionally, and love will increase.",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "دوستی"
  },
  {
    id: 59,
    arabic: "مَنْ قَرَأَ حَرْفاً مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا",
    urdu: "جو کوئی اللہ کی کتاب کا ایک حرف پڑھے اسے ایک نیکی ملتی ہے اور نیکی دس گنا ہوتی ہے",
    english: "Whoever reads one letter from Allah's Book will have one good deed recorded, and one good deed is worth ten times its reward.",
    narrator: "حضرت عبداللہ بن مسعود رضی اللہ عنہ",
    source: "سنن ترمذی",
    topic: "قرآن"
  },
  {
    id: 60,
    arabic: "إِنَّ اللَّهَ وِتْرٌ يُحِبُّ الْوِتْرَ",
    urdu: "بے شک اللہ طاق ہے اور طاق کو پسند کرتا ہے",
    english: "Indeed Allah is Witr (One) and He loves witr (odd number).",
    narrator: "حضرت ابوہریرہ رضی اللہ عنہ",
    source: "صحیح بخاری",
    topic: "اللہ کی صفات"
  },
];
