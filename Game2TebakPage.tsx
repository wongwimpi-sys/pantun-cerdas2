import {useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  Play,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import {GAME2_ROUNDS} from '../data/pantunContent';
import {triggerStarConfetti} from '../lib/confetti';
import {playCelebrationSound, playClickSound, playErrorSound, playSuccessSound} from '../lib/sound';
import {getMotivationMessage} from '../lib/storage';
import {HelpGuide} from '../types';
import {FeatureHelpButton} from './FeatureHelpButton';

interface Game2TebakPageProps {
  onFinishGame: (score: number, maxScore: number, details: string) => void;
  onBackToMenu: () => void;
  onOpenHelp: () => void;
  guide: HelpGuide;
  hintModeActive: boolean;
  onToggleHintMode: () => void;
  soundEnabled: boolean;
}

export function Game2TebakPage({
  onFinishGame,
  onBackToMenu,
  onOpenHelp,
  guide,
  hintModeActive,
  onToggleHintMode,
  soundEnabled,
}: Game2TebakPageProps) {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'summary'>('intro');
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const current = GAME2_ROUNDS[roundIdx];
  const pointsPerQuestion = 20;
  const maxScore = GAME2_ROUNDS.length * pointsPerQuestion;

  const startGame = () => {
    playClickSound(soundEnabled);
    setRoundIdx(0);
    setSelectedChoice('');
    setAnswered(false);
    setScore(0);
    setCorrectCount(0);
    setPhase('playing');
  };

  const handleSubmitAnswer = () => {
    if (!selectedChoice || answered) return;
    setAnswered(true);
    if (selectedChoice === current.jenisBenar) {
      playSuccessSound(soundEnabled);
      setScore((prev) => prev + pointsPerQuestion);
      setCorrectCount((prev) => prev + 1);
    } else {
      playErrorSound(soundEnabled);
    }
  };

  const handleNext = () => {
    if (roundIdx < GAME2_ROUNDS.length - 1) {
      playClickSound(soundEnabled);
      setRoundIdx((prev) => prev + 1);
      setSelectedChoice('');
      setAnswered(false);
    } else {
      setPhase('summary');
      onFinishGame(score, maxScore, `${correctCount}/${GAME2_ROUNDS.length} tebakan benar`);
      if (score >= Math.round(maxScore * 0.6)) {
        playCelebrationSound(soundEnabled);
        triggerStarConfetti();
      }
    }
  };

  const motivation = getMotivationMessage(Math.round((score / maxScore) * 100));

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      <section className="rounded-3xl bg-white p-5 sm:p-6 shadow-md border-2 border-[#FF8E72] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-[#C64B2C]">LKPD 2 · ANALISIS MAKNA &amp; PESAN</p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#263238]">
              LKPD 2: Tebak Jenis Pantun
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

      {phase === 'intro' && (
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-[#FF8E72] text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF8E72] text-white shadow-sm">
            <Gamepad2 className="h-9 w-9" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#263238]">
            Tantangan Menebak Jenis Pantun!
          </h2>
          <p className="mx-auto max-w-xl text-base text-[#263238]/85">
            Baca setiap pantun dengan cermat, pahami bagian isi (baris 3 &amp; 4), lalu pilih jenis
            pantun yang paling tepat untuk mengumpulkan poin sebanyak-banyaknya!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="btn-hover inline-flex items-center gap-2 rounded-2xl px-8 py-4 font-display text-base font-extrabold text-white shadow-md cursor-pointer"
            style={{background: 'linear-gradient(135deg, #F06D4E 0%, #FF8E72 100%)'}}
          >
            <Play className="h-5 w-5" />
            <span>MULAI BERMAIN</span>
          </button>
        </section>
      )}

      {phase === 'playing' && (
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-slate-200 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs font-extrabold text-[#C64B2C]">
                Soal {roundIdx + 1} dari {GAME2_ROUNDS.length}
              </p>
              <div className="mt-1.5 h-2.5 w-48 sm:w-64 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#FF8E72] transition-all"
                  style={{width: `${((roundIdx + 1) / GAME2_ROUNDS.length) * 100}%`}}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF0EC] px-4 py-2 border border-[#FF8E72]">
              <span className="text-xs font-bold text-[#C64B2C] mr-2">Poin:</span>
              <span className="font-display text-lg font-extrabold text-[#263238] tabular-nums">
                {score}
              </span>
            </div>
          </div>

          {/* Pantun Card */}
          <div className="rounded-2xl bg-[#FFF8E7] p-6 border border-[#FFD93D] text-center space-y-1.5">
            <p className="font-display text-xs font-bold text-[#7A5D00] mb-2">
              Baca Pantun Berikut dengan Cermat:
            </p>
            {current.baris.map((line, i) => (
              <p
                key={i}
                className={`text-base sm:text-lg leading-relaxed ${
                  i >= 2 ? 'font-extrabold text-[#263238]' : 'font-semibold text-[#263238]/80'
                }`}
              >
                {line}
              </p>
            ))}
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.pilihan.map((opt) => {
              const isSelected = selectedChoice === opt;
              const isRight = answered && opt === current.jenisBenar;
              const isWrong = answered && isSelected && opt !== current.jenisBenar;

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setSelectedChoice(opt);
                  }}
                  className={`rounded-2xl p-4 text-left font-display text-base font-bold border-2 transition cursor-pointer ${
                    isRight
                      ? 'bg-[#E9FBF5] border-[#16C79A] text-[#0E624C]'
                      : isWrong
                      ? 'bg-[#FFF0EC] border-[#FF8E72] text-[#B71C1C]'
                      : isSelected
                      ? 'bg-[#EEF0FF] border-[#5B6EE1] text-[#263238]'
                      : 'bg-white border-slate-200 hover:border-[#FF8E72] text-[#263238]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`rounded-2xl p-5 border space-y-1.5 ${
                selectedChoice === current.jenisBenar
                  ? 'bg-[#E9FBF5] border-[#16C79A]'
                  : 'bg-[#FFF0EC] border-[#FF8E72]'
              }`}
            >
              <div className="flex items-center gap-2">
                {selectedChoice === current.jenisBenar ? (
                  <CheckCircle2 className="h-5 w-5 text-[#0E8F6D]" />
                ) : (
                  <XCircle className="h-5 w-5 text-[#D84315]" />
                )}
                <p className="font-display text-base font-bold text-[#263238]">
                  {selectedChoice === current.jenisBenar
                    ? `Tepat sekali! (+${pointsPerQuestion} Poin)`
                    : `Kurang tepat. Jawaban yang benar adalah ${current.jenisBenar}.`}
                </p>
              </div>
              <p className="text-sm text-[#263238]/90">{current.penjelasan}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={startGame}
              className="btn-hover inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 font-display text-sm font-bold text-[#263238] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>ULANGI</span>
            </button>

            {!answered ? (
              <button
                type="button"
                disabled={!selectedChoice}
                onClick={handleSubmitAnswer}
                className="btn-hover inline-flex items-center gap-2 rounded-xl px-7 py-3 font-display text-sm font-bold text-white shadow-md disabled:opacity-45 cursor-pointer"
                style={{background: 'linear-gradient(135deg, #F06D4E 0%, #FF8E72 100%)'}}
              >
                <span>JAWAB</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="btn-hover inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold text-white shadow-md cursor-pointer"
                style={{background: 'linear-gradient(135deg, #0FA982 0%, #5B6EE1 100%)'}}
              >
                <span>
                  {roundIdx < GAME2_ROUNDS.length - 1 ? 'SOAL BERIKUTNYA' : 'LIHAT SKOR AKHIR'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>
      )}

      {phase === 'summary' && (
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border-2 border-[#16C79A] text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFD93D] text-[#263238]">
            <Star className="h-9 w-9" />
          </div>
          <div>
            <p className="font-display text-sm font-extrabold text-[#0E8F6D]">
              {motivation.judul}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#263238] mt-1 tabular-nums">
              Total Poin: {score} / {maxScore}
            </h2>
            <p className="mt-2 text-base font-bold text-[#5B6EE1]">{motivation.pesan}</p>
            <p className="mt-1 text-sm text-[#263238]/80">
              Kamu menebak {correctCount} dari {GAME2_ROUNDS.length} jenis pantun dengan benar.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startGame}
              className="btn-hover inline-flex items-center gap-2 rounded-xl bg-[#FFD93D] px-6 py-3 font-display text-sm font-bold text-[#263238] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>ULANGI</span>
            </button>
            <button
              type="button"
              onClick={onBackToMenu}
              className="btn-hover inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold text-white cursor-pointer"
              style={{background: 'linear-gradient(135deg, #0FA982 0%, #5B6EE1 100%)'}}
            >
              <span>KEMBALI KE MENU</span>
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
