export type AppView =
  | 'beranda'
  | 'menu'
  | 'materi'
  | 'game1'
  | 'game2'
  | 'game3'
  | 'kuis'
  | 'hasil';

export interface MateriExample {
  baris: [string, string, string, string];
  penjelasan: string;
  rima?: string;
}

export interface MateriQuickCheck {
  pertanyaan: string;
  pilihan: string[];
  jawabanBenar: number;
  penjelasan: string;
}

export interface MateriModule {
  id: number;
  nomor: string;
  judul: string;
  ringkasan: string;
  warnaAksen: string;
  warnaLatar: string;
  poinUtama: string[];
  contohPantun: MateriExample[];
  tipsBelajar: string;
  latihanSingkat: MateriQuickCheck;
}

export interface Game1Round {
  id: number;
  tema: string;
  barisBenar: [string, string, string, string];
  petunjukMakna: string;
  penjelasan: string;
}

export interface Game2Round {
  id: number;
  baris: [string, string, string, string];
  jenisBenar: string;
  pilihan: string[];
  penjelasan: string;
}

export interface Game3Round {
  id: number;
  barisLengkap: [string, string, string, string];
  indeksKosong: number; // 0..3
  petunjukRima: string;
  pilihan: string[];
  jawabanBenar: number;
  penjelasan: string;
}

export interface QuizQuestion {
  id: number;
  pertanyaan: string;
  kutipanPantun?: [string, string, string, string];
  pilihan: [string, string, string, string];
  jawabanBenar: number;
  pembahasan: string;
  topik: string;
}

export interface GameHistoryItem {
  id: string;
  gameId: 'game1' | 'game2' | 'game3';
  gameTitle: string;
  score: number;
  maxScore: number;
  details: string;
  playedAt: string;
}

export interface QuizResultRecord {
  id: string;
  studentName: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  answers: Record<number, number>;
  submittedAt: string;
}

export interface StudentProgress {
  studentName: string;
  completedModules: number[];
  gameHistory: GameHistoryItem[];
  quizResults: QuizResultRecord[];
}

export interface ButtonGuide {
  nama: string;
  fungsi: string;
}

export interface HelpGuide {
  id: AppView;
  judulFitur: string;
  tujuanFitur: string;
  langkahPenggunaan: string[];
  caraMenyelesaikan: string;
  keteranganTombol: ButtonGuide[];
  peringatan?: string;
}

export interface LeaderboardEntry {
  id: string;
  studentName: string;
  bestScore: number;
  latestScore: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  attempts: number;
  submittedAt: string;
  source: 'supabase' | 'local';
}

