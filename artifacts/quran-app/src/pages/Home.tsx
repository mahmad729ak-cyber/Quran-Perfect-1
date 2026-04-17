import { useLocation } from "wouter";
import { SURAHS_META } from "../data/quranData";

const quickLinks = [
  { label: "یٰسین", surah: 36, icon: "✨" },
  { label: "الرحمن", surah: 55, icon: "💚" },
  { label: "الملک", surah: 67, icon: "👑" },
  { label: "الواقعہ", surah: 56, icon: "⭐" },
  { label: "الکہف", surah: 18, icon: "🕌" },
  { label: "الاخلاص", surah: 112, icon: "🤲" },
];

export default function Home() {
  const [, navigate] = useLocation();
  const today = new Date();
  const hijriMonths = ["محرم", "صفر", "ربیع الاول", "ربیع الثانی", "جمادی الاولی", "جمادی الثانی", "رجب", "شعبان", "رمضان", "شوال", "ذیقعدہ", "ذی الحجہ"];
  const hijriYear = today.getFullYear() - 579;
  const currentHijri = `${hijriYear} ہجری`;

  return (
    <div className="min-h-screen pb-20" style={{ background: "linear-gradient(160deg, hsl(155 55% 38% / 0.12) 0%, hsl(40 60% 97%) 40%)" }}>
      {/* Header */}
      <div
        className="relative overflow-hidden text-white pb-8 pt-10 px-5"
        style={{ background: "linear-gradient(135deg, hsl(155 55% 30%) 0%, hsl(155 55% 22%) 100%)" }}
      >
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }} />
        <div className="relative text-center">
          <p className="text-xs tracking-widest opacity-70 mb-1 font-medium">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
          <h1 className="text-4xl font-bold arabic-text mb-1" style={{ fontFamily: "'Scheherazade New', serif" }}>
            اَلْقُرْآنُ الْكَرِيمُ
          </h1>
          <p className="text-sm opacity-75">القرآن کریم</p>
          <p className="text-xs mt-3 opacity-60">{currentHijri}</p>
        </div>
      </div>

      <div className="px-4 pt-5 space-y-5 max-w-lg mx-auto">
        {/* Main Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/surahs")}
            className="bg-card border border-border rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            <div className="text-3xl mb-2">📖</div>
            <div className="font-bold text-foreground text-sm">سورتیں</div>
            <div className="text-xs text-muted-foreground mt-0.5">114 سورتیں</div>
          </button>
          <button
            onClick={() => navigate("/paras")}
            className="bg-card border border-border rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            <div className="text-3xl mb-2">📑</div>
            <div className="font-bold text-foreground text-sm">پارے</div>
            <div className="text-xs text-muted-foreground mt-0.5">30 پارے</div>
          </button>
          <button
            onClick={() => navigate("/hadees")}
            className="bg-card border border-border rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            <div className="text-3xl mb-2">🌙</div>
            <div className="font-bold text-foreground text-sm">احادیث</div>
            <div className="text-xs text-muted-foreground mt-0.5">60 احادیث</div>
          </button>
          <button
            onClick={() => navigate("/settings")}
            className="bg-card border border-border rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            <div className="text-3xl mb-2">⚙️</div>
            <div className="font-bold text-foreground text-sm">سیٹنگ</div>
            <div className="text-xs text-muted-foreground mt-0.5">ترجمہ، تھیم</div>
          </button>
        </div>

        {/* Quick Access Surahs */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
            <span>⭐</span>
            <span>مشہور سورتیں</span>
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {quickLinks.map((link) => {
              const surah = SURAHS_META.find(s => s.number === link.surah);
              return (
                <button
                  key={link.surah}
                  onClick={() => navigate(`/surah/${link.surah}`)}
                  className="bg-card border border-border rounded-xl p-3 text-center hover:border-primary hover:bg-primary/5 transition-all active:scale-95"
                >
                  <div className="text-xl mb-1">{link.icon}</div>
                  <div className="text-xs font-bold text-foreground arabic-text" style={{ fontSize: "12px" }}>
                    {surah?.nameArabic}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5" style={{ fontSize: "9px" }}>
                    {surah?.verses} آیات
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Last Juz Quick Access */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
            <span>📿</span>
            <span>آخری پارہ (عم)</span>
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {SURAHS_META.filter(s => s.para === 30 && s.number >= 112).map(s => (
              <button
                key={s.number}
                onClick={() => navigate(`/surah/${s.number}`)}
                className="bg-card border border-border rounded-xl p-3 flex items-center gap-3 hover:border-primary hover:bg-primary/5 transition-all active:scale-95"
              >
                <div className="w-8 h-8 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {s.number}
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-foreground arabic-text leading-none" style={{ fontFamily: "'Scheherazade New', serif" }}>
                    {s.nameArabic}
                  </div>
                  <div className="text-xs text-muted-foreground">{s.verses} آیات</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
