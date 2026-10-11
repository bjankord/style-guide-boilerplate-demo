import { defineConfig } from 'vite'
import styleGuide from '@bjankord/style-guide-boilerplate'

export default defineConfig({
  plugins: [
    styleGuide({
      styles: ['./src/styles/main.css'],
      scripts: ['./src/scripts/main.js'],
      title: 'Style Guide Boilerplate Demo',
    }),
  ],
  server: {
    port: Number(process.env.PORT) || undefined,
  },
})
