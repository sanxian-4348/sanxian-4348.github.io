<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import SiteFooter from './components/SiteFooter.vue';
import InkKoi from './components/InkKoi.vue';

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
    <InkKoi />
    <RouterView :key="$route.path" />
    <SiteFooter />
</template>
