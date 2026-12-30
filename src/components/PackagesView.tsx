import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, Sparkles, PauseCircle } from 'lucide-react';
import { CARE_PACKAGES, formatIDR } from '../data/jagainData';

interface PackagesViewProps {
  onSelectPackage: (name: string) => void;
}

export function PackagesView({ onSelectPackage }: PackagesViewProps) {
  const [siblingsCount, setSiblingsCount] = useState<1 | 2 | 3>(2);
  const [foundingPromo, setFoundingPromo] = useState(true);
  const [pauseMode, setPauseMode] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-12 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EFFB] text-[#6C4AB6] text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" /> Mulai Rp13.300/hari · Bisa Patungan Saudara
          </span>
          <h1 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1E1B2E]">
            Pilih Paket Penjagaan Berbasis Risiko
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Hitung otomatis iuran patungan bersama saudara kandung + Founding Family Promo 25%.
          </p>
        </div>

        {/* Interactive Sibling Split + Founding Family Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="bg-white rounded-full p-1 border border-slate-200 flex items-center gap-1">
            <span className="pl-2.5 pr-1 text-[11px] font-bold text-slate-500 inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#6C4AB6]" /> Patungan:
            </span>
            {([1, 2, 3] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setSiblingsCount(n)}
                className={`px-3 py-1 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                  siblingsCount === n ? 'bg-[#6C4AB6] text-white' : 'text-slate-600'
                }`}
              >
                {n} Anak
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setFoundingPromo((v) => !v)}
            className={`px-3.5 py-2 rounded-full text-xs font-extrabold border transition-colors cursor-pointer ${
              foundingPromo
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {foundingPromo ? '✓ Founding Promo -25%' : 'Aktifkan Promo -25%'}
          </button>
        </div>
      </div>

      {/* 3 Package Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {CARE_PACKAGES.map((pkg) => {
          const discounted = foundingPromo
            ? Math.round(pkg.monthlyPrice * 0.75)
            : pkg.monthlyPrice;
          const perSibling = Math.round(discounted / siblingsCount);

          return (
            <motion.div
              key={pkg.id}
              whileHover={{ y: -4 }}
              className={`rounded-[26px] p-6 border flex flex-col justify-between gap-5 ${
                pkg.recommended
                  ? 'bg-[#6C4AB6] text-white border-[#6C4AB6] shadow-[0_18px_40px_-10px_rgba(108,74,182,0.5)]'
                  : 'bg-white text-[#1E1B2E] border-slate-200/70 shadow-[0_8px_22px_rgba(108,74,182,0.04)]'
              }`}
            >
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[10.5px] font-extrabold ${
                    pkg.recommended
                      ? 'bg-white/18 text-white'
                      : 'bg-[#F3EFFB] text-[#6C4AB6]'
                  }`}
                >
                  {pkg.riskSegment}
                </span>
                <h2 className="text-xl font-extrabold mt-3">{pkg.name}</h2>
                <p
                  className={`text-xs mt-0.5 ${
                    pkg.recommended ? 'text-white/75' : 'text-slate-400'
                  }`}
                >
                  {pkg.targetAge}
                </p>

                <div className="mt-4 pt-4 border-t border-current/10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold">{formatIDR(discounted)}</span>
                    <span className="text-xs opacity-75">/bulan</span>
                  </div>
                  {foundingPromo && (
                    <span className="text-xs line-through opacity-60">
                      Normal {formatIDR(pkg.monthlyPrice)}
                    </span>
                  )}
                  {siblingsCount > 1 && (
                    <div
                      className={`mt-2 px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                        pkg.recommended
                          ? 'bg-white/15 text-amber-200'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      Patungan {siblingsCount} saudara: cuma {formatIDR(perSibling)}/anak!
                    </div>
                  )}
                </div>

                <ul className="mt-4 space-y-2.5 text-xs">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.recommended ? 'text-amber-300' : 'text-[#6C4AB6]'
                        }`}
                      />
                      <span className={pkg.recommended ? 'text-white/90' : 'text-slate-600'}>
                        {h}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectPackage(pkg.name)}
                className={`w-full py-3 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                  pkg.recommended
                    ? 'bg-white text-[#6C4AB6] hover:bg-slate-50'
                    : 'bg-[#6C4AB6] text-white hover:bg-[#5A3BA3]'
                }`}
              >
                Pilih {pkg.name}
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Mode Jeda Retention Anchor */}
      <div className="bg-white rounded-[24px] p-5 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-2xl bg-[#F3EFFB] text-[#6C4AB6] flex items-center justify-center shrink-0">
            <PauseCircle className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[#1E1B2E]">
              Mode Jeda Mudik / Pulang Kampung (Rp49.000/bln)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sedang pulang menengok orang tua? Aktifkan Mode Jeda tanpa kehilangan Mitra Tetap &
              Rapor Histori Tensi Ibu.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPauseMode((v) => !v)}
          className={`px-4 py-2.5 rounded-full text-xs font-extrabold shrink-0 cursor-pointer transition-colors ${
            pauseMode
              ? 'bg-emerald-600 text-white'
              : 'bg-[#F3EFFB] text-[#6C4AB6] hover:bg-[#E7DDF8]'
          }`}
        >
          {pauseMode ? 'Mode Jeda Aktif ✓' : 'Aktifkan Mode Jeda'}
        </button>
      </div>
    </div>
  );
}
