import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import {createClient, type SupabaseClient} from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getServerSupabase(): {client: SupabaseClient | null; urlConfigured: boolean; keyConfigured: boolean} {
  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    ''
  ).trim();

  const urlConfigured = Boolean(url && url.startsWith('http'));
  const keyConfigured = Boolean(key && key.length > 10);

  if (!urlConfigured || !keyConfigured) {
    return {client: null, urlConfigured, keyConfigured};
  }

  return {
    client: createClient(url, key, {auth: {persistSession: false}}),
    urlConfigured,
    keyConfigured,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  // 1. Check Supabase connectivity & schema readiness across all 4 tables
  app.get('/api/supabase/status', async (_req: Request, res: Response) => {
    try {
      const {client, urlConfigured, keyConfigured} = getServerSupabase();
      if (!client) {
        res.json({
          configured: false,
          urlConfigured,
          keyConfigured,
          tablesReady: false,
          tables: {},
          message: 'Variabel SUPABASE_URL dan SUPABASE_ANON_KEY belum diatur di environment/Secrets.',
        });
        return;
      }

      const tableNames = ['students', 'learning_progress', 'game_scores', 'quiz_results'] as const;
      const checks = await Promise.all(
        tableNames.map(async (table) => {
          const {count, error} = await client
            .from(table)
            .select('*', {count: 'exact', head: true});
          return {
            table,
            ok: !error,
            count: count ?? 0,
            error: error?.message,
          };
        })
      );

      const tables: Record<string, {ok: boolean; count: number; error?: string}> = {};
      for (const item of checks) {
        tables[item.table] = {ok: item.ok, count: item.count, error: item.error};
      }

      const firstError = checks.find((c) => !c.ok);
      res.json({
        configured: true,
        urlConfigured,
        keyConfigured,
        tablesReady: !firstError,
        tables,
        error: firstError ? `${firstError.table}: ${firstError.error}` : undefined,
      });
    } catch (err) {
      res.status(500).json({
        configured: true,
        tablesReady: false,
        tables: {},
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  // 2. Register student login (saves student name immediately to Supabase)
  app.post('/api/students/login', async (req: Request, res: Response) => {
    const studentName = String(req.body?.studentName || '').trim();
    if (studentName.length < 2) {
      res.status(400).json({ok: false, error: 'Nama siswa minimal 2 karakter.'});
      return;
    }

    const {client} = getServerSupabase();
    if (!client) {
      res.json({ok: false, configured: false, error: 'Supabase belum dikonfigurasi di server.'});
      return;
    }

    const now = new Date().toISOString();
    let anyError: string | null = null;

    // Try upserting/recording in students table (ignore if table wasn't created yet)
    const {data: existingStudent, error: studentSelectErr} = await client
      .from('students')
      .select('id')
      .eq('student_name', studentName)
      .limit(1);

    if (!studentSelectErr) {
      if (existingStudent && existingStudent.length > 0) {
        const {error} = await client
          .from('students')
          .update({last_login_at: now})
          .eq('id', existingStudent[0].id);
        if (error) anyError = error.message;
      } else {
        const {error} = await client.from('students').insert({
          student_name: studentName,
          created_at: now,
          last_login_at: now,
        });
        if (error) anyError = error.message;
      }
    }

    // Ensure learning_progress row exists for this student so student data is always recorded
    const {data: existingProg, error: progSelectErr} = await client
      .from('learning_progress')
      .select('id')
      .eq('student_name', studentName)
      .limit(1);

    if (progSelectErr) {
      anyError = progSelectErr.message;
    } else if (!existingProg || existingProg.length === 0) {
      const {error: insertErr} = await client.from('learning_progress').insert({
        student_name: studentName,
        completed_modules: [],
        updated_at: now,
      });
      if (insertErr) anyError = insertErr.message;
    }

    res.json({
      ok: !anyError,
      configured: true,
      error: anyError || undefined,
    });
  });

  // 3. Fetch student progress from Supabase
  app.get('/api/progress/:studentName', async (req: Request, res: Response) => {
    const studentName = decodeURIComponent(String(req.params.studentName || '')).trim();
    if (!studentName) {
      res.status(400).json({ok: false, error: 'Nama siswa diperlukan.'});
      return;
    }

    const {client} = getServerSupabase();
    if (!client) {
      res.json({ok: false, configured: false});
      return;
    }

    const [quizRes, gameRes, modRes] = await Promise.all([
      client
        .from('quiz_results')
        .select('*')
        .eq('student_name', studentName)
        .order('submitted_at', {ascending: false})
        .limit(20),
      client
        .from('game_scores')
        .select('*')
        .eq('student_name', studentName)
        .order('played_at', {ascending: false})
        .limit(30),
      client
        .from('learning_progress')
        .select('*')
        .eq('student_name', studentName)
        .order('updated_at', {ascending: false})
        .limit(1),
    ]);

    res.json({
      ok: !quizRes.error && !gameRes.error && !modRes.error,
      configured: true,
      completedModules:
        modRes.data && modRes.data.length > 0 && Array.isArray(modRes.data[0].completed_modules)
          ? modRes.data[0].completed_modules
          : [],
      gameHistory: Array.isArray(gameRes.data) ? gameRes.data : [],
      quizResults: Array.isArray(quizRes.data) ? quizRes.data : [],
      error: quizRes.error?.message || gameRes.error?.message || modRes.error?.message,
    });
  });

  // 4. Sync module progress
  app.post('/api/progress/modules', async (req: Request, res: Response) => {
    const studentName = String(req.body?.studentName || '').trim();
    const completedModules = Array.isArray(req.body?.completedModules)
      ? req.body.completedModules.map(Number)
      : [];

    if (!studentName) {
      res.status(400).json({ok: false, error: 'Nama siswa diperlukan.'});
      return;
    }

    const {client} = getServerSupabase();
    if (!client) {
      res.json({ok: false, configured: false, error: 'Supabase belum dikonfigurasi di server.'});
      return;
    }

    const now = new Date().toISOString();
    const {data: existing, error: selectErr} = await client
      .from('learning_progress')
      .select('id, completed_modules')
      .eq('student_name', studentName)
      .order('updated_at', {ascending: false})
      .limit(1);

    if (selectErr) {
      res.json({ok: false, configured: true, error: selectErr.message});
      return;
    }

    if (existing && existing.length > 0) {
      const merged = Array.from(
        new Set([...(existing[0].completed_modules || []), ...completedModules])
      ).sort((a, b) => a - b);
      const {error: updateErr} = await client
        .from('learning_progress')
        .update({completed_modules: merged, updated_at: now})
        .eq('id', existing[0].id);

      res.json({ok: !updateErr, configured: true, error: updateErr?.message});
      return;
    }

    const {error: insertErr} = await client.from('learning_progress').insert({
      student_name: studentName,
      completed_modules: completedModules,
      updated_at: now,
    });

    res.json({ok: !insertErr, configured: true, error: insertErr?.message});
  });

  // 5. Record LKPD / Game score
  app.post('/api/games', async (req: Request, res: Response) => {
    const studentName = String(req.body?.studentName || '').trim();
    const gameId = String(req.body?.gameId || '').trim();
    const gameTitle = String(req.body?.gameTitle || '').trim();
    const score = Number(req.body?.score ?? 0);
    const maxScore = Number(req.body?.maxScore ?? 100);
    const details = String(req.body?.details || '');
    const playedAt = String(req.body?.playedAt || new Date().toISOString());

    if (!studentName || !gameId) {
      res.status(400).json({ok: false, error: 'Data LKPD tidak lengkap.'});
      return;
    }

    const {client} = getServerSupabase();
    if (!client) {
      res.json({ok: false, configured: false, error: 'Supabase belum dikonfigurasi di server.'});
      return;
    }

    const {error} = await client.from('game_scores').insert({
      student_name: studentName,
      game_id: gameId,
      game_title: gameTitle,
      score,
      max_score: maxScore,
      details,
      played_at: playedAt,
    });

    res.json({ok: !error, configured: true, error: error?.message});
  });

  // 6. Record Kuis Sumatif result
  app.post('/api/quiz', async (req: Request, res: Response) => {
    const studentName = String(req.body?.studentName || '').trim();
    const score = Number(req.body?.score ?? 0);
    const correctCount = Number(req.body?.correctCount ?? 0);
    const wrongCount = Number(req.body?.wrongCount ?? 0);
    const totalQuestions = Number(req.body?.totalQuestions ?? 20);
    const answers = req.body?.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
    const submittedAt = String(req.body?.submittedAt || new Date().toISOString());

    if (!studentName) {
      res.status(400).json({ok: false, error: 'Nama siswa diperlukan.'});
      return;
    }

    const {client} = getServerSupabase();
    if (!client) {
      res.json({ok: false, configured: false, error: 'Supabase belum dikonfigurasi di server.'});
      return;
    }

    const {error} = await client.from('quiz_results').insert({
      student_name: studentName,
      score,
      correct_count: correctCount,
      wrong_count: wrongCount,
      total_questions: totalQuestions,
      answers,
      submitted_at: submittedAt,
    });

    res.json({ok: !error, configured: true, error: error?.message});
  });

  // 7. Fetch leaderboard for Beranda chart & ranking
  app.get('/api/leaderboard', async (_req: Request, res: Response) => {
    const {client} = getServerSupabase();
    if (!client) {
      res.json({ok: false, configured: false, rows: []});
      return;
    }

    const {data, error} = await client
      .from('quiz_results')
      .select('id, student_name, score, correct_count, wrong_count, total_questions, submitted_at')
      .order('score', {ascending: false})
      .order('submitted_at', {ascending: false})
      .limit(300);

    if (error) {
      res.json({ok: false, configured: true, rows: [], error: error.message});
      return;
    }

    res.json({ok: true, configured: true, rows: data || []});
  });

  // 8. Serve downloadable standalone single-file index.html
  app.get('/download/index.html', (_req: Request, res: Response) => {
    const standalonePath = path.resolve(__dirname, 'download', 'index.html');
    if (fs.existsSync(standalonePath)) {
      res.download(standalonePath, 'index.html');
    } else {
      res.status(404).send('Standalone index.html not found.');
    }
  });

  // Mount Vite in dev or serve built dist in prod
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const portArgIdx = process.argv.findIndex((arg) => arg === '--port' || arg.startsWith('--port='));
  let cliPort: number | undefined;
  if (portArgIdx !== -1) {
    const arg = process.argv[portArgIdx];
    const val = arg.includes('=') ? arg.split('=')[1] : process.argv[portArgIdx + 1];
    if (val && !Number.isNaN(Number(val))) {
      cliPort = Number(val);
    }
  } else {
    const positionalPort = process.argv.slice(2).find((arg) => /^\d{2,5}$/.test(arg));
    if (positionalPort) {
      cliPort = Number(positionalPort);
    }
  }
  const rawEnvPort = process.env.PORT;
  const envPort =
    rawEnvPort && rawEnvPort !== process.env.NGINX_PORT && !Number.isNaN(Number(rawEnvPort))
      ? Number(rawEnvPort)
      : undefined;
  const port = cliPort || envPort || Number(process.env.DEFAULT_APP_PORT || 3000);

  app.listen(port, '0.0.0.0', () => {
    console.log(`PANTUN CERDAS server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
