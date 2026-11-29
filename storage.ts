import {GameHistoryItem, LeaderboardEntry, QuizResultRecord, StudentProgress} from '../types';
import {getSupabaseClient} from './supabase';

const STORAGE_KEY_PREFIX = 'pantun_cerdas_progress_v2_';
const ACTIVE_STUDENT_KEY = 'pantun_cerdas_active_student';

function normalizeKey(studentName: string): string {
  return STORAGE_KEY_PREFIX + studentName.trim().toLowerCase().replace(/\s+/g, '_');
}

export function getSavedStudentName(): string {
  try {
    return localStorage.getItem(ACTIVE_STUDENT_KEY) || '';
  } catch {
    return '';
  }
}

export function saveActiveStudentName(name: string) {
  try {
    localStorage.setItem(ACTIVE_STUDENT_KEY, name.trim());
  } catch {
    // Ignore storage error
  }
}

export function clearActiveStudentName() {
  try {
    localStorage.removeItem(ACTIVE_STUDENT_KEY);
  } catch {
    // Ignore storage error
  }
}

export function loadLocalProgress(studentName: string): StudentProgress {
  const cleanName = studentName.trim();
  const empty: StudentProgress = {
    studentName: cleanName,
    completedModules: [],
    gameHistory: [],
    quizResults: [],
  };
  if (!cleanName) return empty;
  try {
    const raw = localStorage.getItem(normalizeKey(cleanName));
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as StudentProgress;
    return {
      studentName: cleanName,
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      gameHistory: Array.isArray(parsed.gameHistory) ? parsed.gameHistory : [],
      quizResults: Array.isArray(parsed.quizResults) ? parsed.quizResults : [],
    };
  } catch {
    return empty;
  }
}

export function saveLocalProgress(progress: StudentProgress) {
  if (!progress.studentName.trim()) return;
  try {
    localStorage.setItem(normalizeKey(progress.studentName), JSON.stringify(progress));
  } catch {
    // Ignore quota errors
  }
}

async function postJson<T>(url: string, body: unknown): Promise<T | null> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export interface SupabaseStatus {
  configured: boolean;
  tablesReady: boolean;
  tables?: Record<string, {ok: boolean; count: number; error?: string}>;
  error?: string;
  message?: string;
}

export async function fetchSupabaseStatus(): Promise<SupabaseStatus> {
  const serverRes = await getJson<SupabaseStatus>('/api/supabase/status');
  if (serverRes) {
    return serverRes;
  }
  const client = getSupabaseClient();
  if (!client) {
    return {
      configured: false,
      tablesReady: false,
      message: 'Backend /api/supabase/status tidak terjangkau dan variabel VITE_ belum diatur.',
    };
  }
  const {error} = await client.from('quiz_results').select('id').limit(1);
  return {
    configured: true,
    tablesReady: !error,
    error: error?.message,
  };
}

export async function registerStudentSession(
  studentName: string
): Promise<{syncedToSupabase: boolean; configured: boolean; error?: string}> {
  const cleanName = studentName.trim();
  if (!cleanName) return {syncedToSupabase: false, configured: false};

  // 1. Try server-side API route first (reads AI Studio runtime Secrets)
  const serverRes = await postJson<{ok: boolean; configured: boolean; error?: string}>(
    '/api/students/login',
    {studentName: cleanName}
  );
  if (serverRes && serverRes.configured) {
    return {
      syncedToSupabase: serverRes.ok,
      configured: true,
      error: serverRes.error,
    };
  }

  // 2. Fallback to direct browser Supabase client if VITE_ vars exist
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      syncedToSupabase: false,
      configured: false,
      error: serverRes?.error,
    };
  }

  try {
    const now = new Date().toISOString();
    const {error: studentErr} = await supabase.from('students').insert({
      student_name: cleanName,
      created_at: now,
      last_login_at: now,
    });
    const {data: existingProg} = await supabase
      .from('learning_progress')
      .select('id')
      .eq('student_name', cleanName)
      .limit(1);

    let progErrMsg: string | undefined;
    if (!existingProg || existingProg.length === 0) {
      const {error: progErr} = await supabase.from('learning_progress').insert({
        student_name: cleanName,
        completed_modules: [],
        updated_at: now,
      });
      if (progErr) progErrMsg = progErr.message;
    }

    return {
      syncedToSupabase: !progErrMsg,
      configured: true,
      error: progErrMsg || studentErr?.message,
    };
  } catch (err) {
    return {
      syncedToSupabase: false,
      configured: true,
      error: err instanceof Error ? err.message : 'Gagal menyimpan data siswa ke Supabase.',
    };
  }
}

export async function syncModuleProgress(
  studentName: string,
  completedModules: number[]
): Promise<{syncedToSupabase: boolean; error?: string}> {
  const current = loadLocalProgress(studentName);
  const updated: StudentProgress = {
    ...current,
    studentName,
    completedModules: Array.from(new Set(completedModules)).sort((a, b) => a - b),
  };
  saveLocalProgress(updated);

  const serverRes = await postJson<{ok: boolean; configured: boolean; error?: string}>(
    '/api/progress/modules',
    {studentName, completedModules: updated.completedModules}
  );
  if (serverRes && serverRes.configured) {
    return {syncedToSupabase: serverRes.ok, error: serverRes.error};
  }

  const supabase = getSupabaseClient();
  if (!supabase) return {syncedToSupabase: false};

  try {
    const {error} = await supabase.from('learning_progress').insert({
      student_name: studentName,
      completed_modules: updated.completedModules,
      updated_at: new Date().toISOString(),
    });
    return {syncedToSupabase: !error, error: error?.message};
  } catch (err) {
    return {
      syncedToSupabase: false,
      error: err instanceof Error ? err.message : 'Gagal menyinkronkan modul.',
    };
  }
}

export async function recordGameScore(
  studentName: string,
  item: Omit<GameHistoryItem, 'id' | 'playedAt'>
): Promise<{entry: GameHistoryItem; syncedToSupabase: boolean; error?: string}> {
  const entry: GameHistoryItem = {
    ...item,
    id: `game_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    playedAt: new Date().toISOString(),
  };

  const current = loadLocalProgress(studentName);
  const updated: StudentProgress = {
    ...current,
    studentName,
    gameHistory: [entry, ...current.gameHistory].slice(0, 30),
  };
  saveLocalProgress(updated);

  const serverRes = await postJson<{ok: boolean; configured: boolean; error?: string}>('/api/games', {
    studentName,
    gameId: entry.gameId,
    gameTitle: entry.gameTitle,
    score: entry.score,
    maxScore: entry.maxScore,
    details: entry.details,
    playedAt: entry.playedAt,
  });
  if (serverRes && serverRes.configured) {
    return {entry, syncedToSupabase: serverRes.ok, error: serverRes.error};
  }

  const supabase = getSupabaseClient();
  if (!supabase) return {entry, syncedToSupabase: false};

  try {
    const {error} = await supabase.from('game_scores').insert({
      student_name: studentName,
      game_id: entry.gameId,
      game_title: entry.gameTitle,
      score: entry.score,
      max_score: entry.maxScore,
      details: entry.details,
      played_at: entry.playedAt,
    });
    return {entry, syncedToSupabase: !error, error: error?.message};
  } catch (err) {
    return {
      entry,
      syncedToSupabase: false,
      error: err instanceof Error ? err.message : 'Gagal menyimpan nilai LKPD.',
    };
  }
}

export async function recordQuizResult(
  result: Omit<QuizResultRecord, 'id' | 'submittedAt'>
): Promise<{record: QuizResultRecord; syncedToSupabase: boolean; error?: string}> {
  const record: QuizResultRecord = {
    ...result,
    id: `quiz_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    submittedAt: new Date().toISOString(),
  };

  const current = loadLocalProgress(result.studentName);
  const updated: StudentProgress = {
    ...current,
    studentName: result.studentName,
    quizResults: [record, ...current.quizResults].slice(0, 20),
  };
  saveLocalProgress(updated);

  const serverRes = await postJson<{ok: boolean; configured: boolean; error?: string}>('/api/quiz', {
    studentName: record.studentName,
    score: record.score,
    correctCount: record.correctCount,
    wrongCount: record.wrongCount,
    totalQuestions: record.totalQuestions,
    answers: record.answers,
    submittedAt: record.submittedAt,
  });
  if (serverRes && serverRes.configured) {
    return {record, syncedToSupabase: serverRes.ok, error: serverRes.error};
  }

  const supabase = getSupabaseClient();
  if (!supabase) return {record, syncedToSupabase: false};

  try {
    const {error} = await supabase.from('quiz_results').insert({
      student_name: record.studentName,
      score: record.score,
      correct_count: record.correctCount,
      wrong_count: record.wrongCount,
      total_questions: record.totalQuestions,
      answers: record.answers,
      submitted_at: record.submittedAt,
    });
    return {record, syncedToSupabase: !error, error: error?.message};
  } catch (err) {
    return {
      record,
      syncedToSupabase: false,
      error: err instanceof Error ? err.message : 'Gagal menyimpan nilai kuis.',
    };
  }
}

export async function fetchStudentProgressWithSupabase(studentName: string): Promise<StudentProgress> {
  const local = loadLocalProgress(studentName);
  const cleanName = studentName.trim();
  if (!cleanName) return local;

  const serverData = await getJson<{
    ok: boolean;
    configured: boolean;
    completedModules?: number[];
    gameHistory?: Record<string, unknown>[];
    quizResults?: Record<string, unknown>[];
  }>(`/api/progress/${encodeURIComponent(cleanName)}`);

  if (serverData && serverData.configured && serverData.ok) {
    const mergedModules = Array.isArray(serverData.completedModules)
      ? Array.from(new Set([...local.completedModules, ...serverData.completedModules])).sort(
          (a, b) => a - b
        )
      : local.completedModules;

    const remoteGames: GameHistoryItem[] = Array.isArray(serverData.gameHistory)
      ? serverData.gameHistory.map((row) => ({
          id: String(row.id),
          gameId: row.game_id as 'game1' | 'game2' | 'game3',
          gameTitle: String(row.game_title || ''),
          score: Number(row.score ?? 0),
          maxScore: Number(row.max_score ?? 100),
          details: String(row.details || ''),
          playedAt: String(row.played_at || new Date().toISOString()),
        }))
      : [];

    const remoteQuizzes: QuizResultRecord[] = Array.isArray(serverData.quizResults)
      ? serverData.quizResults.map((row) => ({
          id: String(row.id),
          studentName: String(row.student_name || cleanName),
          score: Number(row.score ?? 0),
          correctCount: Number(row.correct_count ?? 0),
          wrongCount: Number(row.wrong_count ?? 0),
          totalQuestions: Number(row.total_questions ?? 20),
          answers: (row.answers as Record<number, number>) || {},
          submittedAt: String(row.submitted_at || new Date().toISOString()),
        }))
      : [];

    const merged: StudentProgress = {
      studentName: cleanName,
      completedModules: mergedModules,
      gameHistory: remoteGames.length > 0 ? remoteGames : local.gameHistory,
      quizResults: remoteQuizzes.length > 0 ? remoteQuizzes : local.quizResults,
    };

    saveLocalProgress(merged);
    return merged;
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return local;
  }

  try {
    const [quizRes, gameRes, modRes] = await Promise.all([
      supabase
        .from('quiz_results')
        .select('*')
        .eq('student_name', cleanName)
        .order('submitted_at', {ascending: false})
        .limit(20),
      supabase
        .from('game_scores')
        .select('*')
        .eq('student_name', cleanName)
        .order('played_at', {ascending: false})
        .limit(30),
      supabase
        .from('learning_progress')
        .select('*')
        .eq('student_name', cleanName)
        .order('updated_at', {ascending: false})
        .limit(1),
    ]);

    const mergedModules =
      modRes.data && modRes.data.length > 0 && Array.isArray(modRes.data[0].completed_modules)
        ? Array.from(new Set([...local.completedModules, ...modRes.data[0].completed_modules])).sort(
            (a, b) => a - b
          )
        : local.completedModules;

    const remoteGames: GameHistoryItem[] = Array.isArray(gameRes.data)
      ? gameRes.data.map((row) => ({
          id: String(row.id),
          gameId: row.game_id,
          gameTitle: row.game_title,
          score: row.score,
          maxScore: row.max_score,
          details: row.details || '',
          playedAt: row.played_at,
        }))
      : [];

    const remoteQuizzes: QuizResultRecord[] = Array.isArray(quizRes.data)
      ? quizRes.data.map((row) => ({
          id: String(row.id),
          studentName: row.student_name,
          score: row.score,
          correctCount: row.correct_count,
          wrongCount: row.wrong_count,
          totalQuestions: row.total_questions || 20,
          answers: row.answers || {},
          submittedAt: row.submitted_at,
        }))
      : [];

    const merged: StudentProgress = {
      studentName: cleanName,
      completedModules: mergedModules,
      gameHistory: remoteGames.length > 0 ? remoteGames : local.gameHistory,
      quizResults: remoteQuizzes.length > 0 ? remoteQuizzes : local.quizResults,
    };

    saveLocalProgress(merged);
    return merged;
  } catch {
    return local;
  }
}

function aggregateQuizRecords(
  records: {
    id: string;
    studentName: string;
    score: number;
    correctCount: number;
    wrongCount: number;
    totalQuestions: number;
    submittedAt: string;
  }[],
  source: 'supabase' | 'local'
): LeaderboardEntry[] {
  const byStudent = new Map<string, LeaderboardEntry>();

  for (const row of records) {
    const cleanName = (row.studentName || '').trim();
    if (!cleanName) continue;
    const key = cleanName.toLowerCase();
    const existing = byStudent.get(key);

    if (!existing) {
      byStudent.set(key, {
        id: row.id,
        studentName: cleanName,
        bestScore: row.score,
        latestScore: row.score,
        correctCount: row.correctCount,
        wrongCount: row.wrongCount,
        totalQuestions: row.totalQuestions || 20,
        attempts: 1,
        submittedAt: row.submittedAt,
        source,
      });
    } else {
      existing.attempts += 1;
      if (new Date(row.submittedAt).getTime() > new Date(existing.submittedAt).getTime()) {
        existing.latestScore = row.score;
        existing.submittedAt = row.submittedAt;
      }
      if (
        row.score > existing.bestScore ||
        (row.score === existing.bestScore && row.correctCount > existing.correctCount)
      ) {
        existing.bestScore = row.score;
        existing.correctCount = row.correctCount;
        existing.wrongCount = row.wrongCount;
        existing.totalQuestions = row.totalQuestions || 20;
      }
    }
  }

  return Array.from(byStudent.values()).sort((a, b) => {
    if (b.bestScore !== a.bestScore) return b.bestScore - a.bestScore;
    if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
    return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
  });
}

function loadAllLocalQuizRecords(): LeaderboardEntry[] {
  const collected: {
    id: string;
    studentName: string;
    score: number;
    correctCount: number;
    wrongCount: number;
    totalQuestions: number;
    submittedAt: string;
  }[] = [];

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(STORAGE_KEY_PREFIX)) continue;
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as StudentProgress;
      if (!Array.isArray(parsed.quizResults)) continue;
      for (const q of parsed.quizResults) {
        collected.push({
          id: q.id,
          studentName: q.studentName || parsed.studentName,
          score: q.score,
          correctCount: q.correctCount,
          wrongCount: q.wrongCount,
          totalQuestions: q.totalQuestions || 20,
          submittedAt: q.submittedAt,
        });
      }
    }
  } catch {
    // Ignore localStorage parse errors
  }

  return aggregateQuizRecords(collected, 'local');
}

export async function fetchQuizLeaderboard(): Promise<{
  entries: LeaderboardEntry[];
  connectedToSupabase: boolean;
  error?: string;
}> {
  // 1. Try server-side Express proxy first
  const serverRes = await getJson<{
    ok: boolean;
    configured: boolean;
    rows?: Record<string, unknown>[];
    error?: string;
  }>('/api/leaderboard');

  if (serverRes && serverRes.configured) {
    if (!serverRes.ok) {
      return {
        entries: loadAllLocalQuizRecords(),
        connectedToSupabase: true,
        error: serverRes.error || 'Gagal membaca tabel quiz_results di Supabase.',
      };
    }

    const mapped = (serverRes.rows || []).map((row) => ({
      id: String(row.id),
      studentName: String(row.student_name || ''),
      score: Number(row.score ?? 0),
      correctCount: Number(row.correct_count ?? 0),
      wrongCount: Number(row.wrong_count ?? 0),
      totalQuestions: Number(row.total_questions ?? 20),
      submittedAt: String(row.submitted_at || new Date().toISOString()),
    }));

    return {
      entries: aggregateQuizRecords(mapped, 'supabase'),
      connectedToSupabase: true,
    };
  }

  // 2. Fallback to browser Supabase client if VITE_ vars exist
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      entries: loadAllLocalQuizRecords(),
      connectedToSupabase: false,
    };
  }

  try {
    const {data, error} = await supabase
      .from('quiz_results')
      .select('id, student_name, score, correct_count, wrong_count, total_questions, submitted_at')
      .order('score', {ascending: false})
      .order('submitted_at', {ascending: false})
      .limit(300);

    if (error) {
      return {
        entries: loadAllLocalQuizRecords(),
        connectedToSupabase: true,
        error: error.message,
      };
    }

    const mapped = (data || []).map((row) => ({
      id: String(row.id),
      studentName: String(row.student_name || ''),
      score: Number(row.score ?? 0),
      correctCount: Number(row.correct_count ?? 0),
      wrongCount: Number(row.wrong_count ?? 0),
      totalQuestions: Number(row.total_questions ?? 20),
      submittedAt: String(row.submitted_at || new Date().toISOString()),
    }));

    return {
      entries: aggregateQuizRecords(mapped, 'supabase'),
      connectedToSupabase: true,
    };
  } catch (err) {
    return {
      entries: loadAllLocalQuizRecords(),
      connectedToSupabase: true,
      error: err instanceof Error ? err.message : 'Gagal memuat data Supabase.',
    };
  }
}

export function subscribeToQuizLeaderboard(onUpdate: () => void): () => void {
  const supabase = getSupabaseClient();
  if (!supabase) return () => {};

  const channel = supabase
    .channel('quiz_results_leaderboard')
    .on(
      'postgres_changes',
      {event: '*', schema: 'public', table: 'quiz_results'},
      () => {
        onUpdate();
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel).catch(() => {});
  };
}

export function getMotivationMessage(scorePercentage: number): {
  judul: string;
  pesan: string;
  tier: 'tinggi' | 'menengah' | 'semangat';
} {
  if (scorePercentage >= 85) {
    return {
      judul: 'Prestasi Gemilang!',
      pesan: 'Luar biasa! Terus tingkatkan kemampuanmu!',
      tier: 'tinggi',
    };
  }
  if (scorePercentage >= 70) {
    return {
      judul: 'Bagus Sekali!',
      pesan: 'Hebat! Kamu semakin memahami pantun!',
      tier: 'menengah',
    };
  }
  return {
    judul: 'Tetap Semangat!',
    pesan: 'Jangan menyerah, ayo belajar kembali!',
    tier: 'semangat',
  };
}
