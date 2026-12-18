let pages = [
  { url: '', title: 'Office' },
  { url: 'concert-hall/index.html', title: 'Concert Hall' },
];

// Pages inside a subfolder (like concert-hall/) need "../" to reach the site root.
const inSubfolder = location.pathname.includes('/concert-hall/');
const base = inSubfolder ? '../' : '';

const nav = document.createElement('nav');
nav.className = 'room-nav';

for (const p of pages) {
  const a = document.createElement('a');
  a.href = base + (p.url || 'index.html');
  a.textContent = p.title;
  a.className = 'room-button';

  const isCurrent = p.url === ''
    ? !inSubfolder
    : location.pathname.includes(p.url.split('/')[0] + '/');
  if (isCurrent) {
    a.classList.add('current');
    a.setAttribute('aria-current', 'page');
  }
  nav.append(a);
}

const style = document.createElement('style');
style.textContent = `
  .room-nav { display: flex; gap: 0.75rem; margin-bottom: 2rem; }
  .room-button {
    padding: 0.5rem 1.1rem; border: 2px solid #333; border-radius: 999px;
    text-decoration: none; color: #333; font-weight: 600;
  }
  .room-button:hover { background: #333; color: #fff; }
  .room-button.current { background: #333; color: #fff; }
`;
document.head.append(style);
document.body.prepend(nav);
