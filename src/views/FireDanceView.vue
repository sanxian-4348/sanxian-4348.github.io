<script setup>
import PageLayout from '../components/PageLayout.vue';
import SectionHeader from '../components/SectionHeader.vue';
import DirectoryTable from '../components/DirectoryTable.vue';
import PhotoGrid from '../components/PhotoGrid.vue';

const props = defineProps({ page: { type: Object, required: true } });
const pad = (n) => String(n).padStart(2, '0');
const n = props.page.intro.length;
</script>

<template>
    <PageLayout :logo="page.logo" :back="page.back" variant="world" :hero="page.hero" :tags="page.tags">
        <article class="reflection">
            <template v-for="(section, i) in page.intro" :key="section.title">
                <SectionHeader :title="`${pad(i + 1)} / ${section.title}`" />
                <p class="reflection-lead">{{ section.text }}</p>
            </template>
        </article>

        <section id="performances">
            <SectionHeader :title="`${pad(n + 1)} / 表演紀錄`" />
            <DirectoryTable :columns="['名稱', '類型', '狀態']" :rows="page.performances" />
        </section>

        <section id="photos">
            <SectionHeader :title="`${pad(n + 2)} / 照片`" />
            <PhotoGrid :photos="page.photos" />
        </section>

        <section id="videos">
            <SectionHeader :title="`${pad(n + 3)} / 影片`" />
            <PhotoGrid :photos="page.videos" label="VIDEO" />
        </section>
    </PageLayout>
</template>
