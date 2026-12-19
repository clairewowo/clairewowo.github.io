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
  /* A row of folder-style tabs sitting on a line */
  .room-nav {
    display: flex;
    gap: 0.25rem;
    margin: 0 0 2rem;
    border-bottom: 2px solid #3b1f6b;
  }
  .room-button {
    padding: 0.45rem 1.1rem;
    margin-bottom: -2px;              /* overlap the line so the current tab joins the page */
    border: 2px solid transparent;
    border-radius: 10px 10px 0 0;
    text-decoration: none;
    color: #5b4a7a;
    font-weight: 600;
  }
  .room-button:hover {
    background: #e6dcf7;
    color: #3b1f6b;
  }
  .room-button.current {
    border-color: #3b1f6b;
    border-bottom-color: #f3eefc;     /* same as the page background */
    background: #f3eefc;
    color: #3b1f6b;
  }
`;
document.head.append(style);

// Put the tabs right below the page's main heading (or at the top if there is none).
const heading = document.querySelector('h1');
if (heading) heading.after(nav);
else document.body.prepend(nav);
