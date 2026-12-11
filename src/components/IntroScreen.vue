<script>
// 模組層級的旗標：開場動畫只在第一次進站時播放，站內換頁回首頁不重播
let hasPlayed = false;
</script>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';

const BRAND = 'SANXIAN';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const skip = hasPlayed || reducedMotion;

const text = ref(skip ? BRAND : '');
const done = ref(skip);
const timers = [];

onMounted(() => {
    if (skip) return;
    hasPlayed = true;

    let index = 0;
    const typeNext = () => {
        text.value += BRAND[index];
        index += 1;
        if (index < BRAND.length) {
            timers.push(setTimeout(typeNext, 150));
        } else {
            timers.push(setTimeout(() => { done.value = true; }, 500));
        }
    };
    typeNext();
});

onBeforeUnmount(() => timers.forEach(clearTimeout));
</script>

<template>
    <div v-if="!skip" class="intro-screen" :class="{ 'is-done': done }" aria-label="SANXIAN 開場動畫">
        <span class="intro-brand is-typing">{{ text }}</span>
    </div>
</template>
