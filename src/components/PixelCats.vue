<script setup>
/**
 * 背景特效：像素風貓咪。
 * - 黑貓、白貓、虎斑貓在畫面上散步、坐著眨眼搖尾巴、趴著睡覺
 * - 滑鼠停下來時，附近的貓會跑過來坐在旁邊
 * - 滑鼠移到貓身上會冒出愛心；點擊睡著的貓會被嚇醒跑開
 * - 跟著深色／淺色主題換顏色；系統開啟「減少動態效果」時只畫靜止畫面
 */
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { useTheme } from '../composables/useTheme.js';

const canvas = ref(null);
const { theme } = useTheme();

/* ---------- 像素圖（16 × 12，面向右邊） ----------
 * .  透明    K  輪廓    B  身體    S  花紋    E  眼睛    P  鼻子
 */
const HEAD = [
    '..........K...K.',
    '.........KBKKKBK',
];
const SPRITES = {
    walk1: [
        ...HEAD,
        'K........KBBBBBK',
        'K........KBEBEBK',
        '.K.......KBBPBBK',
        '..KKKKKKKKBBBBBK',
        '..KBBSBBSBKKKKK.',
        '..KBSBBSBBK.....',
        '..KBBBBBBBK.....',
        '..KKKKKKKKK.....',
        '..K..K..K..K....',
        '..K..K..K..K....',
    ],
    walk2: [
        ...HEAD,
        '.K.......KBBBBBK',
        'K........KBEBEBK',
        '.K.......KBBPBBK',
        '..KKKKKKKKBBBBBK',
        '..KBBSBBSBKKKKK.',
        '..KBSBBSBBK.....',
        '..KBBBBBBBK.....',
        '..KKKKKKKKK.....',
        '...KK...KK......',
        '...KK...KK......',
    ],
    sit1: [
        ...HEAD,
        '.........KBBBBBK',
        '.........KBEBEBK',
        '.........KBBPBBK',
        '......KKKKBBBBBK',
        '.....KBBBBKKKKK.',
        '.....KBSBBBBK...',
        '..K..KBBSBBBK...',
        '..K.KBBBBBBBK...',
        '..KKKBBBBKBBK...',
        '....KKKKKKKKK...',
    ],
    sit2: [ // 搖尾巴
        ...HEAD,
        '.........KBBBBBK',
        '.........KBEBEBK',
        '.........KBBPBBK',
        '......KKKKBBBBBK',
        '.....KBBBBKKKKK.',
        '.....KBSBBBBK...',
        '.K...KBBSBBBK...',
        '..K.KBBBBBBBK...',
        '..KKKBBBBKBBK...',
        '....KKKKKKKKK...',
    ],
    blink: [
        ...HEAD,
        '.........KBBBBBK',
        '.........KKKBKKK',
        '.........KBBPBBK',
        '......KKKKBBBBBK',
        '.....KBBBBKKKKK.',
        '.....KBSBBBBK...',
        '..K..KBBSBBBK...',
        '..K.KBBBBBBBK...',
        '..KKKBBBBKBBK...',
        '....KKKKKKKKK...',
    ],
    sleep: [
        '................',
        '................',
        '................',
        '................',
        '................',
        '..........K...K.',
        '.........KBKKKBK',
        '...KKKKKKKBBBBBK',
        '..KBBSBBSBKKBKKK',
        '..KBSBBSBBBBPBBK',
        'KKKBBBBBBBBBBBK.',
        '.KKKKKKKKKKKKKK.',
    ],
};
const ICONS = {
    heart: ['.K.K.', 'KKKKK', 'KKKKK', '.KKK.', '..K..'],
    z: ['KKKK', '..K.', '.K..', 'KKKK'],
    alert: ['K', 'K', 'K', '.', 'K'],
};

const SPRITE_W = 16;
const SPRITE_H = 12;
const TAU = Math.PI * 2;

let ctx;
let width = 0;
let height = 0;
let scale = 4;
let cats = [];
let particles = [];
let rafId = 0;
let lastTime = 0;
let colors = { ink: '#000', paper: '#fff' };
let spriteCache = new Map();
const pointer = { x: -9999, y: -9999, still: 0, active: false };

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/* ---------- 顏色 ---------- */
function readColors() {
    const style = getComputedStyle(document.documentElement);
    colors = {
        ink: style.getPropertyValue('--ink-black').trim() || '#000000',
        paper: style.getPropertyValue('--bg-paper').trim() || '#ffffff',
    };
    spriteCache = new Map();
}

// 三種花色：毛色固定，只有輪廓線跟著主題（深色模式用淺色線，才看得到黑貓）
function palette(coat) {
    const K = colors.ink;
    if (coat === 'black') return { K, B: '#262626', S: '#262626', E: '#f3f0e8', P: '#8a8a8a' };
    if (coat === 'white') return { K, B: '#f6f3ec', S: '#f6f3ec', E: '#1a1a1a', P: '#9a9a9a' };
    return { K, B: '#9c968c', S: '#4d4944', E: '#1a1a1a', P: '#5e5a54' }; // 虎斑
}

// 把像素圖畫成一張小畫布並快取起來，之後直接貼上
function getSprite(name, coat, flip) {
    const key = `${name}-${coat}-${flip}`;
    if (spriteCache.has(key)) return spriteCache.get(key);
    const rows = SPRITES[name];
    const colorsFor = palette(coat);
    const off = document.createElement('canvas');
    off.width = SPRITE_W * scale;
    off.height = SPRITE_H * scale;
    const c = off.getContext('2d');
    rows.forEach((row, y) => {
        [...row].forEach((ch, x) => {
            if (ch === '.') return;
            c.fillStyle = colorsFor[ch];
            const px = flip ? SPRITE_W - 1 - x : x;
            c.fillRect(px * scale, y * scale, scale, scale);
        });
    });
    spriteCache.set(key, off);
    return off;
}

function drawIcon(name, x, y, alpha) {
    const rows = ICONS[name];
    ctx.globalAlpha = alpha;
    ctx.fillStyle = colors.ink;
    rows.forEach((row, ry) => {
        [...row].forEach((ch, rx) => {
            if (ch === 'K') ctx.fillRect(Math.round(x) + rx * scale, Math.round(y) + ry * scale, scale, scale);
        });
    });
    ctx.globalAlpha = 1;
}

/* ---------- 貓咪 ---------- */
const CONTENT_WIDTH = 820; // 和 style.css 的 body max-width 一致

function randomSpot() {
    const m = 40;
    const y = rand(m + 40, Math.max(m + 41, height - m));
    // 寬螢幕時，大多待在內容兩側的空白處，比較不會擋到文字
    const gutter = (width - CONTENT_WIDTH) / 2;
    // 手機：沒有兩側空白，就讓貓待在畫面最底部，像走在地板上，不擋到文字
    if (width < 700) {
        return { x: rand(m, Math.max(m + 1, width - m)), y: height - rand(16, 26) };
    }
    if (gutter > 110 && Math.random() < 0.8) {
        const x = rand(m, gutter - m);
        return { x: Math.random() < 0.5 ? x : width - x, y };
    }
    return { x: rand(m, Math.max(m + 1, width - m)), y };
}

function createCat(coat) {
    const spot = randomSpot();
    const cat = {
        coat,
        x: spot.x,
        y: spot.y,
        flip: Math.random() < 0.5, // true = 面向左
        state: 'sit',
        timer: rand(1, 4),
        target: null,
        speed: 0,
        frameTime: 0,
        frame: 0,
        blink: rand(2, 5),
        wag: 0,
        zTimer: 0,
        heartCooldown: 0,
        chasing: false,
    };
    return cat;
}

function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.value.width = width * dpr;
    canvas.value.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    const newScale = width < 650 ? 3 : 4;
    if (newScale !== scale) {
        scale = newScale;
        spriteCache = new Map();
    }

    const count = width < 650 ? 2 : 3;
    const coats = ['black', 'white', 'tabby'];
    while (cats.length < count) cats.push(createCat(coats[cats.length % coats.length]));
    cats.length = count;
    cats.forEach((cat) => {
        cat.x = Math.min(cat.x, width - 20);
        cat.y = Math.min(cat.y, height - 20);
    });
}

function walkTo(cat, target, run = false) {
    cat.state = 'walk';
    cat.target = target;
    cat.speed = run ? 115 : rand(38, 50);
}

// 決定下一件事：散步、坐著、睡覺
function nextActivity(cat) {
    const roll = Math.random();
    if (roll < 0.55) walkTo(cat, randomSpot());
    else if (roll < 0.8) { cat.state = 'sit'; cat.timer = rand(3, 7); }
    else { cat.state = 'sleep'; cat.timer = rand(8, 18); cat.zTimer = 0.5; }
}

function catBox(cat) {
    const w = SPRITE_W * scale;
    const h = SPRITE_H * scale;
    return { left: cat.x - w / 2, top: cat.y - h, w, h };
}

function update(cat, dt) {
    cat.heartCooldown -= dt;

    // 滑鼠停下來一陣子，最近的貓會跑過去
    if (cat.chasing && cat.state !== 'walk') cat.chasing = false;
    if (pointer.active && pointer.still > 1.2 && !cat.chasing && cat.state !== 'sleep') {
        const nearest = cats.reduce((best, c) => (
            Math.hypot(c.x - pointer.x, c.y - pointer.y) < Math.hypot(best.x - pointer.x, best.y - pointer.y) ? c : best
        ));
        const dist = Math.hypot(cat.x - pointer.x, cat.y - pointer.y);
        if (nearest === cat && dist > 70 && dist < 420) {
            const side = cat.x < pointer.x ? -1 : 1;
            walkTo(cat, { x: pointer.x + side * 34, y: pointer.y + 26 }, dist > 160);
            cat.chasing = true;
            cat.faceTarget = { x: pointer.x };
        }
    }

    // 滑鼠移到貓身上冒愛心
    const box = catBox(cat);
    const hover = pointer.x > box.left && pointer.x < box.left + box.w && pointer.y > box.top && pointer.y < box.top + box.h;
    if (hover && cat.state !== 'sleep' && cat.heartCooldown <= 0) {
        particles.push({ icon: 'heart', x: cat.x - 2 * scale, y: box.top - 4, vy: -22, life: 1.4, age: 0 });
        cat.heartCooldown = 0.6;
    }

    if (cat.state === 'walk') {
        const dx = cat.target.x - cat.x;
        const dy = cat.target.y - cat.y;
        const dist = Math.hypot(dx, dy);
        if (Math.abs(dx) > 2) cat.flip = dx < 0;
        if (dist < 3) {
            cat.state = 'sit';
            cat.timer = cat.chasing ? rand(5, 9) : rand(2, 6);
            if (cat.faceTarget) cat.flip = cat.faceTarget.x < cat.x;
            cat.faceTarget = null;
            cat.chasing = false;
        } else {
            const step = Math.min(dist, cat.speed * dt);
            cat.x += (dx / dist) * step;
            cat.y += (dy / dist) * step;
            cat.frameTime += dt;
            const frameDuration = cat.speed > 80 ? 0.08 : 0.16;
            if (cat.frameTime > frameDuration) {
                cat.frameTime = 0;
                cat.frame = 1 - cat.frame;
            }
        }
        return;
    }

    cat.timer -= dt;
    if (cat.state === 'sit') {
        cat.blink -= dt;
        if (cat.blink < -0.15) cat.blink = rand(2, 5);
        cat.wag += dt;
    }
    if (cat.state === 'sleep') {
        cat.zTimer -= dt;
        if (cat.zTimer <= 0) {
            const dir = cat.flip ? -1 : 1;
            particles.push({ icon: 'z', x: cat.x + dir * 4 * scale, y: box.top + 3 * scale, vy: -14, vx: dir * 6, life: 2.2, age: 0 });
            cat.zTimer = 1.3;
        }
    }
    if (cat.timer <= 0) nextActivity(cat);
}

function spriteName(cat) {
    if (cat.state === 'walk') return cat.frame ? 'walk2' : 'walk1';
    if (cat.state === 'sleep') return 'sleep';
    if (cat.blink < 0) return 'blink';
    return Math.floor(cat.wag / 0.45) % 2 ? 'sit2' : 'sit1';
}

function drawCat(cat) {
    const sprite = getSprite(spriteName(cat), cat.coat, cat.flip);
    const box = catBox(cat);
    // 走路時身體上下輕晃
    const bob = cat.state === 'walk' && cat.frame ? -scale : 0;
    ctx.drawImage(sprite, Math.round(box.left), Math.round(box.top + bob));
}

function updateParticles(dt) {
    particles = particles.filter((p) => {
        p.age += dt;
        p.y += p.vy * dt;
        p.x += (p.vx ?? 0) * dt;
        return p.age < p.life;
    });
}

function render() {
    ctx.clearRect(0, 0, width, height);
    // 下面的貓畫在前面
    [...cats].sort((a, b) => a.y - b.y).forEach(drawCat);
    particles.forEach((p) => drawIcon(p.icon, p.x, p.y, 1 - p.age / p.life));
}

function loop(time) {
    const dt = Math.min((time - lastTime) / 1000 || 0, 0.05);
    lastTime = time;
    if (pointer.active) pointer.still += dt;
    cats.forEach((cat) => update(cat, dt));
    updateParticles(dt);
    render();
    rafId = requestAnimationFrame(loop);
}

/* ---------- 滑鼠 ---------- */
function onPointerMove(event) {
    if (Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 4) pointer.still = 0;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = event.pointerType === 'mouse';
}

function onPointerLeave() {
    pointer.x = -9999;
    pointer.y = -9999;
    pointer.active = false;
}

// 點擊睡著的貓：嚇醒跑開
function onPointerDown(event) {
    cats.forEach((cat) => {
        const box = catBox(cat);
        const hit = event.clientX > box.left - 10 && event.clientX < box.left + box.w + 10
            && event.clientY > box.top - 10 && event.clientY < box.top + box.h + 10;
        if (!hit) return;
        particles.push({ icon: 'alert', x: cat.x, y: box.top - 6 * scale, vy: -10, life: 0.9, age: 0 });
        const away = randomSpot();
        walkTo(cat, away, true);
    });
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

onMounted(() => {
    ctx = canvas.value.getContext('2d');
    readColors();
    resize();
    window.addEventListener('resize', resize);

    if (reducedMotion) {
        cats.forEach((cat, i) => { cat.state = i % 2 ? 'sleep' : 'sit'; });
        render();
        return;
    }

    cats.forEach((cat) => { if (Math.random() < 0.6) nextActivity(cat); });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(loop);
});

watch(theme, () => {
    readColors();
    if (reducedMotion && ctx) render();
}, { flush: 'post' });

onBeforeUnmount(() => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerDown);
    document.documentElement.removeEventListener('pointerleave', onPointerLeave);
});
</script>

<template>
    <canvas ref="canvas" class="pixel-cats" aria-hidden="true"></canvas>
</template>

<style scoped>
.pixel-cats {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    z-index: -1;
    pointer-events: none;
    opacity: 0.8;
    image-rendering: pixelated;
}
</style>
