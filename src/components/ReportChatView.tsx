import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Activity,
  CheckCircle2,
  Send,
  Video,
  Heart,
  Clock,
} from 'lucide-react';
import { BP_TREND, ChatMessage, VisitReport } from '../data/jagainData';

interface ReportChatViewProps {
  reports: VisitReport[];
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onStartThreeWayCall: () => void;
}

export function ReportChatView({
  reports,
  messages,
  onSendMessage,
  onStartThreeWayCall,
}: ReportChatViewProps) {
  const [draft, setDraft] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(draft.trim());
    setDraft('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E1B2E]">
            Rapor Jagain Bulanan & Laporan Terverifikasi
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Rekam histori tensi Omron, kepatuhan obat, GPS geotagging, & Cerita Hari Ini.
          </p>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onStartThreeWayCall}
          className="px-4 py-2.5 rounded-full bg-[#6C4AB6] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm cursor-pointer shrink-0"
        >
          <Video className="w-4 h-4" /> Halo Jagain (Video Call 3 Pihak)
        </motion.button>
      </div>

      {/* Rapor Bulanan Summary + Blood Pressure SVG Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-[24px] p-5 border border-slate-200/60 shadow-[0_6px_22px_rgba(108,74,182,0.04)] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#1E1B2E] flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#6C4AB6]" /> Tren Tensi Omron (4 Minggu Terakhir)
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-extrabold">
              Rata-rata 127/82 · Stabil
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2.5 pt-2">
            {BP_TREND.map((b) => (
              <div
                key={b.week}
                className="rounded-2xl bg-[#F8F6FD] p-3 text-center border border-[#6C4AB6]/10"
              >
                <span className="block text-[10.5px] font-bold text-slate-400">{b.week}</span>
                <span className="block text-base font-extrabold text-[#6C4AB6] mt-1">
                  {b.sys}/{b.dia}
                </span>
                <span className="block text-[10px] text-slate-500">mmHg</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div className="rounded-2xl bg-emerald-50/70 p-3 text-center">
              <span className="block text-base font-extrabold text-emerald-700">96%</span>
              <span className="text-[10.5px] font-semibold text-emerald-700/80">Kepatuhan Obat</span>
            </div>
            <div className="rounded-2xl bg-[#F3EFFB] p-3 text-center">
              <span className="block text-base font-extrabold text-[#6C4AB6]">14 mnt</span>
              <span className="text-[10.5px] font-semibold text-[#6C4AB6]/80">Rata-rata Laporan</span>
            </div>
            <div className="rounded-2xl bg-amber-50/80 p-3 text-center">
              <span className="block text-base font-extrabold text-amber-700">Hangat</span>
              <span className="text-[10.5px] font-semibold text-amber-700/80">Mood Dominan</span>
            </div>
          </div>
        </div>

        {/* Chat Keluarga & Sahabat Jagain (Reference-inspired Purple Chat Bubbles!) */}
        <div className="lg:col-span-5 bg-white rounded-[24px] p-5 border border-slate-200/60 shadow-[0_6px_22px_rgba(108,74,182,0.04)] flex flex-col h-[320px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#6C4AB6] text-white text-xs font-extrabold flex items-center justify-center">
                AR
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-[#1E1B2E]">Aisyah Rahma</h3>
                <span className="text-[10.5px] text-emerald-600 font-semibold">
                  ● Sahabat Jagain Tetap
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-3 space-y-2.5 no-scrollbar">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'family' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.sender === 'family'
                      ? 'bg-[#6C4AB6] text-white rounded-br-sm'
                      : 'bg-[#F3F1F8] text-slate-800 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9.5px] text-slate-400 mt-0.5 px-1">{m.time}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="pt-2 border-t border-slate-100 flex gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Tulis pesan ke Sahabat Jagain..."
              className="flex-1 rounded-full bg-slate-100 px-3.5 py-2 text-xs outline-none focus:ring-2 focus:ring-[#6C4AB6]/30"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-[#6C4AB6] text-white flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Send"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Verified Visit Reports Feed */}
      <div className="space-y-3.5">
        <h2 className="text-[15px] font-extrabold text-[#1E1B2E]">
          Riwayat Laporan Kunjungan Terverifikasi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((rep) => (
            <article
              key={rep.id}
              className="bg-white rounded-[22px] p-5 border border-slate-200/60 shadow-[0_6px_18px_rgba(108,74,182,0.04)] space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xs font-extrabold text-[#1E1B2E]">{rep.date}</span>
                  <span className="text-[10.5px] text-slate-400">{rep.timeWindow}</span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    rep.status === 'hijau'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {rep.status === 'hijau' ? '🟢 Hijau Stabil' : '🟡 Kuning Waspada'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#F8F6FD] p-2">
                  <span className="block text-xs font-extrabold text-[#6C4AB6]">
                    {rep.systolic}/{rep.diastolic}
                  </span>
                  <span className="text-[9.5px] text-slate-400">Tensi</span>
                </div>
                <div className="rounded-xl bg-[#F8F6FD] p-2">
                  <span className="block text-xs font-extrabold text-[#1E1B2E]">{rep.tempC}°C</span>
                  <span className="text-[9.5px] text-slate-400">Suhu</span>
                </div>
                <div className="rounded-xl bg-emerald-50/70 p-2">
                  <span className="inline-flex items-center gap-0.5 text-xs font-extrabold text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" /> Obat
                  </span>
                  <span className="block text-[9.5px] text-emerald-600/80">Terkontrol</span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 text-xs text-slate-600 leading-relaxed">
                <span className="font-bold text-[#1E1B2E] inline-flex items-center gap-1 mb-1">
                  <Heart className="w-3 h-3 text-[#6C4AB6]" /> Cerita Hari Ini:
                </span>
                <p>{rep.storyOfDay}</p>
              </div>

              <div className="text-[10.5px] text-slate-400 space-y-1 pt-1 border-t border-slate-100">
                <p className="flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-[#6C4AB6] shrink-0" />
                  {rep.gpsLocation}
                </p>
                <p className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-600 shrink-0" />
                  Laporan terkirim {rep.verifiedMinutes} menit pasca check-out · {rep.companionName}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
