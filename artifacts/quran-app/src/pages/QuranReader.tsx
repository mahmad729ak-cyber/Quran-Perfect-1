import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useLocation } from "wouter";
import { SURAHS_META, getAudioUrl, Verse } from "../data/quranData";
import { loadSurahVerses } from "../data/quranLoader";
import { useSettings } from "../context/SettingsContext";

export default function QuranReader() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { settings } = useSettings();

  const surahNumber = parseInt(params.id || "1");
  const surah = SURAHS_META.find(s => s.number === surahNumber);

  const [verses, setVerses] = useState<Verse[]>([]);
  const [versesLoading, setVersesLoading] = useState(true);

  const [currentVerse, setCurrentVerse] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [repeat, setRepeat] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const verseRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const isPlayingRef = useRef(false);
  const currentVerseRef = useRef<number | null>(null);

  const fontSizeMap = {
    sm: { arabic: "text-xl", trans: "text-xs" },
    md: { arabic: "text-2xl", trans: "text-sm" },
    lg: { arabic: "text-3xl", trans: "text-base" },
  };
  const fontSize = fontSizeMap[settings.fontSize];

  useEffect(() => {
    setVersesLoading(true);
    setVerses([]);
    stopAudio();
    loadSurahVerses(surahNumber).then(data => {
      setVerses(data);
      setVersesLoading(false);
    });
  }, [surahNumber]);

  const scrollToVerse = useCallback((verseNum: number) => {
    const el = verseRefs.current[verseNum];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const playVerse = useCallback((verseNum: number) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
    }

    setCurrentVerse(verseNum);
    currentVerseRef.current = verseNum;
    setIsLoading(true);
    setIsPlaying(false);

    const audio = new Audio(getAudioUrl(surahNumber, verseNum));
    audioRef.current = audio;
    isPlayingRef.current = true;

    audio.oncanplay = () => {
      setIsLoading(false);
    };

    audio.onplay = () => {
      setIsPlaying(true);
    };

    audio.onpause = () => {
      if (!isPlayingRef.current) setIsPlaying(false);
    };

    audio.onended = () => {
      if (!isPlayingRef.current) return;
      if (repeat) {
        audio.play().catch(() => {});
        return;
      }
      if (autoPlay) {
        const nextVerse = verseNum + 1;
        setVerses(prev => {
          if (nextVerse <= prev.length) {
            setTimeout(() => {
              playVerse(nextVerse);
              setTimeout(() => scrollToVerse(nextVerse), 300);
            }, 300);
          } else {
            setIsPlaying(false);
            setCurrentVerse(null);
            currentVerseRef.current = null;
            isPlayingRef.current = false;
          }
          return prev;
        });
      } else {
        setIsPlaying(false);
      }
    };

    audio.onerror = () => {
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.play().catch(() => {
      setIsLoading(false);
    });

    scrollToVerse(verseNum);
  }, [surahNumber, autoPlay, repeat, scrollToVerse]);

  function stopAudio() {
    isPlayingRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
    }
    setIsPlaying(false);
    setCurrentVerse(null);
    currentVerseRef.current = null;
  }

  const pauseAudio = () => {
    isPlayingRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  };

  const resumeAudio = () => {
    isPlayingRef.current = true;
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else if (currentVerse) {
      playVerse(currentVerse);
    }
  };

  const prevVerse = () => {
    if (currentVerse && currentVerse > 1) {
      playVerse(currentVerse - 1);
    }
  };

  const nextVerse = () => {
    if (currentVerse && currentVerse < verses.length) {
      playVerse(currentVerse + 1);
    }
  };

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, [surahNumber]);

  if (!surah) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">سورہ نہیں ملی</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-36">
      {/* Sticky Header */}
      <div
        className="sticky top-0 z-30 border-b border-border"
        style={{ background: "linear-gradient(135deg, hsl(155 55% 28%), hsl(155 55% 20%))" }}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => navigate("/surahs")}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors text-lg"
          >
            ←
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-white font-bold text-lg arabic-text" style={{ fontFamily: "'Scheherazade New', serif" }}>
              {surah.nameArabic}
            </h1>
            <p className="text-white/70 text-xs">{surah.name} • {surah.verses} آیات • پارہ {surah.para}</p>
          </div>
          <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/15 text-white text-xs font-bold">
            {surahNumber}
          </div>
        </div>

        {/* Surah Navigation */}
        <div className="flex justify-between items-center px-4 pb-2">
          <button
            onClick={() => surahNumber > 1 && navigate(`/surah/${surahNumber - 1}`)}
            disabled={surahNumber <= 1}
            className="text-white/70 text-xs px-3 py-1 rounded-lg bg-white/10 disabled:opacity-30"
          >
            ← پچھلی
          </button>
          <span className="text-white/60 text-xs">{surah.revelation === "Makki" ? "مکی" : "مدنی"}</span>
          <button
            onClick={() => surahNumber < 114 && navigate(`/surah/${surahNumber + 1}`)}
            disabled={surahNumber >= 114}
            className="text-white/70 text-xs px-3 py-1 rounded-lg bg-white/10 disabled:opacity-30"
          >
            اگلی →
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 pt-4">
        {/* Bismillah - only once at top, not before each verse */}
        {surah.hasBismillah && surahNumber !== 1 && (
          <div className="text-center mb-5 py-3 px-5 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
            <p
              className="arabic-text text-2xl text-primary font-bold leading-loose"
              style={{ fontFamily: "'Scheherazade New', serif" }}
            >
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
          </div>
        )}

        {/* Loading state */}
        {versesLoading && (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card animate-pulse p-4">
                <div className="h-4 bg-muted rounded mb-3 w-3/4 ml-auto" />
                <div className="h-3 bg-muted rounded w-1/2 ml-auto" />
              </div>
            ))}
            <div className="text-center py-4">
              <p className="text-xs text-muted-foreground">آیات لوڈ ہو رہی ہیں...</p>
            </div>
          </div>
        )}

        {/* Verses */}
        {!versesLoading && (
          <div className="space-y-3">
            {verses.map((verse: Verse) => {
              const isActive = currentVerse === verse.number;
              return (
                <div
                  key={verse.number}
                  ref={el => { verseRefs.current[verse.number] = el; }}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "border-primary bg-primary/8 playing-verse shadow-md"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  {/* Verse Header */}
                  <div className="flex items-center justify-between px-3 py-2 border-b border-border/50">
                    <button
                      onClick={() => {
                        if (isActive && isPlaying) {
                          pauseAudio();
                        } else {
                          playVerse(verse.number);
                        }
                      }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all ${
                        isActive && isPlaying
                          ? "bg-primary text-white shadow-md"
                          : isActive
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                      }`}
                    >
                      {isActive && isLoading ? "⏳" : isActive && isPlaying ? "⏸" : "▶"}
                    </button>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        isActive ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {verse.number}
                    </div>
                  </div>

                  {/* Arabic Text */}
                  <div className="px-4 pt-4 pb-2">
                    <p
                      className={`arabic-text text-right leading-loose text-foreground ${fontSize.arabic} ${
                        isActive ? "text-primary" : ""
                      }`}
                      style={{ fontFamily: "'Scheherazade New', serif" }}
                    >
                      {verse.arabic}
                      <span className="text-lg text-primary/80 mr-1">﴿{verse.number}﴾</span>
                    </p>
                  </div>

                  {/* Translations */}
                  {(settings.translationLang === "urdu" || settings.translationLang === "both") && (
                    <div className="px-4 pb-2 border-t border-border/30 mt-1 pt-2">
                      <p className={`urdu-text text-right text-muted-foreground ${fontSize.trans} leading-loose`}>
                        {verse.urdu}
                      </p>
                    </div>
                  )}
                  {(settings.translationLang === "english" || settings.translationLang === "both") && (
                    <div className={`px-4 pb-3 ${settings.translationLang === "both" ? "border-t border-border/20" : ""} pt-1`}>
                      <p className={`text-muted-foreground ${fontSize.trans} leading-relaxed`}>
                        {verse.english}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Audio Player Bar */}
      <div className="fixed bottom-16 left-0 right-0 z-40 px-4 pb-2">
        <div
          className="max-w-lg mx-auto rounded-2xl border border-border p-3 shadow-xl"
          style={{ background: "hsl(var(--card))", backdropFilter: "blur(12px)" }}
        >
          {/* Current verse info */}
          <div className="text-center mb-2">
            {currentVerse ? (
              <span className="text-xs text-muted-foreground">
                آیت {currentVerse}/{verses.length} • {surah.nameArabic}
                {isLoading && <span className="ml-1 text-primary">لوڈ ہو رہی ہے...</span>}
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">آڈیو کے لیے کوئی آیت چنیں</span>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-2">
            {/* Options */}
            <div className="flex gap-1">
              <button
                onClick={() => setAutoPlay(!autoPlay)}
                className={`text-xs px-2 py-1 rounded-lg font-medium transition-all ${
                  autoPlay ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}
              >
                خود
              </button>
              <button
                onClick={() => setRepeat(!repeat)}
                className={`text-xs px-2 py-1 rounded-lg font-medium transition-all ${
                  repeat ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                🔁
              </button>
            </div>

            {/* Playback */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevVerse}
                disabled={!currentVerse || currentVerse <= 1}
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center disabled:opacity-30 hover:bg-muted/80 text-base"
              >
                ⏮
              </button>
              {isPlaying ? (
                <button
                  onClick={pauseAudio}
                  className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl shadow-md hover:bg-primary/90"
                >
                  ⏸
                </button>
              ) : (
                <button
                  onClick={() => currentVerse ? resumeAudio() : playVerse(1)}
                  className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl shadow-md hover:bg-primary/90"
                >
                  ▶
                </button>
              )}
              <button
                onClick={nextVerse}
                disabled={!currentVerse || currentVerse >= verses.length}
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center disabled:opacity-30 hover:bg-muted/80 text-base"
              >
                ⏭
              </button>
            </div>

            {/* Stop */}
            <button
              onClick={stopAudio}
              className="w-9 h-9 rounded-full bg-destructive/10 text-destructive flex items-center justify-center text-sm hover:bg-destructive/20"
            >
              ⏹
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
