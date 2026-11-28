import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';
import {VitePWA} from 'vite-plugin-pwa';
import postcss from 'postcss';
import postcssCascadeLayers from '@csstools/postcss-cascade-layers';
import {transform as lightningTransform} from 'lightningcss';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

const CHROME_55_TARGET = 55 << 16;

function lightningDownlevelPostcssPlugin(): postcss.AcceptedPlugin {
  return {
    postcssPlugin: 'lightningcss-chrome55-downlevel',
    Once(root) {
      const css = root.toString();
      if (
        !css.includes('oklch(') &&
        !css.includes('color-mix(') &&
        !css.includes('oklab(') &&
        !css.includes('inset:') &&
        !css.includes(':is(')
      ) {
        return;
      }
      try {
        const transformed = lightningTransform({
          filename: root.source?.input.from || 'style.css',
          code: Buffer.from(css),
          minify: false,
          targets: {chrome: CHROME_55_TARGET},
        });
        const parsed = postcss.parse(transformed.code.toString());
        root.removeAll();
        root.append(parsed.nodes);
      } catch {
        // keep original CSS if lightningcss cannot transform a custom rule
      }
    },
  };
}

function legacyCompatCssPlugin(): Plugin {
  const cascadeProcessor = postcss([postcssCascadeLayers()]);
  return {
    name: 'legacy-compat-css',
    apply: 'build',
    async generateBundle(_opts, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === 'asset' && item.fileName.endsWith('.css')) {
          let cssText = typeof item.source === 'string'
            ? item.source
            : Buffer.from(item.source).toString('utf8');
          if (cssText.includes('@layer')) {
            const res = await cascadeProcessor.process(cssText, {from: item.fileName});
            cssText = res.css;
          }
          try {
            const transformed = lightningTransform({
              filename: item.fileName,
              code: Buffer.from(cssText),
              minify: true,
              targets: {chrome: CHROME_55_TARGET},
            });
            item.source = transformed.code.toString();
          } catch {
            item.source = cssText;
          }
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      legacy({
        targets: ['chrome >= 52', 'android >= 5'],
        modernPolyfills: true,
        additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
      }),
      legacyCompatCssPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: null,
        includeAssets: ['icon.svg', 'apple-touch-icon.png'],
        manifest: {
          id: '/',
          name: 'Math Board Studio',
          short_name: 'MathBoard',
          description: 'استوديو سبورة رياضيات احترافي للتابلت لإعداد وشرح وتسجيل الدروس.',
          theme_color: '#0b1220',
          background_color: '#0b1220',
          display: 'standalone',
          orientation: 'landscape',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
        },
        devOptions: {
          enabled: false,
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    css: {
      postcss: {
        plugins: [
          postcssCascadeLayers(),
          lightningDownlevelPostcssPlugin(),
        ],
      },
    },
    oxc: {
      target: 'chrome58',
    },
    build: {
      target: 'chrome58',
      cssTarget: 'chrome55',
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
