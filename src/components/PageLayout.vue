<script setup>
import ThemeToggle from './ThemeToggle.vue';
import TagList from './TagList.vue';

/**
 * 子頁面共用版型：頁首、Hero、內容、標籤、返回按鈕。
 * variant 對應原本的樣式：coding / world / project
 */
defineProps({
    logo: { type: String, required: true },
    back: { type: Object, required: true }, // { to, label }
    variant: { type: String, default: 'coding' },
    hero: { type: Object, required: true }, // { subtitle, title, quote, meta: [] }
    tags: { type: Array, default: () => [] },
});

const metaClass = { coding: 'problem-meta', world: 'world-meta', project: 'project-meta' };
const tagsClass = { coding: 'problem-tags', world: 'project-tags', project: 'project-tags' };
</script>

<template>
    <header>
        <div class="logo">{{ logo }}</div>
        <nav>
            <RouterLink :to="back.to">{{ back.label }}</RouterLink>
            <RouterLink :to="{ path: '/', hash: '#contact' }">聯絡</RouterLink>
        </nav>
        <ThemeToggle />
    </header>

    <main>
        <section :class="`${variant}-hero`">
            <span class="hero-subtitle-top">{{ hero.subtitle }}</span>
            <h1>{{ hero.title }}</h1>
            <div class="hero-quote">{{ hero.quote }}</div>
            <div :class="hero.metaClass ?? metaClass[variant]">
                <span v-for="item in hero.meta" :key="item">{{ item }}</span>
            </div>
        </section>

        <slot />

        <TagList v-if="tags.length" :class="tagsClass[variant]" :tags="tags" />

        <div class="world-back">
            <RouterLink :to="back.to" class="btn-outline">← {{ back.label }}</RouterLink>
        </div>
    </main>
</template>
