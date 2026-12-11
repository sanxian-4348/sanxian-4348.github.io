<script setup>
import PageLayout from '../components/PageLayout.vue';
import SectionHeader from '../components/SectionHeader.vue';
import PhotoGrid from '../components/PhotoGrid.vue';

const props = defineProps({ page: { type: Object, required: true } });
const pad = (n) => String(n).padStart(2, '0');
</script>

<template>
    <PageLayout :logo="page.logo" :back="page.back" variant="world" :hero="page.hero" :tags="page.tags">
        <article class="reflection">
            <template v-for="(section, i) in page.sections" :key="section.title">
                <SectionHeader :title="`${pad(i + 1)} / ${section.title}`" />
                <p class="reflection-lead">{{ section.text }}</p>
            </template>
        </article>

        <section>
            <SectionHeader :title="`${pad(page.sections.length + 1)} / 照片分享`" />
            <PhotoGrid :photos="page.photos" />
        </section>
    </PageLayout>
</template>
