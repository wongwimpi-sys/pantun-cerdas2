import {useState} from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  Play,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import {GAME1_ROUNDS} from '../data/pantunContent';
import {triggerStarConfetti} from '../lib/confetti';
import {playCelebrationSound, playClickSound, playErrorSound, playSuccessSound} from '../lib/sound';
import {getMotivationMessage} from '../lib/storage';
import {HelpGuide} from '../types';
import {FeatureHelpButton} from './FeatureHelpButton';

interface Game1SusunPageProps {
  onFinishGame: (score: number, maxScore: number, details: string) => void;
  onBackToMenu: () => void;
  onOpenHelp: () => void;
  guide: HelpGuide;
  hintModeActive: boolean;
  onToggleHintMode: () => void;
  soundEnabled: boolean;
}

function scrambleLines(lines: [string, string, string, string]): string[] {
  return [lines[2], lines[0], lines[3], lines[1]];
}

export function Game1SusunPage({
  onFinishGame,
  onBackToMenu,
  onOpenHelp,
  guide,
  hintModeActive,
  onToggleHintMode,
  soundEnabled,
}: Game1SusunPageProps) {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'summary'>('intro');
  const [roundIdx, setRoundIdx] = useState(0);
  const [currentOrder, setCurrentOrder] = useState<string[]>(() =>
    scrambleLines(GAME1_ROUNDS[0].barisBenar)
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [roundCorrect, setRoundCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [correctRounds, setCorrectRounds] = useState(0);

  const currentRound = GAME1_ROUNDS[roundIdx];
  const maxScore = GAME1_ROUNDS.length * 20;

  const startGame = () => {
    playClickSound(soundEnabled);
    setRoundIdx(0);
    setCurrentOrder(scrambleLines(GAME1_ROUNDS[0].barisBenar));
    setChecked(false);
    setRoundCorrect(false);
    setScore(0);
    setCorrectRounds(0);
    setPhase('playing');
  };

  const moveLine = (from: number, to: number) => {
    if (checked) return;
    if (to < 0 || to >= currentOrder.length) return;
    playClickSound(soundEnabled);
    const copy = [...currentOrder];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    setCurrentOrder(copy);
  };

  const handleDrop = (targetIdx: number) => {
    if (dragIndex === null || dragIndex === targetIdx || checked) return;
    moveLine(dragIndex, targetIdx);
    setDragIndex(null);
  };

  const handleCheck = () => {
    const isExact = currentOrder.every((line, i) => line === currentRound.barisBenar[i]);
    setChecked(true);
    setRoundCorrect(isExact);
    if (isExact) {
      playSuccessSound(soundEnabled);
      setScore((prev) => prev + 20);
      setCorrectRounds((prev) => prev + 1);
    } else {
      playErrorSound(soundEnabled);
    }
  };

  const handleNextRound = () => {
    if (roundIdx < GAME1_ROUNDS.length - 1) {
      playClickSound(soundEnabled);
      const next = roundIdx + 1;
      setRoundIdx(next);
      setCurrentOrder(scrambleLines(GAME1_ROUNDS[next].barisBenar));
      setChecked(false);
      setRoundCorrect(false);
    } else {
      setPhase('summary');
      onFinishGame(score, maxScore, `${correctRounds}/${GAME1_ROUNDS.length} pantun tersusun tepat`);
      if (score >= 60) {
        playCelebrationSound(soundEnabled);
        triggerStarConfetti();
      }
    }
  };

  const motivation = getMotivationMessage(Math.round((score / maxScore) * 100));

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      <section className="rounded-3xl bg-white p-5 sm:p-6 shadow-md border-2 border-[#FFD93D] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-[#7A5D00]">LKPD 1 · LATIHAN STRUKTUR PANTUN</p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#263238]">
              LKPD 1: Susun Pantun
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
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-[#FFD93D] text-center space-y-5">
          <div className="mx-auto overflow-hidden rounded-2xl max-w-md border border-amber-200">
            <img
              src="/src/assets/images/ilustrasi_permainan_pantun_1795843328025.jpg"
              alt="Ilustrasi permainan menyusun pantun"
              referrerPolicy="no-referrer"
              className="h-48 w-full object-cover"
            />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#263238]">
            Siap Menyusun Baris Pantun yang Acak?
          </h2>
          <p className="mx-auto max-w-xl text-base text-[#263238]/85">
            Kamu akan mendapat 5 tantangan pantun. Susun 4 baris pantun menggunakan{' '}
            <strong>drag and drop</strong> atau <strong>tombol naik-turun</strong> hingga membentuk
            sampiran dan isi berpola rima a-b-a-b!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="btn-hover inline-flex items-center gap-2 rounded-2xl px-8 py-4 font-display text-base font-extrabold text-[#263238] shadow-md cursor-pointer"
            style={{background: 'linear-gradient(135deg, #FFD93D 0%, #FFB300 100%)'}}
          >
            <Play className="h-5 w-5" />
            <span>MULAI BERMAIN</span>
          </button>
        </section>
      )}

      {phase === 'playing' && (
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-slate-200 space-y-5">
          {/* HUD & Progress */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs font-extrabold text-[#0E8F6D]">
                Ronde {roundIdx + 1}/{GAME1_ROUNDS.length} · Tema: {currentRound.tema}
              </p>
              <div className="mt-1.5 h-2.5 w-48 sm:w-64 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#16C79A] transition-all"
                  style={{width: `${((roundIdx + 1) / GAME1_ROUNDS.length) * 100}%`}}
                />
              </div>
            </div>
            <div className="rounded-2xl bg-[#FFFBEB] px-4 py-2 border border-[#FFD93D]">
              <span className="text-xs font-bold text-[#7A5D00] mr-2">Skor:</span>
              <span className="font-display text-lg font-extrabold text-[#263238] tabular-nums">
                {score}
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFF8E7] p-4 border border-[#FFD93D]/60 text-sm text-[#263238]">
            <strong>Petunjuk Makna:</strong> {currentRound.petunjukMakna}
          </div>

          {/* Draggable / Reorderable Lines */}
          <div className="space-y-3">
            {currentOrder.map((line, idx) => {
              const isLineInRightSpot = checked && line === currentRound.barisBenar[idx];
              const isLineWrongSpot = checked && line !== currentRound.barisBenar[idx];

              return (
                <div
                  key={line}
                  draggable={!checked}
                  onDragStart={() => setDragIndex(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(idx)}
                  className={`flex items-center justify-between gap-3 rounded-2xl p-4 border-2 transition ${
                    isLineInRightSpot
                      ? 'bg-[#E9FBF5] border-[#16C79A]'
                      : isLineWrongSpot
                      ? 'bg-[#FFF0EC] border-[#FF8E72]'
                      : 'bg-[#F8FAFC] border-slate-200 hover:border-[#7B8CFF]'
                  } ${!checked ? 'cursor-grab active:cursor-grabbing' : ''}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <GripVertical className="h-5 w-5 shrink-0 text-slate-400" />
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFD93D] font-display text-xs font-extrabold text-[#263238] tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-500">
                        {idx < 2 ? 'Sampiran' : 'Isi'}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-[#263238]">{line}</p>
                    </div>
                  </div>

                  {!checked && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveLine(idx, idx - 1)}
                        aria-label={`Naikkan baris ${idx + 1}`}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-300 text-[#263238] hover:bg-[#EEF0FF] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === currentOrder.length - 1}
                        onClick={() => moveLine(idx, idx + 1)}
                        aria-label={`Turunkan baris ${idx + 1}`}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-300 text-[#263238] hover:bg-[#EEF0FF] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Feedback Area */}
          {checked && (
            <div
              className={`rounded-2xl p-5 border space-y-2 ${
                roundCorrect
                  ? 'bg-[#E9FBF5] border-[#16C79A]'
                  : 'bg-[#FFF0EC] border-[#FF8E72]'
              }`}
            >
              <div className="flex items-center gap-2">
                {roundCorrect ? (
                  <CheckCircle2 className="h-6 w-6 text-[#0E8F6D]" />
                ) : (
                  <XCircle className="h-6 w-6 text-[#D84315]" />
                )}
                <p className="font-display text-base font-bold text-[#263238]">
                  {roundCorrect
                    ? 'Berhasil! (+20 Poin) Susunan pantun kamu sangat tepat!'
                    : 'Belum tepat! Perhatikan urutan yang benar di bawah ini:'}
                </p>
              </div>
              <p className="text-sm text-[#263238]/90">{currentRound.penjelasan}</p>
              {!roundCorrect && (
                <div className="mt-2 rounded-xl bg-white p-3 text-sm font-semibold text-[#263238] space-y-1">
                  {currentRound.barisBenar.map((b, i) => (
                    <p key={i}>
                      {i + 1}. {b}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={startGame}
              className="btn-hover inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 font-display text-sm font-bold text-[#263238] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>ULANGI</span>
            </button>

            {!checked ? (
              <button
                type="button"
                onClick={handleCheck}
                className="btn-hover inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold text-white shadow-md cursor-pointer"
                style={{background: 'linear-gradient(135deg, #0FA982 0%, #16C79A 100%)'}}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>PERIKSA JAWABAN</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextRound}
                className="btn-hover inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold text-white shadow-md cursor-pointer"
                style={{background: 'linear-gradient(135deg, #5B6EE1 0%, #7B8CFF 100%)'}}
              >
                <span>
                  {roundIdx < GAME1_ROUNDS.length - 1 ? 'RONDE BERIKUTNYA' : 'LIHAT SKOR AKHIR'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>
      )}

      {phase === 'summary' && (
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border-2 border-[#16C79A] text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFD93D] text-[#263238] shadow-sm">
            <Star className="h-9 w-9" />
          </div>
          <div>
            <p className="font-display text-sm font-extrabold text-[#0E8F6D]">
              {motivation.judul}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#263238] mt-1 tabular-nums">
              Skor Akhir: {score} / {maxScore}
            </h2>
            <p className="mt-2 text-base font-bold text-[#5B6EE1]">{motivation.pesan}</p>
            <p className="mt-1 text-sm text-[#263238]/80">
              Kamu berhasil menyusun {correctRounds} dari {GAME1_ROUNDS.length} pantun dengan benar.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
