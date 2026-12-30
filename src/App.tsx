import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  COMPANIONS,
  INITIAL_CHAT,
  INITIAL_REPORTS,
  ChatMessage,
  Companion,
  TrafficStatus,
} from './data/jagainData';
import { TopHeader, MobileBottomNav, JagainTab } from './components/HeaderNav';
import { HomeMonitorView } from './components/HomeMonitorView';
import { BookingView } from './components/BookingView';
import { ReportChatView } from './components/ReportChatView';
import { PackagesView } from './components/PackagesView';

export default function App() {
  const [activeTab, setActiveTab] = useState<JagainTab>('home');
  const [trafficStatus, setTrafficStatus] = useState<TrafficStatus>('hijau');
  const [salamMorningDone, setSalamMorningDone] = useState(true);
  const [salamEveningDone, setSalamEveningDone] = useState(false);
  const [selectedCompanion, setSelectedCompanion] = useState<Companion>(COMPANIONS[0]);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  const handleToggleSalam = (slot: 'morning' | 'evening') => {
    if (slot === 'morning') {
      setSalamMorningDone((v) => !v);
    } else {
      setSalamEveningDone((v) => !v);
      showToast('Salam Sore WA terkonfirmasi! Ibu Siti dalam kondisi aman.');
    }
  };

  const handleSendMessage = (text: string) => {
    const newMsg: ChatMessage = {
      id: 'c-' + Date.now(),
      sender: 'family',
      author: 'Azhar (Anak)',
      text,
      time: 'Baru saja',
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  return (
    <div className="min-h-screen bg-[#F8F7FC] flex flex-col">
      <TopHeader
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onTriggerAlertInfo={() =>
          showToast('Laporan GPS kunjungan terakhir Ibu Siti terkirim 14 menit pasca check-out.')
        }
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4"
          >
            <div className="bg-[#1E1B2E] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full shadow-xl text-center">
              {toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {activeTab === 'home' && (
              <HomeMonitorView
                trafficStatus={trafficStatus}
                onChangeTrafficStatus={(s) => {
                  setTrafficStatus(s);
                  if (s === 'merah') {
                    showToast('Simulasi Darurat: Tetangga Siaga & Dispatch ≤60 mnt diaktifkan!');
                  }
                }}
                salamMorningDone={salamMorningDone}
                salamEveningDone={salamEveningDone}
                onToggleSalam={handleToggleSalam}
                onSelectCompanionToBook={(c) => {
                  setSelectedCompanion(c);
                  setActiveTab('booking');
                }}
                onGoToReports={() => setActiveTab('reports')}
              />
            )}

            {activeTab === 'booking' && (
              <BookingView
                selectedCompanion={selectedCompanion}
                onSelectCompanion={setSelectedCompanion}
                onConfirmBooking={(summary) => showToast(`Terjadwal: ${summary}`)}
              />
            )}

            {activeTab === 'reports' && (
              <ReportChatView
                reports={INITIAL_REPORTS}
                messages={messages}
                onSendMessage={handleSendMessage}
                onStartThreeWayCall={() =>
                  showToast('Menghubungkan Video Call 3 Pihak "Halo Jagain" (Anak + Ibu + Mitra)...')
                }
              />
            )}

            {activeTab === 'packages' && (
              <PackagesView
                onSelectPackage={(name) => {
                  showToast(`${name} dipilih! Lanjut jadwalkan Video Call Perkenalan H-2.`);
                  setActiveTab('booking');
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <MobileBottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}
