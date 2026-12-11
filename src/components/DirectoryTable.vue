<script setup>
/**
 * 目錄表格。row: { title, to?, category, status }
 * 有 to 的項目會變成可點擊連結。
 */
defineProps({
    columns: { type: Array, required: true }, // [名稱欄, 分類欄, 狀態欄]
    rows: { type: Array, required: true },
});

const pad = (n) => String(n).padStart(2, '0');
</script>

<template>
    <div class="problem-directory">
        <div class="directory-row directory-heading">
            <span>NO.</span><span v-for="col in columns" :key="col">{{ col }}</span>
        </div>
        <div v-for="(row, i) in rows" :key="i" class="directory-row">
            <span>{{ pad(i + 1) }}</span>
            <strong>
                <RouterLink v-if="row.to" class="project-link" :to="row.to">{{ row.title }}</RouterLink>
                <template v-else>{{ row.title }}</template>
            </strong>
            <span>{{ row.category }}</span>
            <span class="directory-status">{{ row.status }}</span>
        </div>
    </div>
</template>
