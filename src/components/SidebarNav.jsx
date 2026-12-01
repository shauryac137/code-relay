import {
  LayoutDashboard,
  HeartPulse,
  GraduationCap,
  Sprout,
  Droplets,
  Store,
  Landmark,
  MapPin,
  Mic,
  WifiOff,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'health', icon: HeartPulse },
  { id: 'tutor', icon: GraduationCap },
  { id: 'farmer', icon: Sprout },
  { id: 'water', icon: Droplets },
  { id: 'mandi', icon: Store },
  { id: 'community', icon: Landmark },
  { id: 'reports', icon: MapPin },
];

export default function SidebarNav({
  t,
  activeTab,
  setActiveTab,
  mobileNavOpen,
  setMobileNavOpen,
  onOpenVoice,
  onOpenSms,
}) {
  const handleSelect = (id) => {
    setActiveTab(id);
    setMobileNavOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-[#1C3A5E]/10 dark:border-slate-700/70 bg-white dark:bg-[#1E2A3A] pt-4 pb-6 px-3 transition-transform duration-200 lg:static lg:z-auto lg:transform-none lg:block ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col justify-between gap-4">
          <nav className="space-y-1.5" aria-label="Main Navigation">
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`flex w-full min-h-[46px] items-center gap-3 rounded-xl px-3.5 text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1C3A5E] text-white shadow-sm dark:bg-[#E3914E] dark:text-[#141E2B]'
                      : 'text-[#1C3A5E]/80 dark:text-slate-200 hover:bg-[#F6F1E7] dark:hover:bg-[#141E2B]/70'
                  }`}
                >
                  <Icon className={`h-5 w-5 shrink-0 ${active ? '' : 'text-[#E3914E] dark:text-[#8FB8D9]'}`} />
                  <span className="truncate">{t.nav[id]}</span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Resilience Card */}
          <div className="rounded-2xl border border-[#8FB8D9]/40 bg-[#F6F1E7] dark:bg-[#141E2B] p-3.5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C3A5E] dark:text-[#8FB8D9]">
              <WifiOff className="h-4 w-4 text-[#E3914E]" />
              <span>2G / Low-Network Ready</span>
            </div>
            <p className="text-xs text-[#1C3A5E]/75 dark:text-slate-300 leading-relaxed">
              Voice AI falls back to SMS keywords or local ASHA / KVK experts when signal drops.
            </p>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  onOpenVoice();
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#1C3A5E] dark:bg-[#8FB8D9] text-white dark:text-[#141E2B] text-xs font-bold cursor-pointer"
              >
                <Mic className="h-4 w-4" />
                {t.actions.askVoice}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  onOpenSms();
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#1C3A5E]/20 dark:border-slate-600 text-[#1C3A5E] dark:text-slate-100 text-xs font-semibold cursor-pointer hover:bg-white/70 dark:hover:bg-slate-800"
              >
                {t.actions.smsFallback}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
