import { useState } from "react";
import { useLocation } from "wouter";
import { SURAHS_META } from "../data/quranData";

export default function SurahList() {
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "Makki" | "Madani">("all");

  const filtered = SURAHS_META.filter(s => {
    const matchSearch = !search || 
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.nameArabic.includes(search) ||
      s.nameUrdu.includes(search) ||
      String(s.number).includes(search);
    const matchFilter = filter === "all" || s.revelation === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div
        className="sticky top-0 z-30 px-4 pt-4 pb-3 border-b border-border"
        style={{ background: "hsl(var(--background))" }}
      >
        <h1 className="text-lg font-bold text-foreground mb-3">سورتوں کی فہرست</h1>
        <input
          type="text"
          placeholder="نام سے تلاش کریں..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-2"
        />
        <div className="flex gap-2">
          {(["all", "Makki", "Madani"] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === f ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"
              }`}
            >
              {f === "all" ? "سب" : f === "Makki" ? "مکی" : "مدنی"}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-2 max-w-lg mx-auto">
        {filtered.map((surah) => (
          <button
            key={surah.number}
            onClick={() => navigate(`/surah/${surah.number}`)}
            className="w-full flex items-center gap-3 py-3 px-3 rounded-xl hover:bg-card border border-transparent hover:border-border transition-all active:scale-98 mb-1"
          >
            {/* Number */}
            <div
              className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold rounded-xl"
              style={{ background: "linear-gradient(135deg, hsl(155 55% 38%), hsl(155 55% 28%))" }}
            >
              {surah.number}
            </div>

            {/* Info */}
            <div className="flex-1 text-right">
              <div className="flex items-center justify-between">
                <span className={`text-xs px-1.5 py-0.5 rounded-md ${
                  surah.revelation === "Makki" 
                    ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                    : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                }`}>
                  {surah.revelation === "Makki" ? "مکی" : "مدنی"}
                </span>
                <span className="text-xl arabic-text font-bold text-foreground" style={{ fontFamily: "'Scheherazade New', serif" }}>
                  {surah.nameArabic}
                </span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-xs text-muted-foreground">{surah.verses} آیات • پارہ {surah.para}</span>
                <span className="text-xs text-muted-foreground">{surah.meaning}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
