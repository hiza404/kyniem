<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    aria-hidden="true"
  ></canvas>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const canvasRef = ref(null);
let animId = null;
let petals = [];

const SAKURA_COLORS = [
  'rgba(255, 183, 197, 0.88)',
  'rgba(255, 158, 187, 0.84)',
  'rgba(255, 209, 220, 0.9)',
  'rgba(244, 114, 182, 0.68)',
  'rgba(255, 240, 245, 0.92)',
];

function createPetal(w, h, startTop = false) {
  const isFullFlower = Math.random() < 0.22;
  return {
    x: Math.random() * (w + 200) - 100,
    y: startTop ? -30 - Math.random() * h * 0.3 : Math.random() * h,
    size: isFullFlower ? 9 + Math.random() * 8 : 6 + Math.random() * 8,
    speedY: 0.7 + Math.random() * 1.4,
    speedX: -0.45 + Math.random() * 0.9,
    swayAmp: 0.6 + Math.random() * 1.4,
    swayFreq: 0.012 + Math.random() * 0.02,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.035,
    flip: Math.random() * Math.PI,
    flipSpeed: 0.02 + Math.random() * 0.03,
    color: SAKURA_COLORS[Math.floor(Math.random() * SAKURA_COLORS.length)],
    isFullFlower,
  };
}

function drawSinglePetal(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(p.flip)));

  ctx.fillStyle = p.color;
  ctx.shadowColor = 'rgba(244, 63, 126, 0.25)';
  ctx.shadowBlur = 6;

  if (p.isFullFlower) {
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-p.size * 0.42, -p.size * 0.55, -p.size * 0.25, -p.size, 0, -p.size * 0.85);
      ctx.bezierCurveTo(p.size * 0.25, -p.size, p.size * 0.42, -p.size * 0.55, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.9)';
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.7, -p.size * 0.6, p.size * 0.75, p.size * 0.4, 0, p.size * 0.9);
    ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.4, -p.size * 0.7, -p.size * 0.6, 0, -p.size);
    ctx.fill();
  }

  ctx.restore();
}

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);

  const count = Math.min(55, Math.max(28, Math.floor(window.innerWidth / 28)));
  petals = Array.from({ length: count }, () => createPetal(w, h, false));

  let tick = 0;
  function animate() {
    tick++;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
      p.angle += p.spin;
      p.flip += p.flipSpeed;

      if (p.y > h + 30 || p.x < -120 || p.x > w + 120) {
        petals[i] = createPetal(w, h, true);
      }
      drawSinglePetal(ctx, p);
    }
    animId = requestAnimationFrame(animate);
  }

  animate();

  onUnmounted(() => {
    window.removeEventListener('resize', resize);
    if (animId) cancelAnimationFrame(animId);
  });
});
</script>
