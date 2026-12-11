<script setup>
import IntroScreen from '../components/IntroScreen.vue';
import ThemeToggle from '../components/ThemeToggle.vue';
import SectionHeader from '../components/SectionHeader.vue';
import TagList from '../components/TagList.vue';
import SocialIcon from '../components/SocialIcon.vue';
import { useLanguage } from '../composables/useLanguage.js';
import { nav, hero, about, sections, contact } from '../data/home.js';

const { lang, t, toggleLanguage } = useLanguage();

// 區塊編號：關於我 01，卡片區塊依序，聯絡方式最後
const number = (n) => String(n).padStart(2, '0');
const contactNumber = sections.length + 2;
</script>

<template>
    <IntroScreen />

    <header>
        <div class="logo">Sanxian — Ink & Code</div>
        <nav>
            <template v-for="item in nav" :key="item.id">
                <a :href="`#${item.id}`"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>{{ t(item.label) }}</a>{{ ' ' }}
            </template>
        </nav>
        <ThemeToggle />
        <button
            class="language-toggle"
            type="button"
            :aria-label="lang === 'en' ? 'Switch to Chinese' : '切換至英文'"
            @click="toggleLanguage"
        >{{ lang === 'en' ? '中' : 'EN' }}</button>
    </header>

    <section class="hero">
        <h1>{{ hero.title }}</h1>
        <div class="hero-quote">
            {{ hero.quote }}<br>
            {{ t(hero.greeting) }}
        </div>
        <div class="btn-group">
            <a href="#projects" class="btn-ink">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5V21h1.5L18 8.5 15.5 6 4 17.5v2ZM17 4.5 19.5 7 21 5.5 18.5 3 17 4.5Z" /></svg>{{ t({ zh: '瀏覽作品', en: 'View Projects' }) }}
            </a>
            <a href="#contact" class="btn-outline">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>{{ t({ zh: '發送郵件', en: 'Send Email' }) }}
            </a>
        </div>
    </section>

    <section id="about">
        <SectionHeader :title="`01 / ${t(about.title)}`" />
        <div class="about-grid">
            <div class="about-text">
                <p style="margin-bottom: 12px;">{{ t(about.schoolPrefix) }}<b>{{ t(about.school) }}</b></p>
                <p style="color: var(--ink-gray);">{{ t(about.intro) }}</p>
                <div class="certifications">
                    <span class="sidebar-title">CERTIFICATIONS</span>
                    <ul class="certification-list">
                        <li v-for="cert in about.certifications" :key="cert.zh">{{ t(cert) }}</li>
                    </ul>
                </div>
                <div class="experiences">
                    <span class="sidebar-title">COMPETITION EXPERIENCE</span>
                    <ul class="experience-list">
                        <li v-for="(exp, i) in about.experiences" :key="i">
                            {{ t(exp.event) }} - <strong>{{ t(exp.role) }}</strong>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="about-sidebar">
                <img class="profile-photo" :src="about.photo" alt="Sanxian的個人照片">
                <span class="sidebar-title">CORE STACK</span>
                <TagList :tags="about.stack" />
            </div>
        </div>
    </section>

    <section v-for="(section, i) in sections" :id="section.id" :key="section.id">
        <SectionHeader :title="`${number(i + 2)} / ${t(section.title)}`" />
        <div class="projects-grid">
            <div v-for="card in section.cards" :key="card.to" class="project-card">
                <span class="project-num">{{ card.label }}</span>
                <h3><RouterLink class="project-link" :to="card.to">{{ t(card.title) }}</RouterLink></h3>
                <p>{{ t(card.text) }}</p>
                <TagList :tags="card.tags" />
            </div>
        </div>
    </section>

    <section id="contact">
        <SectionHeader :title="`${number(contactNumber)} / ${t(contact.title)}`" />
        <div class="contact-box">
            <h3>{{ t(contact.heading) }}</h3>
            <p>{{ t(contact.text) }}</p>
            <a :href="`mailto:${contact.email}`" class="btn-ink">INITIATE CONTACT</a>
            <div class="social-links" aria-label="社群連結">
                <template v-for="social in contact.socials" :key="social.name"><a
                    :href="social.url"
                    class="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    :aria-label="social.name"
                >
                    <SocialIcon :name="social.name" />
                </a>{{ ' ' }}</template>
            </div>
        </div>
    </section>
</template>
