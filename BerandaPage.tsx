import {FormEvent, useEffect, useState} from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Gamepad2,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {HelpGuide} from '../types';
import {FeatureHelpButton} from './FeatureHelpButton';
import {StudentLeaderboardSection} from './StudentLeaderboardSection';

interface BerandaPageProps {
  initialName: string;
  onStartLearning: (name: string) => void;
  onOpenHelp: () => void;
  guide: HelpGuide;
  hintModeActive: boolean;
  onToggleHintMode: () => void;
  leaderboardRefreshKey?: number;
}

export function BerandaPage({
  initialName,
  onStartLearning,
  onOpenHelp,
  guide,
  hintModeActive,
  onToggleHintMode,
  leaderboardRefreshKey = 0,
}: BerandaPageProps) {
  const [nameInput, setNameInput] = useState(initialName);
  const [errorMsg, setErrorMsg] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setNameInput(initialName);
    setErrorMsg('');
  }, [initialName]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (cleaned.length < 2) {
      setErrorMsg('Silakan masukkan nama lengkap kamu terlebih dahulu (minimal 2 huruf).');
      return;
    }
    setErrorMsg('');
    onStartLearning(cleaned);
  };

  const highlights = [
    {
      title: '5 Materi Ajar Lengkap',
      desc: 'Pengertian, struktur, jenis, rima, dan teknik menulis pantun.',
      bg: '#E9FBF5',
      border: '#16C79A',
      iconBg: '#16C79A',
      icon: BookOpen,
    },
    {
      title: '3 LKPD Interaktif',
      desc: 'LKPD 1 Susun Pantun, LKPD 2 Tebak Jenis Pantun, dan LKPD 3 Lengkapi Pantun.',
      bg: '#FFFBEB',
      border: '#FFD93D',
      iconBg: '#FFD93D',
      icon: Gamepad2,
    },
    {
      title: 'Kuis Sumatif 20 Soal',
      desc: 'Uji pemahaman dengan penilaian otomatis dan pembahasan lengkap.',
      bg: '#EEF0FF',
      border: '#7B8CFF',
      iconBg: '#7B8CFF',
      icon: Sparkles,
    },
    {
      title: 'Hasil & Pembahasan',
      desc: 'Pantau skor kuis, riwayat game, dan simpan progres belajar.',
      bg: '#FFF0EC',
      border: '#FF8E72',
      iconBg: '#FF8E72',
      icon: Award,
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 space-y-8">
      {/* Top Action Bar for Page Help */}
      <FeatureHelpButton
        onOpenModal={onOpenHelp}
        guide={guide}
        hintModeActive={hintModeActive}
        onToggleHintMode={onToggleHintMode}
      />

      {/* Hero Split Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Welcome & Student Name Form */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-[#16C79A]/25">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm font-bold tracking-wide text-[#0E8F6D]">
              Bahasa Indonesia SMK Kelas X · Sastra Melayu Nusantara
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight text-[#263238] text-balance">
              Belajar Pantun Melayu Jadi Lebih Seru &amp; Interaktif!
            </h1>
            <p className="text-base text-[#263238]/85 leading-relaxed">
              Selamat datang di <strong className="font-bold text-[#0E8F6D]">PANTUN CERDAS</strong>.
              Pelajari keindahan pantun langkah demi langkah, mainkan tiga permainan kreatif, dan
              uji kemampuanmu lewat kuis 20 soal.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="student-name-input"
                className="block font-display text-sm font-bold text-[#263238] mb-2"
              >
                Nama Lengkap Siswa
              </label>
              <div className="relative">
                <UserCheck className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0E8F6D]" />
                <input
                  id="student-name-input"
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Contoh: Siti Rahmawati - X TKJ 1"
                  className="w-full rounded-2xl border-2 border-slate-200 bg-[#FFF8E7]/60 py-3.5 pl-12 pr-4 text-base font-semibold text-[#263238] placeholder:text-slate-400 focus:border-[#16C79A] focus:bg-white focus:outline-none"
                />
              </div>
              {errorMsg && (
                <p role="alert" className="mt-2 text-sm font-bold text-[#D84315]">
                  {errorMsg}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn-hover flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-base font-extrabold text-white shadow-md cursor-pointer"
              style={{background: 'linear-gradient(135deg, #0FA982 0%, #5B6EE1 100%)'}}
            >
              <span>MULAI BELAJAR</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </div>

        {/* Right: Hero Illustration */}
        <div className="lg:col-span-6 relative overflow-hidden rounded-3xl bg-white p-3 shadow-lg border border-[#FFD93D]/60 flex flex-col justify-between">
          {!imgError ? (
            <img
              src="/src/assets/images/hero_pantun_melayu_1795843327856.jpg"
              alt="Siswa SMK membaca gulungan pantun Melayu di pendopo tradisional"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-64 sm:h-80 lg:h-full w-full rounded-2xl object-cover"
            />
          ) : (
            <div
              className="flex h-64 sm:h-80 lg:h-full w-full flex-col items-center justify-center rounded-2xl p-8 text-center"
              style={{background: 'linear-gradient(135deg, #E9FBF5 0%, #FFF8E7 50%, #EEF0FF 100%)'}}
            >
              <BookOpen className="h-16 w-16 text-[#16C79A] mb-3" />
              <p className="font-display text-xl font-bold text-[#263238]">
                Warisan Pantun Budaya Melayu
              </p>
            </div>
          )}

          {/* Pantun Pembuka Overlay Caption */}
          <div className="mt-3 rounded-2xl bg-[#FFF8E7] px-5 py-4 border border-[#FFD93D]/60">
            <p className="font-display text-xs font-bold text-[#0E8F6D] mb-1">
              Pantun Pembuka Selamat Datang
            </p>
            <p className="text-sm sm:text-base font-semibold italic text-[#263238] leading-snug">
              &ldquo;Pergi ke taman memetik melati, / Bunga disusun di atas nampan. / Mari belajar
              sepenuh hati, / Ilmu pantun bekal masa depan.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Grafik Nilai Siswa & Daftar Peringkat Nilai Tertinggi (Supabase) */}
      <StudentLeaderboardSection refreshTrigger={leaderboardRefreshKey} />

      {/* 4 Colorful Feature Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="card-hover rounded-3xl p-5 shadow-sm border"
              style={{backgroundColor: item.bg, borderColor: item.border}}
            >
              <div
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-[#263238] shadow-xs"
                style={{backgroundColor: item.iconBg}}
              >
                <Icon className="h-6 w-6 text-[#263238]" />
              </div>
              <h2 className="font-display text-base font-bold text-[#263238] mb-1">
                {item.title}
              </h2>
              <p className="text-sm text-[#263238]/85 leading-snug">{item.desc}</p>
            </div>
          );
        })}
      </section>
    </main>
  );
}
