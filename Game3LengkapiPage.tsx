import {useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import {GAME3_ROUNDS} from '../data/pantunContent';
import {triggerStarConfetti} from '../lib/confetti';
import {playCelebrationSound, playClickSound, playErrorSound, playSuccessSound} from '../lib/sound';
import {getMotivationMessage} from '../lib/storage';
import {HelpGuide} from '../types';
import {FeatureHelpButton} from './FeatureHelpButton';

interface Game3LengkapiPageProps {
  onFinishGame: (score: number, maxScore: number, details: string) => void;
  onBackToMenu: () => void;
  onOpenHelp: () => void;
  guide: HelpGuide;
  hintModeActive: boolean;
  onToggleHintMode: () => void;
  soundEnabled: boolean;
}

export function Game3LengkapiPage({
  onFinishGame,
  onBackToMenu,
  onOpenHelp,
  guide,
  hintModeActive,
  onToggleHintMode,
  soundEnabled,
}: Game3LengkapiPageProps) {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'summary'>('intro');
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const current = GAME3_ROUNDS[roundIdx];
  const maxScore = GAME3_ROUNDS.length * 20;

  const startGame = () => {
    playClickSound(soundEnabled);
    setRoundIdx(0);
    setSelectedIdx(null);
    setChecked(false);
    setScore(0);
    setCorrectCount(0);
    setPhase('playing');
  };

  const handleCheck = () => {
    if (selectedIdx === null || checked) return;
    setChecked(true);
    if (selectedIdx === current.jawabanBenar) {
      playSuccessSound(soundEnabled);
      setScore((prev) => prev + 20);
      setCorrectCount((prev) => prev + 1);
    } else {
      playErrorSound(soundEnabled);
    }
  };

  const handleNext = () => {
    if (roundIdx < GAME3_ROUNDS.length - 1) {
      playClickSound(soundEnabled);
      setRoundIdx((prev) => prev + 1);
      setSelectedIdx(null);
      setChecked(false);
    } else {
      setPhase('summary');
      onFinishGame(score, maxScore, `${correctCount}/${GAME3_ROUNDS.length} pantun dilengkapi tepat`);
      if (score >= 60) {
        playCelebrationSound(soundEnabled);
        triggerStarConfetti();
      }
    }
  };

  const motivation = getMotivationMessage(Math.round((score / maxScore) * 100));

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      <section className="rounded-3xl bg-white p-5 sm:p-6 shadow-md border-2 border-[#FF80AB] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-[#B82A60]">LKPD 3 · KECOCOKAN RIMA &amp; MAKNA</p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#263238]">
              LKPD 3: Lengkapi Pantun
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
        <section className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-[#FF80AB] text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF80AB] text-[#263238] shadow-sm">
            <Sparkles className="h-9 w-9" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#263238]">
            Lengkapi Baris Pantun yang Hilang!
          </h2>
          <p className="mx-auto max-w-xl text-base text-[#263238]/85">
            Perhatikan rima akhir a-b-a-b dan kesesuaian makna isi pantun, lalu pilih baris yang
            paling pas untuk melengkapi bagian yang kosong!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="btn-hover inline-flex items-center gap-2 rounded-2xl px-8 py-4 font-display text-base font-extrabold text-white shadow-md cursor-pointer"
            style={{background: 'linear-gradient(135deg, #E8558A 0%, #FF80AB 100%)'}}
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
              <p className="text-xs font-extrabold text-[#B82A60]">
                Tantangan {roundIdx + 1}/{GAME3_ROUNDS.length}
              </p>
              <div className="mt-1.5 h-2.5 w-48 sm:w-64 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#FF80AB] transition-all"
                  style={{width: `${((roundIdx + 1) / GAME3_ROUNDS.length) * 100}%`}}
                />
              </div>
            </div>
            <div className="rounded-2xl bg-[#FFF0F5] px-4 py-2 border border-[#FF80AB]">
              <span className="text-xs font-bold text-[#B82A60] mr-2">Skor:</span>
              <span className="font-display text-lg font-extrabold text-[#263238] tabular-nums">
                {score}
              </span>
            </div>
          </div>

          {/* Stanza with Blank Slot */}
          <div className="rounded-2xl bg-[#FFF8E7] p-6 border border-[#FFD93D] space-y-2.5">
            {current.barisLengkap.map((line, i) => {
              const isBlank = i === current.indeksKosong;
              const previewText =
                isBlank && selectedIdx !== null
                  ? current.pilihan[selectedIdx]
                  : isBlank
                  ? '........................................................'
                  : line;

              return (
                <div
                  key={i}
                  className={`rounded-xl px-4 py-3 text-base sm:text-lg ${
                    isBlank
                      ? 'bg-white border-2 border-dashed border-[#E8558A] font-extrabold text-[#B82A60]'
                      : 'font-semibold text-[#263238]'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-400 mr-2">
                    Baris {i + 1}:
                  </span>
                  {previewText}
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#EEF0FF] p-4 border border-[#7B8CFF]/40 text-sm text-[#263238]">
            <strong>Petunjuk Bunyi &amp; Makna:</strong> {current.petunjukRima}
          </div>

          {/* Choices */}
          <div className="space-y-2.5">
            {current.pilihan.map((opt, idx) => {
              const chosen = selectedIdx === idx;
              const isRight = checked && idx === current.jawabanBenar;
              const isWrong = checked && chosen && idx !== current.jawabanBenar;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={checked}
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setSelectedIdx(idx);
                  }}
                  className={`w-full rounded-2xl p-4 text-left font-semibold text-sm sm:text-base border-2 transition cursor-pointer ${
                    isRight
                      ? 'bg-[#E9FBF5] border-[#16C79A] text-[#0E624C]'
                      : isWrong
                      ? 'bg-[#FFF0EC] border-[#FF8E72] text-[#B71C1C]'
                      : chosen
                      ? 'bg-[#FFF0F5] border-[#E8558A] text-[#263238]'
                      : 'bg-white border-slate-200 hover:border-[#FF80AB] text-[#263238]'
                  }`}
                >
                  <span className="font-display font-bold mr-2">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {checked && (
            <div
              className={`rounded-2xl p-5 border space-y-1.5 ${
                selectedIdx === current.jawabanBenar
                  ? 'bg-[#E9FBF5] border-[#16C79A]'
                  : 'bg-[#FFF0EC] border-[#FF8E72]'
              }`}
            >
              <div className="flex items-center gap-2">
                {selectedIdx === current.jawabanBenar ? (
                  <CheckCircle2 className="h-5 w-5 text-[#0E8F6D]" />
                ) : (
                  <XCircle className="h-5 w-5 text-[#D84315]" />
                )}
                <p className="font-display text-base font-bold text-[#263238]">
                  {selectedIdx === current.jawabanBenar
                    ? 'Hebat! (+20 Poin) Pilihanmu berima dan bermakna sangat tepat!'
                    : 'Belum tepat. Jawaban benar: "' + current.pilihan[current.jawabanBenar] + '"'}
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

            {!checked ? (
              <button
                type="button"
                disabled={selectedIdx === null}
                onClick={handleCheck}
                className="btn-hover inline-flex items-center gap-2 rounded-xl px-7 py-3 font-display text-sm font-bold text-white shadow-md disabled:opacity-45 cursor-pointer"
                style={{background: 'linear-gradient(135deg, #E8558A 0%, #FF80AB 100%)'}}
              >
                <span>PERIKSA</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="btn-hover inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold text-white shadow-md cursor-pointer"
                style={{background: 'linear-gradient(135deg, #0FA982 0%, #5B6EE1 100%)'}}
              >
                <span>
                  {roundIdx < GAME3_ROUNDS.length - 1
                    ? 'TANTANGAN BERIKUTNYA'
                    : 'LIHAT SKOR AKHIR'}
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
              Skor Akhir: {score} / {maxScore}
            </h2>
            <p className="mt-2 text-base font-bold text-[#5B6EE1]">{motivation.pesan}</p>
            <p className="mt-1 text-sm text-[#263238]/80">
              Kamu melengkapi {correctCount} dari {GAME3_ROUNDS.length} pantun dengan benar.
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
