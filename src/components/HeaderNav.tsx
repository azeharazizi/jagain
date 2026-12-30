import { motion } from 'framer-motion';
import { Home, Calendar, FileHeart, ShieldCheck, Bell, HeartHandshake } from 'lucide-react';

export type JagainTab = 'home' | 'booking' | 'reports' | 'packages';

interface HeaderNavProps {
  activeTab: JagainTab;
  onSelectTab: (tab: JagainTab) => void;
  onTriggerAlertInfo: () => void;
}

const TABS: { id: JagainTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Pantau', icon: Home },
  { id: 'booking', label: 'Jadwal & VC', icon: Calendar },
  { id: 'reports', label: 'Rapor & Chat', icon: FileHeart },
  { id: 'packages', label: 'Paket', icon: ShieldCheck },
];

export function TopHeader({ activeTab, onSelectTab, onTriggerAlertInfo }: HeaderNavProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#6C4AB6]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C4AB6] to-[#523399] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(108,74,182,0.35)]">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div className="text-left">
            <span className="block text-[18px] font-extrabold tracking-tight text-[#1E1B2E] leading-none">
              JAGA<span className="text-[#6C4AB6]">IN</span>
            </span>
            <span className="text-[10px] font-bold text-[#6C4AB6]">Surabaya Raya · Non-Medis</span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F4F1FA] p-1 rounded-full">
          {TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTab(t.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-slate-600 hover:text-[#6C4AB6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="jagainDesktopPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#6C4AB6]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200/70">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Ibu Siti · Aman
          </span>
          <button
            type="button"
            onClick={onTriggerAlertInfo}
            className="w-10 h-10 rounded-full bg-[#F4F1FA] text-[#6C4AB6] flex items-center justify-center relative cursor-pointer hover:bg-[#EAE3F8] transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#6C4AB6]" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* Signature Purple Rounded Bottom Bar on Mobile (inspired by Hello Care reference!) */
export function MobileBottomNav({
  activeTab,
  onSelectTab,
}: {
  activeTab: JagainTab;
  onSelectTab: (tab: JagainTab) => void;
}) {
  return (
    <div className="lg:hidden fixed bottom-3 left-3 right-3 z-40">
      <div className="bg-[#6C4AB6] text-white rounded-[22px] px-3 py-2.5 shadow-[0_14px_30px_-6px_rgba(108,74,182,0.55)] grid grid-cols-4 gap-1">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectTab(t.id)}
              className={`flex flex-col items-center gap-1 py-1 rounded-xl transition-all cursor-pointer ${
                active ? 'bg-white/18 text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2.4 : 1.9} />
              <span className="text-[10px] font-bold">{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
