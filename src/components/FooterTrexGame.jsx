import { useEffect, useRef, useState } from "react";
import { BitcoinLogo, Rocket, Zap } from "./icons.jsx";

function createGame(width, height) {
  const groundY = Math.max(190, height - 70);
  return {
    width,
    height,
    started: false,
    gameOver: false,
    score: 0,
    coins: 0,
    speed: 5.4,
    groundY,
    frame: 0,
    dust: [],
    dino: { x: 74, y: groundY - 72, w: 74, h: 72, vy: 0, jumping: false },
    obstacles: [
      { x: Math.max(340, width * 0.56), w: 22, h: 50, type: "crystal" },
      { x: Math.max(560, width * 0.82), w: 34, h: 34, type: "block" },
    ],
    coin: { x: Math.max(450, width * 0.68), y: groundY - 118, r: 15, taken: false },
  };
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawTrex(ctx, game) {
  const { dino } = game;
  const run = Math.sin(game.frame / 4);
  const x = dino.x;
  const y = dino.y;

  ctx.save();
  ctx.shadowColor = "rgba(34, 211, 238, 0.34)";
  ctx.shadowBlur = 22;

  const body = ctx.createLinearGradient(x, y, x + dino.w, y + dino.h);
  body.addColorStop(0, "#67e8f9");
  body.addColorStop(0.46, "#22d3ee");
  body.addColorStop(1, "#2563eb");
  ctx.fillStyle = body;

  roundRect(ctx, x + 15, y + 23, 36, 33, 14);
  ctx.fill();
  roundRect(ctx, x + 43, y + 9, 28, 23, 9);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x + 17, y + 35);
  ctx.lineTo(x - 7, y + 25);
  ctx.lineTo(x + 9, y + 45);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#22d3ee";
  roundRect(ctx, x + 41, y + 37, 12, 8, 4);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.arc(x + 62, y + 17, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#020617";
  ctx.beginPath();
  ctx.arc(x + 63, y + 17, 1.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x + 57, y + 27);
  ctx.lineTo(x + 67, y + 27);
  ctx.stroke();

  ctx.strokeStyle = "#38bdf8";
  ctx.lineCap = "round";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + 24, y + 53);
  ctx.lineTo(x + 18 + run * 3, y + 68);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 42, y + 53);
  ctx.lineTo(x + 47 - run * 3, y + 68);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.strokeStyle = "#93c5fd";
  ctx.beginPath();
  ctx.moveTo(x + 23, y + 29);
  ctx.lineTo(x + 35, y + 20);
  ctx.stroke();
  ctx.restore();
}

function drawBitcoin(ctx, coin, now) {
  ctx.save();
  ctx.translate(coin.x, coin.y);
  ctx.rotate(now / 520);
  const gold = ctx.createRadialGradient(-5, -6, 4, 0, 0, coin.r + 6);
  gold.addColorStop(0, "#fde68a");
  gold.addColorStop(0.45, "#f59e0b");
  gold.addColorStop(1, "#b45309");
  ctx.shadowColor = "rgba(245, 158, 11, 0.38)";
  ctx.shadowBlur = 20;
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(0, 0, coin.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.58)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, coin.r - 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#fff7ed";
  ctx.font = "900 17px Manrope, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("B", 0, 1);
  ctx.strokeStyle = "#fff7ed";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-4, -9);
  ctx.lineTo(-4, 9);
  ctx.moveTo(3, -9);
  ctx.lineTo(3, 9);
  ctx.stroke();
  ctx.restore();
}

function drawObstacle(ctx, obstacle, groundY) {
  ctx.save();
  ctx.shadowColor = "rgba(124, 58, 237, 0.26)";
  ctx.shadowBlur = 18;

  if (obstacle.type === "block") {
    const y = groundY - obstacle.h;
    const grad = ctx.createLinearGradient(obstacle.x, y, obstacle.x + obstacle.w, groundY);
    grad.addColorStop(0, "#38bdf8");
    grad.addColorStop(1, "#7c3aed");
    ctx.fillStyle = grad;
    roundRect(ctx, obstacle.x, y, obstacle.w, obstacle.h, 8);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.32)";
    ctx.lineWidth = 2;
    ctx.stroke();
  } else {
    const x = obstacle.x;
    const y = groundY - obstacle.h;
    const grad = ctx.createLinearGradient(x, y, x + obstacle.w, groundY);
    grad.addColorStop(0, "#22d3ee");
    grad.addColorStop(1, "#4f46e5");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x + obstacle.w / 2, y);
    ctx.lineTo(x + obstacle.w, groundY);
    ctx.lineTo(x, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.34)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
}

export default function FooterTrexGame() {
  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const rafRef = useRef(0);
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [started, setStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  function resetGame(shouldStart = true) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const game = createGame(rect.width || 900, rect.height || 280);
    game.started = shouldStart;
    gameRef.current = game;
    setScore(0);
    setCoins(0);
    setStarted(shouldStart);
    setGameOver(false);
  }

  function jump() {
    const game = gameRef.current;
    if (!game || game.gameOver) {
      resetGame(true);
      return;
    }
    game.started = true;
    setStarted(true);
    if (!game.dino.jumping) {
      game.dino.vy = -17.4;
      game.dino.jumping = true;
      game.dust.push({ x: game.dino.x + 24, y: game.groundY - 6, life: 1 });
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let last = performance.now();
    let stateTick = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!gameRef.current) resetGame(false);
      else {
        const game = gameRef.current;
        game.width = rect.width || 900;
        game.height = rect.height || 280;
        game.groundY = Math.max(190, game.height - 70);
        game.dino.y = Math.min(game.dino.y, game.groundY - game.dino.h);
      }
    }

    function handleKeyDown(event) {
      const target = event.target;
      const typing = target && ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName);
      if (typing) return;
      if (event.code === "Space" || event.code === "ArrowUp") {
        event.preventDefault();
        jump();
      }
    }

    function collide(a, b) {
      return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    }

    function drawLoop(now) {
      const game = gameRef.current;
      if (!game) {
        rafRef.current = requestAnimationFrame(drawLoop);
        return;
      }

      const dt = Math.min(32, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, game.width, game.height);

      const bg = ctx.createLinearGradient(0, 0, game.width, game.height);
      bg.addColorStop(0, "#020617");
      bg.addColorStop(0.48, "#0f172a");
      bg.addColorStop(1, "#111827");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, game.width, game.height);

      ctx.save();
      ctx.globalAlpha = 0.75;
      ctx.strokeStyle = "rgba(34, 211, 238, 0.1)";
      ctx.lineWidth = 1;
      for (let x = -80; x < game.width; x += 38) {
        ctx.beginPath();
        ctx.moveTo(x, game.groundY - 28);
        ctx.lineTo(x + 92, game.height + 18);
        ctx.stroke();
      }
      ctx.restore();

      ctx.beginPath();
      ctx.moveTo(0, game.groundY + 5);
      ctx.lineTo(game.width, game.groundY + 5);
      ctx.strokeStyle = "rgba(34, 211, 238, 0.32)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, game.groundY + 9);
      ctx.lineTo(game.width, game.groundY + 9);
      ctx.strokeStyle = "rgba(124, 58, 237, 0.42)";
      ctx.stroke();

      if (game.started && !game.gameOver) {
        game.frame += dt;
        game.speed = Math.min(12.8, game.speed + 0.0022 * dt);
        game.score += Math.max(1, Math.floor(dt));

        const dino = game.dino;
        dino.y += dino.vy * dt;
        dino.vy += 0.82 * dt;
        const groundDinoY = game.groundY - dino.h;
        if (dino.y >= groundDinoY) {
          dino.y = groundDinoY;
          dino.vy = 0;
          dino.jumping = false;
        }

        game.obstacles.forEach((obstacle, index) => {
          obstacle.x -= game.speed * dt;
          if (obstacle.x < -80) {
            obstacle.x = game.width + 180 + Math.random() * 360 + index * 90;
            obstacle.type = Math.random() > 0.48 ? "crystal" : "block";
            obstacle.h = obstacle.type === "crystal" ? 42 + Math.random() * 18 : 30 + Math.random() * 12;
            obstacle.w = obstacle.type === "crystal" ? 22 + Math.random() * 8 : 32 + Math.random() * 12;
          }
          const dinoBox = { x: dino.x + 8, y: dino.y + 9, w: dino.w - 18, h: dino.h - 12 };
          const obsBox = { x: obstacle.x + 3, y: game.groundY - obstacle.h, w: obstacle.w - 6, h: obstacle.h };
          if (collide(dinoBox, obsBox)) {
            game.gameOver = true;
            setGameOver(true);
          }
        });

        const coin = game.coin;
        coin.x -= game.speed * 1.04 * dt;
        if (coin.x < -50 || coin.taken) {
          coin.x = game.width + 280 + Math.random() * 420;
          coin.y = game.groundY - 94 - Math.random() * 52;
          coin.taken = false;
        }
        const dinoBox = { x: dino.x + 8, y: dino.y + 9, w: dino.w - 18, h: dino.h - 12 };
        const coinBox = { x: coin.x - coin.r, y: coin.y - coin.r, w: coin.r * 2, h: coin.r * 2 };
        if (!coin.taken && collide(dinoBox, coinBox)) {
          coin.taken = true;
          game.coins += 1;
          game.score += 75;
        }

        game.dust = game.dust
          .map((dust) => ({ ...dust, x: dust.x - game.speed * 0.55 * dt, y: dust.y - 0.25 * dt, life: dust.life - 0.026 * dt }))
          .filter((dust) => dust.life > 0);
      }

      game.dust.forEach((dust) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, dust.life) * 0.28;
        ctx.fillStyle = "#bae6fd";
        ctx.beginPath();
        ctx.arc(dust.x, dust.y, 14 * (1 - dust.life + 0.25), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (!game.coin.taken) drawBitcoin(ctx, game.coin, now);
      game.obstacles.forEach((obstacle) => drawObstacle(ctx, obstacle, game.groundY));
      drawTrex(ctx, game);

      stateTick += dt;
      if (stateTick > 7) {
        stateTick = 0;
        setScore(game.score);
        setCoins(game.coins);
      }
      rafRef.current = requestAnimationFrame(drawLoop);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", handleKeyDown);
    rafRef.current = requestAnimationFrame(drawLoop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="footer-game-layer">
      <button type="button" className="footer-game-hitarea" onClick={jump} aria-label="Jump in footer T-Rex game" />
      <canvas ref={canvasRef} className="footer-trex-canvas" aria-hidden="true" />
      <div className="trex-game-ui">
        <div className="trex-game-status">
          <span className="trex-status-dot" />
          <span>{gameOver ? "Game over" : started ? "Runner active" : "Ready to play"}</span>
        </div>
        <div className="trex-game-controls">
          <button type="button" className="trex-control-button trex-play-button" onClick={() => resetGame(true)}>
            <Rocket className="h-4 w-4" />
            {gameOver ? "Restart" : started ? "Restart" : "Play"}
          </button>
          <button type="button" className="trex-control-button" onClick={jump}>
            <Zap className="h-4 w-4" />
            Jump
          </button>
        </div>
        <div className={`trex-score-card ${gameOver ? "trex-game-over" : ""}`}>
          <span>Score {score}</span>
          <span className="trex-btc-score"><BitcoinLogo className="h-4 w-4" /> {coins}</span>
        </div>
      </div>
    </div>
  );
}
