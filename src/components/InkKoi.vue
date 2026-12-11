<script setup>
/**
 * 背景特效：水墨錦鯉在畫面後方游動。
 * - 滑鼠靠近時魚會轉身游開
 * - 跟著深色／淺色主題換墨色
 * - 使用者系統開啟「減少動態效果」時只畫靜止畫面
 */
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { useTheme } from '../composables/useTheme.js';

const canvas = ref(null);
const { theme } = useTheme();

const SEGMENTS = 16;
const TAU = Math.PI * 2;

let ctx;
let width = 0;
let height = 0;
let fishes = [];
let rafId = 0;
let lastTime = 0;
let inkColor = '#000';
const pointer = { x: -9999, y: -9999 };

const rand = (min, max) => min + Math.random() * (max - min);

function readInkColor() {
    inkColor = getComputedStyle(document.documentElement).getPropertyValue('--ink-black').trim() || '#000';
}

function createFish() {
    const size = rand(14, 26); // 魚身最寬處的半寬（px）
    const angle = rand(0, TAU);
    const x = rand(0, width);
    const y = rand(0, height);
    const segLen = size * 0.42;
    const spine = Array.from({ length: SEGMENTS }, (_, i) => ({
        x: x - Math.cos(angle) * segLen * i,
        y: y - Math.sin(angle) * segLen * i,
    }));
    return {
        x, y, angle, size, segLen, spine,
        speed: rand(28, 48),     // px / 秒
        wander: rand(0, TAU),    // 漫遊用的相位
        wanderRate: rand(0.15, 0.35),
        phase: rand(0, TAU),     // 擺尾相位
    };
}

function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.value.width = width * dpr;
    canvas.value.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 650 ? 3 : 6;
    while (fishes.length < count) fishes.push(createFish());
    fishes.length = count;
}

// 角度差限制在 -π ~ π
const angleDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

function update(fish, dt) {
    // 慢慢改變方向的漫遊
    fish.wander += fish.wanderRate * dt;
    let turn = Math.sin(fish.wander) * 0.5 + Math.sin(fish.wander * 2.3) * 0.25;

    // 滑鼠靠近就游開
    let speedBoost = 1;
    const dx = fish.x - pointer.x;
    const dy = fish.y - pointer.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 170) {
        const away = Math.atan2(dy, dx);
        const strength = 1 - dist / 170;
        turn += angleDiff(away, fish.angle) * 4 * strength;
        speedBoost += strength * 2.2;
    }

    fish.angle += turn * dt;
    fish.phase += dt * (4 + speedBoost * 2);
    const speed = fish.speed * speedBoost;
    fish.x += Math.cos(fish.angle) * speed * dt;
    fish.y += Math.sin(fish.angle) * speed * dt;

    // 游出畫面就從另一邊回來（整條魚一起平移）
    const margin = fish.size * 8;
    let shiftX = 0;
    let shiftY = 0;
    if (fish.x < -margin) shiftX = width + margin * 2;
    else if (fish.x > width + margin) shiftX = -(width + margin * 2);
    if (fish.y < -margin) shiftY = height + margin * 2;
    else if (fish.y > height + margin) shiftY = -(height + margin * 2);
    if (shiftX || shiftY) {
        fish.x += shiftX;
        fish.y += shiftY;
        fish.spine.forEach((p) => { p.x += shiftX; p.y += shiftY; });
    }

    // 脊椎：每一節跟著前一節走，保持固定距離
    fish.spine[0].x = fish.x;
    fish.spine[0].y = fish.y;
    for (let i = 1; i < SEGMENTS; i++) {
        const prev = fish.spine[i - 1];
        const p = fish.spine[i];
        const a = Math.atan2(p.y - prev.y, p.x - prev.x);
        p.x = prev.x + Math.cos(a) * fish.segLen;
        p.y = prev.y + Math.sin(a) * fish.segLen;
    }
}

// 魚身寬度：頭圓、身體飽滿、往尾巴收細
function bodyWidth(t, size) {
    if (t < 0.12) return size * (0.55 + 0.45 * Math.sin((t / 0.12) * Math.PI / 2));
    return size * Math.pow(1 - (t - 0.12) / 0.88, 1.25) * 0.95 + size * 0.06;
}

function drawFish(fish) {
    const { spine, size } = fish;
    const left = [];
    const right = [];
    const center = [];

    for (let i = 0; i < SEGMENTS; i++) {
        const t = i / (SEGMENTS - 1);
        const p = spine[i];
        const q = spine[Math.max(i - 1, 0)];
        const r = spine[Math.min(i + 1, SEGMENTS - 1)];
        const dir = Math.atan2(q.y - r.y, q.x - r.x);
        const nx = -Math.sin(dir);
        const ny = Math.cos(dir);
        // 擺尾：越接近尾巴擺動越大
        const sway = Math.sin(fish.phase - i * 0.45) * size * 0.55 * t * t;
        const cx = p.x + nx * sway;
        const cy = p.y + ny * sway;
        const w = bodyWidth(t, size);
        center.push({ x: cx, y: cy, nx, ny, dir });
        left.push({ x: cx + nx * w, y: cy + ny * w });
        right.push({ x: cx - nx * w, y: cy - ny * w });
    }

    ctx.fillStyle = inkColor;

    // 胸鰭
    ctx.globalAlpha = 0.55;
    const fin = center[3];
    const finFlap = Math.sin(fish.phase * 0.7) * 0.25;
    [1, -1].forEach((side) => {
        ctx.save();
        ctx.translate(fin.x + fin.nx * size * 0.8 * side, fin.y + fin.ny * size * 0.8 * side);
        ctx.rotate(fin.dir + Math.PI + side * (0.9 + finFlap));
        ctx.beginPath();
        ctx.ellipse(size * 0.55, 0, size * 0.65, size * 0.24, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
    });

    // 尾鰭：兩片弧形
    const tail = center[SEGMENTS - 1];
    const back = tail.dir + Math.PI;
    const tailSway = Math.sin(fish.phase - SEGMENTS * 0.45) * 0.35;
    ctx.globalAlpha = 0.7;
    [1, -1].forEach((side) => {
        const a = back + side * 0.55 + tailSway;
        const tipX = tail.x + Math.cos(a) * size * 1.6;
        const tipY = tail.y + Math.sin(a) * size * 1.6;
        const ctrlX = tail.x + Math.cos(back + side * 0.15 + tailSway) * size * 1.0;
        const ctrlY = tail.y + Math.sin(back + side * 0.15 + tailSway) * size * 1.0;
        ctx.beginPath();
        ctx.moveTo(tail.x + tail.nx * size * 0.15 * side, tail.y + tail.ny * size * 0.15 * side);
        ctx.quadraticCurveTo(tail.x + Math.cos(a + side * 0.5) * size * 0.9, tail.y + Math.sin(a + side * 0.5) * size * 0.9, tipX, tipY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tail.x, tail.y);
        ctx.closePath();
        ctx.fill();
    });

    // 魚身：左右輪廓用平滑曲線連起來
    ctx.globalAlpha = 1;
    ctx.beginPath();
    const head = center[0];
    ctx.moveTo(left[0].x, left[0].y);
    for (let i = 1; i < SEGMENTS - 1; i++) {
        const mx = (left[i].x + left[i + 1].x) / 2;
        const my = (left[i].y + left[i + 1].y) / 2;
        ctx.quadraticCurveTo(left[i].x, left[i].y, mx, my);
    }
    ctx.lineTo(left[SEGMENTS - 1].x, left[SEGMENTS - 1].y);
    ctx.lineTo(right[SEGMENTS - 1].x, right[SEGMENTS - 1].y);
    for (let i = SEGMENTS - 2; i > 0; i--) {
        const mx = (right[i].x + right[i - 1].x) / 2;
        const my = (right[i].y + right[i - 1].y) / 2;
        ctx.quadraticCurveTo(right[i].x, right[i].y, mx, my);
    }
    ctx.lineTo(right[0].x, right[0].y);
    // 圓頭
    const noseX = head.x + Math.cos(head.dir) * size * 0.9;
    const noseY = head.y + Math.sin(head.dir) * size * 0.9;
    ctx.quadraticCurveTo(noseX + head.nx * -size * 0.6, noseY + head.ny * -size * 0.6, noseX, noseY);
    ctx.quadraticCurveTo(noseX + head.nx * size * 0.6, noseY + head.ny * size * 0.6, left[0].x, left[0].y);
    ctx.fill();

    ctx.globalAlpha = 1;
}

function render() {
    ctx.clearRect(0, 0, width, height);
    fishes.forEach(drawFish);
}

function loop(time) {
    const dt = Math.min((time - lastTime) / 1000 || 0, 0.05);
    lastTime = time;
    fishes.forEach((fish) => update(fish, dt));
    render();
    rafId = requestAnimationFrame(loop);
}

function onPointerMove(event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
}

function onPointerLeave() {
    pointer.x = -9999;
    pointer.y = -9999;
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

onMounted(() => {
    ctx = canvas.value.getContext('2d');
    readInkColor();
    resize();
    window.addEventListener('resize', resize);

    if (reducedMotion) {
        // 靜止版：讓魚身先排好形狀再畫一次
        for (let i = 0; i < 60; i++) fishes.forEach((fish) => update(fish, 1 / 30));
        render();
        return;
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(loop);
});

watch(theme, () => {
    readInkColor();
    if (reducedMotion && ctx) render();
}, { flush: 'post' });

onBeforeUnmount(() => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
    document.documentElement.removeEventListener('pointerleave', onPointerLeave);
});
</script>

<template>
    <canvas ref="canvas" class="ink-koi" aria-hidden="true"></canvas>
</template>

<style scoped>
.ink-koi {
    /* 魚本身畫成不透明，整張畫布一起變淡，重疊處才不會出現深色交叉 */
    opacity: 0.1;
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    z-index: -1;
    pointer-events: none;
}
:global(:root[data-theme="light"]) .ink-koi {
    opacity: 0.08;
}
</style>
