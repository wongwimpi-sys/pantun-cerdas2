import {useEffect, useState} from 'react';
import {Download} from 'lucide-react';
import {BerandaPage} from './components/BerandaPage';
import {Game1SusunPage} from './components/Game1SusunPage';
import {Game2TebakPage} from './components/Game2TebakPage';
import {Game3LengkapiPage} from './components/Game3LengkapiPage';
import {HasilBelajarPage} from './components/HasilBelajarPage';
import {HelpModal} from './components/HelpModal';
import {KuisPage} from './components/KuisPage';
import {MainMenuPage} from './components/MainMenuPage';
import {MateriPage} from './components/MateriPage';
import {TopBar} from './components/TopBar';
import {HELP_GUIDES} from './data/helpGuides';
import {
  clearActiveStudentName,
  fetchStudentProgressWithSupabase,
  getSavedStudentName,
  loadLocalProgress,
  recordGameScore,
  recordQuizResult,
  registerStudentSession,
  saveActiveStudentName,
  syncModuleProgress,
} from './lib/storage';
import {AppView, QuizResultRecord, StudentProgress} from './types';

export default function App() {
  const [studentName, setStudentName] = useState<string>(() => getSavedStudentName());
  const [currentView, setCurrentView] = useState<AppView>(() =>
    getSavedStudentName() ? 'menu' : 'beranda'
  );
  const [progress, setProgress] = useState<StudentProgress>(() =>
    loadLocalProgress(getSavedStudentName())
  );
  const [helpOpen, setHelpOpen] = useState(false);
  const [hintModeActive, setHintModeActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [openReviewOnHasil, setOpenReviewOnHasil] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [leaderboardRefreshKey, setLeaderboardRefreshKey] = useState(0);

  useEffect(() => {
    if (!studentName.trim()) return;
    let active = true;
    registerStudentSession(studentName).catch(() => {});
    fetchStudentProgressWithSupabase(studentName).then((loaded) => {
      if (active) {
        setProgress(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, [studentName]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const handleStartLearning = async (name: string) => {
    saveActiveStudentName(name);
    setStudentName(name);
    setProgress(loadLocalProgress(name));
    setCurrentView('menu');
    window.scrollTo({top: 0, behavior: 'smooth'});

    const res = await registerStudentSession(name);
    if (res.syncedToSupabase) {
      showToast(`Data siswa "${name}" berhasil tersimpan ke Supabase!`);
    } else if (res.configured && res.error) {
      showToast(`Gagal simpan ke Supabase: ${res.error}`);
    }
  };

  const handleLogout = () => {
    clearActiveStudentName();
    setStudentName('');
    setProgress(loadLocalProgress(''));
    setHelpOpen(false);
    setOpenReviewOnHasil(false);
    setCurrentView('beranda');
    showToast('Kamu telah keluar. Silakan masukkan nama siswa untuk belajar kembali.');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleNavigate = (view: AppView) => {
    if (view !== 'beranda' && !studentName.trim()) {
      setCurrentView('beranda');
      showToast('Masukkan nama lengkap kamu terlebih dahulu untuk memulai.');
      return;
    }
    if (view !== 'hasil') {
      setOpenReviewOnHasil(false);
    }
    setCurrentView(view);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleCompleteModule = async (moduleId: number) => {
    const updated = Array.from(new Set([...progress.completedModules, moduleId])).sort(
      (a, b) => a - b
    );
    setProgress((prev) => ({...prev, completedModules: updated}));
    await syncModuleProgress(studentName, updated);
  };

  const handleFinishGame = async (
    gameId: 'game1' | 'game2' | 'game3',
    gameTitle: string,
    score: number,
    maxScore: number,
    details: string
  ) => {
    const {entry, syncedToSupabase, error} = await recordGameScore(studentName, {
      gameId,
      gameTitle,
      score,
      maxScore,
      details,
    });
    setProgress((prev) => ({
      ...prev,
      gameHistory: [entry, ...prev.gameHistory].slice(0, 30),
    }));
    if (syncedToSupabase) {
      showToast(`Nilai ${gameTitle} berhasil masuk ke Supabase!`);
    } else if (error) {
      showToast(`Tersimpan lokal (Supabase error: ${error})`);
    } else {
      showToast(`Nilai ${gameTitle} berhasil disimpan!`);
    }
  };

  const handleSubmitQuiz = async (result: Omit<QuizResultRecord, 'id' | 'submittedAt'>) => {
    const {record, syncedToSupabase, error} = await recordQuizResult(result);
    setProgress((prev) => ({
      ...prev,
      quizResults: [record, ...prev.quizResults].slice(0, 20),
    }));
    setLeaderboardRefreshKey((prev) => prev + 1);
    if (syncedToSupabase) {
      showToast('Hasil Kuis Sumatif berhasil masuk ke Supabase!');
    } else if (error) {
      showToast(`Tersimpan lokal (Supabase error: ${error})`);
    } else {
      showToast('Hasil Kuis Sumatif berhasil disimpan!');
    }
  };

  const activeHelpGuide = HELP_GUIDES[currentView];

  return (
    <div className="min-h-screen bg-melayu-motif flex flex-col">
      <TopBar
        currentView={currentView}
        studentName={studentName}
        soundEnabled={soundEnabled}
        hintModeActive={hintModeActive}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onToggleHintMode={() => setHintModeActive((prev) => !prev)}
        onOpenHelp={() => setHelpOpen(true)}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      {/* Non-blocking Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-40 rounded-2xl bg-[#263238] px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-xl border border-[#16C79A]"
        >
          {toastMessage}
        </div>
      )}

      <div className="flex-1">
        {currentView === 'beranda' && (
          <BerandaPage
            initialName={studentName}
            onStartLearning={handleStartLearning}
            onOpenHelp={() => setHelpOpen(true)}
            guide={HELP_GUIDES.beranda}
            hintModeActive={hintModeActive}
            onToggleHintMode={() => setHintModeActive((prev) => !prev)}
            leaderboardRefreshKey={leaderboardRefreshKey}
          />
        )}

        {currentView === 'menu' && (
          <MainMenuPage
            studentName={studentName}
            progress={progress}
            onSelectView={handleNavigate}
            onOpenHelp={() => setHelpOpen(true)}
            onLogout={handleLogout}
            guide={HELP_GUIDES.menu}
            hintModeActive={hintModeActive}
            onToggleHintMode={() => setHintModeActive((prev) => !prev)}
          />
        )}

        {currentView === 'materi' && (
          <MateriPage
            completedModules={progress.completedModules}
            onCompleteModule={handleCompleteModule}
            onBackToMenu={() => handleNavigate('menu')}
            onGoToGames={() => handleNavigate('menu')}
            onOpenHelp={() => setHelpOpen(true)}
            guide={HELP_GUIDES.materi}
            hintModeActive={hintModeActive}
            onToggleHintMode={() => setHintModeActive((prev) => !prev)}
            soundEnabled={soundEnabled}
          />
        )}

        {currentView === 'game1' && (
          <Game1SusunPage
            onFinishGame={(score, maxScore, details) =>
              handleFinishGame('game1', 'LKPD 1: Susun Pantun', score, maxScore, details)
            }
            onBackToMenu={() => handleNavigate('menu')}
            onOpenHelp={() => setHelpOpen(true)}
            guide={HELP_GUIDES.game1}
            hintModeActive={hintModeActive}
            onToggleHintMode={() => setHintModeActive((prev) => !prev)}
            soundEnabled={soundEnabled}
          />
        )}

        {currentView === 'game2' && (
          <Game2TebakPage
            onFinishGame={(score, maxScore, details) =>
              handleFinishGame('game2', 'LKPD 2: Tebak Jenis Pantun', score, maxScore, details)
            }
            onBackToMenu={() => handleNavigate('menu')}
            onOpenHelp={() => setHelpOpen(true)}
            guide={HELP_GUIDES.game2}
            hintModeActive={hintModeActive}
            onToggleHintMode={() => setHintModeActive((prev) => !prev)}
            soundEnabled={soundEnabled}
          />
        )}

        {currentView === 'game3' && (
          <Game3LengkapiPage
            onFinishGame={(score, maxScore, details) =>
              handleFinishGame('game3', 'LKPD 3: Lengkapi Pantun', score, maxScore, details)
            }
            onBackToMenu={() => handleNavigate('menu')}
            onOpenHelp={() => setHelpOpen(true)}
            guide={HELP_GUIDES.game3}
            hintModeActive={hintModeActive}
            onToggleHintMode={() => setHintModeActive((prev) => !prev)}
            soundEnabled={soundEnabled}
          />
        )}

        {currentView === 'kuis' && (
          <KuisPage
            studentName={studentName}
            onSubmitQuiz={handleSubmitQuiz}
            onGoToHasil={(openReview) => {
              setOpenReviewOnHasil(Boolean(openReview));
              handleNavigate('hasil');
            }}
            onBackToMenu={() => handleNavigate('menu')}
            onOpenHelp={() => setHelpOpen(true)}
            guide={HELP_GUIDES.kuis}
            hintModeActive={hintModeActive}
            onToggleHintMode={() => setHintModeActive((prev) => !prev)}
            soundEnabled={soundEnabled}
          />
        )}

        {currentView === 'hasil' && (
          <HasilBelajarPage
            studentName={studentName}
            progress={progress}
            defaultOpenReview={openReviewOnHasil}
            onGoToQuiz={() => handleNavigate('kuis')}
            onBackToMenu={() => handleNavigate('menu')}
            onBackToHome={() => handleNavigate('beranda')}
            onOpenHelp={() => setHelpOpen(true)}
            guide={HELP_GUIDES.hasil}
            hintModeActive={hintModeActive}
            onToggleHintMode={() => setHintModeActive((prev) => !prev)}
          />
        )}
      </div>

      {/* Quiet Footer */}
      <footer className="mt-12 border-t border-[#16C79A]/25 bg-white/80 px-4 py-4 text-center text-xs text-[#263238]/75">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>PANTUN CERDAS · Media Pembelajaran Interaktif Bahasa Indonesia SMK Kelas X</span>
          <a
            href="/download/index.html"
            download="index.html"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#16C79A]/15 px-3 py-1.5 font-bold text-[#0F9D77] transition hover:bg-[#16C79A] hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh index.html Lengkap (Single-File)
          </a>
        </div>
      </footer>

      {/* Context-Sensitive Help Modal */}
      <HelpModal
        guide={activeHelpGuide}
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
      />
    </div>
  );
}
