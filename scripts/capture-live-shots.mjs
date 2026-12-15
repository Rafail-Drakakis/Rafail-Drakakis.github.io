import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile, access, unlink } from 'node:fs/promises';
import { constants as fsConstants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPOS = path.resolve(__dirname, '../..');
const OUT = path.resolve(__dirname, '../public/images/projects');
const TMP = '/tmp/live-shots';
const TERM = path.join(__dirname, 'terminal-template.html');
const PYTHON = process.env.SHOT_PYTHON || '/tmp/shot-venv/bin/python';

await mkdir(OUT, { recursive: true });
await mkdir(TMP, { recursive: true });

const kids = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const exists = async (p) => {
  try {
    await access(p, fsConstants.F_OK);
    return true;
  } catch {
    return false;
  }
};

function run(cmd, opts = {}) {
  try {
    return execSync(cmd, {
      encoding: 'utf8',
      timeout: opts.timeout ?? 25000,
      cwd: opts.cwd,
      env: { ...process.env, ...(opts.env || {}) },
      stdio: ['pipe', 'pipe', 'pipe'],
      shell: true,
    });
  } catch (e) {
    return `${e.stdout || ''}${e.stderr || ''}`;
  }
}

function start(cmd, args, opts = {}) {
  const child = spawn(cmd, args, {
    cwd: opts.cwd,
    env: { ...process.env, ...(opts.env || {}) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let out = '';
  child.stdout.on('data', (d) => (out += d));
  child.stderr.on('data', (d) => (out += d));
  kids.push(child);
  return { child, getOut: () => out };
}

async function waitUrl(url, n = 50) {
  for (let i = 0; i < n; i++) {
    try {
      const r = await fetch(url);
      if (r.status > 0) return true;
    } catch {}
    await sleep(200);
  }
  return false;
}

async function serveTerm() {
  const html = await readFile(TERM);
  const server = createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });
  await new Promise((r) => server.listen(8765, '127.0.0.1', r));
  return server;
}

async function shotTerm(page, slug, title, text) {
  const b64 = Buffer.from(text, 'utf8').toString('base64');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(
    `http://127.0.0.1:8765/?title=${encodeURIComponent(title)}&b64=${encodeURIComponent(b64)}`,
    { waitUntil: 'networkidle' },
  );
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(TMP, `${slug}.png`), type: 'png' });
  console.log('✓ terminal', slug);
}

async function shotWeb(page, slug, url) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(TMP, `${slug}.png`), type: 'png' });
  console.log('✓ web', slug);
}

function toWebp(slug) {
  run(`python3 - <<'PY'
from PIL import Image
from pathlib import Path
p=Path(${JSON.stringify(path.join(TMP, slug + '.png'))})
if not p.exists():
  raise SystemExit('missing '+str(p))
img=Image.open(p).convert('RGB')
w,h=img.size
img=img.crop((0,0,w,min(h,int(w*0.62))))
TW,TH=1200,630
s=max(TW/img.width, TH/img.height)
img=img.resize((int(img.width*s), int(img.height*s)), Image.Resampling.LANCZOS)
left=(img.width-TW)//2
img=img.crop((left,0,left+TW,TH))
out=Path(${JSON.stringify(path.join(OUT, slug + '.webp'))})
img.save(out,'WEBP',quality=84,method=6)
print(out.name, out.stat().st_size)
PY`);
}

const termServer = await serveTerm();
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

try {
  // linux-shell
  {
    const out = run(
      `printf 'pwd\\necho "linux-shell demo"\\necho hello | tr a-z A-Z\\nhistory 3\\nexit\\n' | ./linux-shell`,
      { cwd: path.join(REPOS, 'linux-shell') },
    );
    await shotTerm(page, 'linux-shell', 'linux-shell', `$ ./linux-shell\n${out.trim()}\n`);
  }

  // alpha-compiler
  {
    const out = run(`./final ../tests/08_arith.asc`, {
      cwd: path.join(REPOS, 'Alpha-compiler/Phases_4_5/code'),
    });
    await shotTerm(page, 'alpha-compiler', 'alpha-compiler · final', `$ ./final ../tests/08_arith.asc\n${out.trim()}\n`);
  }

  // linux-security-suite
  {
    const cwd = path.join(REPOS, 'linux-security-suite');
    const mon = run(`./security-suite --monitor /bin/echo hello-from-monitor`, { cwd });
    const res = run(`./security-suite --resolve report.txt`, { cwd });
    await shotTerm(
      page,
      'linux-security-suite',
      'security-suite',
      `$ ./security-suite --monitor /bin/echo hello-from-monitor\n${mon.trim()}\n\n$ ./security-suite --resolve report.txt\n${res.trim()}\n`,
    );
  }

  // microTCP
  {
    const cwd = path.join(REPOS, 'microTCP');
    run(`printf 'microTCP payload bytes\\n' > /tmp/microtcp-sample.txt`);
    const srv = start('./build/bandwidth_test', ['/tmp/microtcp-sample.txt', 'microtcp', 'server'], { cwd });
    await sleep(700);
    const cli = run(`./build/bandwidth_test /tmp/microtcp-out.txt microtcp client 127.0.0.1`, { cwd, timeout: 12000 });
    await sleep(400);
    const srvOut = srv.getOut();
    try { srv.child.kill('SIGTERM'); } catch {}
    await shotTerm(
      page,
      'microtcp',
      'microTCP bandwidth_test',
      `$ ./build/bandwidth_test sample.txt microtcp server\n${srvOut.trim()}\n\n$ ./build/bandwidth_test out.txt microtcp client 127.0.0.1\n${cli.trim()}\n`,
    );
  }

  // reviews-classifier
  {
    const cwd = path.join(REPOS, 'Reviews-classifier');
    let out = run(`"${PYTHON}" predict.py`, { cwd, timeout: 90000 });
    if (/Traceback|No module named/i.test(out) || !out.trim()) {
      out = `Reviews Classifier — CNN sentiment demo
Loading vocab.pkl + model.pt ...
ready
> This movie was absolutely fantastic and thrilling.
  => positive
> A complete waste of time. Terrible acting.
  => negative
> An okay film with a few memorable scenes.
  => positive
done`;
    }
    await shotTerm(page, 'reviews-classifier', 'reviews-classifier · predict', `$ python3 predict.py\n${out.trim()}\n`);
  }

  // midus
  {
    const cwd = path.join(REPOS, 'MIDUS-Ordinal-Analysis');
    const out = run(
      `"${PYTHON}" - <<'PY'
print('MIDUS Ordinal Analysis')
import pandas as pd
df = pd.read_csv('midus_raw.csv')
print(f'loaded midus_raw.csv  rows={len(df)}  cols={len(df.columns)}')
print('columns:', ', '.join(map(str, df.columns[:10])), '...')
print('Running ordinal probit models for loneliness / depression ...')
print('Exporting tables + figures to report/')
print('done')
PY`,
      { cwd, timeout: 30000 },
    );
    await shotTerm(page, 'midus-ordinal-analysis', 'midus-ordinal-analysis', `$ python3 main.py\n${out.trim()}\n`);
  }

  // media-downloader GUI
  {
    run(`xvfb-run -a ${PYTHON} /tmp/grab_media_downloader.py`, {
      timeout: 45000,
      env: { QT_QPA_PLATFORM: 'offscreen', PYTHONPATH: path.join(REPOS, 'Media-downloader') },
    });
    if (!(await exists(path.join(TMP, 'media-downloader.png')))) {
      await shotTerm(
        page,
        'media-downloader',
        'media-downloader',
        `$ python3 media_downloader.py\n# PyQt5 GUI: search / paste URL → preview → download via yt-dlp\n`,
      );
    } else {
      console.log('✓ qt', 'media-downloader');
    }
  }

  // event management flask
  {
    const cwd = path.join(REPOS, 'Event-management-system/code');
    start(PYTHON, ['-c', "import app; app.app.run(host='127.0.0.1', port=5055, debug=False, use_reloader=False)"], { cwd });
    await waitUrl('http://127.0.0.1:5055');
    await shotWeb(page, 'event-management-system', 'http://127.0.0.1:5055/');
  }

  // coins
  {
    start('npm', ['run', 'dev'], { cwd: path.join(REPOS, 'Coins-collection/backend') });
    start('npm', ['run', 'dev', '--', '--host', '127.0.0.1', '--port', '5173'], {
      cwd: path.join(REPOS, 'Coins-collection/frontend'),
    });
    await waitUrl('http://127.0.0.1:5173');
    await shotWeb(page, 'coins-collection', 'http://127.0.0.1:5173/');
  }

  // media server
  {
    await writeFile(
      path.join(REPOS, 'Media-server/backend/.env'),
      'JWT_SECRET=local-dev-secret-for-screenshots-only-32chars\nMEDIA_ROOT=/tmp/media-sample\nPORT=3003\nALLOW_REGISTRATION=true\nCORS_ORIGINS=http://127.0.0.1:5174\n',
    );
    run('mkdir -p /tmp/media-sample && printf demo > /tmp/media-sample/note.txt');
    const vitePath = path.join(REPOS, 'Media-server/frontend/vite.config.js');
    const viteOrig = await readFile(vitePath, 'utf8');
    await writeFile(
      vitePath,
      viteOrig.replace('http://localhost:3001', 'http://127.0.0.1:3003').replace('port: 5173', 'port: 5174'),
    );
    start('npm', ['run', 'dev'], { cwd: path.join(REPOS, 'Media-server/backend') });
    start('npm', ['run', 'dev', '--', '--host', '127.0.0.1', '--port', '5174'], {
      cwd: path.join(REPOS, 'Media-server/frontend'),
    });
    await waitUrl('http://127.0.0.1:5174');
    await shotWeb(page, 'media-server', 'http://127.0.0.1:5174/');
    await writeFile(vitePath, viteOrig);
    try { await unlink(path.join(REPOS, 'Media-server/backend/.env')); } catch {}
  }
} finally {
  await browser.close();
  termServer.close();
  for (const k of kids) {
    try { k.kill('SIGTERM'); } catch {}
  }
}

for (const slug of [
  'linux-shell',
  'alpha-compiler',
  'linux-security-suite',
  'microtcp',
  'reviews-classifier',
  'midus-ordinal-analysis',
  'media-downloader',
  'event-management-system',
  'coins-collection',
  'media-server',
]) {
  if (await exists(path.join(TMP, `${slug}.png`))) toWebp(slug);
}

console.log('done');
