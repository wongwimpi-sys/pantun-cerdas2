import {useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {MATERI_MODULES} from '../data/pantunContent';
import {triggerStarConfetti} from '../lib/confetti';
import {playCelebrationSound, playClickSound, playErrorSound, playSuccessSound} from '../lib/sound';
import {HelpGuide} from '../types';
import {FeatureHelpButton} from './FeatureHelpButton';

interface MateriPageProps {
  completedModules: number[];
  onCompleteModule: (moduleId: number) => void;
  onBackToMenu: () => void;
  onGoToGames: () => void;
  onOpenHelp: () => void;
  guide: HelpGuide;
  hintModeActive: boolean;
  onToggleHintMode: () => void;
  soundEnabled: boolean;
}

export function MateriPage({
  completedModules,
  onCompleteModule,
  onBackToMenu,
  onGoToGames,
  onOpenHelp,
  guide,
  hintModeActive,
  onToggleHintMode,
  soundEnabled,
}: MateriPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [checkedModules, setCheckedModules] = useState<Record<number, boolean>>({});

  const currentModule = MATERI_MODULES[activeIndex];
  const progressPercent = Math.round(((activeIndex + 1) / MATERI_MODULES.length) * 100);
  const selectedOption = selectedAnswers[currentModule.id];
  const isChecked = Boolean(checkedModules[currentModule.id]);
  const isCorrect = selectedOption === currentModule.latihanSingkat.jawabanBenar;

  const handleSelectModule = (idx: number) => {
    playClickSound(soundEnabled);
    setActiveIndex(idx);
  };

  const handleCheckQuickQuiz = () => {
    if (selectedOption === undefined) return;
    setCheckedModules((prev) => ({...prev, [currentModule.id]: true}));

    if (selectedOption === currentModule.latihanSingkat.jawabanBenar) {
      const willFinishAll =
        !completedModules.includes(currentModule.id) &&
        completedModules.length + 1 === MATERI_MODULES.length;
      onCompleteModule(currentModule.id);
      if (willFinishAll) {
        playCelebrationSound(soundEnabled);
        triggerStarConfetti();
      } else {
        playSuccessSound(soundEnabled);
      }
    } else {
      playErrorSound(soundEnabled);
    }
  };

  const handleNext = () => {
    onCompleteModule(currentModule.id);
    if (activeIndex < MATERI_MODULES.length - 1) {
      playClickSound(soundEnabled);
      setActiveIndex((prev) => prev + 1);
      window.scrollTo({top: 0, behavior: 'smooth'});
    } else {
      playCelebrationSound(soundEnabled);
      triggerStarConfetti();
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      playClickSound(soundEnabled);
      setActiveIndex((prev) => prev - 1);
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Header & Progress Bar */}
      <section className="rounded-3xl bg-white p-5 sm:p-6 shadow-md border border-[#16C79A]/30 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#0E8F6D]">
              Menu Materi Ajar · Progres Materi {currentModule.nomor}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#263238]">
              Belajar Pantun Melayu Kelas X
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-[#FFF8E7] px-4 py-2 border border-[#FFD93D] text-right">
              <p className="text-xs font-bold text-[#7A5D00]">Selesai Dipelajari</p>
              <p className="font-display text-lg font-extrabold text-[#263238] tabular-nums">
                {completedModules.length}/5 Materi
              </p>
            </div>
            <button
              type="button"
              onClick={onBackToMenu}
              className="btn-hover inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 font-display text-xs sm:text-sm font-bold text-[#263238] hover:bg-slate-200 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>KEMBALI KE MENU</span>
            </button>
          </div>
        </div>

        {/* Visual Progress Bar 1/5 -> 5/5 */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#263238]/80">
            <span>Indikator Materi Aktif: {currentModule.nomor}</span>
            <span className="tabular-nums">{progressPercent}%</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                background: 'linear-gradient(90deg, #16C79A 0%, #FFD93D 50%, #7B8CFF 100%)',
              }}
            />
          </div>
        </div>

        <FeatureHelpButton
          onOpenModal={onOpenHelp}
          guide={guide}
          hintModeActive={hintModeActive}
          onToggleHintMode={onToggleHintMode}
        />
      </section>

      {/* 5 Colorful Module Selector Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {MATERI_MODULES.map((mod, idx) => {
          const active = idx === activeIndex;
          const done = completedModules.includes(mod.id);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleSelectModule(idx)}
              className={`card-hover flex flex-col justify-between rounded-2xl p-4 text-left border-2 cursor-pointer ${
                active ? 'ring-2 ring-[#263238] shadow-md' : 'opacity-95'
              }`}
              style={{
                backgroundColor: mod.warnaLatar,
                borderColor: mod.warnaAksen,
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className="inline-flex h-7 px-2.5 items-center justify-center rounded-lg font-display text-xs font-extrabold text-[#263238] tabular-nums"
                  style={{backgroundColor: mod.warnaAksen}}
                >
                  {mod.nomor}
                </span>
                {done && <CheckCircle2 className="h-5 w-5 text-[#0E8F6D]" />}
              </div>
              <p className="font-display text-sm font-bold text-[#263238] leading-snug">
                {mod.judul}
              </p>
            </button>
          );
        })}
      </section>

      {/* Active Module Detail */}
      <article
        className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border-2 space-y-6"
        style={{borderColor: currentModule.warnaAksen}}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <p className="font-display text-xs font-extrabold tracking-wide text-[#0E8F6D] mb-1">
              MATERI {currentModule.nomor}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#263238]">
              {currentModule.judul}
            </h2>
            <p className="mt-2 text-base text-[#263238]/85">{currentModule.ringkasan}</p>
          </div>
          <div className="shrink-0 overflow-hidden rounded-2xl border border-slate-200 w-full sm:w-44">
            <img
              src="/src/assets/images/ilustrasi_materi_pantun_1795843328018.jpg"
              alt="Ilustrasi buku pantun Melayu"
              referrerPolicy="no-referrer"
              className="h-28 w-full object-cover"
            />
          </div>
        </div>

        {/* Poin Utama Materi */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#0E8F6D]" />
            <h3 className="font-display text-lg font-bold text-[#263238]">Poin Penting Materi</h3>
          </div>
          <ul className="space-y-2.5">
            {currentModule.poinUtama.map((poin, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl p-4 border border-slate-200/70"
                style={{backgroundColor: currentModule.warnaLatar}}
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-display text-xs font-extrabold text-[#263238] tabular-nums"
                  style={{backgroundColor: currentModule.warnaAksen}}
                >
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base leading-relaxed text-[#263238]">{poin}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Contoh Pantun & Penjelasan */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#5B6EE1]" />
            <h3 className="font-display text-lg font-bold text-[#263238]">
              Contoh Pantun &amp; Penjelasannya
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentModule.contohPantun.map((ex, i) => (
              <div
                key={i}
                className="rounded-2xl bg-[#FFF8E7] p-5 border border-[#FFD93D] space-y-3"
              >
                {ex.rima && (
                  <p className="text-xs font-extrabold text-[#7A5D00]">{ex.rima}</p>
                )}
                <div className="space-y-1 rounded-xl bg-white p-4 border border-amber-100 font-semibold text-[#263238]">
                  {ex.baris.map((line, lIdx) => (
                    <p key={lIdx} className={lIdx < 2 ? 'text-[#263238]/80' : 'text-[#0E624C] font-bold'}>
                      {line}
                    </p>
                  ))}
                </div>
                <p className="text-sm text-[#263238]/85 leading-relaxed">{ex.penjelasan}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Belajar */}
        <div className="flex items-start gap-3 rounded-2xl bg-[#EEF0FF] p-4 border border-[#7B8CFF]/50">
          <Lightbulb className="h-5 w-5 shrink-0 text-[#3D4EC6] mt-0.5" />
          <div>
            <p className="font-display text-sm font-bold text-[#3D4EC6]">Tips Mudah Diingat</p>
            <p className="text-sm sm:text-base text-[#263238]">{currentModule.tipsBelajar}</p>
          </div>
        </div>

        {/* Latihan Singkat Setelah Mempelajari Materi */}
        <div className="rounded-2xl bg-[#F8FAFC] p-5 border-2 border-[#7B8CFF]/40 space-y-4">
          <div>
            <p className="font-display text-xs font-extrabold text-[#3D4EC6]">
              LATIHAN SINGKAT PEMAHAMAN
            </p>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#263238] mt-1">
              {currentModule.latihanSingkat.pertanyaan}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentModule.latihanSingkat.pilihan.map((opt, oIdx) => {
              const chosen = selectedOption === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setSelectedAnswers((prev) => ({...prev, [currentModule.id]: oIdx}));
                    setCheckedModules((prev) => ({...prev, [currentModule.id]: false}));
                  }}
                  className={`rounded-xl p-3.5 text-left text-sm font-semibold border-2 transition cursor-pointer ${
                    chosen
                      ? 'bg-[#EEF0FF] border-[#5B6EE1] text-[#263238]'
                      : 'bg-white border-slate-200 hover:border-[#7B8CFF] text-[#263238]'
                  }`}
                >
                  <span className="font-display font-bold mr-2">
                    {String.fromCharCode(65 + oIdx)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={selectedOption === undefined}
              onClick={handleCheckQuickQuiz}
              className="btn-hover rounded-xl px-5 py-2.5 font-display text-sm font-bold text-white shadow-sm disabled:opacity-50 cursor-pointer"
              style={{background: 'linear-gradient(135deg, #5B6EE1 0%, #7B8CFF 100%)'}}
            >
              Periksa Latihan Singkat
            </button>
          </div>

          {isChecked && (
            <div
              className={`flex items-start gap-3 rounded-xl p-4 border ${
                isCorrect
                  ? 'bg-[#E9FBF5] border-[#16C79A] text-[#0E624C]'
                  : 'bg-[#FFF0EC] border-[#FF8E72] text-[#B71C1C]'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
              )}
              <div className="text-sm text-[#263238]">
                <p className="font-display font-bold">
                  {isCorrect
                    ? 'Berhasil! Hebat, kamu semakin memahami pantun!'
                    : 'Belum tepat, jangan menyerah! Ayo baca penjelasan berikut:'}
                </p>
                <p className="mt-1">{currentModule.latihanSingkat.penjelasan}</p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons: SEBELUMNYA & SELANJUTNYA */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={handlePrev}
            className="btn-hover inline-flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-3 font-display text-sm font-bold text-[#263238] disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>SEBELUMNYA</span>
          </button>

          {activeIndex < MATERI_MODULES.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="btn-hover inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold text-white shadow-md cursor-pointer"
              style={{background: 'linear-gradient(135deg, #0FA982 0%, #16C79A 100%)'}}
            >
              <span>SELANJUTNYA</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onCompleteModule(currentModule.id);
                playCelebrationSound(soundEnabled);
                triggerStarConfetti();
                onGoToGames();
              }}
              className="btn-hover inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold text-white shadow-md cursor-pointer"
              style={{background: 'linear-gradient(135deg, #0FA982 0%, #5B6EE1 100%)'}}
            >
              <span>Selesai 5/5 · Lanjut ke Menu</span>
              <Sparkles className="h-4 w-4" />
            </button>
          )}
        </div>
      </article>
    </main>
  );
}
