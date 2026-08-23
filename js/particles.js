/* 가벼운 파티클 효과 — requestAnimationFrame 대신 짧은 시간만 실행하고 자동 종료 */
function runParticleBurst(canvasEl, durationMs = 1400) {
  if (!canvasEl) return;
  const ctx = canvasEl.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvasEl.getBoundingClientRect();
  canvasEl.width = rect.width * dpr;
  canvasEl.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const colors = ["#5FD3C4", "#FF8A5C", "#FFD166", "#F2EFE6"];
  const count = window.innerWidth < 480 ? 26 : 44; // 모바일에서는 개수 절반 이하로 축소
  const particles = Array.from({ length: count }, () => ({
    x: rect.width / 2,
    y: rect.height * 0.55,
    vx: (Math.random() - 0.5) * 6,
    vy: (Math.random() - 1.4) * 6,
    r: Math.random() * 3 + 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1
  }));

  const start = performance.now();
  function frame(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, rect.width, rect.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15; // 중력
      p.life -= 0.012;
      if (p.life <= 0) return;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (elapsed < durationMs) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, rect.width, rect.height);
    }
  }
  requestAnimationFrame(frame);
}
