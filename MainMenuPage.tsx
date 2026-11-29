import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
  LogOut,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import {AppView, HelpGuide, StudentProgress} from '../types';
import {FeatureHelpButton} from './FeatureHelpButton';

interface MainMenuPageProps {
  studentName: string;
  progress: StudentProgress;
  onSelectView: (view: AppView) => void;
  onOpenHelp: () => void;
  onLogout: () => void;
  guide: HelpGuide;
  hintModeActive: boolean;
  onToggleHintMode: () => void;
}

export function MainMenuPage({
  studentName,
  progress,
  onSelectView,
  onOpenHelp,
  onLogout,
  guide,
  hintModeActive,
  onToggleHintMode,
}: MainMenuPageProps) {
  const latestQuiz = progress.quizResults[0];

  const menuCards: {
    view: AppView;
    title: string;
    subtitle: string;
    meta: string;
    cta: string;
    bg: string;
    accent: string;
    buttonGrad: string;
    buttonDarkText?: boolean;
    icon: typeof BookOpen;
    image?: string;
  }[] = [
    {
      view: 'materi',
      title: 'Materi Ajar Pantun',
      subtitle: '5 modul lengkap mulai dari pengertian, struktur, jenis, rima, hingga cara membuat pantun.',
      meta: `Progres: ${progress.completedModules.length}/5 materi selesai`,
      cta: 'Buka Materi Ajar',
      bg: '#E9FBF5',
      accent: '#16C79A',
      buttonGrad: 'linear-gradient(135deg, #0FA982 0%, #16C79A 100%)',
      icon: BookOpen,
      image: '/src/assets/images/ilustrasi_materi_pantun_1795843328018.jpg',
    },
    {
      view: 'game1',
      title: 'LKPD 1: Susun Pantun',
      subtitle: 'Urutkan 4 baris pantun acak menggunakan drag & drop atau tombol naik-turun.',
      meta: '5 Ronde · Maksimal 100 poin',
      cta: 'Kerjakan LKPD 1',
      bg: '#FFFBEB',
      accent: '#FFD93D',
      buttonGrad: 'linear-gradient(135deg, #FFD93D 0%, #FFC107 100%)',
      buttonDarkText: true,
      icon: Puzzle,
    },
    {
      view: 'game2',
      title: 'LKPD 2: Tebak Jenis Pantun',
      subtitle: 'Baca isi pantun dan tentukan jenisnya: Nasihat, Jenaka, Teka-Teki, Agama, Kiasan, atau Adat.',
      meta: '6 Soal · Kumpulkan poin',
      cta: 'Kerjakan LKPD 2',
      bg: '#FFF0EC',
      accent: '#FF8E72',
      buttonGrad: 'linear-gradient(135deg, #F06D4E 0%, #FF8E72 100%)',
      icon: Gamepad2,
    },
    {
      view: 'game3',
      title: 'LKPD 3: Lengkapi Pantun',
      subtitle: 'Lengkapi baris pantun yang kosong dengan memperhatikan kecocokan makna dan rima.',
      meta: '5 Tantangan · Maksimal 100 poin',
      cta: 'Kerjakan LKPD 3',
      bg: '#FFF0F5',
      accent: '#FF80AB',
      buttonGrad: 'linear-gradient(135deg, #E8558A 0%, #FF80AB 100%)',
      icon: Sparkles,
      image: '/src/assets/images/ilustrasi_permainan_pantun_1795843328025.jpg',
    },
    {
      view: 'kuis',
      title: 'Kuis Sumatif (20 Soal)',
      subtitle: 'Evaluasi akhir 20 soal pilihan ganda dengan indikator nomor soal dan penilaian otomatis.',
      meta: latestQuiz ? `Nilai terakhir: ${latestQuiz.score}/100` : 'Belum dikerjakan · 20 soal',
      cta: 'Buka Kuis Sumatif',
      bg: '#EEF0FF',
      accent: '#7B8CFF',
      buttonGrad: 'linear-gradient(135deg, #5B6EE1 0%, #7B8CFF 100%)',
      icon: ClipboardCheck,
      image: '/src/assets/images/ilustrasi_kuis_prestasi_1795843328490.jpg',
    },
    {
      view: 'hasil',
      title: 'Hasil Belajar & Pembahasan',
      subtitle: 'Lihat nilai kuis sumatif, jumlah benar/salah, riwayat LKPD, dan pembahasan seluruh soal.',
      meta: `${progress.gameHistory.length} riwayat LKPD · ${progress.quizResults.length} riwayat kuis`,
      cta: 'Lihat Hasil Belajar',
      bg: '#FFFFFF',
      accent: '#16C79A',
      buttonGrad: 'linear-gradient(135deg, #263238 0%, #455A64 100%)',
      icon: Award,
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Greeting & Progress Header */}
      <section className="rounded-3xl bg-white p-6 shadow-md border border-[#16C79A]/25">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#0E8F6D]">
              Selamat Datang di Ruang Belajar · SMK Kelas X
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#263238]">
              Halo, {studentName}! Ayo Taklukkan Dunia Pantun
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-[#E9FBF5] px-4 py-2.5 border border-[#16C79A]/40">
              <p className="text-xs font-bold text-[#0E624C]">Materi</p>
              <p className="font-display text-lg font-extrabold text-[#263238] tabular-nums">
                {progress.completedModules.length}/5
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFFBEB] px-4 py-2.5 border border-[#FFD93D]">
              <p className="text-xs font-bold text-[#7A5D00]">LKPD</p>
              <p className="font-display text-lg font-extrabold text-[#263238] tabular-nums">
                {progress.gameHistory.length}x
              </p>
            </div>
            <div className="rounded-2xl bg-[#EEF0FF] px-4 py-2.5 border border-[#7B8CFF]/50">
              <p className="text-xs font-bold text-[#3D4EC6]">Kuis Sumatif</p>
              <p className="font-display text-lg font-extrabold text-[#263238] tabular-nums">
                {latestQuiz ? latestQuiz.score : '-'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-start justify-between gap-3">
          <FeatureHelpButton
            onOpenModal={onOpenHelp}
            guide={guide}
            hintModeActive={hintModeActive}
            onToggleHintMode={onToggleHintMode}
          />
          <button
            type="button"
            onClick={onLogout}
            className="btn-hover inline-flex items-center gap-2 rounded-xl bg-[#FFF0EC] px-4 py-2.5 font-display text-xs sm:text-sm font-bold text-[#B71C1C] border border-[#FF8E72] cursor-pointer whitespace-nowrap shrink-0"
          >
            <LogOut className="h-4 w-4" />
            <span>KELUAR</span>
          </button>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {menuCards.map((card) => {
          const Icon = card.icon;
          const isMateriDone = card.view === 'materi' && progress.completedModules.length === 5;
          return (
            <div
              key={card.view}
              className="card-hover flex flex-col justify-between rounded-3xl p-5 shadow-sm border-2"
              style={{backgroundColor: card.bg, borderColor: card.accent}}
            >
              <div>
                {card.image && (
                  <div className="mb-4 overflow-hidden rounded-2xl border border-black/5 bg-white">
                    <img
                      src={card.image}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="h-36 w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex items-start justify-between gap-3 mb-2">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-xs"
                    style={{backgroundColor: card.accent}}
                  >
                    <Icon className="h-6 w-6 text-[#263238]" />
                  </div>
                  {isMateriDone && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0E624C]">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Tuntas</span>
                    </span>
                  )}
                </div>

                <h2 className="font-display text-xl font-bold text-[#263238] mb-1.5">
                  {card.title}
                </h2>
                <p className="text-sm text-[#263238]/85 leading-relaxed mb-3">{card.subtitle}</p>
              </div>

              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold text-[#263238]/75 tabular-nums">{card.meta}</p>
                <button
                  type="button"
                  onClick={() => onSelectView(card.view)}
                  className={`btn-hover flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 font-display text-sm font-bold shadow-sm cursor-pointer ${
                    card.buttonDarkText ? 'text-[#263238]' : 'text-white'
                  }`}
                  style={{background: card.buttonGrad}}
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
