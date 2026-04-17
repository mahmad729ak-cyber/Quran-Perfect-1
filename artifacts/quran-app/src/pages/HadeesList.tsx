import { useState } from "react";
import { HADEES } from "../data/hadeesData";
import { useSettings } from "../context/SettingsContext";

export default function HadeesList() {
  const { settings } = useSettings();
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = HADEES.filter(h =>
    !search ||
    h.urdu.includes(search) ||
    h.english.toLowerCase().includes(search.toLowerCase()) ||
    h.topic.includes(search) ||
    h.source.includes(search)
  );

  const topics = [...new Set(HADEES.map(h => h.topic))];
  const [topicFilter, setTopicFilter] = useState<string>("سب");

  const finalFiltered = filtered.filter(h =>
    topicFilter === "سب" || h.topic === topicFilter
  );

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div
        className="sticky top-0 z-30 px-4 pt-4 pb-3 border-b border-border"
        style={{ background: "hsl(var(--background))" }}
      >
        <h1 className="text-lg font-bold text-foreground mb-1">احادیثِ نبوی ﷺ</h1>
        <p className="text-xs text-muted-foreground mb-3">روزمرہ زندگی کے لیے 60 احادیث</p>
        <input
          type="text"
          placeholder="حدیث تلاش کریں..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-2"
        />
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {["سب", ...topics.slice(0, 8)].map(topic => (
            <button
              key={topic}
              onClick={() => setTopicFilter(topic)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                topicFilter === topic ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-3 max-w-lg mx-auto space-y-3">
        {finalFiltered.map((hadees) => {
          const isExpanded = expandedId === hadees.id;
          return (
            <div
              key={hadees.id}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded-md bg-primary/10 text-primary font-medium">
                    {hadees.source}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-accent/20 text-accent-foreground font-medium">
                    {hadees.topic}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground font-bold w-6 h-6 flex items-center justify-center rounded-full bg-muted">
                  {hadees.id}
                </span>
              </div>

              {/* Arabic */}
              <div className="px-4 pt-3 pb-2">
                <p
                  className="arabic-text text-right text-foreground text-lg leading-loose"
                  style={{ fontFamily: "'Scheherazade New', serif" }}
                >
                  {hadees.arabic}
                </p>
              </div>

              {/* Translations */}
              {(settings.translationLang === "urdu" || settings.translationLang === "both") && (
                <div className="px-4 pb-2 border-t border-border/30 pt-2">
                  <p className="urdu-text text-right text-muted-foreground text-sm leading-loose">
                    {hadees.urdu}
                  </p>
                </div>
              )}

              {(settings.translationLang === "english" || settings.translationLang === "both") && (
                <div className="px-4 pb-2 border-t border-border/20 pt-2">
                  <p className="text-muted-foreground text-sm leading-relaxed italic">
                    {hadees.english}
                  </p>
                </div>
              )}

              {/* Footer */}
              <div className="px-4 py-2 border-t border-border/30 flex items-center justify-between">
                <span className="text-xs text-muted-foreground urdu-text">{hadees.narrator}</span>
                <button
                  onClick={() => setExpandedId(isExpanded ? null : hadees.id)}
                  className="text-xs text-primary"
                >
                  {isExpanded ? "کم دکھائیں ▲" : "مزید ▼"}
                </button>
              </div>

              {isExpanded && (
                <div className="px-4 pb-3 bg-primary/5 border-t border-primary/10">
                  <div className="text-xs text-muted-foreground mt-2 space-y-1">
                    <p><span className="font-medium">راوی:</span> {hadees.narrator}</p>
                    <p><span className="font-medium">ماخذ:</span> {hadees.source}</p>
                    <p><span className="font-medium">موضوع:</span> {hadees.topic}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
