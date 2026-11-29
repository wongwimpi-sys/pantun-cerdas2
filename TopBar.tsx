import {
  Award,
  BookOpen,
  Gamepad2,
  HelpCircle,
  Home,
  LayoutGrid,
  Lightbulb,
  LogOut,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {AppView} from '../types';

interface TopBarProps {
  currentView: AppView;
  studentName: string;
  soundEnabled: boolean;
  hintModeActive: boolean;
  onToggleSound: () => void;
  onToggleHintMode: () => void;
  onOpenHelp: () => void;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function TopBar({
  currentView,
  studentName,
  soundEnabled,
  hintModeActive,
  onToggleSound,
  onToggleHintMode,
  onOpenHelp,
  onNavigate,
  onLogout,
}: TopBarProps) {
  const isLoggedIn = Boolean(studentName.trim());

  const navItems: {id: AppView; label: string; icon: typeof Home}[] = [
    {id: 'beranda', label: 'Beranda', icon: Home},
    {id: 'menu', label: 'Menu', icon: LayoutGrid},
    {id: 'materi', label: 'Materi', icon: BookOpen},
    {id: 'kuis', label: 'Kuis Sumatif', icon: Gamepad2},
    {id: 'hasil', label: 'Hasil', icon: Award},
  ];

  return (
    <header
      className="sticky top-0 z-40 shadow-md text-white"
      style={{background: 'linear-gradient(120deg, #0FA982 0%, #5B6EE1 60%, #FF80AB 100%)'}}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate(isLoggedIn ? 'menu' : 'beranda')}
          className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFD93D] text-[#263238] font-display font-extrabold text-base shadow-sm">
            PC
          </span>
          <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
            PANTUN CERDAS
          </span>
        </button>

        {/* Center Navigation Links on Desktop */}
        {isLoggedIn && (
          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold">
            {navItems.map((item) => {
              const active =
                currentView === item.id ||
                (item.id === 'menu' &&
                  (currentView === 'game1' || currentView === 'game2' || currentView === 'game3'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`whitespace-nowrap shrink-0 pb-0.5 transition cursor-pointer ${
                    active
                      ? 'text-[#FFD93D] border-b-2 border-[#FFD93D]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Controls: Sound Toggle, Hint Mode, Global Help (?) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleHintMode}
            title={hintModeActive ? 'Matikan Mode Petunjuk Cepat' : 'Aktifkan Mode Petunjuk Cepat'}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
              hintModeActive
                ? 'bg-white text-[#3D4EC6] shadow-sm'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>Mode Petunjuk</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Nonaktifkan suara notifikasi' : 'Aktifkan suara notifikasi'}
            title={soundEnabled ? 'Suara Aktif' : 'Suara Nonaktif'}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-2.5 sm:px-3 py-2 text-xs font-bold text-white transition hover:bg-white/30 cursor-pointer whitespace-nowrap shrink-0"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span className="hidden md:inline">{soundEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            aria-label="Buka bantuan halaman ini"
            className="btn-hover inline-flex items-center gap-1.5 rounded-xl bg-[#FFD93D] px-3 py-2 font-display text-xs font-extrabold text-[#263238] shadow-sm cursor-pointer whitespace-nowrap shrink-0"
          >
            <HelpCircle className="h-4 w-4" />
            <span>Bantuan</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation bar for quick Home / Menu / Logout when student is active */}
      {isLoggedIn && (
        <div className="border-t border-white/20 bg-black/10 px-4 py-1.5 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 overflow-x-auto">
              {currentView !== 'beranda' && (
                <button
                  type="button"
                  onClick={() => onNavigate('beranda')}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/20 px-2.5 py-1 font-bold text-white hover:bg-white/30 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span>KEMBALI KE BERANDA</span>
                </button>
              )}
              {currentView !== 'menu' && (
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/20 px-2.5 py-1 font-bold text-white hover:bg-white/30 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>KEMBALI KE MENU</span>
                </button>
              )}
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <p className="font-semibold text-white/95 truncate max-w-[160px] sm:max-w-xs">
                Siswa: {studentName}
              </p>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1 rounded-lg bg-[#FF8E72] px-2.5 py-1 font-display font-extrabold text-[#263238] shadow-xs hover:brightness-105 cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>KELUAR</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
