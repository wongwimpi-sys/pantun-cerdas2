-- ============================================================================
-- SKEMA TABEL SUPABASE UNTUK APLIKASI PANTUN CERDAS (SMK KELAS X)
-- Salin seluruh kode SQL ini ke menu SQL Editor di dashboard Supabase,
-- lalu klik "Run" untuk membuat tabel, indeks, hak akses (GRANT), RLS, dan realtime.
-- ============================================================================

-- 1. Tabel Data Siswa (otomatis terisi saat siswa klik MULAI BELAJAR)
create table if not exists public.students (
  id uuid default gen_random_uuid() primary key,
  student_name text not null,
  created_at timestamptz not null default now(),
  last_login_at timestamptz not null default now()
);

-- 2. Tabel Progres Materi Ajar (5 Modul)
create table if not exists public.learning_progress (
  id uuid default gen_random_uuid() primary key,
  student_name text not null,
  completed_modules integer[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- 3. Tabel Skor LKPD (LKPD 1, 2, dan 3)
create table if not exists public.game_scores (
  id uuid default gen_random_uuid() primary key,
  student_name text not null,
  game_id text not null,
  game_title text not null,
  score integer not null,
  max_score integer not null,
  details text,
  played_at timestamptz not null default now()
);

-- 4. Tabel Hasil Kuis Sumatif (20 Soal) & Sumber Data Grafik Beranda
create table if not exists public.quiz_results (
  id uuid default gen_random_uuid() primary key,
  student_name text not null,
  score integer not null,
  correct_count integer not null,
  wrong_count integer not null,
  total_questions integer not null default 20,
  answers jsonb not null default '{}'::jsonb,
  submitted_at timestamptz not null default now()
);

-- 5. Indeks untuk mempercepat query grafik peringkat nilai & riwayat siswa
create index if not exists idx_students_name
  on public.students (student_name);

create index if not exists idx_learning_progress_student
  on public.learning_progress (student_name, updated_at desc);

create index if not exists idx_game_scores_student
  on public.game_scores (student_name, played_at desc);

create index if not exists idx_quiz_results_leaderboard
  on public.quiz_results (score desc, submitted_at desc);

create index if not exists idx_quiz_results_student
  on public.quiz_results (student_name, submitted_at desc);

-- 6. Berikan hak akses role anon & authenticated (penting untuk mencegah "permission denied")
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.students to anon, authenticated;
grant select, insert, update, delete on table public.learning_progress to anon, authenticated;
grant select, insert, update, delete on table public.game_scores to anon, authenticated;
grant select, insert, update, delete on table public.quiz_results to anon, authenticated;

-- 7. Aktifkan Row Level Security (RLS)
alter table public.students enable row level security;
alter table public.learning_progress enable row level security;
alter table public.game_scores enable row level security;
alter table public.quiz_results enable row level security;

-- 8. Kebijakan akses publik agar siswa dapat menyimpan identitas, nilai LKPD, kuis & membaca grafik
drop policy if exists "Allow public read/insert students" on public.students;
create policy "Allow public read/insert students"
  on public.students for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Allow public read/insert learning_progress" on public.learning_progress;
create policy "Allow public read/insert learning_progress"
  on public.learning_progress for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Allow public read/insert game_scores" on public.game_scores;
create policy "Allow public read/insert game_scores"
  on public.game_scores for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Allow public read/insert quiz_results" on public.quiz_results;
create policy "Allow public read/insert quiz_results"
  on public.quiz_results for all
  to anon, authenticated
  using (true)
  with check (true);

-- 9. Aktifkan Supabase Realtime pada tabel quiz_results agar grafik Beranda update otomatis
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'quiz_results'
  ) then
    alter publication supabase_realtime add table public.quiz_results;
  end if;
end $$;
