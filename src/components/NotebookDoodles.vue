<script setup>
/**
 * 背景特效：筆記本頁邊的手繪塗鴉。
 * 進站時一筆一筆畫出來（電阻、LED、火焰、小機器人、公式…），之後偶爾輕輕晃動。
 * 只放在內容兩側的空白處，螢幕太窄時不顯示；「減少動態效果」時直接顯示畫好的樣子。
 */
import { useLanguage } from '../composables/useLanguage.js';

const { t: tr } = useLanguage();
const doodles = [
    {
        // 電阻
        side: 'left', top: '14%', w: 130, h: 50, rotate: -6, delay: 0.2,
        paths: ['M4 26 H28 L33 12 L43 40 L53 12 L63 40 L73 12 L83 40 L88 26 H126'],
        texts: [{ x: 40, y: 8, t: 'R1 = 220Ω' }],
    },
    {
        // 火焰（火舞）
        side: 'right', top: '10%', w: 90, h: 110, rotate: 8, delay: 0.8,
        paths: [
            'M45 104 C18 98 10 70 26 48 C30 60 36 64 42 58 C40 40 46 22 60 8 C58 30 78 46 78 70 C78 90 64 104 45 104 Z',
            'M46 98 C34 94 32 80 40 70 C42 78 48 80 50 74 C50 66 54 60 58 56 C60 70 66 78 62 88 C60 94 54 98 46 98 Z',
        ],
        texts: [{ x: 14, y: 22, t: { zh: '火舞!', en: 'fire!' } }],
    },
    {
        // V = IR
        side: 'left', top: '38%', w: 150, h: 70, rotate: 4, delay: 1.4,
        paths: ['M10 52 C40 60 100 60 140 50'],
        texts: [{ x: 18, y: 38, t: 'V = I × R', big: true }],
    },
    {
        // 小機器人
        side: 'right', top: '40%', w: 100, h: 120, rotate: -5, delay: 2,
        paths: [
            'M28 34 C27 30 30 28 34 28 H68 C72 28 74 31 74 35 V66 C74 70 71 72 67 72 H34 C30 72 28 69 28 65 Z',
            'M51 28 V14',
            'M51 10 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0',
            'M40 46 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0',
            'M62 46 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0',
            'M42 60 Q51 66 60 60',
            'M36 72 V96 H66 V72',
            'M36 84 H22 M66 84 H80',
            'M42 96 V112 M60 96 V112',
        ],
        texts: [],
    },
    {
        // LED 符號
        side: 'left', top: '64%', w: 120, h: 70, rotate: -3, delay: 2.6,
        paths: [
            'M4 38 H40', 'M40 22 V54 L66 38 Z', 'M66 22 V54', 'M66 38 H112',
            'M60 14 L72 2 M66 2 H72 V8', 'M72 18 L84 6 M78 6 H84 V12',
        ],
        texts: [{ x: 30, y: 68, t: 'LED' }],
    },
    {
        // O(n log n) 加一個圈
        side: 'right', top: '68%', w: 150, h: 80, rotate: 5, delay: 3.2,
        paths: ['M20 40 C10 18 60 8 110 14 C150 20 148 52 110 62 C70 72 18 66 16 40'],
        texts: [{ x: 32, y: 46, t: 'O(n log n)', big: true }],
    },
    {
        // 星星
        side: 'left', top: '86%', w: 60, h: 60, rotate: 10, delay: 3.8,
        paths: ['M30 4 L37 22 L56 22 L41 34 L47 54 L30 42 L13 54 L19 34 L4 22 L23 22 Z'],
        texts: [],
    },
];
</script>

<template>
    <div class="nb-doodles" aria-hidden="true">
        <svg
            v-for="(d, i) in doodles"
            :key="i"
            class="nb-doodle"
            :class="`nb-${d.side}`"
            :style="{ top: d.top, width: `${d.w}px`, '--r': `${d.rotate}deg`, '--d': `${d.delay}s` }"
            :viewBox="`0 0 ${d.w} ${d.h}`"
        >
            <path v-for="(p, k) in d.paths" :key="k" :d="p" pathLength="1" :style="{ '--k': k }" />
            <text
                v-for="(t, k) in d.texts"
                :key="`t${k}`"
                :x="t.x"
                :y="t.y"
                :class="{ big: t.big }"
            >{{ tr(t.t) }}</text>
        </svg>
    </div>
</template>

<style scoped>
.nb-doodles {
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
}

.nb-doodle {
    position: absolute;
    overflow: visible;
    transform: rotate(var(--r));
    animation: nb-wiggle 6s ease-in-out calc(var(--d) + 3s) infinite;
}

.nb-left {
    left: calc((100vw - 820px) / 4 - 60px);
}

.nb-right {
    right: calc((100vw - 820px) / 4 - 60px);
}

.nb-doodle path {
    fill: none;
    stroke: var(--muted-ink);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: nb-draw 1.1s ease-out forwards;
    animation-delay: calc(var(--d) + var(--k) * 0.25s);
}

.nb-doodle text {
    fill: var(--nb-red);
    font-family: 'Caveat', 'LXGW WenKai TC', cursive;
    font-size: 17px;
    font-weight: 700;
    opacity: 0;
    animation: nb-fade 0.6s ease-out forwards;
    animation-delay: calc(var(--d) + 0.6s);
}

.nb-doodle text.big {
    fill: var(--ink-gray);
    font-size: 24px;
}

@keyframes nb-draw {
    to { stroke-dashoffset: 0; }
}

@keyframes nb-fade {
    to { opacity: 1; }
}

@keyframes nb-wiggle {
    0%, 100% { transform: rotate(var(--r)); }
    50% { transform: rotate(calc(var(--r) + 2deg)) translateY(-2px); }
}

@media (max-width: 1150px) {
    .nb-doodles {
        display: none;
    }
}

@media (prefers-reduced-motion: reduce) {
    .nb-doodle,
    .nb-doodle path,
    .nb-doodle text {
        animation: none;
        stroke-dashoffset: 0;
        opacity: 1;
    }
}
</style>
