import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [
    vue({
      // 保留元素之間的空白，讓標籤、導覽列的間距和原本的 HTML 版本一致
      template: { compilerOptions: { whitespace: 'preserve' } },
    }),
  ],
  base: '/',
});
