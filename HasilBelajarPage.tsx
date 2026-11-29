import {useState} from 'react';
import {
  ArrowLeft,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Gamepad2,
  Home,
  XCircle,
} from 'lucide-react';
import {QUIZ_QUESTIONS} from '../data/pantunContent';
import {getMotivationMessage} from '../lib/storage';
import {HelpGuide, StudentProgress} from '../types';
import {FeatureHelpButton} from './FeatureHelpButton';

interface HasilBelajarPageProps {
  studentName: string;
  progress: StudentProgress;
  defaultOpenReview?: boolean;
  onGoToQuiz: () => void;
  onBackToMenu: () => void;
  onBackToHome: () => void;
  onOpenHelp: () => void;
  guide: HelpGuide;
  hintModeActive: boolean;
  onToggleHintMode: () => void;
}

export function HasilBelajarPage({
  studentName,
  progress,
  defaultOpenReview = false,
  onGoToQuiz,
  onBackToMenu,
  onBackToHome,
  onOpenHelp,
  guide,
  hintModeActive,
  onToggleHintMode,
}: HasilBelajarPageProps) {
  const [showReview, setShowReview] = useState(defaultOpenReview);
  const latestQuiz = progress.quizResults[0];
  const motivation = latestQuiz ? getMotivationMessage(latestQuiz.score) : null;

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Header */}
      <section className="rounded-3xl bg-white p-5 sm:p-6 shadow-md border-2 border-[#16C79A] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-[#0E8F6D]">
              REKAP NILAI &amp; PEMBAHASAN · {studentName}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#263238]">
              Hasil Belajar PANTUN CERDAS
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onBackToMenu}
              className="btn-hover inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 font-display text-xs sm:text-sm font-bold text-[#263238] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>KEMBALI</span>
            </button>
            <button
              type="button"
              onClick={onBackToHome}
              className="btn-hover inline-flex items-center gap-2 rounded-xl bg-[#FFF8E7] px-4 py-2.5 font-display text-xs sm:text-sm font-bold text-[#263238] border border-[#FFD93D] cursor-pointer"
            >
              <Home className="h-4 w-4" />
              <span>KEMBALI KE BERANDA</span>
            </button>
          </div>
        </div>

        <FeatureHelpButton
          onOpenModal={onOpenHelp}
          guide={guide}
          hintModeActive={hintModeActive}
          onToggleHintMode={onToggleHintMode}
        />
      </section>

      {/* Quiz Result Card */}
      <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-slate-200">
        {latestQuiz && motivation ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-[#0E8F6D] font-display text-sm font-extrabold">
                <Award className="h-5 w-5" />
                <span>NILAI KUIS SUMATIF TERBARU (20 SOAL)</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-4">
                <span className="font-display text-5xl font-extrabold text-[#263238] tabular-nums">
                  {latestQuiz.score}
                </span>
                <span className="text-lg font-bold text-slate-400">/ 100</span>
                <span className="font-display text-base font-bold text-[#5B6EE1]">
                  · {motivation.pesan}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[#E9FBF5] p-3.5 border border-[#16C79A]">
                  <p className="text-xs font-bold text-[#0E624C]">Jawaban Benar</p>
                  <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
                    {latestQuiz.correctCount}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFF0EC] p-3.5 border border-[#FF8E72]">
                  <p className="text-xs font-bold text-[#B71C1C]">Jawaban Salah</p>
                  <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
                    {latestQuiz.wrongCount}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#EEF0FF] p-3.5 border border-[#7B8CFF]">
                  <p className="text-xs font-bold text-[#3D4EC6]">Materi Tuntas</p>
                  <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
                    {progress.completedModules.length}/5
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReview((prev) => !prev)}
                  className="btn-hover inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-display text-sm font-extrabold text-white shadow-md cursor-pointer"
                  style={{background: 'linear-gradient(135deg, #5B6EE1 0%, #16C79A 100%)'}}
                >
                  <BookOpenCheck className="h-4 w-4" />
                  <span>{showReview ? 'TUTUP PEMBAHASAN' : 'LIHAT PEMBAHASAN'}</span>
                </button>

                <button
                  type="button"
                  onClick={onGoToQuiz}
                  className="btn-hover inline-flex items-center gap-2 rounded-2xl bg-[#FFD93D] px-5 py-3 font-display text-sm font-bold text-[#263238] cursor-pointer"
                >
                  <span>Kerjakan Ulang Kuis Sumatif</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-amber-200 bg-[#FFF8E7]">
              <img
                src="/src/assets/images/ilustrasi_kuis_prestasi_1795843328490.jpg"
                alt="Piala prestasi belajar pantun"
                referrerPolicy="no-referrer"
                className="h-56 w-full object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <Award className="mx-auto h-12 w-12 text-[#7B8CFF]" />
            <h2 className="font-display text-xl font-bold text-[#263238]">
              Belum Ada Nilai Kuis Sumatif yang Tersimpan
            </h2>
            <p className="text-sm text-[#263238]/80 max-w-md mx-auto">
              Kerjakan Kuis Sumatif 20 Soal terlebih dahulu untuk melihat skor, jumlah benar dan
              salah, serta pembahasan lengkapnya di sini.
            </p>
            <button
              type="button"
              onClick={onGoToQuiz}
              className="btn-hover inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-display text-sm font-extrabold text-white cursor-pointer"
              style={{background: 'linear-gradient(135deg, #5B6EE1 0%, #16C79A 100%)'}}
            >
              <span>Mulai Kuis Sumatif</span>
            </button>
          </div>
        )}
      </section>

      {/* Pembahasan 20 Soal */}
      {showReview && latestQuiz && (
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border-2 border-[#7B8CFF] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#263238]">
                Pembahasan Lengkap 20 Soal Kuis Sumatif
              </h2>
              <p className="text-sm text-[#263238]/80">
                Pelajari jawaban yang benar dan penjelasan tiap soal untuk meningkatkan pemahamanmu.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {QUIZ_QUESTIONS.map((q) => {
              const userChoice = latestQuiz.answers[q.id];
              const isCorrect = userChoice === q.jawabanBenar;

              return (
                <div
                  key={q.id}
                  className={`rounded-2xl p-5 border-2 space-y-2.5 ${
                    isCorrect
                      ? 'bg-[#E9FBF5]/60 border-[#16C79A]/60'
                      : 'bg-[#FFF0EC]/70 border-[#FF8E72]/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-xs font-extrabold text-[#263238]/75">
                      Soal {q.id} · {q.topik}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${
                        isCorrect ? 'text-[#0E624C]' : 'text-[#B71C1C]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Benar</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          <span>Salah</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="font-display text-sm sm:text-base font-bold text-[#263238] whitespace-pre-line">
                    {q.pertanyaan}
                  </p>

                  {q.kutipanPantun && (
                    <div className="rounded-xl bg-white p-3 text-sm font-semibold text-[#263238]">
                      {q.kutipanPantun.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  )}

                  <div className="text-xs sm:text-sm space-y-1">
                    <p>
                      <strong>Jawaban kamu:</strong>{' '}
                      {userChoice !== undefined ? (
                        <span>
                          {String.fromCharCode(65 + userChoice)}. {q.pilihan[userChoice]}
                        </span>
                      ) : (
                        <span className="text-[#B71C1C] font-bold">Tidak dijawab</span>
                      )}
                    </p>
                    <p className="text-[#0E624C]">
                      <strong>Jawaban benar:</strong> {String.fromCharCode(65 + q.jawabanBenar)}.{' '}
                      {q.pilihan[q.jawabanBenar]}
                    </p>
                  </div>

                  <p className="rounded-xl bg-white/90 p-3 text-xs sm:text-sm text-[#263238]/90">
                    <strong>Pembahasan:</strong> {q.pembahasan}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Riwayat Permainan */}
      <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-slate-200 space-y-4">
        <div className="flex items-center gap-2">
          <Gamepad2 className="h-5 w-5 text-[#FF8E72]" />
          <h2 className="font-display text-xl font-extrabold text-[#263238]">
            Riwayat Pengerjaan LKPD
          </h2>
        </div>

        {progress.gameHistory.length === 0 ? (
          <p className="text-sm text-[#263238]/75">
            Belum ada riwayat pengerjaan LKPD. Ayo coba LKPD 1 Susun Pantun, LKPD 2 Tebak Jenis
            Pantun, atau LKPD 3 Lengkapi Pantun dari menu utama!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {progress.gameHistory.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFF8E7] p-4 border border-[#FFD93D]/80"
              >
                <div>
                  <p className="font-display text-sm font-bold text-[#263238]">
                    {item.gameTitle}
                  </p>
                  <p className="text-xs text-[#263238]/80">{item.details}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {new Date(item.playedAt).toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="rounded-xl bg-white px-3.5 py-2 border border-amber-200 text-right shrink-0">
                  <p className="text-xs font-bold text-[#7A5D00]">Skor</p>
                  <p className="font-display text-lg font-extrabold text-[#263238] tabular-nums">
                    {item.score}/{item.maxScore}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
