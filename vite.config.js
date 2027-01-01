import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/sandeep-portfolio/',
  plugins: [react()],
})
