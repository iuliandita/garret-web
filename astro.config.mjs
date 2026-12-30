import { defineConfig } from 'astro/config';

const production = process.env.SITE_ENV === 'production';

export default defineConfig({
  site: 'https://usegarret.com',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: ["default-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", ...(production ? ["connect-src 'self' https://cloudflareinsights.com"] : [])],
      scriptDirective: { resources: [
        "'self'",
        // Cloudflare injects a versioned path below beacon.min.js, so allow the host, not one file.
        ...(production ? ['https://static.cloudflareinsights.com'] : []),
      ] },
      styleDirective: { resources: ["'self'"] },
    },
  },
});
