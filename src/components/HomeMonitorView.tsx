import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  MessageCircleHeart,
  Activity,
  ShieldAlert,
  Video,
  Star,
  MapPin,
  CheckCircle2,
  PhoneCall,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { COMPANIONS, Companion, TrafficStatus } from '../data/jagainData';

interface HomeMonitorViewProps {
  trafficStatus: TrafficStatus;
  onChangeTrafficStatus: (s: TrafficStatus) => void;
  salamMorningDone: boolean;
  salamEveningDone: boolean;
  onToggleSalam: (slot: 'morning' | 'evening') => void;
  onSelectCompanionToBook: (companion: Companion) => void;
  onGoToReports: () => void;
}

const TRAFFIC_CONFIG: Record<
  TrafficStatus,
  { label: string; badge: string; desc: string; bg: string; border: string; text: string }
> = {
  hijau: {
    label: 'Hijau · Stabil',
    badge: 'bg-emerald-500',
    desc: 'Tensi 124/80 mmHg, obat sore diminum, Salam WA terbalas. Laporan terkirim dalam 14 menit.',
    bg: 'bg-emerald-50/80',
    border: 'border-emerald-200',
    text: 'text-emerald-900',
  },
  kuning: {
    label: 'Kuning · Waspada',
    badge: 'bg-amber-500',
    desc: 'Deviasi tensi (138/88) atau lupa obat terdeteksi. Notifikasi khusus dikirim ke anak & jadwal kontrol faskes disarankan.',
    bg: 'bg-amber-50/90',
    border: 'border-amber-200',
    text: 'text-amber-900',
  },
  merah: {
    label: 'Merah · Darurat (≤60 mnt)',
    badge: 'bg-rose-600',
    desc: 'Protokol Darurat aktif! Tetangga Siaga (5–10 mnt) & Sahabat Jagain Siaga (≤60 mnt) dikerahkan + eskalasi Command Center 112 / PSC 119.',
    bg: 'bg-rose-50/90',
    border: 'border-rose-200',
    text: 'text-rose-900',
  },
};

export function HomeMonitorView({
  trafficStatus,
  onChangeTrafficStatus,
  salamMorningDone,
  salamEveningDone,
  onToggleSalam,
  onSelectCompanionToBook,
  onGoToReports,
}: HomeMonitorViewProps) {
  const [search, setSearch] = useState('');
  const currentTraffic = TRAFFIC_CONFIG[trafficStatus];

  const filteredCompanions = COMPANIONS.filter(
    (c) =>
      !search.trim() ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.area.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-12 space-y-6">
      {/* Greeting & Search Bar (Hello Care aesthetic) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-slate-400">Halo, Keluarga Azhar 👋</p>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E1B2E] tracking-tight">
            Pantau Ibu Siti (62 th) · Keputih, Surabaya
          </h1>
        </div>

        <div className="flex items-center gap-2 md:w-80">
          <div className="flex-1 flex items-center gap-2 bg-white rounded-2xl px-3.5 py-2.5 border border-slate-200/80 shadow-2xs">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari Sahabat Jagain atau area..."
              className="bg-transparent text-xs text-slate-800 outline-none w-full"
            />
          </div>
          <button
            type="button"
            onClick={onGoToReports}
            className="w-10 h-10 rounded-2xl bg-[#6C4AB6] text-white flex items-center justify-center shadow-sm cursor-pointer shrink-0"
            title="Lihat Rapor Bulanan"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top Row: Protokol Lampu Lalu Lintas + Salam Harian WA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Traffic-Light Safety Protocol Card */}
        <div
          className={`lg:col-span-7 rounded-[24px] p-5 border ${currentTraffic.bg} ${currentTraffic.border} transition-colors space-y-3.5`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#1E1B2E]">
              <span className={`w-2.5 h-2.5 rounded-full ${currentTraffic.badge} animate-pulse`} />
              Protokol Lampu Lalu Lintas · {currentTraffic.label}
            </span>
            <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-white/80 text-slate-600">
              100% Non-Medis · Batas Aman
            </span>
          </div>

          <p className={`text-xs sm:text-[13px] leading-relaxed font-medium ${currentTraffic.text}`}>
            {currentTraffic.desc}
          </p>

          {/* Interactive Demo Switcher for Reviewers */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              {(['hijau', 'kuning', 'merah'] as TrafficStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => onChangeTrafficStatus(st)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold capitalize transition-all cursor-pointer ${
                    trafficStatus === st
                      ? 'bg-[#1E1B2E] text-white shadow-xs'
                      : 'bg-white/85 text-slate-600 hover:bg-white'
                  }`}
                >
                  {st === 'hijau' ? '🟢 Hijau' : st === 'kuning' ? '🟡 Kuning' : '🔴 Merah'}
                </button>
              ))}
            </div>

            {trafficStatus === 'merah' && (
              <a
                href="tel:112"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-600 text-white text-xs font-extrabold shadow-sm"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Hubungi 112 / PSC 119
              </a>
            )}
          </div>
        </div>

        {/* Lapis 1: Salam Harian WhatsApp 2x/Hari */}
        <div className="lg:col-span-5 bg-white rounded-[24px] p-5 border border-slate-200/60 shadow-[0_6px_22px_rgba(108,74,182,0.05)] flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#1E1B2E] flex items-center gap-1.5">
              <MessageCircleHeart className="w-4 h-4 text-[#6C4AB6]" />
              Salam Harian WA (2×/Hari)
            </h2>
            <span className="text-[10.5px] font-bold text-[#6C4AB6] bg-[#F3EFFB] px-2.5 py-0.5 rounded-full">
              Eskalasi 30 mnt
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onToggleSalam('morning')}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                salamMorningDone
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <span className="flex items-center justify-between text-[11px] font-bold">
                <span>07.00 WIB</span>
                <CheckCircle2
                  className={`w-4 h-4 ${salamMorningDone ? 'text-emerald-600' : 'text-slate-300'}`}
                />
              </span>
              <span className="block text-xs font-extrabold mt-1">Salam Pagi</span>
              <span className="block text-[10.5px] opacity-80 mt-0.5">
                {salamMorningDone ? 'Dibalas 07.08 WIB ✓' : 'Menunggu respons...'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSalam('evening')}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                salamEveningDone
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50/70 border-amber-200 text-amber-900'
              }`}
            >
              <span className="flex items-center justify-between text-[11px] font-bold">
                <span>17.00 WIB</span>
                <CheckCircle2
                  className={`w-4 h-4 ${salamEveningDone ? 'text-emerald-600' : 'text-amber-400'}`}
                />
              </span>
              <span className="block text-xs font-extrabold mt-1">Salam Sore</span>
              <span className="block text-[10.5px] opacity-80 mt-0.5">
                {salamEveningDone ? 'Dibalas 17.06 WIB ✓' : 'Klik untuk simulasi balas'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Quick Care Pillars (Reference-style soft square tiles) */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[15px] font-extrabold text-[#1E1B2E]">Layanan 3 Lapis Jagain</h2>
          <button
            type="button"
            onClick={onGoToReports}
            className="text-xs font-bold text-[#6C4AB6] hover:underline cursor-pointer"
          >
            Lihat Rapor →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              icon: Activity,
              title: 'Tensi Omron',
              sub: '124/80 mmHg · Stabil',
              action: onGoToReports,
            },
            {
              icon: Video,
              title: 'Halo Jagain VC',
              sub: 'Video Call 3 Pihak',
              action: () => onSelectCompanionToBook(COMPANIONS[0]),
            },
            {
              icon: Clock,
              title: 'Laporan ≤30 mnt',
              sub: 'GPS + Foto Timestamp',
              action: onGoToReports,
            },
            {
              icon: ShieldAlert,
              title: 'Jaring Darurat',
              sub: 'Tiba ≤60 mnt · 112',
              action: () => onChangeTrafficStatus('merah'),
            },
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <motion.button
                key={tile.title}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={tile.action}
                className="bg-white rounded-[20px] p-4 border border-slate-200/60 shadow-[0_6px_18px_rgba(108,74,182,0.04)] text-left flex flex-col gap-2.5 cursor-pointer"
              >
                <span className="w-10 h-10 rounded-2xl bg-[#F3EFFB] text-[#6C4AB6] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <span className="block text-xs sm:text-[13px] font-extrabold text-[#1E1B2E]">
                    {tile.title}
                  </span>
                  <span className="block text-[11px] text-slate-400 mt-0.5">{tile.sub}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Sahabat Jagain Cards (Exact Hello Care "Best Doctors" card style!) */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-[15px] font-extrabold text-[#1E1B2E]">
              Sahabat Jagain Terverifikasi (SKCK & KTM)
            </h2>
            <p className="text-xs text-slate-400">
              Mitra Tetap + Cadangan Terkenal menjaga kontinuitas ikatan batin ≥85%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompanions.map((c) => (
            <motion.div
              key={c.id}
              whileHover={{ y: -3 }}
              className="bg-white rounded-[22px] p-5 border border-slate-200/60 shadow-[0_8px_22px_rgba(108,74,182,0.05)] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ backgroundColor: c.avatarBg }}
                      className="w-13 h-13 rounded-2xl text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-sm"
                    >
                      {c.initials}
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#6C4AB6] bg-[#F3EFFB] px-2 py-0.5 rounded-full">
                        <ShieldCheck className="w-3 h-3" /> {c.roleLabel}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#1E1B2E] mt-1">{c.name}</h3>
                      <p className="text-[11px] text-slate-400">{c.campus}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-xs font-extrabold text-amber-500 shrink-0">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {c.rating}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mt-3">{c.bio}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.verifiedDocs.map((doc) => (
                    <span
                      key={doc}
                      className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md"
                    >
                      ✓ {doc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#6C4AB6] shrink-0" />
                  {c.area}
                </span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelectCompanionToBook(c)}
                  className="px-4 py-2 rounded-full bg-[#6C4AB6] hover:bg-[#5B3CA1] text-white text-xs font-extrabold shadow-xs shrink-0 cursor-pointer"
                >
                  Jadwalkan
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
