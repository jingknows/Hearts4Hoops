import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { tournament } from './data/tournament.js';
import HomePage from './components/HomePage.jsx';
import RegisterPage from './components/RegisterPage.jsx';
import GalleryPage from './components/GalleryPage.jsx';
import './styles.css';

// Each HTML file sets <body data-page="..."> to say which page to show.
const pages = {
  home: { component: HomePage, title: `${tournament.name} ${tournament.format}` },
  register: { component: RegisterPage, title: `Registration | ${tournament.name}` },
  gallery: { component: GalleryPage, title: `Gallery | ${tournament.name}` },
};

const page = pages[document.body.dataset.page] ?? pages.home;
document.title = page.title;
const Page = page.component;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
