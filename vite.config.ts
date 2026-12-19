import { defineConfig } from 'vite'

export default defineConfig({
  base: '/nyad/',
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
