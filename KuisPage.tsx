import {useState} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Play,
  RotateCcw,
  Star,
  UserCheck,
} from 'lucide-react';
import {QUIZ_QUESTIONS} from '../data/pantunContent';
import {triggerStarConfetti} from '../lib/confetti';
import {playCelebrationSound, playClickSound, playErrorSound, playSuccessSound} from '../lib/sound';
import {getMotivationMessage} from '../lib/storage';
import {HelpGuide, QuizResultRecord} from '../types';
import {FeatureHelpButton} from './FeatureHelpButton';

interface KuisPageProps {
  studentName: string;
  onSubmitQuiz: (result: Omit<QuizResultRecord, 'id' | 'submittedAt'>) => Promise<void>;
  onGoToHasil: (openReview?: boolean) => void;
  onBackToMenu: () => void;
  onOpenHelp: () => void;
  guide: HelpGuide;
  hintModeActive: boolean;
  onToggleHintMode: () => void;
  soundEnabled: boolean;
}

export function KuisPage({
  studentName,
  onSubmitQuiz,
  onGoToHasil,
  onBackToMenu,
  onOpenHelp,
  guide,
  hintModeActive,
  onToggleHintMode,
  soundEnabled,
}: KuisPageProps) {
  const [phase, setPhase] = useState<'intro' | 'active' | 'done'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lastResult, setLastResult] = useState<Omit<QuizResultRecord, 'id' | 'submittedAt'> | null>(
    null
  );

  const totalQuestions = QUIZ_QUESTIONS.length; // Tepat 20 soal
  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = totalQuestions - answeredCount;

  const startQuiz = () => {
    playClickSound(soundEnabled);
    setAnswers({});
    setCurrentIdx(0);
    setLastResult(null);
    setPhase('active');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    playClickSound(soundEnabled);
    setAnswers((prev) => ({...prev, [questionId]: optionIdx}));
  };

  const handleConfirmFinish = async () => {
    setSubmitting(true);
    let correctCount = 0;
    for (const q of QUIZ_QUESTIONS) {
      if (answers[q.id] === q.jawabanBenar) {
        correctCount += 1;
      }
    }
    const wrongCount = totalQuestions - correctCount;
    const score = Math.round((correctCount / totalQuestions) * 100);

    const payload: Omit<QuizResultRecord, 'id' | 'submittedAt'> = {
      studentName,
      score,
      correctCount,
      wrongCount,
      totalQuestions,
      answers,
    };

    await onSubmitQuiz(payload);
    setLastResult(payload);
    setShowConfirmModal(false);
    setSubmitting(false);
    setPhase('done');

    if (score >= 70) {
      playCelebrationSound(soundEnabled);
      triggerStarConfetti();
    } else if (score >= 50) {
      playSuccessSound(soundEnabled);
    } else {
      playErrorSound(soundEnabled);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const motivation = lastResult ? getMotivationMessage(lastResult.score) : null;

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Header */}
      <section className="rounded-3xl bg-white p-5 sm:p-6 shadow-md border-2 border-[#7B8CFF] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-[#3D4EC6]">
              EVALUASI PEMBELAJARAN · {totalQuestions} SOAL PILIHAN GANDA
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#263238]">
              Kuis Sumatif Pantun Cerdas
            </h1>
          </div>

          <button
            type="button"
            onClick={onBackToMenu}
            className="btn-hover inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 font-display text-xs sm:text-sm font-bold text-[#263238] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>KEMBALI KE MENU</span>
          </button>
        </div>

        <FeatureHelpButton
          onOpenModal={onOpenHelp}
          guide={guide}
          hintModeActive={hintModeActive}
          onToggleHintMode={onToggleHintMode}
        />
      </section>

      {/* Pre-Quiz Instructions */}
      {phase === 'intro' && (
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-[#7B8CFF]/50 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#EEF0FF] px-3.5 py-2 text-sm font-bold text-[#3D4EC6]">
                <UserCheck className="h-4 w-4" />
                <span>Nama Siswa: {studentName}</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#263238]">
                Petunjuk Sebelum Memulai Kuis Sumatif (20 Soal)
              </h2>
              <ul className="space-y-2 text-sm sm:text-base text-[#263238]/90">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#5B6EE1]">1.</span>
                  <span>Pastikan nama siswa di atas sudah benar.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#5B6EE1]">2.</span>
                  <span>Kuis terdiri atas tepat 20 soal pilihan ganda (4 pilihan jawaban).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#5B6EE1]">3.</span>
                  <span>
                    Gunakan tombol <strong>SOAL BERIKUTNYA</strong> dan{' '}
                    <strong>SOAL SEBELUMNYA</strong> atau klik nomor soal untuk berpindah.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#5B6EE1]">4.</span>
                  <span>
                    Jawaban yang sudah dipilih tersimpan otomatis selama pengerjaan. Setelah
                    selesai, klik <strong>SELESAIKAN KUIS</strong>.
                  </span>
                </li>
              </ul>

              <div className="flex items-start gap-3 rounded-2xl bg-[#FFF0EC] p-4 border border-[#FF8E72]">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[#D84315] mt-0.5" />
                <p className="text-sm font-bold text-[#B71C1C]">
                  Peringatan: Pastikan semua soal sudah dijawab sebelum mengakhiri kuis.
                </p>
              </div>
            </div>

            <div className="md:col-span-5 text-center space-y-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FFF8E7]">
                <img
                  src="/src/assets/images/ilustrasi_kuis_prestasi_1795843328490.jpg"
                  alt="Ilustrasi piala prestasi kuis pantun"
                  referrerPolicy="no-referrer"
                  className="h-52 w-full object-cover"
                />
              </div>
              <button
                type="button"
                onClick={startQuiz}
                className="btn-hover flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-base font-extrabold text-white shadow-md cursor-pointer"
                style={{background: 'linear-gradient(135deg, #5B6EE1 0%, #16C79A 100%)'}}
              >
                <Play className="h-5 w-5" />
                <span>MULAI KUIS SUMATIF (20 SOAL)</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Active Quiz */}
      {phase === 'active' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Question Area */}
          <section className="lg:col-span-8 rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-slate-200 space-y-5">
            {/* Progress */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <p className="font-display text-xs font-extrabold text-[#5B6EE1]">
                  Soal {currentIdx + 1} dari {totalQuestions} · Topik: {currentQuestion.topik}
                </p>
                <div className="mt-1.5 h-2.5 w-48 sm:w-72 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(answeredCount / totalQuestions) * 100}%`,
                      background: 'linear-gradient(90deg, #7B8CFF 0%, #16C79A 100%)',
                    }}
                  />
                </div>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#0E624C] tabular-nums">
                Terjawab: {answeredCount}/{totalQuestions}
              </p>
            </div>

            {/* Question Prompt */}
            <div className="space-y-4">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#263238] whitespace-pre-line leading-relaxed">
                {currentQuestion.id}. {currentQuestion.pertanyaan}
              </h2>

              {currentQuestion.kutipanPantun && (
                <div className="rounded-2xl bg-[#FFF8E7] p-5 border border-[#FFD93D] space-y-1 font-semibold text-[#263238]">
                  {currentQuestion.kutipanPantun.map((baris, bIdx) => (
                    <p key={bIdx} className={bIdx >= 2 ? 'font-bold text-[#0E624C]' : ''}>
                      {baris}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* 4 Options */}
            <div className="space-y-3">
              {currentQuestion.pilihan.map((opt, optIdx) => {
                const isSelected = answers[currentQuestion.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                    className={`w-full flex items-start gap-3 rounded-2xl p-4 text-left border-2 transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#EEF0FF] border-[#5B6EE1] shadow-xs'
                        : 'bg-white border-slate-200 hover:border-[#7B8CFF]'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-display text-xs font-extrabold ${
                        isSelected
                          ? 'bg-[#5B6EE1] text-white'
                          : 'bg-slate-100 text-[#263238]'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#263238] pt-0.5">
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setCurrentIdx((prev) => prev - 1);
                }}
                className="btn-hover inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 font-display text-xs sm:text-sm font-bold text-[#263238] disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>SOAL SEBELUMNYA</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {currentIdx < totalQuestions - 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setCurrentIdx((prev) => prev + 1);
                    }}
                    className="btn-hover inline-flex items-center gap-2 rounded-xl px-5 py-3 font-display text-xs sm:text-sm font-bold text-white cursor-pointer"
                    style={{background: 'linear-gradient(135deg, #5B6EE1 0%, #7B8CFF 100%)'}}
                  >
                    <span>SOAL BERIKUTNYA</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setShowConfirmModal(true);
                  }}
                  className="btn-hover inline-flex items-center gap-2 rounded-xl px-5 py-3 font-display text-xs sm:text-sm font-bold text-white shadow-md cursor-pointer"
                  style={{background: 'linear-gradient(135deg, #0FA982 0%, #16C79A 100%)'}}
                >
                  <ClipboardCheck className="h-4 w-4" />
                  <span>SELESAIKAN KUIS</span>
                </button>
              </div>
            </div>
          </section>

          {/* Question Navigator Grid 1-20 */}
          <aside className="lg:col-span-4 rounded-3xl bg-white p-5 shadow-lg border border-slate-200 space-y-4 h-fit">
            <div>
              <h3 className="font-display text-base font-bold text-[#263238]">
                Indikator Nomor Soal (1–20)
              </h3>
              <p className="text-xs text-[#263238]/75 mt-1">
                Hijau = sudah dijawab · Putih = belum dijawab
              </p>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setCurrentIdx(idx);
                    }}
                    className={`h-10 rounded-xl font-display text-sm font-extrabold transition cursor-pointer tabular-nums border-2 ${
                      isAnswered
                        ? 'bg-[#16C79A] border-[#0E9F79] text-[#102A24]'
                        : 'bg-white border-slate-200 text-[#263238] hover:border-[#7B8CFF]'
                    } ${isCurrent ? 'ring-2 ring-[#5B6EE1] ring-offset-2' : ''}`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-[#FFF8E7] p-3.5 border border-[#FFD93D] text-xs font-semibold text-[#263238] space-y-1">
              <p>
                Sudah dijawab: <strong className="tabular-nums">{answeredCount}</strong> soal
              </p>
              <p>
                Belum dijawab: <strong className="tabular-nums">{unansweredCount}</strong> soal
              </p>
              <p className="text-[#B71C1C] font-bold pt-1">
                Pastikan semua soal sudah dijawab sebelum mengakhiri kuis.
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Result Summary Screen */}
      {phase === 'done' && lastResult && motivation && (
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border-2 border-[#16C79A] text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFD93D] text-[#263238] shadow-sm">
            <Star className="h-9 w-9" />
          </div>

          <div>
            <p className="font-display text-sm font-extrabold text-[#0E8F6D]">
              {motivation.judul} · {studentName}
            </p>
            <h2 className="font-display text-4xl font-extrabold text-[#263238] mt-1 tabular-nums">
              Nilai Kuis Sumatif: {lastResult.score} / 100
            </h2>
            <p className="mt-2 text-lg font-bold text-[#5B6EE1]">{motivation.pesan}</p>
          </div>

          <div className="mx-auto grid max-w-lg grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#E9FBF5] p-4 border border-[#16C79A]">
              <p className="text-xs font-bold text-[#0E624C]">Benar</p>
              <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
                {lastResult.correctCount}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFF0EC] p-4 border border-[#FF8E72]">
              <p className="text-xs font-bold text-[#B71C1C]">Salah</p>
              <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
                {lastResult.wrongCount}
              </p>
            </div>
            <div className="rounded-2xl bg-[#EEF0FF] p-4 border border-[#7B8CFF]">
              <p className="text-xs font-bold text-[#3D4EC6]">Total Soal</p>
              <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
                {lastResult.totalQuestions}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onGoToHasil(true)}
              className="btn-hover inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-sm font-extrabold text-white shadow-md cursor-pointer"
              style={{background: 'linear-gradient(135deg, #5B6EE1 0%, #16C79A 100%)'}}
            >
              <Award className="h-4 w-4" />
              <span>LIHAT PEMBAHASAN &amp; HASIL BELAJAR</span>
            </button>
            <button
              type="button"
              onClick={startQuiz}
              className="btn-hover inline-flex items-center gap-2 rounded-2xl bg-[#FFD93D] px-5 py-3.5 font-display text-sm font-bold text-[#263238] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>ULANGI KUIS</span>
            </button>
          </div>
        </section>
      )}

      {/* Confirmation Modal Before Ending Quiz */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#263238]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border-2 border-[#FFD93D] space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFD93D] text-[#263238]">
                {unansweredCount > 0 ? (
                  <AlertTriangle className="h-6 w-6 text-[#B71C1C]" />
                ) : (
                  <CheckCircle2 className="h-6 w-6 text-[#0E624C]" />
                )}
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#263238]">
                Konfirmasi Pengumpulan Kuis
              </h3>
            </div>

            <p className="text-sm text-[#263238]/90 leading-relaxed">
              Kamu telah menjawab{' '}
              <strong className="tabular-nums">
                {answeredCount} dari {totalQuestions}
              </strong>{' '}
              soal.
              {unansweredCount > 0 && (
                <span className="block mt-2 font-bold text-[#B71C1C]">
                  Masih ada {unansweredCount} soal yang belum dijawab! Pastikan semua soal sudah
                  dijawab sebelum mengakhiri kuis.
                </span>
              )}
            </p>

            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setShowConfirmModal(false)}
                className="rounded-xl bg-slate-100 px-4 py-2.5 font-display text-xs sm:text-sm font-bold text-[#263238] hover:bg-slate-200 cursor-pointer"
              >
                Periksa Kembali
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleConfirmFinish}
                className="btn-hover rounded-xl px-5 py-2.5 font-display text-xs sm:text-sm font-bold text-white shadow-sm cursor-pointer"
                style={{background: 'linear-gradient(135deg, #0FA982 0%, #5B6EE1 100%)'}}
              >
                {submitting ? 'Menyimpan Nilai...' : 'Ya, Akhiri & Hitung Nilai'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
