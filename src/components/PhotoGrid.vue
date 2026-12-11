<script setup>
/**
 * 照片區。photo: { title, caption, src? }
 * 有 src 時顯示真正的照片，否則顯示佔位框。
 */
defineProps({ photos: { type: Array, required: true } });
const pad = (n) => String(n).padStart(2, '0');
</script>

<template>
    <div class="photo-grid">
        <template v-for="(photo, i) in photos" :key="i">
            <figure v-if="photo.src" class="photo-frame" :class="{ 'photo-frame-large': i === 0 }">
                <img :src="photo.src" :alt="photo.title" loading="lazy">
                <figcaption><strong>{{ photo.title }}</strong><span>{{ photo.caption }}</span></figcaption>
            </figure>
            <figure v-else class="photo-placeholder" :class="{ 'photo-frame-large': i === 0 }">
                <span>PHOTO {{ pad(i + 1) }}</span>
                <strong>{{ photo.title }}</strong>
                <figcaption>{{ photo.caption }}</figcaption>
            </figure>
        </template>
    </div>
</template>
