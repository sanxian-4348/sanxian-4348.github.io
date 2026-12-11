import { ref, watch } from 'vue';

const theme = ref(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

watch(theme, (value) => {
    document.documentElement.dataset.theme = value;
    localStorage.setItem('site-theme', value);
}, { immediate: true });

export function useTheme() {
    const toggleTheme = () => {
        theme.value = theme.value === 'dark' ? 'light' : 'dark';
    };
    return { theme, toggleTheme };
}
