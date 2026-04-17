import { useLocation } from "wouter";
import { PARAS, SURAHS_META } from "../data/quranData";

export default function ParaList() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen pb-20">
      <div className="sticky top-0 z-30 px-4 pt-4 pb-3 border-b border-border bg-background">
        <h1 className="text-lg font-bold text-foreground">پاروں کی فہرست</h1>
        <p className="text-xs text-muted-foreground mt-0.5">30 پارے</p>
      </div>

      <div className="px-4 pt-3 max-w-lg mx-auto grid grid-cols-1 gap-2">
        {PARAS.map((para) => {
          const startSurah = SURAHS_META.find(s => s.number === para.startSurah);
          const endSurah = SURAHS_META.find(s => s.number === para.endSurah);
          return (
            <button
              key={para.number}
              onClick={() => navigate(`/surah/${para.startSurah}`)}
              className="w-full flex items-center gap-3 bg-card border border-border rounded-xl p-3 hover:border-primary hover:bg-primary/5 transition-all active:scale-98"
            >
              <div
                className="w-12 h-12 flex-shrink-0 rounded-xl flex flex-col items-center justify-center text-white"
                style={{ background: "linear-gradient(135deg, hsl(155 55% 35%), hsl(155 55% 25%))" }}
              >
                <span className="text-xs opacity-80">پارہ</span>
                <span className="text-lg font-bold leading-none">{para.number}</span>
              </div>
              <div className="flex-1 text-right">
                <div className="text-base font-bold text-foreground arabic-text" style={{ fontFamily: "'Scheherazade New', serif" }}>
                  {para.nameUrdu}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{para.name}</div>
                <div className="text-xs text-muted-foreground">
                  سورہ {startSurah?.name} - سورہ {endSurah?.name}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
