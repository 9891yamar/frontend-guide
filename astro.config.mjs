// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const certKey = path.join(__dirname, '.certs/localhost+2-key.pem');
const certCrt = path.join(__dirname, '.certs/localhost+2.pem');
const hasLocalCerts = fs.existsSync(certKey) && fs.existsSync(certCrt);

export default defineConfig({
  site: 'https://frontend-guide-beige.vercel.app',
  integrations: [mdx(), sitemap()],
  vite: {
    server: {
      ...(hasLocalCerts && {
        https: {
          key: fs.readFileSync(certKey),
          cert: fs.readFileSync(certCrt),
        },
      }),
    },
  },
});
