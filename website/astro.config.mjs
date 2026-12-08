import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://laborerh.com.br',
  // 🚀 Astro 7.x + Cloudflare Pages/Workers
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
  }),

  // 🎨 Tailwind CSS v4 via Vite Plugin de alta velocidade (Oxide Engine)
  vite: {
    plugins: [tailwindcss()],
    // Evita cache quebrado do astro:content no dev (Cloudflare adapter)
    optimizeDeps: {
      exclude: ['astro:content'],
    },
    ssr: {
      noExternal: ['astro:content'],
    },
  },

  // 🌐 i18n Nativo: Estratégia de prefixo para outros idiomas (pt-BR na raiz, /en para inglês)
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
    routing: {
      strategy: 'prefix-other-locales',
    },
  },

  // 🖼️ Otimização de Imagens Remotas com Cloudflare R2 como Origin
  image: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.r2.cloudflarestorage.com',
      },
      {
        protocol: 'https',
        hostname: 'assets.sanbernarda.com',
      },
    ],
  },
});
