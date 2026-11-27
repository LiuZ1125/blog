import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 线上地址（Cloudflare Pages）；以后绑了自己的域名再改这里
export default defineConfig({
  site: 'https://blog-7lv.pages.dev',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      // 代码高亮双主题，token 颜色跟随全站深浅色切换（样式见 global.css）
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
