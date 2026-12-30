import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Video, Home, CheckCircle2, ShieldCheck } from 'lucide-react';
import { COMPANIONS, Companion, formatIDR } from '../data/jagainData';

interface BookingViewProps {
  selectedCompanion: Companion;
  onSelectCompanion: (c: Companion) => void;
  onConfirmBooking: (summary: string) => void;
}

const VISIT_TYPES = [
  {
    id: 'vc-h2',
    label: 'Video Call Perkenalan H-2',
    desc: 'Wajib sebelum kunjungan pertama agar orang tua nyaman & tidak sungkan',
    price: 0,
    mode: 'Online' as const,
  },
  {
    id: 'trial-99',
    label: 'Kunjungan Perkenalan (Trial 60 mnt)',
    desc: 'Sowan + Tensi Omron + Laporan GPS · 100% uang kembali jika ortu menolak',
    price: 99000,
    mode: 'In-Person' as const,
  },
  {
    id: 'rutin-extra',
    label: 'Kunjungan Tambahan (60 mnt)',
    desc: 'Fleksibel sore, malam, atau akhir pekan',
    price: 99000,
    mode: 'In-Person' as const,
  },
  {
    id: 'faskes',
    label: 'Pendampingan Kontrol Faskes / RS',
    desc: 'Menemani antre & mencatat ringkasan kontrol untuk anak',
    price: 149000,
    mode: 'In-Person' as const,
  },
];

const DAYS = ['02', '03', '04', '05', '06'];
const TIMES = ['09:00 WIB', '16:00 WIB', '18:30 WIB', '19:30 WIB'];

export function BookingView({
  selectedCompanion,
  onSelectCompanion,
  onConfirmBooking,
}: BookingViewProps) {
  const [day, setDay] = useState('03');
  const [time, setTime] = useState('16:00 WIB');
  const [visitTypeId, setVisitTypeId] = useState('trial-99');
  const [notes, setNotes] = useState('Tolong bantu cek kotak obat hipertensi & ajak ngobrol santai.');
  const [booked, setBooked] = useState(false);

  const visitType = VISIT_TYPES.find((v) => v.id === visitTypeId) ?? VISIT_TYPES[0];
  const platformFee = visitType.price > 0 ? 5000 : 0;
  const totalCost = visitType.price + platformFee;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
    onConfirmBooking(
      `${visitType.label} bersama ${selectedCompanion.name} pada ${day} Jan · ${time}`
    );
    setTimeout(() => setBooked(false), 3500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-12 space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E1B2E]">
          Jadwalkan Kunjungan & Video Call H-2
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Kunjungan fleksibel sore, malam, atau akhir pekan agar tidak mengganggu rutinitas orang tua.
        </p>
      </div>

      <form
        onSubmit={handleBook}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
      >
        {/* Left: Exact Hello Care Book Appointment Controls */}
        <div className="lg:col-span-7 bg-white rounded-[26px] p-5 sm:p-6 border border-slate-200/60 shadow-[0_8px_24px_rgba(108,74,182,0.05)] space-y-5">
          {/* Select Companion */}
          <div>
            <label className="block text-xs font-extrabold text-[#1E1B2E] mb-2">
              Pilih Sahabat Jagain
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {COMPANIONS.map((c) => {
                const active = selectedCompanion.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectCompanion(c)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F3EFFB] border-[#6C4AB6] text-[#1E1B2E]'
                        : 'bg-slate-50 border-slate-200/70 text-slate-600'
                    }`}
                  >
                    <span className="block text-xs font-extrabold truncate">{c.name}</span>
                    <span className="block text-[10px] text-[#6C4AB6] font-semibold mt-0.5">
                      {c.roleLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Select Date & Time (Signature Hello Care Day / Month / Time tiles) */}
          <div>
            <label className="block text-xs font-extrabold text-[#1E1B2E] mb-2 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#6C4AB6]" /> Pilih Tanggal (Januari 2027) & Jam
            </label>
            <div className="flex gap-2 mb-3">
              {DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDay(d)}
                  className={`flex-1 py-2.5 rounded-2xl text-center transition-all cursor-pointer ${
                    day === d
                      ? 'bg-[#6C4AB6] text-white shadow-sm'
                      : 'bg-[#F4F1FA] text-slate-700 hover:bg-[#EAE3F8]'
                  }`}
                >
                  <span className="block text-[10px] opacity-75 font-semibold">Jan</span>
                  <span className="block text-sm font-extrabold">{d}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TIMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTime(t)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    time === t
                      ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Reason / Visit Type */}
          <div>
            <label className="block text-xs font-extrabold text-[#1E1B2E] mb-2">
              Jenis Kunjungan
            </label>
            <div className="space-y-2">
              {VISIT_TYPES.map((vt) => {
                const active = visitTypeId === vt.id;
                return (
                  <button
                    key={vt.id}
                    type="button"
                    onClick={() => setVisitTypeId(vt.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      active
                        ? 'bg-[#F3EFFB] border-[#6C4AB6]'
                        : 'bg-white border-slate-200/80 hover:border-[#6C4AB6]/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E1B2E]">
                        {vt.mode === 'Online' ? (
                          <Video className="w-3.5 h-3.5 text-[#6C4AB6]" />
                        ) : (
                          <Home className="w-3.5 h-3.5 text-[#6C4AB6]" />
                        )}
                        {vt.label}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-0.5">{vt.desc}</p>
                    </div>
                    <span className="text-xs font-extrabold text-[#6C4AB6] shrink-0">
                      {vt.price === 0 ? 'Gratis' : formatIDR(vt.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes for Companion */}
          <div>
            <label className="block text-xs font-extrabold text-[#1E1B2E] mb-1.5">
              Catatan untuk Sahabat Jagain (Kartu Kenal Lansia)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 p-3 text-xs outline-none focus:border-[#6C4AB6]"
            />
          </div>
        </div>

        {/* Right: Transparent Cost Summary & Confirm CTA */}
        <div className="lg:col-span-5 bg-white rounded-[26px] p-5 sm:p-6 border border-slate-200/60 shadow-[0_8px_24px_rgba(108,74,182,0.05)] space-y-4">
          <h3 className="text-sm font-extrabold text-[#1E1B2E]">Ringkasan Jadwal</h3>

          <div className="p-3.5 rounded-2xl bg-[#F8F6FD] space-y-1 text-xs">
            <p className="font-extrabold text-[#1E1B2E]">{visitType.label}</p>
            <p className="text-slate-600">Sahabat: {selectedCompanion.name}</p>
            <p className="text-[#6C4AB6] font-bold">
              {day} Januari 2027 · {time} ({visitType.mode})
            </p>
          </div>

          <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
            <div className="flex justify-between">
              <span>Honor Sahabat Jagain</span>
              <span className="font-bold text-slate-900">
                {visitType.price === 0 ? 'Gratis' : formatIDR(visitType.price)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Biaya Verifikasi GPS & Laporan</span>
              <span className="font-bold text-slate-900">
                {platformFee === 0 ? 'Gratis' : formatIDR(platformFee)}
              </span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-[#1E1B2E] pt-2 border-t border-slate-100">
              <span>Total Biaya</span>
              <span className="text-[#6C4AB6]">
                {totalCost === 0 ? 'Gratis' : formatIDR(totalCost)}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2 text-[11px] text-emerald-700 bg-emerald-50 rounded-xl p-3">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>100% Garansi Uang Kembali</strong> jika orang tua merasa kurang nyaman setelah
              sesi perkenalan.
            </span>
          </div>

          <motion.button
            type="submit"
            whileTap={{ scale: 0.97 }}
            className="w-full py-3.5 rounded-full bg-[#6C4AB6] hover:bg-[#5A3BA3] text-white text-sm font-extrabold shadow-[0_10px_22px_-6px_rgba(108,74,182,0.55)] cursor-pointer"
          >
            Booking Sekarang
          </motion.button>

          {booked && (
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl p-3">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Jadwal terkonfirmasi! Pengingat WA H-2 & link Video Call otomatis dikirim.
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
