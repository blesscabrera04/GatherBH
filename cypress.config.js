import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://gatherbh.netlify.app',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: false,
    testIsolation: true,
  },
  viewportWidth: 1280,
  viewportHeight: 900,
  defaultCommandTimeout: 15000,
  video: false,
});
