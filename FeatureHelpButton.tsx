import {BookOpen, HelpCircle, Lightbulb, X} from 'lucide-react';
import {HelpGuide} from '../types';

interface FeatureHelpButtonProps {
  onOpenModal: () => void;
  guide?: HelpGuide;
  hintModeActive?: boolean;
  onToggleHintMode?: () => void;
  compact?: boolean;
}

export function FeatureHelpButton({
  onOpenModal,
  guide,
  hintModeActive = false,
  onToggleHintMode,
  compact = false,
}: FeatureHelpButtonProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenModal}
          className="btn-hover inline-flex items-center gap-2 rounded-xl bg-[#FFD93D] px-4 py-2.5 font-display text-xs sm:text-sm font-bold text-[#263238] shadow-sm border border-[#E5BE1A] cursor-pointer whitespace-nowrap shrink-0"
        >
          <HelpCircle className="h-4 w-4 shrink-0" />
          <span>PETUNJUK PENGGUNAAN</span>
        </button>

        {!compact && onToggleHintMode && (
          <button
            type="button"
            onClick={onToggleHintMode}
            className={`btn-hover inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 font-display text-xs font-bold border cursor-pointer whitespace-nowrap shrink-0 ${
              hintModeActive
                ? 'bg-[#EEF0FF] text-[#3D4EC6] border-[#7B8CFF]'
                : 'bg-white text-[#263238]/80 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Lightbulb className="h-4 w-4 shrink-0" />
            <span>{hintModeActive ? 'Tutup Ringkasan Petunjuk' : 'Tampilkan Ringkasan Petunjuk'}</span>
          </button>
        )}
      </div>

      {hintModeActive && guide && (
        <div className="rounded-2xl bg-white/95 p-4 shadow-sm border border-[#7B8CFF]/40">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#5B6EE1] shrink-0" />
              <p className="font-display text-sm font-bold text-[#263238]">
                Ringkasan Cara Pakai: {guide.judulFitur}
              </p>
            </div>
            {onToggleHintMode && (
              <button
                type="button"
                onClick={onToggleHintMode}
                aria-label="Tutup ringkasan petunjuk"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-xs sm:text-sm text-[#263238]/85">
            {guide.langkahPenggunaan.slice(0, 4).map((step, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-bold text-[#0FA982] tabular-nums">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
