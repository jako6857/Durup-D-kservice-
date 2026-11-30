import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const productionCsp = "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; form-action 'self'; upgrade-insecure-requests"

export default defineConfig(({ command }) => ({
  base: process.env.GITHUB_PAGES === 'true' ? '/Durup-D-kservice-/' : '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'production-content-security-policy',
      transformIndexHtml(html: string) {
        if (command !== 'build') return html
        return html.replace('</head>', `  <meta http-equiv="Content-Security-Policy" content="${productionCsp}" />\n  </head>`)
      },
    },
  ],
}))
