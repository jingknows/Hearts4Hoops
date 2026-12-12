import { tournament } from '../data/tournament.js';

// Links are relative (./) so they work on GitHub Pages under /<repo-name>/.
const pages = [
  { id: 'home', href: './', label: 'Home' },
  { id: 'results', href: './#results', label: 'Results' },
  { id: 'register', href: './register.html', label: 'Registration' },
  { id: 'gallery', href: './gallery.html', label: 'Gallery' },
];

export function Nav({ current }) {
  return (
    <nav className="nav wrap" aria-label="Main">
      <a className="nav-home" href="./">{tournament.name}</a>
      <ul>
        {pages.map((p) => (
          <li key={p.id}>
            <a href={p.href} aria-current={p.id === current ? 'page' : undefined}>
              {p.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Header band for pages other than the home page.
export function PageHeader({ current, title, children }) {
  return (
    <header className="page-header">
      <Nav current={current} />
      <div className="wrap page-header-body">
        <h1>{title}</h1>
        {children}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>{tournament.name} {tournament.format}, {tournament.shortDates}</p>
        <p>{tournament.venue}</p>
      </div>
    </footer>
  );
}
