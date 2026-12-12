<script setup>
/**
 * 照片／影片區。item: { title, caption, src?, video?, youtube? }
 * src → 照片；video → 影片檔；youtube → YouTube 影片 ID；都沒有 → 佔位框。
 */
defineProps({
    photos: { type: Array, required: true },
    label: { type: String, default: 'PHOTO' },
});
const pad = (n) => String(n).padStart(2, '0');
</script>

<template>
    <div class="photo-grid">
        <template v-for="(photo, i) in photos" :key="i">
            <figure v-if="photo.src || photo.video || photo.youtube" class="photo-frame" :class="{ 'photo-frame-large': i === 0 && photos.length >= 3 }">
                <img v-if="photo.src" :src="photo.src" :alt="photo.title" loading="lazy">
                <video v-else-if="photo.video" :src="photo.video" controls preload="metadata" playsinline></video>
                <iframe
                    v-else
                    :src="`https://www.youtube-nocookie.com/embed/${photo.youtube}`"
                    :title="photo.title"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                ></iframe>
                <figcaption><strong>{{ photo.title }}</strong><span>{{ photo.caption }}</span></figcaption>
            </figure>
            <figure v-else class="photo-placeholder" :class="{ 'photo-frame-large': i === 0 && photos.length >= 3 }">
                <span>{{ label }} {{ pad(i + 1) }}</span>
                <strong>{{ photo.title }}</strong>
                <figcaption>{{ photo.caption }}</figcaption>
            </figure>
        </template>
    </div>
</template>
