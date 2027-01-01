import { defineConfig } from 'astro/config';
export default defineConfig({
  security: { csp: { directives: ["default-src 'none'", "img-src 'self'", "font-src 'self'", "media-src 'self'", "base-uri 'none'", "form-action 'none'"] } }, site: 'https://nerosannn-cmd.github.io', devToolbar: { enabled: false } });
