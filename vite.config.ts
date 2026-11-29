import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site (harshmetrey.github.io) is served from the domain root, so base is '/'.
// If you host it as a project page instead (github.io/<repo>/), set base: '/<repo>/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
