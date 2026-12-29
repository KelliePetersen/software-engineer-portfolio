import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { yearsOfExperience } from './src/experience.js'

// %EXPERIENCE% in index.html becomes the years of experience, counted when the site is built.
const experience = {
  name: 'experience',
  transformIndexHtml: (html) => html.replaceAll('%EXPERIENCE%', String(yearsOfExperience())),
}

export default defineConfig({
  plugins: [react(), experience],
})
