import { qs, createElement } from '../utils/helpers.js';

export const ui = {
  init() {
    const app = qs('#app');
    // Minimal splash placeholder
    const splash = createElement('section', ['splash']);
    splash.id = 'splash-screen';
    splash.innerHTML = `
      <div class="brand">E-Bug Tracker</div>
      <div class="subtitle">Track, triage, and resolve efficiently</div>
    `;
    app.appendChild(splash);
  },
};
