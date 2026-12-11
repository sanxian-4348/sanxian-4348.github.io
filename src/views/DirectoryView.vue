<script setup>
import PageLayout from '../components/PageLayout.vue';
import SectionHeader from '../components/SectionHeader.vue';
import DirectoryTable from '../components/DirectoryTable.vue';

defineProps({ page: { type: Object, required: true } });
</script>

<template>
    <PageLayout :logo="page.logo" :back="page.back" :variant="page.variant ?? 'coding'" :hero="page.hero" :tags="page.tags">
        <section>
            <SectionHeader :title="`01 / ${page.listTitle}`" />
            <DirectoryTable :columns="page.columns" :rows="page.rows" />
        </section>
    </PageLayout>
</template>
