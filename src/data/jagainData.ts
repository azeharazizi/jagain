export type TrafficStatus = 'hijau' | 'kuning' | 'merah';

export interface Companion {
  id: string;
  name: string;
  roleLabel: string;
  campus: string;
  initials: string;
  avatarBg: string;
  rating: number;
  visitsCompleted: number;
  area: string;
  verifiedDocs: string[];
  bio: string;
  isPrimary?: boolean;
}

export interface VisitReport {
  id: string;
  date: string;
  timeWindow: string;
  companionName: string;
  gpsLocation: string;
  systolic: number;
  diastolic: number;
  tempC: number;
  medsChecked: boolean;
  mood: 'Ceria & Hangat' | 'Tenang' | 'Agak Lelah';
  storyOfDay: string;
  status: TrafficStatus;
  verifiedMinutes: number;
}

export interface CarePackage {
  id: 'tenang' | 'rutin' | 'plus';
  name: string;
  riskSegment: string;
  targetAge: string;
  monthlyPrice: number;
  visitsPerMonth: number;
  durationMin: number;
  recommended?: boolean;
  highlights: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'companion' | 'family';
  author: string;
  text: string;
  time: string;
}

export const COMPANIONS: Companion[] = [
  {
    id: 'comp-1',
    name: 'Aisyah Rahma, S.Kep',
    roleLabel: 'Sahabat Jagain Tetap',
    campus: 'Keperawatan UNAIR · SKCK Verified',
    initials: 'AR',
    avatarBg: '#6C4AB6',
    rating: 4.9,
    visitsCompleted: 64,
    area: 'Keputih & Mulyosari, Surabaya',
    verifiedDocs: ['KTP & KTM Aktif', 'SKCK Kepolisian', 'Pelatihan SOP Non-Medis'],
    bio: 'Sabar, hangat saat ngobrol, dan teliti mencatat tensi Omron serta kepatuhan jadwal obat harian.',
    isPrimary: true,
  },
  {
    id: 'comp-2',
    name: 'Naufal Hakim',
    roleLabel: 'Sahabat Cadangan Terkenal',
    campus: 'Kesehatan Masyarakat UNAIR · SKCK',
    initials: 'NH',
    avatarBg: '#8B6FD1',
    rating: 4.9,
    visitsCompleted: 41,
    area: 'Kertajaya & Sukolilo, Surabaya',
    verifiedDocs: ['KTP & KTM Aktif', 'SKCK Kepolisian', 'First Aid Basic'],
    bio: 'Siap mendampingi jalan santai sore, kontrol ke faskes, serta menggantikan mitra utama tanpa jeda.',
  },
  {
    id: 'comp-3',
    name: 'Siti Farida',
    roleLabel: 'Kader Posyandu Lansia',
    campus: 'Kader Kesehatan Kel. Keputih',
    initials: 'SF',
    avatarBg: '#5A3D9E',
    rating: 4.8,
    visitsCompleted: 89,
    area: 'Sukolilo & ITS Sekitar',
    verifiedDocs: ['KTP Verified', 'Rekomendasi RT/RW', 'Jaring Siaga ≤60 mnt'],
    bio: 'Berpengalaman mendampingi pra-lansia & lansia dengan pendekatan sowan yang penuh hormat.',
  },
];

export const INITIAL_REPORTS: VisitReport[] = [
  {
    id: 'rep-1',
    date: '30 Des 2026',
    timeWindow: '16:00 – 17:05 WIB',
    companionName: 'Aisyah Rahma',
    gpsLocation: 'Jl. Arif Rahman Hakim, Keputih (-7.2892, 112.7961)',
    systolic: 124,
    diastolic: 80,
    tempC: 36.5,
    medsChecked: true,
    mood: 'Ceria & Hangat',
    storyOfDay:
      'Ibu Siti hari ini semangat sekali cerita resep soto lamongan favorit Mas Azhar. Kami jalan santai 15 menit di halaman, tensi stabil 124/80 mmHg, dan obat sore sudah diminum tepat waktu.',
    status: 'hijau',
    verifiedMinutes: 14,
  },
  {
    id: 'rep-2',
    date: '27 Des 2026',
    timeWindow: '16:15 – 17:15 WIB',
    companionName: 'Aisyah Rahma',
    gpsLocation: 'Jl. Arif Rahman Hakim, Keputih (-7.2892, 112.7961)',
    systolic: 134,
    diastolic: 86,
    tempC: 36.6,
    medsChecked: true,
    mood: 'Tenang',
    storyOfDay:
      'Tensi sedikit naik dari biasanya karena kurang tidur semalam. Sudah diingatkan istirahat cukup & disarankan cek rutin minggu depan. Video Call 3 pihak dengan keluarga berjalan 12 menit.',
    status: 'kuning',
    verifiedMinutes: 18,
  },
  {
    id: 'rep-3',
    date: '24 Des 2026',
    timeWindow: '10:00 – 11:05 WIB',
    companionName: 'Naufal Hakim',
    gpsLocation: 'Jl. Arif Rahman Hakim, Keputih (-7.2892, 112.7961)',
    systolic: 122,
    diastolic: 78,
    tempC: 36.4,
    medsChecked: true,
    mood: 'Ceria & Hangat',
    storyOfDay:
      'Kunjungan pagi ditemani teh hangat. Kotak obat mingguan terisi rapi, tidak ada risiko licin di area kamar mandi.',
    status: 'hijau',
    verifiedMinutes: 12,
  },
];

export const BP_TREND = [
  { week: 'Mgg 1', sys: 132, dia: 84 },
  { week: 'Mgg 2', sys: 128, dia: 82 },
  { week: 'Mgg 3', sys: 134, dia: 86 },
  { week: 'Mgg 4', sys: 124, dia: 80 },
];

export const CARE_PACKAGES: CarePackage[] = [
  {
    id: 'tenang',
    name: 'Paket Tenang',
    riskSegment: 'Risiko Siaga',
    targetAge: '48–65 th · Aktif & butuh kepastian rutin',
    monthlyPrice: 399000,
    visitsPerMonth: 4,
    durationMin: 60,
    highlights: [
      '4× kunjungan 60 mnt (fleksibel sore/weekend)',
      'Salam Harian WA 2×/hari (eskalasi 30 mnt)',
      'Laporan GPS + Foto Timestamp + Tensi Omron',
      'Rapor Jagain Bulanan & Jaring Darurat ≤60 mnt',
    ],
  },
  {
    id: 'rutin',
    name: 'Paket Rutin',
    riskSegment: 'Risiko Rutin ⭐ Andalan',
    targetAge: '55+ th · Hipertensi / diabetes terkontrol',
    monthlyPrice: 749000,
    visitsPerMonth: 8,
    durationMin: 60,
    recommended: true,
    highlights: [
      '8× kunjungan 60 mnt (2×/minggu konsisten)',
      'Mitra Tetap + 1 Mitra Cadangan Terkenal',
      '1× Kunjungan Darurat Gratis / bulan',
      'Video Call 3 Pihak "Halo Jagain" & Rapor Tren',
    ],
  },
  {
    id: 'plus',
    name: 'Paket Plus',
    riskSegment: 'Risiko Intensif',
    targetAge: '70+ th · Mobilitas terbatas',
    monthlyPrice: 1499000,
    visitsPerMonth: 12,
    durationMin: 90,
    highlights: [
      '12× kunjungan 90 mnt (3×/minggu intensif)',
      '1× Pendampingan Kontrol Faskes / RS',
      'Prioritas Dispatch Darurat & Tetangga Siaga',
      'Semua fitur Paket Rutin + Kejutan Hari Spesial',
    ],
  },
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'c-1',
    sender: 'companion',
    author: 'Aisyah Rahma',
    text: 'Assalamualaikum Mas Azhar, saya sudah check-in GPS di rumah Ibu Siti ya. Ibu hari ini ceria sekali 😊',
    time: '16:02',
  },
  {
    id: 'c-2',
    sender: 'family',
    author: 'Azhar (Anak)',
    text: 'Waalaikumsalam Mbak Aisyah, alhamdulillah! Tolong bantu ingatkan Ibu minum obat sore ya.',
    time: '16:05',
  },
  {
    id: 'c-3',
    sender: 'companion',
    author: 'Aisyah Rahma',
    text: 'Siap Mas, tensi barusan 124/80 mmHg (Hijau Stabil) dan obat sore sudah diminum. Laporan lengkap + foto sudah saya kirim ya!',
    time: '17:04',
  },
];

export function formatIDR(amount: number): string {
  return 'Rp' + amount.toLocaleString('id-ID');
}
