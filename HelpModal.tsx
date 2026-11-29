import {useEffect} from 'react';
import {AlertTriangle, BookOpen, CheckCircle2, MousePointerClick, X} from 'lucide-react';
import {HelpGuide} from '../types';

interface HelpModalProps {
  guide: HelpGuide | null;
  isOpen: boolean;
  onClose: () => void;
}

export function HelpModal({guide, isOpen, onClose}: HelpModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !guide) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#263238]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#16C79A]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gradient Modal Header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-5 text-white"
          style={{background: 'linear-gradient(135deg, #0FA982 0%, #5B6EE1 100%)'}}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/20">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-white/90">
                PETUNJUK PENGGUNAAN FITUR
              </p>
              <h2 id="help-modal-title" className="font-display text-lg sm:text-xl font-bold truncate">
                {guide.judulFitur}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup petunjuk"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white transition hover:bg-white/30 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-6 p-6 text-[#263238]">
          {/* Tujuan Fitur */}
          <section className="rounded-2xl bg-[#FFF8E7] p-4 border border-[#FFD93D]/60">
            <h3 className="font-display text-sm font-bold text-[#263238] mb-1.5">
              Tujuan Fitur
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#263238]/90">
              {guide.tujuanFitur}
            </p>
          </section>

          {/* Peringatan Khusus jika ada */}
          {guide.peringatan && (
            <section className="flex items-start gap-3 rounded-2xl bg-[#FFF0EC] p-4 border border-[#FF8E72]">
              <AlertTriangle className="h-5 w-5 shrink-0 text-[#D84315] mt-0.5" />
              <div>
                <h3 className="font-display text-sm font-bold text-[#B71C1C]">Perhatian Penting</h3>
                <p className="text-sm font-semibold text-[#263238]">{guide.peringatan}</p>
              </div>
            </section>
          )}

          {/* Langkah-Langkah Penggunaan */}
          <section>
            <h3 className="font-display text-base font-bold text-[#263238] mb-3">
              Langkah-Langkah Penggunaan
            </h3>
            <ol className="space-y-2.5">
              {guide.langkahPenggunaan.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl bg-[#F8FAFC] p-3 border border-slate-200/80"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#16C79A] text-xs font-extrabold text-[#102A24] tabular-nums">
                    {index + 1}
                  </span>
                  <span className="text-sm sm:text-base leading-snug pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Cara Menyelesaikan Aktivitas */}
          <section className="rounded-2xl bg-[#E9FBF5] p-4 border border-[#16C79A]/50">
            <div className="flex items-center gap-2 mb-1.5">
              <CheckCircle2 className="h-5 w-5 text-[#0E8F6D]" />
              <h3 className="font-display text-sm font-bold text-[#0E624C]">
                Cara Menyelesaikan Aktivitas
              </h3>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#263238]">
              {guide.caraMenyelesaikan}
            </p>
          </section>

          {/* Keterangan Tombol */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <MousePointerClick className="h-5 w-5 text-[#5B6EE1]" />
              <h3 className="font-display text-base font-bold text-[#263238]">
                Keterangan Tombol yang Tersedia
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {guide.keteranganTombol.map((btn, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#EEF0FF]/70 p-3 border border-[#7B8CFF]/30"
                >
                  <p className="font-display text-xs font-bold text-[#3D4EC6] mb-1">
                    {btn.nama}
                  </p>
                  <p className="text-xs sm:text-sm text-[#263238]/85 leading-snug">{btn.fungsi}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer Action */}
        <div className="sticky bottom-0 flex justify-end border-t border-slate-200 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-hover inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold text-white shadow-md cursor-pointer whitespace-nowrap"
            style={{background: 'linear-gradient(135deg, #0FA982 0%, #16C79A 100%)'}}
          >
            TUTUP PETUNJUK
          </button>
        </div>
      </div>
    </div>
  );
}
