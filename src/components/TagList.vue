<script setup>
defineProps({
    tags: { type: Array, default: () => [] },
    as: { type: String, default: 'div' },
});
</script>

<template>
    <component :is="as">
        <template v-for="tag in tags" :key="tag"><span class="tag-item">{{ tag }}</span>{{ ' ' }}</template>
    </component>
</template>
