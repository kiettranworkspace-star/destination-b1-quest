// Destination B1 Quest — Real Playable Arcade Games (Learn While Playing!)
// 1. 🚀 Word Meteor Blaster (HTML5 Canvas 60fps Space Shooter)
// 2. 🐍 Vocab Snake Quest (HTML5 Canvas Arcade Snake)
// 3. 🃏 Memory Flip Arena (Interactive 3D Concentration Card Game)

import { playSound, speakEnglish, launchConfetti } from './sound-fx.js?v=home-preview-4';

const HS_STORAGE = 'destination_b1_arcade_highscores_v1';

function loadHighScores() {
  try { return JSON.parse(localStorage.getItem(HS_STORAGE) || '{}'); } catch (_) { return {}; }
}

function saveHighScore(gameKey, score) {
  const hs = loadHighScores();
  if (!hs[gameKey] || score > hs[gameKey]) {
    hs[gameKey] = score;
    try { localStorage.setItem(HS_STORAGE, JSON.stringify(hs)); } catch (_) {}
    return true;
  }
  return false;
}

export function getArcadeHighScores() {
  return loadHighScores();
}

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function shortMeaning(str, maxLen = 30) {
  const clean = String(str || '').trim();
  return clean.length > maxLen ? clean.slice(0, maxLen - 1) + '…' : clean;
}

function escapeCardText(value) {
  return String(value ?? '').replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[char]));
}

// Track active cleanup function so switching tabs/games cleanly stops requestAnimationFrame & listeners
let activeCleanup = null;
let activeCheckpoint = null;

export function getActiveArcadeCheckpoint() {
  const checkpoint = activeCheckpoint?.();
  return checkpoint ? structuredClone(checkpoint) : null;
}

export function stopActiveArcadeGame() {
  if (activeCleanup) {
    try { activeCleanup(); } catch (_) {}
    activeCleanup = null;
  }
  activeCheckpoint = null;
}

/* ============================================================================
   GAME 1: 🚀 WORD METEOR BLASTER (HTML5 Canvas Space Shooter)
   ============================================================================ */
export function mountMeteorBlaster({ container, getVocabPool, isSoundEnabled, getSpeechRate, onAwardXp, checkpoint, onCheckpointChange }) {
  stopActiveArcadeGame();
  const hs = loadHighScores().meteor || 0;

  container.innerHTML = `
    <div class="arcade-shell">
      <div class="arcade-hud">
        <div class="arcade-hud-group">
          <span class="arcade-pill pill-score">🏆 Điểm: <strong id="mb-score">0</strong></span>
          <span class="arcade-pill pill-combo">🔥 Combo: <strong id="mb-combo">x1</strong></span>
          <span class="arcade-pill pill-wave">🌊 Wave: <strong id="mb-wave">1</strong></span>
        </div>
        <div class="arcade-hud-group">
          <span class="arcade-pill pill-hearts" id="mb-hearts">❤️❤️❤️</span>
          <span class="arcade-pill pill-best">👑 Kỷ lục: <strong id="mb-best">${hs}</strong></span>
        </div>
      </div>

      <div class="arcade-target-bar" id="mb-target-bar">
        <span>🎯 MỤC TIÊU BẮN:</span>
        <strong id="mb-target-text">Nhấn "Bắt đầu bay" để vào trận!</strong>
      </div>

      <div class="arcade-canvas-wrap">
        <canvas id="mb-canvas" width="760" height="440"></canvas>
        <div class="arcade-overlay" id="mb-overlay">
          <div class="arcade-overlay-card">
            <div style="font-size:44px;line-height:1;">🚀</div>
            <h3 style="margin:6px 0 4px;font-size:22px;font-weight:900;">Bắn Thiên Thạch Từ Vựng</h3>
            <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);max-width:400px;">
              Xem <strong>nghĩa tiếng Việt</strong> trên radar rồi <strong>nhấp chuột / chạm trực tiếp</strong> vào thiên thạch tiếng Anh đúng để bắn tia laser tiêu diệt trước khi nó rơi xuống phi thuyền!
            </p>
            <button type="button" id="mb-start-btn" class="btn-3d btn-green btn-lg">▶ Bắt đầu bay!</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#mb-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = container.querySelector('#mb-overlay');
  const scoreEl = container.querySelector('#mb-score');
  const comboEl = container.querySelector('#mb-combo');
  const waveEl = container.querySelector('#mb-wave');
  const heartsEl = container.querySelector('#mb-hearts');
  const bestEl = container.querySelector('#mb-best');
  const targetTextEl = container.querySelector('#mb-target-text');

  const W = canvas.width;
  const H = canvas.height;
  let rafId = null;
  let running = false;
  let paused = false;
  let score = 0;
  let combo = 0;
  let hearts = 3;
  let wave = 1;
  let hits = 0;
  let shipX = W / 2;
  let targetWord = null;
  let meteors = [];
  let lasers = [];
  let particles = [];
  let stars = Array.from({ length: 65 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.8 + Math.random() * 1.8,
    speed: 0.35 + Math.random() * 1.1
  }));

  function updateHud() {
    if (scoreEl) scoreEl.textContent = String(score);
    if (comboEl) comboEl.textContent = `x${Math.max(1, combo)}`;
    if (waveEl) waveEl.textContent = String(wave);
    if (heartsEl) heartsEl.textContent = '❤️'.repeat(Math.max(0, hearts)) + '🖤'.repeat(Math.max(0, 3 - hearts));
  }

  function spawnWave() {
    const pool = getVocabPool();
    if (pool.length < 4) return;
    const shuffled = shuffle(pool);
    targetWord = shuffled[0];
    const distractors = [];
    const seenParents = new Set([String(targetWord.parentId ?? targetWord.id)]);
    for (const cand of shuffled.slice(1)) {
      const pKey = String(cand.parentId ?? cand.id);
      if (seenParents.has(pKey)) continue;
      seenParents.add(pKey);
      distractors.push(cand);
      if (distractors.length >= 3) break;
    }
    while (distractors.length < 3 && distractors.length + 1 < shuffled.length) {
      const cand = shuffled.find(c => c.id !== targetWord.id && !distractors.includes(c));
      if (!cand) break;
      distractors.push(cand);
    }
    const picked = [targetWord, ...distractors];
    if (targetTextEl) {
      targetTextEl.textContent = targetWord.isMultiSense
        ? `"${targetWord.meaning}" ${targetWord.cue || `(${targetWord.pos})`}`
        : `"${targetWord.meaning}"`;
    }

    const slots = shuffle([0, 1, 2, 3]);
    const baseSpeed = 0.55 + Math.min(1.4, (wave - 1) * 0.14);
    meteors = picked.map((item, idx) => {
      const slot = slots[idx];
      const pad = 95;
      const laneW = (W - pad * 2) / 4;
      return {
        item,
        isTarget: item.id === targetWord.id,
        x: pad + slot * laneW + laneW / 2 + (Math.random() * 24 - 12),
        y: -36 - idx * 32 - Math.random() * 28,
        vy: baseSpeed + Math.random() * 0.25,
        r: 44,
        wobble: Math.random() * Math.PI * 2,
        color: ['#6366f1', '#0ea5e9', '#8b5cf6', '#f59e0b'][idx % 4]
      };
    });
  }

  function spawnBurst(x, y, color, count = 20) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 1.6 + Math.random() * 4.2;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        color,
        size: 2.5 + Math.random() * 4
      });
    }
  }

  function endGame() {
    running = false;
    const isNewBest = saveHighScore('meteor', score);
    const best = loadHighScores().meteor || score;
    if (bestEl) bestEl.textContent = String(best);
    const earnedXp = Math.min(50, Math.floor(score / 25) * 5);
    if (earnedXp > 0) onAwardXp?.(earnedXp);
    if (isNewBest && score > 0) launchConfetti();

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="arcade-overlay-card animate-pop">
        <div style="font-size:44px;line-height:1;">${isNewBest && score > 0 ? '👑' : '🚀'}</div>
        <h3 style="margin:6px 0 4px;font-size:22px;font-weight:900;">${isNewBest && score > 0 ? 'Kỷ lục mới!' : 'Kết thúc chuyến bay!'}</h3>
        <div style="font-size:15px;font-weight:800;margin-bottom:10px;">
          Điểm: <span style="color:var(--green-text);">${score}</span> · Wave ${wave} · +${earnedXp} XP ⚡
        </div>
        <button type="button" id="mb-start-btn" class="btn-3d btn-green btn-lg">🔄 Chơi ván mới</button>
      </div>
    `;
    overlay.querySelector('#mb-start-btn')?.addEventListener('click', startGame);
    onCheckpointChange?.();
  }

  function startGame() {
    paused = false;
    score = 0;
    combo = 0;
    hearts = 3;
    wave = 1;
    hits = 0;
    lasers = [];
    particles = [];
    running = true;
    overlay.classList.add('hidden');
    updateHud();
    spawnWave();
    onCheckpointChange?.();
  }

  function handleCanvasClick(e) {
    if (!running) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = W / rect.width;
    const scaleY = H / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;

    shipX = Math.max(40, Math.min(W - 40, mx));
    lasers.push({ x1: shipX, y1: H - 54, x2: mx, y2: my, life: 1, color: '#38bdf8' });

    // Check meteor hit
    const hitIdx = meteors.findIndex(m => Math.hypot(mx - m.x, my - m.y) <= m.r + 18);
    if (hitIdx < 0) return;

    const hit = meteors[hitIdx];
    if (hit.isTarget) {
      combo += 1;
      hits += 1;
      const pts = 25 * Math.min(5, Math.max(1, combo));
      score += pts;
      wave = 1 + Math.floor(hits / 4);
      spawnBurst(hit.x, hit.y, '#58cc02', 26);
      lasers[lasers.length - 1].color = '#58cc02';
      playSound('correct', isSoundEnabled());
      speakEnglish(hit.item.word, getSpeechRate());
      updateHud();
      spawnWave();
    } else {
      combo = 0;
      hearts -= 1;
      spawnBurst(hit.x, hit.y, '#ff4b4b', 18);
      lasers[lasers.length - 1].color = '#ff4b4b';
      meteors.splice(hitIdx, 1);
      playSound('wrong', isSoundEnabled());
      updateHud();
      if (hearts <= 0) endGame();
    }
  }

  function draw() {
    // Space background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0b1120');
    bg.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stars
    stars.forEach(s => {
      if (running) s.y += s.speed;
      if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
      ctx.fillStyle = `rgba(255,255,255,${0.35 + (s.r / 3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Shield Line
    ctx.strokeStyle = 'rgba(56,189,248,0.28)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(0, H - 64);
    ctx.lineTo(W, H - 64);
    ctx.stroke();
    ctx.setLineDash([]);

    // Meteors
    if (running) {
      let missedTarget = false;
      meteors.forEach(m => {
        m.y += m.vy;
        m.wobble += 0.04;
        const drawX = m.x + Math.sin(m.wobble) * 5;

        // Glow
        ctx.save();
        ctx.shadowColor = m.color;
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.roundRect(drawX - 78, m.y - 24, 156, 48, 16);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Word text (shows POS tag on multi-sense words like "regret (v)")
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 14.5px "IBM Plex Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(shortMeaning(m.item.displayWord || m.item.word, 21), drawX, m.y);

        if (m.y + 24 >= H - 64 && m.isTarget) {
          missedTarget = true;
        }
      });

      if (missedTarget) {
        combo = 0;
        hearts -= 1;
        playSound('wrong', isSoundEnabled());
        spawnBurst(shipX, H - 64, '#ff4b4b', 22);
        updateHud();
        if (hearts <= 0) endGame();
        else spawnWave();
      }
    }

    // Lasers
    lasers = lasers.filter(l => l.life > 0);
    lasers.forEach(l => {
      ctx.save();
      ctx.globalAlpha = l.life;
      ctx.strokeStyle = l.color;
      ctx.lineWidth = 4;
      ctx.shadowColor = l.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
      ctx.restore();
      l.life -= 0.12;
    });

    // Particles
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.035;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Starship at bottom
    ctx.save();
    ctx.translate(shipX, H - 32);
    ctx.fillStyle = '#58cc02';
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(22, 16);
    ctx.lineTo(0, 8);
    ctx.lineTo(-22, 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.arc(0, -4, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    rafId = requestAnimationFrame(draw);
  }

  function handleMouseMove(e) {
    if (!running) return;
    const rect = canvas.getBoundingClientRect();
    shipX = Math.max(40, Math.min(W - 40, (e.clientX - rect.left) * (W / rect.width)));
  }

  canvas.addEventListener('click', handleCanvasClick);
  canvas.addEventListener('mousemove', handleMouseMove);
  const startButton = overlay.querySelector('#mb-start-btn');
  if (checkpoint?.hearts > 0 && Array.isArray(checkpoint.meteors) && checkpoint.meteors.length && checkpoint.targetWord) {
    ({ score, combo, hearts, wave, hits, shipX, targetWord, meteors } = checkpoint);
    paused = true;
    updateHud();
    targetTextEl.textContent = shortMeaning(targetWord.meaning, 80);
    startButton.textContent = '▶ Tiếp tục chuyến bay';
    startButton.addEventListener('click', () => {
      paused = false;
      running = true;
      overlay.classList.add('hidden');
      onCheckpointChange?.();
    }, { once: true });
  } else {
    startButton?.addEventListener('click', startGame);
  }
  activeCheckpoint = () => running || paused ? { score, combo, hearts, wave, hits, shipX, targetWord, meteors } : null;
  draw();

  activeCleanup = () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    canvas.removeEventListener('click', handleCanvasClick);
    canvas.removeEventListener('mousemove', handleMouseMove);
  };
}

/* ============================================================================
   GAME 2: 🐍 VOCAB SNAKE QUEST (HTML5 Canvas Arcade Snake)
   ============================================================================ */
export function mountVocabSnake({ container, getVocabPool, isSoundEnabled, getSpeechRate, onAwardXp, checkpoint, onCheckpointChange }) {
  stopActiveArcadeGame();
  const hs = loadHighScores().snake || 0;

  container.innerHTML = `
    <div class="arcade-shell">
      <div class="arcade-hud">
        <div class="arcade-hud-group">
          <span class="arcade-pill pill-score">🍎 Điểm: <strong id="sn-score">0</strong></span>
          <span class="arcade-pill pill-combo">🐍 Độ dài: <strong id="sn-len">3</strong></span>
        </div>
        <div class="arcade-hud-group">
          <span class="arcade-pill pill-hearts" id="sn-hearts">❤️❤️❤️</span>
          <span class="arcade-pill pill-best">👑 Kỷ lục: <strong id="sn-best">${hs}</strong></span>
        </div>
      </div>

      <div class="arcade-target-bar">
        <span>🎯 LÁI RẮN ĂN ĐÚNG NGHĨA CỦA TỪ:</span>
        <strong id="sn-target-word" class="en-text" style="font-size:18px;">Nhấn Bắt đầu để săn từ!</strong>
        <button type="button" id="sn-speak-btn" class="btn-3d btn-sky btn-sm" style="padding:3px 9px;font-size:11.5px;">🔊 Nghe</button>
      </div>

      <div class="arcade-canvas-wrap">
        <canvas id="sn-canvas" width="760" height="420"></canvas>
        <div class="arcade-overlay" id="sn-overlay">
          <div class="arcade-overlay-card">
            <div style="font-size:44px;line-height:1;">🐍</div>
            <h3 style="margin:6px 0 4px;font-size:22px;font-weight:900;">Rắn Săn Từ Vựng</h3>
            <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);max-width:410px;">
              Dùng phím mũi tên <strong>↑ ↓ ← →</strong> (hoặc <strong>W A S D</strong> / nút bấm bên dưới) lái chú rắn ăn đúng <strong>quả năng lượng mang nghĩa tiếng Việt</strong> của từ đang hiện trên thanh mục tiêu! (Xuyên tường thoải mái!)
            </p>
            <button type="button" id="sn-start-btn" class="btn-3d btn-green btn-lg">▶ Bắt đầu săn từ!</button>
          </div>
        </div>
      </div>

      <div class="snake-dpad">
        <button type="button" class="btn-3d btn-white btn-sm" data-sn-dir="up">⬆️</button>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-3d btn-white btn-sm" data-sn-dir="left">⬅️</button>
          <button type="button" class="btn-3d btn-white btn-sm" data-sn-dir="down">⬇️</button>
          <button type="button" class="btn-3d btn-white btn-sm" data-sn-dir="right">➡️</button>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#sn-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = container.querySelector('#sn-overlay');
  const scoreEl = container.querySelector('#sn-score');
  const lenEl = container.querySelector('#sn-len');
  const heartsEl = container.querySelector('#sn-hearts');
  const bestEl = container.querySelector('#sn-best');
  const targetWordEl = container.querySelector('#sn-target-word');
  const speakBtn = container.querySelector('#sn-speak-btn');

  const CELL = 20;
  const COLS = Math.floor(canvas.width / CELL); // 38
  const ROWS = Math.floor(canvas.height / CELL); // 21

  let timerId = null;
  let running = false;
  let paused = false;
  let score = 0;
  let hearts = 3;
  let snake = [];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let targetItem = null;
  let orbs = [];

  function updateHud() {
    if (scoreEl) scoreEl.textContent = String(score);
    if (lenEl) lenEl.textContent = String(snake.length);
    if (heartsEl) heartsEl.textContent = '❤️'.repeat(Math.max(0, hearts)) + '🖤'.repeat(Math.max(0, 3 - hearts));
  }

  function spawnOrbs() {
    const pool = getVocabPool();
    if (pool.length < 3) return;
    const shuffled = shuffle(pool);
    targetItem = shuffled[0];
    const others = [];
    const seenParents = new Set([String(targetItem.parentId ?? targetItem.id)]);
    for (const cand of shuffled.slice(1)) {
      const pKey = String(cand.parentId ?? cand.id);
      if (seenParents.has(pKey)) continue;
      seenParents.add(pKey);
      others.push(cand);
      if (others.length >= 2) break;
    }
    const picked = [targetItem, ...others];
    if (targetWordEl) {
      targetWordEl.textContent = `${targetItem.word} ${targetItem.cue || `(${targetItem.pos})`}`;
    }

    const colors = ['#58cc02', '#38bdf8', '#f59e0b'];
    const used = new Set(snake.map(s => `${s.x},${s.y}`));
    orbs = picked.map((item, idx) => {
      let x = 5, y = 5;
      for (let tries = 0; tries < 50; tries++) {
        const cx = 3 + Math.floor(Math.random() * (COLS - 6));
        const cy = 2 + Math.floor(Math.random() * (ROWS - 4));
        const farFromOthers = orbs.every(o => Math.hypot(o.x - cx, o.y - cy) > 6);
        if (!used.has(`${cx},${cy}`) && farFromOthers) {
          x = cx; y = cy; break;
        }
      }
      used.add(`${x},${y}`);
      return {
        x, y,
        item,
        isTarget: item.id === targetItem.id,
        color: colors[idx % colors.length]
      };
    });
  }

  function endGame() {
    running = false;
    if (timerId) { clearInterval(timerId); timerId = null; }
    const isNewBest = saveHighScore('snake', score);
    const best = loadHighScores().snake || score;
    if (bestEl) bestEl.textContent = String(best);
    const earnedXp = Math.min(50, Math.floor(score / 20) * 5);
    if (earnedXp > 0) onAwardXp?.(earnedXp);
    if (isNewBest && score > 0) launchConfetti();

    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="arcade-overlay-card animate-pop">
        <div style="font-size:44px;line-height:1;">${isNewBest && score > 0 ? '👑' : '🐍'}</div>
        <h3 style="margin:6px 0 4px;font-size:22px;font-weight:900;">${isNewBest && score > 0 ? 'Kỷ lục săn từ mới!' : 'Hết mạng rồi!'}</h3>
        <div style="font-size:15px;font-weight:800;margin-bottom:10px;">
          Điểm: <span style="color:var(--green-text);">${score}</span> · Độ dài ${snake.length} · +${earnedXp} XP ⚡
        </div>
        <button type="button" id="sn-start-btn" class="btn-3d btn-green btn-lg">🔄 Chơi lại</button>
      </div>
    `;
    overlay.querySelector('#sn-start-btn')?.addEventListener('click', startGame);
    onCheckpointChange?.();
  }

  function step() {
    if (!running) return;
    dir = nextDir;
    const head = {
      x: (snake[0].x + dir.x + COLS) % COLS,
      y: (snake[0].y + dir.y + ROWS) % ROWS
    };

    // Self collision
    if (snake.some((seg, i) => i > 0 && seg.x === head.x && seg.y === head.y)) {
      hearts -= 1;
      playSound('wrong', isSoundEnabled());
      updateHud();
      if (hearts <= 0) { endGame(); return; }
      snake = snake.slice(0, Math.max(3, Math.floor(snake.length / 2)));
    }

    snake.unshift(head);

    // Check orb eat (generous 1-cell radius so it feels fun & forgiving)
    const hitIdx = orbs.findIndex(o => Math.abs(o.x - head.x) <= 1 && Math.abs(o.y - head.y) <= 1);
    if (hitIdx >= 0) {
      const hit = orbs[hitIdx];
      if (hit.isTarget) {
        score += 20;
        playSound('correct', isSoundEnabled());
        speakEnglish(hit.item.word, getSpeechRate());
        spawnOrbs();
      } else {
        hearts -= 1;
        snake.pop();
        orbs.splice(hitIdx, 1);
        playSound('wrong', isSoundEnabled());
        if (hearts <= 0) { updateHud(); endGame(); return; }
      }
      updateHud();
    } else {
      snake.pop();
    }

    draw();
  }

  function draw() {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle grid
    ctx.strokeStyle = 'rgba(148,163,184,0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += CELL) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += CELL) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Orbs with floating Vietnamese meaning labels
    orbs.forEach(o => {
      const px = o.x * CELL + CELL / 2;
      const py = o.y * CELL + CELL / 2;
      ctx.save();
      ctx.shadowColor = o.color;
      ctx.shadowBlur = 14;
      ctx.fillStyle = o.color;
      ctx.beginPath();
      ctx.arc(px, py, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const label = shortMeaning(o.item.meaning, 22);
      ctx.font = '800 12px "Be Vietnam Pro", sans-serif';
      const tw = ctx.measureText(label).width + 14;
      const lx = Math.max(tw / 2 + 6, Math.min(canvas.width - tw / 2 - 6, px));
      const ly = py < 36 ? py + 24 : py - 24;

      ctx.fillStyle = 'rgba(15,23,42,0.88)';
      ctx.strokeStyle = o.color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(lx - tw / 2, ly - 11, tw, 22, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx, ly);
    });

    // Snake
    snake.forEach((seg, idx) => {
      const sx = seg.x * CELL + 2;
      const sy = seg.y * CELL + 2;
      ctx.fillStyle = idx === 0 ? '#84cc16' : '#58cc02';
      ctx.beginPath();
      ctx.roundRect(sx, sy, CELL - 4, CELL - 4, idx === 0 ? 7 : 5);
      ctx.fill();
      if (idx === 0) {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(sx + 6, sy + 6, 2.2, 0, Math.PI * 2);
        ctx.arc(sx + 11, sy + 6, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function setDirection(d) {
    if (!running) return;
    if (d === 'up' && dir.y !== 1) nextDir = { x: 0, y: -1 };
    if (d === 'down' && dir.y !== -1) nextDir = { x: 0, y: 1 };
    if (d === 'left' && dir.x !== 1) nextDir = { x: -1, y: 0 };
    if (d === 'right' && dir.x !== -1) nextDir = { x: 1, y: 0 };
  }

  function handleKeyDown(e) {
    if (!running) return;
    const map = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
    if (map[e.key]) {
      e.preventDefault();
      setDirection(map[e.key]);
    }
  }

  function startGame() {
    paused = false;
    score = 0;
    hearts = 3;
    snake = [{ x: 12, y: 10 }, { x: 11, y: 10 }, { x: 10, y: 10 }];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    running = true;
    overlay.classList.add('hidden');
    spawnOrbs();
    updateHud();
    draw();
    if (timerId) clearInterval(timerId);
    timerId = setInterval(step, 135);
    onCheckpointChange?.();
  }

  container.querySelectorAll('[data-sn-dir]').forEach(btn => {
    btn.addEventListener('click', () => setDirection(btn.dataset.snDir));
  });
  speakBtn?.addEventListener('click', () => {
    if (targetItem) speakEnglish(targetItem.word, getSpeechRate());
  });
  const startButton = overlay.querySelector('#sn-start-btn');
  if (checkpoint?.hearts > 0 && Array.isArray(checkpoint.snake) && checkpoint.snake.length
      && Array.isArray(checkpoint.orbs) && checkpoint.targetItem && checkpoint.dir && checkpoint.nextDir) {
    ({ score, hearts, snake, dir, nextDir, targetItem, orbs } = checkpoint);
    paused = true;
    updateHud();
    targetWordEl.textContent = `${targetItem.word} ${targetItem.cue || `(${targetItem.pos})`}`;
    startButton.textContent = '▶ Tiếp tục ván đang chơi';
    startButton.addEventListener('click', () => {
      paused = false;
      running = true;
      overlay.classList.add('hidden');
      timerId = setInterval(step, 135);
      onCheckpointChange?.();
    }, { once: true });
  } else {
    startButton?.addEventListener('click', startGame);
  }
  activeCheckpoint = () => running || paused ? { score, hearts, snake, dir, nextDir, targetItem, orbs } : null;
  document.addEventListener('keydown', handleKeyDown);
  draw();

  activeCleanup = () => {
    running = false;
    if (timerId) clearInterval(timerId);
    document.removeEventListener('keydown', handleKeyDown);
  };
}

/* ============================================================================
   GAME 3: 🃏 MEMORY FLIP ARENA (3D Card Concentration Game)
   ============================================================================ */
export function mountMemoryFlip({ container, getVocabPool, isSoundEnabled, getSpeechRate, onAwardXp, checkpoint, onCheckpointChange }) {
  stopActiveArcadeGame();
  let cards = [];
  let flipped = [];
  let matchedCount = 0;
  let moves = 0;
  let combo = 0;
  let lock = false;
  let startTime = Date.now();
  let clockId = null;
  let transientTimer = null;
  let finishedInMs = null;

  function startClock() {
    if (clockId) clearInterval(clockId);
    if (finishedInMs !== null) return;
    clockId = setInterval(() => {
      const el = container.querySelector('#mem-timer');
      if (el) el.textContent = `${Math.floor((Date.now() - startTime) / 1000)}s`;
    }, 1000);
  }

  function initBoard() {
    if (transientTimer) clearTimeout(transientTimer);
    const pool = getVocabPool();
    const picked = shuffle(pool).slice(0, Math.min(6, pool.length));
    cards = shuffle([
      ...picked.map(v => ({ uid: `en-${v.id}`, pairId: String(v.id), lang: 'en', text: v.word, sub: v.cueShort || v.pos, matched: false })),
      ...picked.map(v => ({ uid: `vi-${v.id}`, pairId: String(v.id), lang: 'vi', text: shortMeaning(v.meaning, 42), sub: v.isMultiSense ? `Nghĩa (${v.pos})` : 'Nghĩa Việt', matched: false }))
    ]);
    flipped = [];
    matchedCount = 0;
    moves = 0;
    combo = 0;
    lock = false;
    finishedInMs = null;
    startTime = Date.now();
    renderBoard();

    startClock();
    onCheckpointChange?.();
  }

  function renderBoard() {
    const hs = loadHighScores().memory || 0;
    container.innerHTML = `
      <div class="arcade-shell">
        <div class="arcade-hud">
          <div class="arcade-hud-group">
            <span class="arcade-pill pill-score">🃏 Đã ghép: <strong id="mem-matched">${matchedCount}/6</strong></span>
            <span class="arcade-pill pill-combo">🔥 Combo: <strong id="mem-combo">x${Math.max(1, combo)}</strong></span>
            <span class="arcade-pill pill-wave">👆 Lượt lật: <strong id="mem-moves">${moves}</strong></span>
          </div>
          <div class="arcade-hud-group">
            <span class="arcade-pill pill-hearts">⏱️ <strong id="mem-timer">${Math.floor((finishedInMs ?? Date.now() - startTime) / 1000)}s</strong></span>
            ${hs ? `<span class="arcade-pill pill-best">👑 Điểm cao: <strong>${hs}</strong></span>` : ''}
            <button type="button" id="mem-restart-btn" class="btn-3d btn-amber btn-sm">🔀 Xáo bài mới</button>
          </div>
        </div>

        <div class="mem-grid" id="mem-grid">
          ${cards.map((c, idx) => `
            <button type="button" class="mem-card${c.matched ? ' is-flipped is-matched' : ''}" data-mem-idx="${idx}">
              <div class="mem-card-inner">
                <div class="mem-face mem-back">
                  <span style="font-size:26px;">🍊</span>
                  <span style="font-size:11px;font-weight:900;opacity:0.85;">HiNo CARD</span>
                </div>
                <div class="mem-face mem-front ${c.lang === 'en' ? 'is-en' : 'is-vi'}">
                  <span class="badge ${c.lang === 'en' ? 'badge-indigo' : 'badge-amber'}" style="font-size:10px;">${escapeCardText(c.sub)}</span>
                  <div class="${c.lang === 'en' ? 'en-text' : ''}" style="font-weight:900;font-size:${c.lang === 'en' ? '15.5px' : '13px'};line-height:1.3;">${escapeCardText(c.text)}</div>
                </div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelector('#mem-restart-btn')?.addEventListener('click', initBoard);
    container.querySelectorAll('.mem-card').forEach(btn => {
      btn.addEventListener('click', () => handleFlip(Number(btn.dataset.memIdx), btn));
    });
  }

  function handleFlip(idx, btnEl) {
    if (lock) return;
    const card = cards[idx];
    if (!card || card.matched || flipped.some(f => f.idx === idx)) return;

    btnEl.classList.add('is-flipped');
    playSound('flip', isSoundEnabled());
    flipped.push({ idx, card, btnEl });

    if (flipped.length === 2) {
      moves += 1;
      const movesEl = container.querySelector('#mem-moves');
      if (movesEl) movesEl.textContent = String(moves);

      const [a, b] = flipped;
      if (a.card.pairId === b.card.pairId && a.card.lang !== b.card.lang) {
        a.card.matched = true;
        b.card.matched = true;
        a.btnEl.classList.add('is-matched');
        b.btnEl.classList.add('is-matched');
        matchedCount += 1;
        combo += 1;
        const mEl = container.querySelector('#mem-matched');
        if (mEl) mEl.textContent = `${matchedCount}/6`;
        const cEl = container.querySelector('#mem-combo');
        if (cEl) cEl.textContent = `x${combo}`;

        const enCard = a.card.lang === 'en' ? a.card : b.card;
        playSound('match', isSoundEnabled());
        speakEnglish(enCard.text, getSpeechRate());
        flipped = [];

        if (matchedCount >= cards.length / 2) {
          if (clockId) clearInterval(clockId);
          finishedInMs = Date.now() - startTime;
          const sec = Math.max(1, Math.floor(finishedInMs / 1000));
          const finalScore = Math.max(50, 400 - moves * 12 - sec * 2 + combo * 15);
          saveHighScore('memory', finalScore);
          onAwardXp?.(25);
          launchConfetti();
          transientTimer = setTimeout(() => {
            const grid = container.querySelector('#mem-grid');
            if (grid) {
              grid.insertAdjacentHTML('beforebegin', `
                <div class="animate-pop" style="padding:14px 18px;border-radius:18px;background:var(--green-soft);border:2px solid var(--green);text-align:center;font-weight:900;color:var(--green-text);">
                  🎉 Xuất sắc! Hoàn thành trong ${sec} giây · ${moves} lượt lật · Điểm: ${finalScore} (+25 XP ⚡)
                </div>
              `);
            }
          }, 260);
        }
      } else {
        combo = 0;
        const cEl = container.querySelector('#mem-combo');
        if (cEl) cEl.textContent = 'x1';
        lock = true;
        playSound('wrong', isSoundEnabled());
        transientTimer = setTimeout(() => {
          a.btnEl.classList.remove('is-flipped');
          b.btnEl.classList.remove('is-flipped');
          flipped = [];
          lock = false;
        }, 680);
      }
    }
    onCheckpointChange?.();
  }

  if (Array.isArray(checkpoint?.cards) && checkpoint.cards.length) {
    ({ cards, matchedCount, moves, combo, finishedInMs } = checkpoint);
    startTime = Date.now() - (Number(checkpoint.elapsedMs) || 0);
    renderBoard();
    const idx = checkpoint.flippedIndex;
    if (Number.isInteger(idx) && cards[idx] && !cards[idx].matched) {
      const btnEl = container.querySelector(`[data-mem-idx="${idx}"]`);
      if (btnEl) { btnEl.classList.add('is-flipped'); flipped = [{ idx, card: cards[idx], btnEl }]; }
    }
    startClock();
  } else {
    initBoard();
  }
  activeCheckpoint = () => cards.length ? {
    cards, matchedCount, moves, combo, finishedInMs,
    elapsedMs: finishedInMs ?? Date.now() - startTime,
    flippedIndex: flipped.length === 1 ? flipped[0].idx : null
  } : null;
  activeCleanup = () => {
    if (clockId) clearInterval(clockId);
    if (transientTimer) clearTimeout(transientTimer);
  };
}
