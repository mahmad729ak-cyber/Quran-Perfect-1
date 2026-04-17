import { useSettings, TranslationLang, Theme } from "../context/SettingsContext";

export default function Settings() {
  const { settings, updateSettings } = useSettings();

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div
        className="px-4 pt-5 pb-4"
        style={{ background: "linear-gradient(135deg, hsl(155 55% 28%), hsl(155 55% 20%))" }}
      >
        <h1 className="text-xl font-bold text-white">سیٹنگ</h1>
        <p className="text-white/70 text-xs mt-0.5">ترجیحات ترتیب دیں</p>
      </div>

      <div className="px-4 pt-4 max-w-lg mx-auto space-y-4">
        {/* Translation Language */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border/50">
            <h2 className="font-bold text-foreground text-sm">ترجمے کی زبان</h2>
            <p className="text-xs text-muted-foreground mt-0.5">قرآن اور احادیث کے ترجمے کی زبان منتخب کریں</p>
          </div>
          <div className="p-3 space-y-2">
            {([
              { value: "urdu", label: "صرف اردو", icon: "🇵🇰", desc: "صرف اردو ترجمہ دکھائیں" },
              { value: "english", label: "صرف انگریزی", icon: "🇬🇧", desc: "Only English translation" },
              { value: "both", label: "دونوں", icon: "🌐", desc: "اردو اور انگریزی دونوں" },
            ] as { value: TranslationLang; label: string; icon: string; desc: string }[]).map(opt => (
              <button
                key={opt.value}
                onClick={() => updateSettings({ translationLang: opt.value })}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                  settings.translationLang === opt.value
                    ? "bg-primary/10 border border-primary/30"
                    : "border border-transparent hover:bg-muted"
                }`}
              >
                <span className="text-2xl">{opt.icon}</span>
                <div className="text-left flex-1">
                  <p className={`text-sm font-medium ${settings.translationLang === opt.value ? "text-primary" : "text-foreground"}`}>
                    {opt.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{opt.desc}</p>
                </div>
                {settings.translationLang === opt.value && (
                  <span className="text-primary text-lg">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border/50">
            <h2 className="font-bold text-foreground text-sm">تھیم</h2>
            <p className="text-xs text-muted-foreground mt-0.5">ایپ کا رنگ تھیم منتخب کریں</p>
          </div>
          <div className="p-3 grid grid-cols-2 gap-2">
            {([
              { value: "light", label: "روشن", icon: "☀️", desc: "Light mode" },
              { value: "dark", label: "تاریک", icon: "🌙", desc: "Dark mode" },
            ] as { value: Theme; label: string; icon: string; desc: string }[]).map(opt => (
              <button
                key={opt.value}
                onClick={() => updateSettings({ theme: opt.value })}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${
                  settings.theme === opt.value
                    ? "bg-primary/10 border border-primary/30"
                    : "border border-border hover:bg-muted"
                }`}
              >
                <span className="text-3xl">{opt.icon}</span>
                <p className={`text-sm font-medium ${settings.theme === opt.value ? "text-primary" : "text-foreground"}`}>
                  {opt.label}
                </p>
                {settings.theme === opt.value && (
                  <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">فعال</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Font Size */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border/50">
            <h2 className="font-bold text-foreground text-sm">حروف کا سائز</h2>
            <p className="text-xs text-muted-foreground mt-0.5">عربی اور ترجمے کے حروف کا سائز</p>
          </div>
          <div className="p-3 flex gap-2">
            {([
              { value: "sm", label: "چھوٹا", size: "text-xs" },
              { value: "md", label: "درمیانہ", size: "text-sm" },
              { value: "lg", label: "بڑا", size: "text-base" },
            ] as { value: "sm" | "md" | "lg"; label: string; size: string }[]).map(opt => (
              <button
                key={opt.value}
                onClick={() => updateSettings({ fontSize: opt.value })}
                className={`flex-1 py-3 rounded-xl text-center transition-all ${
                  settings.fontSize === opt.value
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted/70"
                }`}
              >
                <span className={`block arabic-text font-bold ${opt.size}`}>ب</span>
                <span className="text-xs mt-1 block">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* App Info */}
        <div className="bg-card border border-border rounded-2xl p-4 text-center">
          <div className="text-3xl mb-2">📖</div>
          <h3 className="font-bold text-foreground">القرآن الکریم</h3>
          <p className="text-xs text-muted-foreground mt-1">ورژن 2.0 • 114 سورتیں • 30 پارے • 60 احادیث</p>
          <p className="text-xs text-muted-foreground mt-0.5">آڈیو: شیخ مشاری العفاسی</p>
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground arabic-text" style={{ fontFamily: "'Scheherazade New', serif" }}>
              رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
