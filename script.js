/**
 * HusainiDesk - Crayon & Construction Paper Web IDE Engine & AI Stack Controller
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STARTER TEMPLATES CODE DATABASE
       ========================================================================== */
    const STARTER_TEMPLATES = {
        dino: {
            name: "Chrome Dino Game",
            files: {
                "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chrome Dino Runner Game</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="game-wrapper">
    <header class="game-header">
      <div class="title-area">
        <h1><span>🦖</span> DINO RUNNER</h1>
        <p class="subtitle">SPACE / UP to Jump • DOWN to Duck • Click to Play</p>
      </div>
      <div class="score-board">
        <div class="score-item">HI <span id="high-score">00000</span></div>
        <div class="score-item current">SCORE <span id="current-score">00000</span></div>
      </div>
    </header>

    <div class="canvas-container">
      <canvas id="dino-canvas" width="800" height="300" tabindex="0"></canvas>
      <div id="game-over-overlay" class="overlay hidden">
        <div class="overlay-card">
          <h2>GAME OVER</h2>
          <p id="final-score-text">Score: 0</p>
          <button id="btn-restart" class="restart-btn">🎮 PRESS SPACE TO REPLAY</button>
        </div>
      </div>
      <div id="start-overlay" class="overlay">
        <div class="overlay-card">
          <h2>READY TO RUN?</h2>
          <p>Avoid Cacti & Flying Birds!</p>
          <button id="btn-start" class="restart-btn">🚀 START GAME</button>
        </div>
      </div>
    </div>

    <footer class="game-controls">
      <div class="control-key"><span>SPACE / UP</span> Jump</div>
      <div class="control-key"><span>DOWN</span> Duck</div>
      <div class="control-key"><span>CLICK</span> Jump / Start</div>
      <div class="control-key"><span>M</span> Sound FX (<span id="sound-status">ON</span>)</div>
    </footer>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
                "styles.css": `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  background-color: #f7f4ef;
  color: #2b2d42;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 16px;
  user-select: none;
}

.game-wrapper {
  width: 100%;
  max-width: 820px;
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 4px 4px 0px #2d3748;
  border: 2px solid #2d3748;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.game-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title-area h1 {
  font-size: 22px;
  font-weight: 800;
  color: #3a86ff;
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: -0.5px;
}

.subtitle {
  font-size: 11px;
  color: #718096;
  margin-top: 2px;
}

.score-board {
  display: flex;
  gap: 12px;
  font-family: monospace;
  font-size: 15px;
  font-weight: 700;
}

.score-item {
  background: #f7f4ef;
  padding: 6px 12px;
  border-radius: 8px;
  border: 2px solid #2d3748;
  color: #718096;
}

.score-item span { color: #2b2d42; }
.score-item.current span { color: #3a86ff; }

.canvas-container {
  position: relative;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #2d3748;
  background: #2b2d42;
}

canvas {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 800 / 300;
  outline: none;
}

.overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(43, 45, 66, 0.85);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  transition: opacity 0.2s ease;
}

.overlay.hidden {
  display: none !important;
}

.overlay-card {
  text-align: center;
  background: #ffffff;
  padding: 20px 32px;
  border-radius: 16px;
  border: 2px solid #2d3748;
  box-shadow: 4px 4px 0px #2d3748;
}

.overlay-card h2 {
  font-size: 26px;
  color: #3a86ff;
  margin-bottom: 8px;
}

.overlay-card p {
  color: #718096;
  margin-bottom: 18px;
  font-size: 13px;
}

.restart-btn {
  background: #10b981;
  color: #fff;
  border: 2px solid #2d3748;
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 700;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 3px 3px 0px #2d3748;
  transition: transform 0.15s, box-shadow 0.15s;
}

.restart-btn:hover {
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0px #2d3748;
}

.game-controls {
  display: flex;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
}

.control-key {
  font-size: 11px;
  color: #718096;
  display: flex;
  align-items: center;
  gap: 6px;
}

.control-key span {
  background: #f7f4ef;
  border: 1px solid #2d3748;
  color: #3a86ff;
  padding: 3px 8px;
  border-radius: 6px;
  font-family: monospace;
  font-weight: 700;
}`,
                "script.js": `// HTML5 Canvas Chrome-Style Dino Game
(function() {
  const canvas = document.getElementById('dino-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const currentScoreEl = document.getElementById('current-score');
  const highScoreEl = document.getElementById('high-score');
  const gameOverOverlay = document.getElementById('game-over-overlay');
  const startOverlay = document.getElementById('start-overlay');
  const finalScoreText = document.getElementById('final-score-text');
  const btnRestart = document.getElementById('btn-restart');
  const btnStart = document.getElementById('btn-start');
  const soundStatusEl = document.getElementById('sound-status');

  let audioCtx = null;
  let soundEnabled = true;

  function playSound(type) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === 'jump') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'score') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'crash') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.linearRampToValueAtTime(40, now + 0.3);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch(e){}
  }

  const CANVAS_WIDTH = 800;
  const CANVAS_HEIGHT = 300;
  const GROUND_Y = 240;

  let gameState = 'START';
  let score = 0;
  let highScore = parseInt(localStorage.getItem('husaini_dino_hi') || '0', 10);
  let gameSpeed = 6;
  let frameCount = 0;
  let lastScoreSound = 0;
  let isNight = false;

  const dino = {
    x: 60,
    y: GROUND_Y - 48,
    w: 44,
    h: 48,
    velocityY: 0,
    gravity: 0.7,
    jumpPower: -12.5,
    isJumping: false,
    isDucking: false,
    legFrame: 0,

    reset() {
      this.y = GROUND_Y - 48;
      this.w = 44;
      this.h = 48;
      this.velocityY = 0;
      this.isJumping = false;
      this.isDucking = false;
    },

    jump() {
      if (!this.isJumping) {
        this.velocityY = this.jumpPower;
        this.isJumping = true;
        playSound('jump');
      }
    },

    update() {
      if (this.isJumping) {
        this.y += this.velocityY;
        this.velocityY += this.gravity;
        const currentH = this.isDucking ? 28 : 48;
        if (this.y >= GROUND_Y - currentH) {
          this.y = GROUND_Y - currentH;
          this.isJumping = false;
          this.velocityY = 0;
        }
      } else {
        if (this.isDucking) {
          this.w = 54;
          this.h = 28;
          this.y = GROUND_Y - 28;
        } else {
          this.w = 44;
          this.h = 48;
          this.y = GROUND_Y - 48;
        }
      }

      if (frameCount % 6 === 0) {
        this.legFrame = (this.legFrame + 1) % 2;
      }
    },

    draw() {
      ctx.save();
      const color = isNight ? '#3a86ff' : '#10b981';

      if (this.isDucking) {
        ctx.fillStyle = color;
        ctx.fillRect(this.x, this.y + 6, this.w - 10, this.h - 6);
        ctx.fillRect(this.x + this.w - 14, this.y, 14, 16);
        ctx.fillStyle = '#2b2d42';
        ctx.fillRect(this.x + this.w - 6, this.y + 4, 3, 3);

        ctx.fillStyle = color;
        if (this.legFrame === 0) {
          ctx.fillRect(this.x + 8, this.y + this.h - 4, 6, 8);
          ctx.fillRect(this.x + 28, this.y + this.h - 8, 6, 4);
        } else {
          ctx.fillRect(this.x + 8, this.y + this.h - 8, 6, 4);
          ctx.fillRect(this.x + 28, this.y + this.h - 4, 6, 8);
        }
      } else {
        ctx.fillStyle = color;
        ctx.fillRect(this.x + 6, this.y + 16, 28, 22);
        ctx.fillRect(this.x, this.y + 20, 8, 10);
        ctx.fillRect(this.x + 20, this.y, 22, 18);
        ctx.fillStyle = '#2b2d42';
        ctx.fillRect(this.x + 34, this.y + 4, 4, 4);

        ctx.fillStyle = color;
        ctx.fillRect(this.x + 30, this.y + 22, 6, 4);

        if (this.isJumping) {
          ctx.fillRect(this.x + 10, this.y + 38, 6, 10);
          ctx.fillRect(this.x + 22, this.y + 38, 6, 10);
        } else {
          if (this.legFrame === 0) {
            ctx.fillRect(this.x + 10, this.y + 38, 6, 10);
            ctx.fillRect(this.x + 24, this.y + 34, 6, 6);
          } else {
            ctx.fillRect(this.x + 10, this.y + 34, 6, 6);
            ctx.fillRect(this.x + 24, this.y + 38, 6, 10);
          }
        }
      }
      ctx.restore();
    }
  };

  let obstacles = [];

  function spawnObstacle() {
    const r = Math.random();
    if (score > 300 && r < 0.3) {
      const heights = [GROUND_Y - 70, GROUND_Y - 45, GROUND_Y - 25];
      const birdY = heights[Math.floor(Math.random() * heights.length)];
      obstacles.push({ type: 'bird', x: CANVAS_WIDTH + 20, y: birdY, w: 36, h: 24 });
    } else {
      const cactusTypes = [
        { w: 20, h: 42, count: 1 },
        { w: 38, h: 42, count: 2 },
        { w: 54, h: 46, count: 3 }
      ];
      const type = cactusTypes[Math.floor(Math.random() * cactusTypes.length)];
      obstacles.push({ type: 'cactus', x: CANVAS_WIDTH + 20, y: GROUND_Y - type.h, w: type.w, h: type.h, count: type.count });
    }
  }

  function drawCactus(obs) {
    ctx.fillStyle = isNight ? '#e63946' : '#22c55e';
    const unitW = obs.w / obs.count;
    for (let i = 0; i < obs.count; i++) {
      const cx = obs.x + i * unitW;
      ctx.fillRect(cx + 6, obs.y, 8, obs.h);
      ctx.fillRect(cx, obs.y + 12, 6, 14);
      ctx.fillRect(cx, obs.y + 12, 10, 4);
      ctx.fillRect(cx + 10, obs.y + 16, 6, 12);
      ctx.fillRect(cx + 6, obs.y + 16, 10, 4);
    }
  }

  function drawBird(obs) {
    ctx.fillStyle = isNight ? '#f4a261' : '#eab308';
    ctx.fillRect(obs.x + 8, obs.y + 8, 20, 8);
    ctx.fillRect(obs.x + 24, obs.y + 4, 8, 6);
    ctx.fillRect(obs.x + 32, obs.y + 6, 6, 3);
    if (Math.floor(frameCount / 10) % 2 === 0) {
      ctx.fillRect(obs.x + 12, obs.y, 8, 10);
    } else {
      ctx.fillRect(obs.x + 12, obs.y + 12, 8, 10);
    }
  }

  let clouds = [
    { x: 200, y: 50, speed: 1 },
    { x: 500, y: 80, speed: 1.2 },
    { x: 750, y: 40, speed: 0.8 }
  ];

  let groundOffset = 0;

  function checkCollision(dino, obs) {
    const padding = 6;
    return (
      dino.x + padding < obs.x + obs.w - padding &&
      dino.x + dino.w - padding > obs.x + padding &&
      dino.y + padding < obs.y + obs.h - padding &&
      dino.y + dino.h - padding > obs.y + padding
    );
  }

  function startGame() {
    gameState = 'RUNNING';
    score = 0;
    gameSpeed = 6.5;
    frameCount = 0;
    obstacles = [];
    isNight = false;
    dino.reset();

    startOverlay.classList.add('hidden');
    gameOverOverlay.classList.add('hidden');
    canvas.focus();
  }

  function gameOver() {
    gameState = 'GAMEOVER';
    playSound('crash');

    if (score > highScore) {
      highScore = score;
      localStorage.setItem('husaini_dino_hi', highScore.toString());
      highScoreEl.textContent = highScore.toString().padStart(5, '0');
    }

    finalScoreText.textContent = \`Score: \${score} | High Score: \${highScore}\`;
    gameOverOverlay.classList.remove('hidden');
  }

  function loop() {
    frameCount++;

    ctx.fillStyle = isNight ? '#1e293b' : '#2b2d42';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    isNight = Math.floor(score / 500) % 2 === 1;

    ctx.fillStyle = isNight ? '#475569' : '#334155';
    clouds.forEach(c => {
      if (gameState === 'RUNNING') c.x -= c.speed;
      if (c.x < -60) c.x = CANVAS_WIDTH + 20;
      ctx.fillRect(c.x, c.y, 40, 12);
      ctx.fillRect(c.x + 8, c.y - 6, 24, 8);
    });

    if (gameState === 'RUNNING') {
      groundOffset = (groundOffset + gameSpeed) % 20;
    }
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    for (let i = -groundOffset; i < CANVAS_WIDTH; i += 30) {
      if ((i + Math.floor(frameCount/5)) % 60 === 0) {
        ctx.fillRect(i, GROUND_Y + 4, 6, 2);
        ctx.fillRect(i + 12, GROUND_Y + 10, 4, 2);
      }
    }

    if (gameState === 'RUNNING') {
      dino.update();
      score++;
      currentScoreEl.textContent = score.toString().padStart(5, '0');
      if (highScore > 0) highScoreEl.textContent = highScore.toString().padStart(5, '0');

      if (score > 0 && score % 100 === 0 && score !== lastScoreSound) {
        lastScoreSound = score;
        playSound('score');
      }

      if (score % 250 === 0) {
        gameSpeed += 0.5;
      }

      const minDistance = Math.max(120, 260 - gameSpeed * 8);
      const lastObs = obstacles[obstacles.length - 1];
      if (!lastObs || (CANVAS_WIDTH - lastObs.x > minDistance && Math.random() < 0.04)) {
        spawnObstacle();
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.x -= gameSpeed;

        if (obs.type === 'cactus') drawCactus(obs);
        else drawBird(obs);

        if (checkCollision(dino, obs)) {
          gameOver();
        }

        if (obs.x < -60) {
          obstacles.splice(i, 1);
        }
      }
    } else if (gameState === 'GAMEOVER') {
      obstacles.forEach(obs => {
        if (obs.type === 'cactus') drawCactus(obs);
        else drawBird(obs);
      });
    }

    dino.draw();
    requestAnimationFrame(loop);
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      if (gameState === 'START' || gameState === 'GAMEOVER') {
        startGame();
      } else if (gameState === 'RUNNING') {
        dino.jump();
      }
    } else if (e.code === 'ArrowDown') {
      e.preventDefault();
      if (gameState === 'RUNNING') {
        dino.isDucking = true;
      }
    } else if (e.code === 'KeyM') {
      soundEnabled = !soundEnabled;
      if (soundStatusEl) soundStatusEl.textContent = soundEnabled ? 'ON' : 'OFF';
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowDown') {
      dino.isDucking = false;
    }
  });

  canvas.addEventListener('click', () => {
    if (gameState === 'START' || gameState === 'GAMEOVER') {
      startGame();
    } else if (gameState === 'RUNNING') {
      dino.jump();
    }
  });

  btnStart?.addEventListener('click', startGame);
  btnRestart?.addEventListener('click', startGame);

  if (highScore > 0) highScoreEl.textContent = highScore.toString().padStart(5, '0');

  requestAnimationFrame(loop);
})();`
            }
        },

        saas: {
            name: "SaaS Analytics Dashboard",
            files: {
                "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>NexaAnalytics SaaS</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="dashboard">
    <header class="navbar">
      <h2>NexaAnalytics <span class="badge">PRO</span></h2>
      <div class="nav-right">
        <button id="btn-refresh" class="btn">⚡ Refresh Data</button>
      </div>
    </header>

    <div class="metrics-grid">
      <div class="card">
        <h3>Total Revenue</h3>
        <p class="val" id="val-rev">$128,450</p>
        <span class="trend">+18.4% this month</span>
      </div>
      <div class="card">
        <h3>Active Users</h3>
        <p class="val" id="val-users">14,290</p>
        <span class="trend">+12.1% growth</span>
      </div>
      <div class="card">
        <h3>Conversion Rate</h3>
        <p class="val" id="val-conv">4.85%</p>
        <span class="trend">+2.3% optimized</span>
      </div>
    </div>

    <div class="chart-container">
      <div class="chart-header">
        <h3>Weekly Traffic Volume</h3>
        <div class="period-btns">
          <button class="p-btn active">7 Days</button>
          <button class="p-btn">30 Days</button>
        </div>
      </div>
      <div class="bar-chart">
        <div class="bar" style="height: 60%;"><span class="val-hover">$12k</span><span class="label">Mon</span></div>
        <div class="bar" style="height: 85%;"><span class="val-hover">$18k</span><span class="label">Tue</span></div>
        <div class="bar" style="height: 70%;"><span class="val-hover">$14k</span><span class="label">Wed</span></div>
        <div class="bar" style="height: 95%;"><span class="val-hover">$22k</span><span class="label">Thu</span></div>
        <div class="bar" style="height: 75%;"><span class="val-hover">$16k</span><span class="label">Fri</span></div>
        <div class="bar" style="height: 90%;"><span class="val-hover">$20k</span><span class="label">Sat</span></div>
        <div class="bar" style="height: 80%;"><span class="val-hover">$17k</span><span class="label">Sun</span></div>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
                "styles.css": `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f7f4ef; color: #2b2d42; padding: 20px; }
.dashboard { max-width: 1000px; margin: 0 auto; }
.navbar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 20px; border-bottom: 2px solid #2d3748; margin-bottom: 20px; }
.badge { background: #3a86ff; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 4px; }
.btn { background: #3a86ff; color: #fff; border: 2px solid #2d3748; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: bold; box-shadow: 2px 2px 0px #2d3748; }
.btn:hover { transform: translate(-1px, -1px); box-shadow: 3px 3px 0px #2d3748; }
.metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
.card { background: #ffffff; padding: 18px; border-radius: 10px; border: 2px solid #2d3748; box-shadow: 3px 3px 0px #2d3748; }
.card h3 { font-size: 13px; color: #718096; margin-bottom: 8px; }
.val { font-size: 24px; font-weight: bold; color: #3a86ff; margin-bottom: 4px; }
.trend { font-size: 12px; color: #10b981; font-weight: bold; }
.chart-container { background: #ffffff; padding: 20px; border-radius: 10px; border: 2px solid #2d3748; box-shadow: 3px 3px 0px #2d3748; }
.chart-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.chart-header h3 { font-size: 15px; }
.p-btn { background: #f7f4ef; border: 1px solid #2d3748; color: #718096; padding: 4px 10px; border-radius: 6px; font-size: 12px; cursor: pointer; }
.p-btn.active { color: #3a86ff; border-color: #3a86ff; font-weight: bold; }
.bar-chart { display: flex; height: 180px; align-items: flex-end; gap: 16px; justify-content: space-around; padding-top: 20px; }
.bar { flex: 1; background: linear-gradient(180deg, #3a86ff, #2563eb); border-radius: 6px 6px 0 0; position: relative; cursor: pointer; transition: transform 0.15s; border: 1px solid #2d3748; }
.bar:hover { transform: scaleY(1.05); }
.val-hover { position: absolute; top: -24px; width: 100%; text-align: center; font-size: 11px; color: #3a86ff; font-weight: bold; }
.label { position: absolute; bottom: -22px; width: 100%; text-align: center; font-size: 11px; color: #718096; }`,
                "script.js": `document.getElementById('btn-refresh')?.addEventListener('click', () => {
  const rev = 120000 + Math.floor(Math.random() * 20000);
  const users = 14000 + Math.floor(Math.random() * 2000);
  const conv = (4.5 + Math.random()).toFixed(2);

  document.getElementById('val-rev').textContent = '$' + rev.toLocaleString();
  document.getElementById('val-users').textContent = users.toLocaleString();
  document.getElementById('val-conv').textContent = conv + '%';
  alert('Refreshed live SaaS Analytics telemetry!');
});`
            }
        },

        tasks: {
            name: "Interactive Task Dashboard",
            files: {
                "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>TaskFlow Pro Dashboard</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="task-app">
    <header class="app-header">
      <h1>📋 TaskFlow <span class="highlight">Pro</span></h1>
      <div class="stats-pills">
        <span class="pill">Total: <strong id="stat-total">0</strong></span>
        <span class="pill pending">Pending: <strong id="stat-pending">0</strong></span>
        <span class="pill done">Completed: <strong id="stat-completed">0</strong></span>
      </div>
    </header>

    <div class="input-card">
      <input type="text" id="task-input" placeholder="Add a new task or project action item..." />
      <select id="category-select">
        <option value="Work">💼 Work</option>
        <option value="Personal">👤 Personal</option>
        <option value="Design">🎨 Design</option>
        <option value="Dev">⚡ Dev</option>
      </select>
      <button id="btn-add-task" class="btn-add">Add Task</button>
    </div>

    <div class="filter-bar">
      <div class="filter-buttons">
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="pending">Active</button>
        <button class="filter-btn" data-filter="completed">Completed</button>
      </div>
      <input type="text" id="search-tasks" placeholder="🔍 Search tasks..." />
    </div>

    <ul id="task-list" class="task-list"></ul>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
                "styles.css": `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', system-ui, sans-serif; background: #f7f4ef; color: #2b2d42; padding: 24px; }
.task-app { max-width: 720px; margin: 0 auto; background: #ffffff; padding: 24px; border-radius: 16px; border: 2px solid #2d3748; box-shadow: 4px 4px 0px #2d3748; }
.app-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 2px solid #2d3748; padding-bottom: 16px; }
.app-header h1 { font-size: 22px; color: #2b2d42; }
.highlight { color: #3a86ff; }
.stats-pills { display: flex; gap: 8px; }
.pill { background: #f7f4ef; border: 1px solid #2d3748; padding: 4px 10px; border-radius: 20px; font-size: 12px; color: #718096; }
.pill.pending strong { color: #f4a261; }
.pill.done strong { color: #10b981; }
.input-card { display: flex; gap: 10px; margin-bottom: 20px; }
.input-card input { flex: 1; padding: 10px 14px; background: #ffffff; border: 2px solid #2d3748; border-radius: 8px; color: #2b2d42; outline: none; font-size: 14px; }
.input-card input:focus { border-color: #3a86ff; }
.input-card select { background: #ffffff; border: 2px solid #2d3748; color: #2b2d42; padding: 10px; border-radius: 8px; outline: none; }
.btn-add { background: #10b981; color: #fff; border: 2px solid #2d3748; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; box-shadow: 2px 2px 0px #2d3748; }
.btn-add:hover { transform: translate(-1px, -1px); box-shadow: 3px 3px 0px #2d3748; }
.filter-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; gap: 12px; }
.filter-buttons { display: flex; gap: 6px; }
.filter-btn { background: #f7f4ef; border: 1px solid #2d3748; color: #718096; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; }
.filter-btn.active, .filter-btn:hover { background: #3a86ff; color: #ffffff; border-color: #2d3748; }
#search-tasks { background: #ffffff; border: 1px solid #2d3748; color: #2b2d42; padding: 6px 12px; border-radius: 6px; font-size: 12px; outline: none; width: 180px; }
.task-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.task-item { display: flex; align-items: center; justify-content: space-between; background: #f7f4ef; padding: 12px 16px; border-radius: 10px; border: 1px solid #2d3748; transition: transform 0.15s; }
.task-item:hover { transform: translateX(2px); }
.task-item.completed .task-text { text-decoration: line-through; color: #a0aec0; }
.left-group { display: flex; align-items: center; gap: 12px; flex: 1; }
.task-checkbox { width: 18px; height: 18px; cursor: pointer; accent-color: #10b981; }
.task-text { font-size: 14px; color: #2b2d42; }
.tag { font-size: 10px; font-weight: bold; padding: 2px 8px; border-radius: 12px; background: #eef2ff; color: #3a86ff; border: 1px solid #2d3748; }
.btn-delete { background: transparent; border: none; color: #e63946; cursor: pointer; font-size: 16px; opacity: 0.7; }
.btn-delete:hover { opacity: 1; }`,
                "script.js": `let tasks = [
  { id: 1, text: "Connect Creation AI directly to Gemini API", category: "Dev", completed: true },
  { id: 2, text: "Transform HusainiDesk to sketchy paper theme", category: "Dev", completed: true },
  { id: 3, text: "Verify Help AI dynamic toggle and 100% expansion", category: "Work", completed: false }
];

let activeFilter = 'all';
let searchQuery = '';

const taskInput = document.getElementById('task-input');
const categorySelect = document.getElementById('category-select');
const btnAddTask = document.getElementById('btn-add-task');
const taskList = document.getElementById('task-list');
const searchTasks = document.getElementById('search-tasks');

function renderTasks() {
  taskList.innerHTML = '';
  let filtered = tasks.filter(t => {
    if (activeFilter === 'pending') return !t.completed;
    if (activeFilter === 'completed') return t.completed;
    return true;
  }).filter(t => t.text.toLowerCase().includes(searchQuery.toLowerCase()));

  filtered.forEach(t => {
    const li = document.createElement('li');
    li.className = \`task-item \${t.completed ? 'completed' : ''}\`;
    li.innerHTML = \`
      <div class="left-group">
        <input type="checkbox" class="task-checkbox" \${t.completed ? 'checked' : ''} onchange="toggleTask(\${t.id})" />
        <span class="task-text">\${escapeHtml(t.text)}</span>
        <span class="tag">\${t.category}</span>
      </div>
      <button class="btn-delete" onclick="deleteTask(\${t.id})">🗑️</button>
    \`;
    taskList.appendChild(li);
  });

  document.getElementById('stat-total').textContent = tasks.length;
  document.getElementById('stat-pending').textContent = tasks.filter(t => !t.completed).length;
  document.getElementById('stat-completed').textContent = tasks.filter(t => t.completed).length;
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.unshift({ id: Date.now(), text, category: categorySelect.value, completed: false });
  taskInput.value = '';
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

btnAddTask.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => { if (e.key === 'Enter') addTask(); });
searchTasks.addEventListener('input', e => { searchQuery = e.target.value; renderTasks(); });

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();`
            }
        },

        calculator: {
            name: "Neumorphic Calculator",
            files: {
                "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Neumorphic Calculator</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="calc-box">
    <div class="display">
      <div id="calc-expr" class="expression"></div>
      <div id="calc-val" class="result">0</div>
    </div>
    <div class="btn-grid">
      <button class="btn fn" onclick="clearCalc()">AC</button>
      <button class="btn fn" onclick="toggleSign()">+/-</button>
      <button class="btn fn" onclick="percent()">%</button>
      <button class="btn op" onclick="op('/')">÷</button>

      <button class="btn" onclick="num('7')">7</button>
      <button class="btn" onclick="num('8')">8</button>
      <button class="btn" onclick="num('9')">9</button>
      <button class="btn op" onclick="op('*')">×</button>

      <button class="btn" onclick="num('4')">4</button>
      <button class="btn" onclick="num('5')">5</button>
      <button class="btn" onclick="num('6')">6</button>
      <button class="btn op" onclick="op('-')">-</button>

      <button class="btn" onclick="num('1')">1</button>
      <button class="btn" onclick="num('2')">2</button>
      <button class="btn" onclick="num('3')">3</button>
      <button class="btn op" onclick="op('+')">+</button>

      <button class="btn zero" onclick="num('0')">0</button>
      <button class="btn" onclick="num('.')">.</button>
      <button class="btn equals" onclick="calcEquals()">=</button>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
                "styles.css": `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: sans-serif; background: #f7f4ef; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
.calc-box { background: #ffffff; padding: 20px; border-radius: 20px; border: 2px solid #2d3748; width: 300px; box-shadow: 4px 4px 0px #2d3748; }
.display { background: #f7f4ef; padding: 16px; border-radius: 12px; text-align: right; margin-bottom: 16px; border: 2px solid #2d3748; min-height: 76px; display: flex; flex-direction: column; justify-content: flex-end; }
.expression { font-size: 12px; color: #718096; min-height: 16px; }
.result { font-size: 28px; font-weight: bold; color: #3a86ff; word-break: break-all; }
.btn-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.btn { background: #ffffff; border: 2px solid #2d3748; color: #2b2d42; height: 50px; border-radius: 12px; font-size: 18px; font-weight: bold; cursor: pointer; transition: background 0.15s; box-shadow: 2px 2px 0px #2d3748; }
.btn:hover { background: #f7f4ef; }
.fn { color: #e63946; }
.op { color: #3a86ff; }
.zero { grid-column: span 2; }
.equals { background: #10b981; color: #fff; border: 2px solid #2d3748; }
.equals:hover { background: #059669; }`,
                "script.js": `let currentVal = '0';
let prevVal = '';
let currentOp = null;

const displayVal = document.getElementById('calc-val');
const displayExpr = document.getElementById('calc-expr');

function updateUI() {
  displayVal.textContent = currentVal;
  displayExpr.textContent = prevVal + (currentOp ? ' ' + currentOp : '');
}

function num(n) {
  if (currentVal === '0' && n !== '.') currentVal = n;
  else if (n === '.' && currentVal.includes('.')) return;
  else currentVal += n;
  updateUI();
}

function clearCalc() {
  currentVal = '0';
  prevVal = '';
  currentOp = null;
  updateUI();
}

function toggleSign() {
  currentVal = (parseFloat(currentVal) * -1).toString();
  updateUI();
}

function percent() {
  currentVal = (parseFloat(currentVal) / 100).toString();
  updateUI();
}

function op(o) {
  if (currentOp) calcEquals();
  prevVal = currentVal;
  currentOp = o;
  currentVal = '0';
  updateUI();
}

function calcEquals() {
  if (!currentOp || !prevVal) return;
  let a = parseFloat(prevVal);
  let b = parseFloat(currentVal);
  let res = 0;
  if (currentOp === '+') res = a + b;
  if (currentOp === '-') res = a - b;
  if (currentOp === '*') res = a * b;
  if (currentOp === '/') res = b !== 0 ? a / b : 'Error';

  currentVal = res.toString();
  prevVal = '';
  currentOp = null;
  updateUI();
}`
            }
        }
    };

    /* ==========================================================================
       2. GEMINI API KEY MANAGEMENT
       ========================================================================== */
    const STORAGE_KEY = 'husaini_gemini_api_key';

    function getApiKey() {
        return localStorage.getItem(STORAGE_KEY) || '';
    }

    function setApiKey(key) {
        if (key && key.trim()) {
            localStorage.setItem(STORAGE_KEY, key.trim());
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
        updateApiKeyUI();
    }

    function updateApiKeyUI() {
        const key = getApiKey();
        const statusDot = document.getElementById('status-dot');
        const statusText = document.getElementById('status-text');
        const apiKeyBtnLabel = document.getElementById('api-key-btn-label');

        if (key) {
            if (statusDot) statusDot.className = 'status-dot paper-dot';
            if (statusText) statusText.textContent = 'Gemini Online';
            if (apiKeyBtnLabel) apiKeyBtnLabel.textContent = 'API Connected';
        } else {
            if (statusDot) statusDot.className = 'status-dot offline';
            if (statusText) statusText.textContent = 'Offline Engine Active';
            if (apiKeyBtnLabel) apiKeyBtnLabel.textContent = 'Set API Key';
        }
    }

    const apiKeyModal = document.getElementById('api-key-modal');
    const inputGeminiApiKey = document.getElementById('input-gemini-api-key');
    const btnApiKeyConfig = document.getElementById('btn-api-key-config');
    const btnOpenSettings = document.getElementById('btn-open-settings');
    const btnCloseModal = document.getElementById('btn-close-modal');
    const btnSaveApiKey = document.getElementById('btn-save-api-key');
    const btnClearApiKey = document.getElementById('btn-clear-api-key');

    function openModal() {
        if (inputGeminiApiKey) inputGeminiApiKey.value = getApiKey();
        apiKeyModal?.classList.remove('hidden');
    }

    btnApiKeyConfig?.addEventListener('click', openModal);
    btnOpenSettings?.addEventListener('click', openModal);

    btnCloseModal?.addEventListener('click', () => {
        apiKeyModal?.classList.add('hidden');
    });

    btnSaveApiKey?.addEventListener('click', () => {
        const val = inputGeminiApiKey.value.trim();
        setApiKey(val);
        apiKeyModal?.classList.add('hidden');
        if (val) {
            showToast('Gemini API Key connected!');
            logTerminal('Gemini API Key saved.');
        } else {
            showToast('API Key cleared. Using offline builder.');
        }
    });

    btnClearApiKey?.addEventListener('click', () => {
        setApiKey('');
        if (inputGeminiApiKey) inputGeminiApiKey.value = '';
        apiKeyModal?.classList.add('hidden');
        showToast('API Key removed.');
        logTerminal('Gemini API Key removed.');
    });

    /* ==========================================================================
       3. DYNAMIC TOGGLE FOR HELP AI & SECONDARY DRAWERS
       ========================================================================== */
    const panelHelpAi = document.getElementById('panel-help-ai');
    const btnToggleHelpAi = document.getElementById('btn-toggle-help-ai');
    const btnCloseHelpAi = document.getElementById('btn-close-help-ai');

    const drawerExplorer = document.getElementById('drawer-explorer');
    const drawerTerminal = document.getElementById('drawer-terminal');
    const btnToggleExplorer = document.getElementById('btn-toggle-explorer');
    const btnToggleTerminal = document.getElementById('btn-toggle-terminal');
    const btnCloseExplorer = document.getElementById('btn-close-explorer');
    const btnCloseTerminal = document.getElementById('btn-close-terminal');

    let isHelpAiOpen = true;

    function toggleHelpAi() {
        isHelpAiOpen = !isHelpAiOpen;
        if (isHelpAiOpen) {
            panelHelpAi?.classList.remove('collapsed');
            btnToggleHelpAi?.classList.add('active');
            showToast('Help AI Panel Shown');
        } else {
            panelHelpAi?.classList.add('collapsed');
            btnToggleHelpAi?.classList.remove('active');
            showToast('Help AI Hidden (Creation AI Expanded to 100% Height)');
        }
    }

    btnToggleHelpAi?.addEventListener('click', toggleHelpAi);
    btnCloseHelpAi?.addEventListener('click', () => {
        if (isHelpAiOpen) toggleHelpAi();
    });

    btnToggleExplorer?.addEventListener('click', () => {
        drawerExplorer?.classList.toggle('collapsed');
        btnToggleExplorer?.classList.toggle('active');
        if (!drawerTerminal?.classList.contains('collapsed')) {
            drawerTerminal.classList.add('collapsed');
            btnToggleTerminal?.classList.remove('active');
        }
    });

    btnCloseExplorer?.addEventListener('click', () => {
        drawerExplorer?.classList.add('collapsed');
        btnToggleExplorer?.classList.remove('active');
    });

    btnToggleTerminal?.addEventListener('click', () => {
        drawerTerminal?.classList.toggle('collapsed');
        btnToggleTerminal?.classList.toggle('active');
        if (!drawerExplorer?.classList.contains('collapsed')) {
            drawerExplorer.classList.add('collapsed');
            btnToggleExplorer?.classList.remove('active');
        }
    });

    btnCloseTerminal?.addEventListener('click', () => {
        drawerTerminal?.classList.add('collapsed');
        btnToggleTerminal?.classList.remove('active');
    });

    // Keyboard Shortcuts (Ctrl+Shift+H for Help AI, Ctrl+B for File Explorer)
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'H' || e.key === 'h' || e.key === 'A' || e.key === 'a')) {
            e.preventDefault();
            toggleHelpAi();
        } else if ((e.ctrlKey || e.metaKey) && (e.key === 'b' || e.key === 'B')) {
            e.preventDefault();
            drawerExplorer?.classList.toggle('collapsed');
            btnToggleExplorer?.classList.toggle('active');
        }
    });

    /* ==========================================================================
       4. VIRTUAL FILE SYSTEM STATE
       ========================================================================== */
    class VirtualFileSystem {
        constructor() {
            this.files = { ...STARTER_TEMPLATES.dino.files };
            this.files["README.md"] = `# HusainiDesk Project\n\nGenerated via Creation AI Engine.`;
            this.activeFile = "index.html";
        }

        getFileContent(filename) {
            return this.files[filename] || "";
        }

        setFileContent(filename, content) {
            this.files[filename] = content;
        }

        createFile(filename) {
            if (!this.files[filename]) {
                const ext = filename.split('.').pop().toLowerCase();
                let initial = `/* File: ${filename} */\n`;
                if (ext === 'html') initial = `<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <h1>${filename}</h1>\n</body>\n</html>`;
                this.files[filename] = initial;
            }
            this.activeFile = filename;
        }
    }

    const vfs = new VirtualFileSystem();

    /* ==========================================================================
       5. IDE CONTROLLER & EDITOR
       ========================================================================== */
    const codeTextarea = document.getElementById('code-textarea');
    const lineNumbers = document.getElementById('line-numbers');
    const previewIframe = document.getElementById('preview-iframe');
    const fileTree = document.getElementById('file-tree');
    const editorTabs = document.getElementById('editor-tabs');

    const fileInfoDisplay = document.getElementById('editor-file-info');
    const cursorPosDisplay = document.getElementById('editor-cursor-pos');
    const terminalLogs = document.getElementById('terminal-logs');

    const streamingBanner = document.getElementById('editor-streaming-banner');
    const streamingStatusText = document.getElementById('streaming-status-text');
    const creationLogText = document.getElementById('creation-log-text');

    function loadActiveFileIntoEditor() {
        const content = vfs.getFileContent(vfs.activeFile);
        codeTextarea.value = content;
        updateLineNumbers();
        updateEditorHeaderMeta();
        highlightActiveFileInTree();
        updateTabsUI();
        renderLivePreview();
    }

    function updateLineNumbers() {
        const lines = codeTextarea.value.split('\n').length;
        let lineStr = '';
        for (let i = 1; i <= Math.max(lines, 1); i++) {
            lineStr += i + '\n';
        }
        lineNumbers.textContent = lineStr;
    }

    function updateEditorHeaderMeta() {
        const ext = vfs.activeFile.split('.').pop().toUpperCase();
        fileInfoDisplay.textContent = `${vfs.activeFile} • ${ext}`;
    }

    function highlightActiveFileInTree() {
        document.querySelectorAll('.file-item').forEach(item => {
            if (item.dataset.filename === vfs.activeFile) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    function updateTabsUI() {
        document.querySelectorAll('.editor-tab').forEach(tab => {
            if (tab.dataset.filename === vfs.activeFile) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }

    codeTextarea.addEventListener('input', () => {
        vfs.setFileContent(vfs.activeFile, codeTextarea.value);
        updateLineNumbers();
        renderLivePreview();
    });

    codeTextarea.addEventListener('keyup', updateCursorPos);
    codeTextarea.addEventListener('click', updateCursorPos);

    function updateCursorPos() {
        const text = codeTextarea.value;
        const selStart = codeTextarea.selectionStart;
        const lines = text.substring(0, selStart).split('\n');
        const lineNum = lines.length;
        const colNum = lines[lines.length - 1].length + 1;
        cursorPosDisplay.textContent = `Ln ${lineNum}, Col ${colNum}`;
    }

    fileTree?.addEventListener('click', (e) => {
        const item = e.target.closest('.file-item');
        if (item) {
            vfs.activeFile = item.dataset.filename;
            loadActiveFileIntoEditor();
        }
    });

    editorTabs?.addEventListener('click', (e) => {
        const tab = e.target.closest('.editor-tab');
        if (tab) {
            vfs.activeFile = tab.dataset.filename;
            loadActiveFileIntoEditor();
        }
    });

    document.getElementById('btn-add-file')?.addEventListener('click', () => {
        const name = prompt('Enter new file name (e.g. utils.js):');
        if (name && name.trim()) {
            const cleanName = name.trim();
            vfs.createFile(cleanName);

            if (fileTree && !fileTree.querySelector(`[data-filename="${cleanName}"]`)) {
                const item = document.createElement('div');
                item.className = 'file-item';
                item.dataset.filename = cleanName;
                item.innerHTML = `<span class="file-icon js-icon">📄</span><span class="file-name">${escapeHtml(cleanName)}</span>`;
                fileTree.appendChild(item);
            }

            loadActiveFileIntoEditor();
            logTerminal(`Created file: ${cleanName}`);
            showToast(`File created: ${cleanName}`);
        }
    });

    /* ==========================================================================
       6. LIVE PREVIEW RENDERER
       ========================================================================== */
    function renderLivePreview() {
        if (!previewIframe) return;

        const html = vfs.getFileContent('index.html');
        const css = vfs.getFileContent('styles.css');
        const js = vfs.getFileContent('script.js');

        const srcdocContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>${css}</style>
            </head>
            <body>
                ${html}
                <script>
                try {
                    ${js}
                } catch(err) {
                    console.error("Preview JS Error:", err);
                }
                </script>
            </body>
            </html>
        `;

        previewIframe.srcdoc = srcdocContent;
    }

    document.getElementById('btn-run-preview')?.addEventListener('click', () => {
        renderLivePreview();
        showToast('Live preview refreshed!');
        logTerminal('Re-compiled and rendered preview iframe.');
    });

    document.getElementById('btn-refresh-preview')?.addEventListener('click', () => {
        renderLivePreview();
        showToast('Refreshed iframe');
    });

    document.getElementById('btn-open-new-tab')?.addEventListener('click', () => {
        const html = vfs.getFileContent('index.html');
        const css = vfs.getFileContent('styles.css');
        const js = vfs.getFileContent('script.js');

        const win = window.open();
        if (win) {
            win.document.write(`<!DOCTYPE html><html><head><style>${css}</style></head><body>${html}<script>${js}</script></body></html>`);
            win.document.close();
            showToast('Opened preview in new tab!');
        }
    });

    /* ==========================================================================
       7. CREATION AI ENGINE (PARSER & FALLBACK BUILDER)
       ========================================================================== */
    const formAiGenerator = document.getElementById('form-ai-generator');
    const inputAiPrompt = document.getElementById('input-ai-prompt');
    const modelSelect = document.getElementById('model-select');
    const btnGenerateCode = document.getElementById('btn-generate-code');

    formAiGenerator?.addEventListener('submit', (e) => {
        e.preventDefault();
        const promptText = inputAiPrompt.value.trim();
        if (!promptText) return;

        executeCreationAIGeneration(promptText, modelSelect.value);
    });

    async function executeCreationAIGeneration(userPrompt, model) {
        const apiKey = getApiKey();
        logTerminal(`Creation AI Prompt Execution: "${userPrompt}" [${model}]...`);
        btnGenerateCode.disabled = true;
        btnGenerateCode.innerHTML = '<span>✏️ SKETCHING APP...</span>';

        updateCreationLog('[1/4] 🧠 Analyzing prompt & architecting components...');

        if (apiKey) {
            showToast('Querying Gemini API...');
            try {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

                const systemInstruction = `You are Creation AI inside HusainiDesk Web IDE. Generate a complete, fully working, production-ready web application for the user prompt.

CRITICAL FORMAT RULES:
Return a JSON object containing EXACTLY three keys: "index.html", "styles.css", and "script.js".
Example format:
{
  "index.html": "<!DOCTYPE html><html><head><link rel=\\"stylesheet\\" href=\\"styles.css\\"></head><body><h1>Title</h1><script src=\\"script.js\\"></script></body></html>",
  "styles.css": "body { font-family: sans-serif; background: #f7f4ef; color: #2b2d42; }",
  "script.js": "console.log('App ready');"
}
Ensure code is visually clean, responsive, interactive, and complete. Do not add markdown fences outside the JSON object.`;

                updateCreationLog('[2/4] ⚡ Connecting to Gemini API endpoint...');
                logTerminal('[2/4] Transmitting request to Gemini model...');

                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [
                            { role: 'user', parts: [{ text: `${systemInstruction}\n\nUSER PROMPT: ${userPrompt}` }] }
                        ]
                    })
                });

                if (!response.ok) {
                    const errData = await response.json().catch(() => ({}));
                    throw new Error(errData.error?.message || `HTTP ${response.status} API Error`);
                }

                const data = await response.json();
                const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

                const parsed = parseGeminiCodeResponse(rawText);
                if (parsed && parsed["index.html"]) {
                    updateCreationLog('[3/4] 📄 Synthesizing index.html, styles.css & script.js...');
                    await streamCodeIntoEditor(parsed, userPrompt, true);
                } else {
                    throw new Error("Could not parse code output from Gemini API response");
                }

            } catch (err) {
                console.error("Creation AI Gemini Error:", err);
                logTerminal(`⚠️ Gemini API Error (${err.message}). Using offline app builder.`);
                showToast(`Gemini API: ${err.message}. Building app using offline engine.`);
                await fallbackLocalGeneration(userPrompt);
            }
        } else {
            logTerminal(`ℹ Offline Engine active. Generating application code...`);
            showToast(`Offline engine active. Enter API Key in header for live Gemini API!`);
            await fallbackLocalGeneration(userPrompt);
        }

        btnGenerateCode.disabled = false;
        btnGenerateCode.innerHTML = '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> GENERATE APPLICATION';
    }

    function updateCreationLog(msg) {
        if (creationLogText) creationLogText.textContent = msg;
        if (streamingStatusText) streamingStatusText.textContent = msg;
        if (streamingBanner) streamingBanner.classList.remove('hidden');
    }

    function hideStreamingBanner() {
        if (streamingBanner) streamingBanner.classList.add('hidden');
    }

    async function streamCodeIntoEditor(files, userPrompt, isGemini = false) {
        vfs.files = {
            "index.html": files["index.html"],
            "styles.css": files["styles.css"] || "/* Generated CSS */\nbody { font-family: sans-serif; }",
            "script.js": files["script.js"] || "// Generated JS\n",
            "README.md": `# ${isGemini ? 'Creation AI' : 'HusainiDesk'} Generated App\n\nPrompt: "${userPrompt}"`
        };

        vfs.activeFile = 'index.html';
        const targetHtml = vfs.getFileContent('index.html');

        updateCreationLog('[3/4] ✍ Injecting synthesized code into Left Workspace editor...');
        codeTextarea.value = '';
        
        const lines = targetHtml.split('\n');
        let currentText = '';

        for (let i = 0; i < lines.length; i += 3) {
            const chunk = lines.slice(i, i + 3).join('\n') + '\n';
            currentText += chunk;
            codeTextarea.value = currentText;
            updateLineNumbers();
            codeTextarea.scrollTop = codeTextarea.scrollHeight;
            await new Promise(r => setTimeout(r, 15));
        }

        codeTextarea.value = targetHtml;
        updateLineNumbers();
        updateEditorHeaderMeta();
        highlightActiveFileInTree();
        updateTabsUI();

        updateCreationLog('[4/4] 🚀 Executing application live in preview sandbox...');
        renderLivePreview();

        await new Promise(r => setTimeout(r, 300));
        hideStreamingBanner();
        updateCreationLog('✔ Creation AI Complete! Live application running.');

        logTerminal(`✔ App Generation Complete! Compiled index.html, styles.css, script.js.`);
        showToast(isGemini ? 'Gemini Application Ready!' : 'Application Generated Successfully!');
        
        addHelpChatMessage('ai', isGemini 
            ? `✨ Creation AI generated application via **Gemini API** for: <em>"${escapeHtml(userPrompt)}"</em>!`
            : `Creation AI generated interactive application for: <strong>"${escapeHtml(userPrompt)}"</strong>!`
        );
    }

    function parseGeminiCodeResponse(rawText) {
        let clean = rawText.trim();
        clean = clean.replace(/^```json\s*/i, '').replace(/^```html\s*/i, '').replace(/^```\s*/, '').replace(/\s*```$/,'');

        try {
            const obj = JSON.parse(clean);
            if (obj && obj["index.html"]) return obj;
        } catch (e) {}

        const htmlMatch = rawText.match(/```html([\s\S]*?)```/i) || rawText.match(/(<!DOCTYPE html>[\s\S]*?<\/html>)/i);
        const cssMatch = rawText.match(/```css([\s\S]*?)```/i);
        const jsMatch = rawText.match(/```javascript([\s\S]*?)```/i) || rawText.match(/```js([\s\S]*?)```/i);

        if (htmlMatch) {
            return {
                "index.html": htmlMatch[1] || htmlMatch[0],
                "styles.css": cssMatch ? cssMatch[1] : `/* Default CSS */\nbody { font-family: sans-serif; background: #f7f4ef; color: #2b2d42; padding: 20px; }`,
                "script.js": jsMatch ? jsMatch[1] : `console.log("App ready");`
            };
        }
        return null;
    }

    async function fallbackLocalGeneration(userPrompt) {
        const promptLower = userPrompt.toLowerCase();
        let templateKey = null;

        if (promptLower.includes('dino') || promptLower.includes('dinosaur') || promptLower.includes('runner') || promptLower.includes('chrome game')) {
            templateKey = 'dino';
        } else if (promptLower.includes('task') || promptLower.includes('todo') || promptLower.includes('kanban')) {
            templateKey = 'tasks';
        } else if (promptLower.includes('calc') || promptLower.includes('calculator') || promptLower.includes('math')) {
            templateKey = 'calculator';
        } else if (promptLower.includes('quiz') || promptLower.includes('trivia') || promptLower.includes('test')) {
            templateKey = 'quiz';
        } else if (promptLower.includes('weather') || promptLower.includes('climate') || promptLower.includes('forecast')) {
            templateKey = 'weather';
        } else if (promptLower.includes('store') || promptLower.includes('shop') || promptLower.includes('ecommerce') || promptLower.includes('cart')) {
            templateKey = 'ecommerce';
        } else if (promptLower.includes('portfolio') || promptLower.includes('resume') || promptLower.includes('developer')) {
            templateKey = 'portfolio';
        } else if (promptLower.includes('saas') || promptLower.includes('analytics') || promptLower.includes('dashboard')) {
            templateKey = 'saas';
        }

        let genFiles = null;
        if (templateKey && STARTER_TEMPLATES[templateKey]) {
            genFiles = STARTER_TEMPLATES[templateKey].files;
        } else {
            genFiles = generateCustomAppFiles(userPrompt);
        }

        await streamCodeIntoEditor(genFiles, userPrompt, false);

        const tSelect = document.getElementById('template-select');
        if (tSelect && templateKey) tSelect.value = templateKey;
    }

    function generateCustomAppFiles(promptText) {
        const appTitle = promptText.length > 28 ? promptText.substring(0, 28) + '...' : promptText;
        return {
            "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(appTitle)}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="custom-app">
    <header class="app-header">
      <h1>✏️ ${escapeHtml(appTitle)}</h1>
      <p class="subtitle">Generated via HusainiDesk Creation AI Engine</p>
    </header>

    <div class="main-card">
      <h2>Interactive Control Workspace</h2>
      <p class="info-text">Prompt: "<em>${escapeHtml(promptText)}</em>"</p>
      
      <div class="interactive-zone">
        <button id="btn-action" class="primary-btn">⚡ Run Interactive Action</button>
        <span id="counter-badge" class="badge">Click Counter: 0</span>
      </div>

      <div class="input-group">
        <input type="text" id="custom-input" placeholder="Type text to test live reactivity..." />
        <button id="btn-transform" class="secondary-btn">Transform Text</button>
      </div>

      <div id="output-box" class="output-box">
        Log Output: App initialized.
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
            "styles.css": `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', system-ui, sans-serif; background: #f7f4ef; color: #2b2d42; padding: 24px; }
.custom-app { max-width: 700px; margin: 0 auto; }
.app-header { text-align: center; margin-bottom: 24px; }
.app-header h1 { font-size: 24px; color: #3a86ff; margin-bottom: 6px; }
.subtitle { font-size: 13px; color: #718096; }
.main-card { background: #ffffff; border: 2px solid #2d3748; border-radius: 16px; padding: 24px; box-shadow: 4px 4px 0px #2d3748; }
.main-card h2 { font-size: 18px; margin-bottom: 10px; color: #2b2d42; }
.info-text { font-size: 13px; color: #718096; margin-bottom: 20px; }
.interactive-zone { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
.primary-btn { background: #10b981; color: #fff; border: 2px solid #2d3748; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; box-shadow: 3px 3px 0px #2d3748; }
.primary-btn:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0px #2d3748; }
.badge { background: #f7f4ef; border: 2px solid #2d3748; padding: 8px 14px; border-radius: 20px; font-size: 13px; color: #3a86ff; font-family: monospace; font-weight: bold; }
.input-group { display: flex; gap: 10px; margin-bottom: 20px; }
.input-group input { flex: 1; padding: 10px; background: #ffffff; border: 2px solid #2d3748; border-radius: 8px; color: #2b2d42; outline: none; }
.secondary-btn { background: #2d3748; color: #fff; border: none; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-weight: bold; }
.output-box { background: #2b2d42; border: 2px solid #2d3748; padding: 14px; border-radius: 8px; font-family: monospace; font-size: 13px; color: #f4a261; min-height: 50px; }`,
            "script.js": `let count = 0;
const btnAction = document.getElementById('btn-action');
const counterBadge = document.getElementById('counter-badge');
const customInput = document.getElementById('custom-input');
const btnTransform = document.getElementById('btn-transform');
const outputBox = document.getElementById('output-box');

btnAction?.addEventListener('click', () => {
  count++;
  counterBadge.textContent = 'Click Counter: ' + count;
  outputBox.textContent = 'Executed action #' + count + ' successfully at ' + new Date().toLocaleTimeString();
});

btnTransform?.addEventListener('click', () => {
  const val = customInput.value.trim();
  if (!val) { outputBox.textContent = 'Please enter text in input box above!'; return; }
  outputBox.textContent = 'Transformed: ' + val.toUpperCase() + ' (Length: ' + val.length + ' chars)';
});`,
            "README.md": `# Custom AI App\n\nPrompt: "${promptText}"`
        };
    }

    /* ==========================================================================
       8. HELP AI (CHAT ASSISTANT + MEMORY)
       ========================================================================== */
    const formChatAssistant = document.getElementById('form-chat-assistant');
    const inputChatMsg = document.getElementById('input-chat-msg');
    const chatHistory = document.getElementById('chat-history');

    let helpChatMemory = [];

    formChatAssistant?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = inputChatMsg.value.trim();
        if (!msg) return;

        addHelpChatMessage('user', msg);
        inputChatMsg.value = '';

        const apiKey = getApiKey();
        const model = modelSelect?.value || 'gemini-1.5-flash';

        if (apiKey) {
            try {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

                helpChatMemory.push({ role: 'user', parts: [{ text: msg }] });

                const contextPrompt = `You are Help AI inside HusainiDesk Web IDE. Provide technical Q&A assistance, refine prompts, and assist with active code debugging.
Active Workspace File: ${vfs.activeFile}.
Code Context (${vfs.activeFile}):
${vfs.getFileContent(vfs.activeFile).substring(0, 1500)}`;

                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        systemInstruction: { parts: [{ text: contextPrompt }] },
                        contents: helpChatMemory.slice(-8)
                    })
                });

                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';

                helpChatMemory.push({ role: 'model', parts: [{ text: replyText }] });
                addHelpChatMessage('ai', formatMarkdown(replyText));

            } catch (err) {
                console.error("Help AI Error:", err);
                const reply = generateHelpAiReply(msg);
                addHelpChatMessage('ai', reply);
            }
        } else {
            const reply = generateHelpAiReply(msg);
            addHelpChatMessage('ai', reply);
        }
    });

    function addHelpChatMessage(sender, text) {
        if (!chatHistory) return;

        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${sender}-msg`;
        msgDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;

        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function formatMarkdown(str) {
        return str
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/```([a-z]*)\n([\s\S]*?)```/gi, '<pre><code>$2</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    }

    function generateHelpAiReply(userMsg) {
        const msgLower = userMsg.toLowerCase();

        if (msgLower.includes('dino') || msgLower.includes('game')) {
            return `The <strong>Dino Game</strong> runs on an HTML5 Canvas loop in <code>script.js</code>. It features jumping physics, obstacle spawning, score counters, persistent high scores, and Web Audio retro sounds!`;
        } else if (msgLower.includes('css') || msgLower.includes('style') || msgLower.includes('color')) {
            return `You can modify <code>styles.css</code> in the Left Workspace editor tab! Connect your Gemini API Key in the top header to generate complex paper styles using Creation AI.`;
        } else if (msgLower.includes('js') || msgLower.includes('javascript') || msgLower.includes('code')) {
            return `Your JavaScript in <code>script.js</code> automatically updates the live preview iframe. Ensure DOM element checks exist before binding listeners.`;
        } else if (msgLower.includes('explain') || msgLower.includes('structure')) {
            return `Active Workspace File: <strong>${vfs.activeFile}</strong>.<br>HusainiDesk uses a Virtual File System (VFS) linking HTML, CSS, and JS live in your Left Workspace.`;
        } else {
            return `I'm **Help AI**! Toggle this panel anytime with the **Help AI** button in the header toolbar (or <code>Ctrl+Shift+H</code>)!`;
        }
    }

    document.querySelectorAll('.prompt-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const promptText = chip.dataset.prompt;

            if (promptText.toLowerCase().includes('dino') || promptText.toLowerCase().includes('task')) {
                if (inputAiPrompt) {
                    inputAiPrompt.value = promptText;
                    formAiGenerator?.dispatchEvent(new Event('submit'));
                }
            } else {
                if (inputChatMsg) {
                    inputChatMsg.value = promptText;
                    formChatAssistant?.dispatchEvent(new Event('submit'));
                }
            }
        });
    });

    /* ==========================================================================
       9. VIEW MODE CONTROLLER & EXPORT
       ========================================================================== */
    const templateSelect = document.getElementById('template-select');
    templateSelect?.addEventListener('change', async (e) => {
        const tKey = e.target.value;
        if (STARTER_TEMPLATES[tKey]) {
            logTerminal(`Loading Starter Template: [${STARTER_TEMPLATES[tKey].name}]`);
            showToast(`Loading ${STARTER_TEMPLATES[tKey].name}...`);
            await streamCodeIntoEditor(STARTER_TEMPLATES[tKey].files, STARTER_TEMPLATES[tKey].name, false);
        }
    });

    const leftWorkspace = document.getElementById('left-workspace');
    document.getElementById('btn-view-editor')?.addEventListener('click', () => {
        updateViewButtons('btn-view-editor');
        if (leftWorkspace) leftWorkspace.className = 'left-workspace editor-only';
    });

    document.getElementById('btn-view-split')?.addEventListener('click', () => {
        updateViewButtons('btn-view-split');
        if (leftWorkspace) leftWorkspace.className = 'left-workspace';
    });

    document.getElementById('btn-view-preview')?.addEventListener('click', () => {
        updateViewButtons('btn-view-preview');
        if (leftWorkspace) leftWorkspace.className = 'left-workspace preview-only';
    });

    function updateViewButtons(activeId) {
        ['btn-view-editor', 'btn-view-split', 'btn-view-preview'].forEach(id => {
            const btn = document.getElementById(id);
            if (btn) {
                if (id === activeId) btn.classList.add('active');
                else btn.classList.remove('active');
            }
        });
    }

    document.getElementById('btn-export-project')?.addEventListener('click', () => {
        const bundle = {
            project: "HusainiDesk AI Workspace",
            exportedAt: new Date().toISOString(),
            files: vfs.files
        };

        const jsonStr = JSON.stringify(bundle, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `HusainiDesk-Project-${Date.now()}.json`;
        a.click();

        showToast('Exported project bundle JSON!');
        logTerminal('Exported workspace bundle JSON.');
    });

    /* ==========================================================================
       10. TERMINAL LOGGING & UTILS
       ========================================================================== */
    function logTerminal(msg) {
        if (!terminalLogs) return;
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="term-prefix">[${new Date().toLocaleTimeString()}]</span> ${escapeHtml(msg)}`;
        terminalLogs.appendChild(line);
        terminalLogs.scrollTop = terminalLogs.scrollHeight;
    }

    function showToast(msg) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span>🖍️</span> <span>${escapeHtml(msg)}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    function escapeHtml(str) {
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // Initialize API Key UI & load active file into editor & preview
    updateApiKeyUI();
    loadActiveFileIntoEditor();

});
