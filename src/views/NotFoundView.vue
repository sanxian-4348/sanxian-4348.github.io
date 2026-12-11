<script setup>
import ThemeToggle from '../components/ThemeToggle.vue';
</script>

<template>
    <header>
        <div class="logo">Sanxian — Ink & Code</div>
        <nav><RouterLink to="/">返回首頁</RouterLink></nav>
        <ThemeToggle />
    </header>
    <main>
        <section class="coding-hero">
            <span class="hero-subtitle-top">404 / PAGE NOT FOUND</span>
            <h1>找不到這個頁面</h1>
            <div class="hero-quote">這一頁可能已經搬家，或是還沒寫好。</div>
        </section>
        <div class="world-back">
            <RouterLink to="/" class="btn-outline">← 返回首頁</RouterLink>
        </div>
    </main>
</template>
