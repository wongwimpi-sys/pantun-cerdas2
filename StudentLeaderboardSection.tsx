import {useCallback, useEffect, useState} from 'react';
import {AlertCircle, BarChart3, CheckCircle2, Medal, RefreshCw, Trophy, Users} from 'lucide-react';
import {
  fetchQuizLeaderboard,
  fetchSupabaseStatus,
  subscribeToQuizLeaderboard,
  type SupabaseStatus,
} from '../lib/storage';
import {LeaderboardEntry} from '../types';

interface StudentLeaderboardSectionProps {
  refreshTrigger?: number;
}

function getScoreBarColor(score: number): string {
  if (score >= 85) return '#16C79A';
  if (score >= 70) return '#7B8CFF';
  if (score >= 55) return '#FFD93D';
  return '#FF8E72';
}

function getScoreCategory(score: number): string {
  if (score >= 85) return 'Sangat Baik';
  if (score >= 70) return 'Baik';
  if (score >= 55) return 'Cukup';
  return 'Perlu Latihan';
}

export function StudentLeaderboardSection({refreshTrigger = 0}: StudentLeaderboardSectionProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [connectedToSupabase, setConnectedToSupabase] = useState(false);
  const [supabaseStatus, setSupabaseStatus] = useState<SupabaseStatus | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    const [result, status] = await Promise.all([fetchQuizLeaderboard(), fetchSupabaseStatus()]);
    setEntries(result.entries);
    setConnectedToSupabase(result.connectedToSupabase || status.configured);
    setSupabaseStatus(status);
    setErrorMsg(result.error || (status.configured && !status.tablesReady ? status.error || null : null));
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData, refreshTrigger]);

  useEffect(() => {
    const unsubscribe = subscribeToQuizLeaderboard(() => {
      loadData();
    });
    const timer = window.setInterval(() => {
      loadData();
    }, 15000);
    return () => {
      unsubscribe();
      window.clearInterval(timer);
    };
  }, [loadData]);

  const totalStudents = entries.length;
  const highestScore = totalStudents > 0 ? entries[0].bestScore : 0;
  const averageScore =
    totalStudents > 0
      ? Math.round(entries.reduce((sum, item) => sum + item.bestScore, 0) / totalStudents)
      : 0;

  const registeredCount = supabaseStatus?.tables?.students?.count ?? 0;
  const lkpdCount = supabaseStatus?.tables?.game_scores?.count ?? 0;

  const chartEntries = entries.slice(0, 12);
  const selectedEntry =
    entries.find((e) => e.id === selectedStudentId) || (entries.length > 0 ? entries[0] : null);

  return (
    <section
      aria-labelledby="leaderboard-heading"
      className="rounded-3xl bg-white p-6 sm:p-8 shadow-lg border-2 border-[#7B8CFF]/40 space-y-6"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <p className="font-display text-xs font-extrabold tracking-wide text-[#3D4EC6]">
            REKAP CAPAIAN SISWA ·{' '}
            {supabaseStatus?.tablesReady
              ? 'TERHUBUNG KE SUPABASE'
              : connectedToSupabase
              ? 'MEMERIKSA TABEL SUPABASE'
              : 'MENUNGGU KONFIGURASI SUPABASE'}
          </p>
          <h2 id="leaderboard-heading" className="font-display text-2xl font-extrabold text-[#263238]">
            Grafik Nilai &amp; Peringkat Siswa
          </h2>
          <p className="text-sm text-[#263238]/80 mt-0.5">
            Menampilkan grafik nilai kuis sumatif siswa yang telah mengerjakan dan daftar peringkat
            dari nilai tertinggi.
          </p>
        </div>

        <button
          type="button"
          onClick={loadData}
          disabled={loading}
          className="btn-hover inline-flex items-center gap-2 rounded-xl bg-[#EEF0FF] px-4 py-2.5 font-display text-xs sm:text-sm font-bold text-[#3D4EC6] border border-[#7B8CFF]/50 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Memuat...' : 'Muat Ulang Data'}</span>
        </button>
      </div>

      {/* Status Koneksi Supabase */}
      {supabaseStatus && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 border text-xs sm:text-sm ${
            supabaseStatus.tablesReady
              ? 'bg-[#E9FBF5] border-[#16C79A] text-[#0E624C]'
              : 'bg-[#FFF0EC] border-[#FF8E72] text-[#B71C1C]'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {supabaseStatus.tablesReady ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8F6D]" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-[#D84315]" />
            )}
            <span>
              {supabaseStatus.tablesReady
                ? 'Database Supabase aktif dan terhubung.'
                : supabaseStatus.configured
                ? `Supabase terkonfigurasi tetapi tabel belum siap (${supabaseStatus.error || 'cek SQL Editor'}).`
                : 'Variabel SUPABASE_URL dan SUPABASE_ANON_KEY belum terdeteksi di Secrets.'}
            </span>
          </div>

          {supabaseStatus.tablesReady && (
            <div className="font-semibold text-[#263238] tabular-nums">
              Siswa Terdaftar: <strong>{registeredCount}</strong> · Aktivitas LKPD:{' '}
              <strong>{lkpdCount}</strong> · Kuis Sumatif:{' '}
              <strong>{supabaseStatus.tables?.quiz_results?.count ?? totalStudents}</strong>
            </div>
          )}
        </div>
      )}

      {/* Summary KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="flex items-center gap-3 rounded-2xl bg-[#E9FBF5] p-4 border border-[#16C79A]/50">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16C79A] text-[#263238]">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#0E624C]">Siswa Mengerjakan Kuis</p>
            <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
              {totalStudents}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-[#FFFBEB] p-4 border border-[#FFD93D]">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFD93D] text-[#263238]">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#7A5D00]">Nilai Tertinggi</p>
            <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
              {totalStudents > 0 ? `${highestScore} / 100` : '-'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-[#EEF0FF] p-4 border border-[#7B8CFF]/50">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7B8CFF] text-white">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#3D4EC6]">Rata-Rata Kelas</p>
            <p className="font-display text-2xl font-extrabold text-[#263238] tabular-nums">
              {totalStudents > 0 ? `${averageScore} / 100` : '-'}
            </p>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-2xl bg-[#FFF0EC] p-4 border border-[#FF8E72] text-sm font-semibold text-[#B71C1C]">
          Terjadi kendala saat mengambil data dari Supabase: {errorMsg}. Pastikan file{' '}
          <code>supabase_schema.sql</code> sudah dijalankan di SQL Editor Supabase Anda.
        </div>
      )}

      {!loading && entries.length === 0 ? (
        <div className="rounded-2xl bg-[#FFF8E7] p-8 text-center border border-[#FFD93D]/80 space-y-2">
          <Trophy className="mx-auto h-10 w-10 text-[#E5BE1A]" />
          <h3 className="font-display text-lg font-bold text-[#263238]">
            Belum Ada Siswa yang Menyelesaikan Kuis Sumatif
          </h3>
          <p className="text-sm text-[#263238]/80 max-w-lg mx-auto">
            Masukkan nama lengkap di atas lalu kerjakan Kuis Sumatif (20 Soal). Nilai kamu akan
            otomatis tampil di grafik dan daftar peringkat tertinggi ini!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Grafik Nilai Siswa */}
          <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] p-5 border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[#263238]">
                Grafik Nilai Kuis Sumatif Siswa (Skala 0–100)
              </h3>
              <p className="text-xs font-semibold text-slate-500">
                {entries.length > 12 ? 'Menampilkan 12 nilai teratas' : `Total ${entries.length} siswa`}
              </p>
            </div>

            {/* Chart Area */}
            <div className="relative pt-6 pb-2">
              <div className="relative h-60 flex items-end gap-2 sm:gap-3 pl-9 pr-2 border-b-2 border-slate-300">
                {[100, 75, 50, 25, 0].map((tick) => (
                  <div
                    key={tick}
                    className="pointer-events-none absolute left-0 right-0 flex items-center"
                    style={{bottom: `${tick}%`}}
                  >
                    <span className="w-7 text-right text-[11px] font-bold text-slate-400 tabular-nums pr-1.5">
                      {tick}
                    </span>
                    <div className="flex-1 border-t border-dashed border-slate-200" />
                  </div>
                ))}

                {chartEntries.map((item, idx) => {
                  const barHeightPct = Math.max(item.bestScore, 4);
                  const barColor = getScoreBarColor(item.bestScore);
                  const isSelected = selectedEntry?.id === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedStudentId(item.id)}
                      title={`${item.studentName}: Nilai ${item.bestScore} (${item.correctCount}/${item.totalQuestions} benar)`}
                      className="group relative z-10 flex flex-1 flex-col items-center justify-end h-full min-w-[34px] cursor-pointer focus:outline-none"
                    >
                      <span className="mb-1 font-display text-xs font-extrabold text-[#263238] tabular-nums">
                        {item.bestScore}
                      </span>
                      <div
                        className={`w-full max-w-[44px] rounded-t-xl transition-transform duration-200 group-hover:-translate-y-1 ${
                          isSelected ? 'ring-2 ring-[#263238] ring-offset-1' : ''
                        }`}
                        style={{
                          height: `${barHeightPct}%`,
                          backgroundColor: barColor,
                        }}
                      />
                      <span className="sr-only">
                        Peringkat {idx + 1}: {item.studentName} nilai {item.bestScore}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2 sm:gap-3 pl-9 pr-2 mt-2">
                {chartEntries.map((item, idx) => (
                  <div key={item.id} className="flex-1 min-w-[34px] text-center">
                    <p
                      className="truncate text-[11px] font-bold text-[#263238]"
                      title={item.studentName}
                    >
                      {item.studentName.split(' ')[0]}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-400 tabular-nums">
                      #{idx + 1}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {selectedEntry && (
              <div className="rounded-xl bg-white p-3.5 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <div>
                  <span className="font-bold text-[#263238]">{selectedEntry.studentName}</span>
                  <span className="text-slate-400 mx-1.5">·</span>
                  <span className="font-semibold text-[#0E624C]">
                    {getScoreCategory(selectedEntry.bestScore)}
                  </span>
                </div>
                <div className="font-semibold text-[#263238]/85 tabular-nums">
                  Nilai Tertinggi: <strong>{selectedEntry.bestScore}</strong> · Benar:{' '}
                  <strong>
                    {selectedEntry.correctCount}/{selectedEntry.totalQuestions}
                  </strong>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#263238]/80 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-[#16C79A]" />
                <span>85–100 (Sangat Baik)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-[#7B8CFF]" />
                <span>70–84 (Baik)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-[#FFD93D]" />
                <span>55–69 (Cukup)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-[#FF8E72]" />
                <span>&lt;55 (Perlu Latihan)</span>
              </span>
            </div>
          </div>

          {/* Right: Daftar Nama Siswa Mulai dari Nilai Tertinggi */}
          <div className="lg:col-span-5 rounded-2xl bg-[#FFF8E7] p-5 border border-[#FFD93D] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Medal className="h-5 w-5 text-[#D97706]" />
                <h3 className="font-display text-base font-bold text-[#263238]">
                  Daftar Peringkat Siswa
                </h3>
              </div>
              <span className="text-xs font-bold text-[#7A5D00]">Nilai Tertinggi → Terendah</span>
            </div>

            <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
              {entries.map((entry, idx) => {
                const rank = idx + 1;
                const rankBg =
                  rank === 1
                    ? 'bg-[#FFD93D] text-[#263238]'
                    : rank === 2
                    ? 'bg-[#E2E8F0] text-[#263238]'
                    : rank === 3
                    ? 'bg-[#FF8E72] text-white'
                    : 'bg-white text-[#263238] border border-slate-200';

                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedStudentId(entry.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl bg-white p-3 text-left border transition cursor-pointer ${
                      selectedEntry?.id === entry.id
                        ? 'border-[#5B6EE1] ring-1 ring-[#5B6EE1]'
                        : 'border-amber-200/80 hover:border-[#7B8CFF]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-extrabold tabular-nums ${rankBg}`}
                      >
                        {rank}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[#263238] truncate">
                          {entry.studentName}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          Benar {entry.correctCount}/{entry.totalQuestions} · {entry.attempts}x kuis
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span
                        className="inline-block rounded-lg px-2.5 py-1 font-display text-sm font-extrabold text-[#263238] tabular-nums"
                        style={{backgroundColor: getScoreBarColor(entry.bestScore) + '33'}}
                      >
                        {entry.bestScore}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
