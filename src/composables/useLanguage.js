import { ref, watch } from 'vue';

const lang = ref(localStorage.getItem('site-language') === 'zh' ? 'zh' : 'en');

watch(lang, (value) => {
    document.documentElement.lang = value === 'en' ? 'en' : 'zh-TW';
    localStorage.setItem('site-language', value);
}, { immediate: true });

/**
 * 文字可以是字串（不翻譯），或 { zh, en } 物件。
 */
export function useLanguage() {
    const t = (value) => {
        if (value == null || typeof value === 'string') return value;
        return value[lang.value] ?? value.zh;
    };
    const toggleLanguage = () => {
        lang.value = lang.value === 'en' ? 'zh' : 'en';
    };
    return { lang, t, toggleLanguage };
}
