import {
  Mic,
  Moon,
  Sun,
  MessageSquareText,
  UserCheck,
  Menu,
  X,
  Radio,
} from 'lucide-react';
import { LANGUAGES } from '../data/translations';

export default function VillageHeader({
  t,
  lang,
  setLang,
  darkMode,
  setDarkMode,
  pendingCount,
  onOpenVoice,
  onOpenSms,
  onOpenHandoffs,
  mobileNavOpen,
  setMobileNavOpen,
}) {
  return (
    <header className="relative overflow-hidden border-b border-[#1C3A5E]/10 dark:border-slate-700/70 bg-white/95 dark:bg-[#1E2A3A]/95 backdrop-blur-md sticky top-0 z-40">
      {/* Subtle Village Mountain Silhouette Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full opacity-15 dark:opacity-20"
      >
        <path
          fill="#8FB8D9"
          d="M0,60 L0,40 L120,18 L240,38 L380,10 L540,42 L700,20 L860,39 L1020,14 L1180,36 L1320,22 L1440,38 L1440,60 Z"
        />
        <path
          fill="#E3914E"
          d="M0,60 L0,48 L180,32 L340,50 L500,28 L660,48 L840,30 L1000,49 L1160,32 L1340,46 L1440,36 L1440,60 Z"
        />
      </svg>

      <div className="relative mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Left: Hamburger + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7] dark:bg-[#141E2B] text-[#1C3A5E] dark:text-slate-100 lg:hidden"
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1C3A5E] dark:bg-[#E3914E] text-white shadow-sm">
              <Radio className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#1C3A5E] dark:text-white">
                  {t.brandName}
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Cluster
                </span>
              </div>
              <p className="text-xs text-[#1C3A5E]/70 dark:text-slate-300 hidden sm:block">
                {t.brandTagline}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Select Language"
            className="flex items-center rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7] dark:bg-[#141E2B] p-1"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`min-h-[36px] px-2.5 sm:px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C3A5E] text-white dark:bg-[#E3914E] dark:text-[#141E2B]'
                      : 'text-[#1C3A5E]/75 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60'
                  }`}
                >
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* 2G / SMS Mode */}
          <button
            type="button"
            onClick={onOpenSms}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7] dark:bg-[#141E2B] px-3 text-xs sm:text-sm font-semibold text-[#1C3A5E] dark:text-slate-100 hover:border-[#8FB8D9] transition-colors cursor-pointer"
          >
            <MessageSquareText className="h-4 w-4 text-[#1C3A5E] dark:text-[#8FB8D9]" />
            <span className="hidden md:inline">{t.actions.smsFallback}</span>
          </button>

          {/* Pending Human Handoffs */}
          <button
            type="button"
            onClick={onOpenHandoffs}
            className="relative inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E3914E]/40 bg-[#E3914E]/15 px-3 text-xs sm:text-sm font-semibold text-[#9C4E12] dark:text-[#F4B17A] hover:bg-[#E3914E]/25 transition-colors cursor-pointer"
          >
            <UserCheck className="h-4 w-4" />
            <span className="hidden lg:inline">{t.actions.handoffQueue}</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E3914E] px-1.5 text-xs font-bold text-white">
              {pendingCount}
            </span>
          </button>

          {/* Ask by Voice */}
          <button
            type="button"
            onClick={onOpenVoice}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E3914E] hover:bg-[#d27f3c] px-3.5 sm:px-4 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
          >
            <Mic className="h-4 w-4" />
            <span>{t.actions.askVoice}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#1C3A5E]/15 dark:border-slate-600 bg-[#F6F1E7] dark:bg-[#141E2B] text-[#1C3A5E] dark:text-amber-300 hover:border-[#8FB8D9] transition-colors cursor-pointer"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
