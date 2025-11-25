import { defineConfig, loadEnv } from 'vite';
import process from 'node:process';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    base: './', // Essential for loading assets when bundled in Android 'assets' folder
    define: {
      'import.meta.env.VITE_API_KEY': JSON.stringify(env.VITE_API_KEY || '')
    }
  };
});