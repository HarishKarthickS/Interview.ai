import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { REACT_APP_API_BASE_URL } = loadEnv(mode, '.', 'REACT_APP_API_BASE_URL')
  return {
    define: {
      'import.meta.env.REACT_APP_API_BASE_URL': JSON.stringify(REACT_APP_API_BASE_URL || ''),
    },
    plugins: [react()],
  }
})
