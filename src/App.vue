<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import SiteFooter from './components/SiteFooter.vue';
import PixelCats from './components/PixelCats.vue';
import NotebookDoodles from './components/NotebookDoodles.vue';

// 點擊連結時的小動畫
function onClick(event) {
    const link = event.target.closest('a');
    if (!link) return;
    link.classList.remove('click-pop');
    void link.offsetWidth;
    link.classList.add('click-pop');
    link.addEventListener('animationend', () => link.classList.remove('click-pop'), { once: true });
}

onMounted(() => document.addEventListener('click', onClick));
onBeforeUnmount(() => document.removeEventListener('click', onClick));
</script>

<template>
    <NotebookDoodles />
    <PixelCats />
    <RouterView :key="$route.path" />
    <SiteFooter />
</template>
