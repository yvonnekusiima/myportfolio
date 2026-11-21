'use strict';

// Edit project titles, links and artwork here. The existing image paths from
// your old portfolio will display automatically when those image files exist.
const projects = [
  { title: 'Fortress Mission', type: 'Website', category: 'web', url: 'https://fortressmission.ug/', image: 'fortress-mission.png', bg: '#d9e6ce', accent: '#315a42' },
  { title: 'Hive by Novaetus', type: 'Web Application', category: 'app', url: 'https://hivebn.com/', image: 'hivebn.png', bg: '#e1d9f1', accent: '#552d95' },
  { title: 'Novaetus', type: 'Website', category: 'web', url: 'https://novaetus.net/', image: 'novaetus.png', bg: '#dce4ee', accent: '#344b72' },
  { title: 'Hotel Casabella', type: 'Website', category: 'web', url: 'https://hotelcasabellaebbz.com/', image: 'hotelcasabella.png', bg: '#e8dfd0', accent: '#7f5f4f' },
  { title: 'Travelton Tour Adventures', type: 'Website', category: 'web', url: 'https://traveltontours.com/', image: 'travelton.png', bg: '#dee9dc', accent: '#316953' },
  { title: 'EICDM', type: 'Website', category: 'web', url: 'https://eicdm.org/', image: 'eicdm.png', bg: '#d7e6ea', accent: '#2c6477' },
  { title: 'MNT Promotions', type: 'Website', category: 'web', url: 'https://mntpromotions.com/', image: 'mnt-promotions.png', bg: '#eadfd9', accent: '#8f5444' },
  { title: 'FIN-A-FARM', type: 'Website', category: 'web', url: 'https://finafarm.co.ug/', image: 'finafarm.png', bg: '#deead2', accent: '#4b6c37' },
  { title: "Daisy's Apartments", type: 'Website', category: 'web', url: 'https://dasiysapartments.com/', image: 'daisysapartments.png', bg: '#e9e2d8', accent: '#795a51' },
  { title: 'Dynamaps Geomatics', type: 'Website', category: 'web', url: 'https://dynamapsgeomatics.com/', image: 'dynamaps.png', bg: '#dce6e8', accent: '#3d6774' },
  { title: 'Rent Cellar', type: 'Website', category: 'web', url: 'https://rentcellar.com/', image: 'rentcellar.png', bg: '#e4dfe9', accent: '#665270' },
  { title: 'ElectriMart Wholesalers', type: 'E-commerce', category: 'commerce', url: 'https://electrimart.co.uk/', image: 'electrimart.png', bg: '#dce4ec', accent: '#46628a' },
  { title: 'Ziplord Consultancy', type: 'Website', category: 'web', url: 'https://ziplordconsults.com/', image: 'ziplord.png', bg: '#e5e8d9', accent: '#666c42' },
  { title: 'Obituary Plus', type: 'Website', category: 'web', url: 'https://obituaryplus.maltotech.com/', image: 'obituaryplus.png', bg: '#e4e0db', accent: '#69615c' },
  { title: 'Malto Tech', type: 'Website', category: 'web', url: 'https://maltotech.com/', image: 'maltotech.png', bg: '#d7e2ed', accent: '#445e85' },
  { title: 'Sapphire Dairy Alternatives', type: 'Website', category: 'web', url: 'https://sapphiredairyfree.com/', image: 'sapphiredairy.png', bg: '#e4e9de', accent: '#50734e' },
  { title: 'BlackGold Finance', type: 'Web Application', category: 'app', url: 'https://bgoldfinance.com/', image: 'blackgoldfinance.png', bg: '#e6dfcc', accent: '#78652b' },
  { title: '60 Unknown Black Achievers', type: 'Website', category: 'web', url: 'https://60uba.maltotech.com/', image: '60uba.png', bg: '#e8dce0', accent: '#7d5265' },
  { title: 'Dushimez UK Outlet', type: 'E-commerce', category: 'commerce', url: 'https://dushimeukoutlet.com/', image: 'dushimezukoutlet.png', bg: '#eadfdb', accent: '#a26252' },
  { title: 'AfricanBooks.com', type: 'E-commerce', category: 'commerce', url: 'https://africanbooks.com/', image: 'africanbooks.png', bg: '#e7e2d0', accent: '#796a3c' },
  { title: 'LeTransporter', type: 'Web Application', category: 'app', url: 'https://letransporter.com/', image: 'letransporter.png', bg: '#dbe8e7', accent: '#346867' }
];

const grid = document.querySelector('#projects-grid');
const count = document.querySelector('#project-count');
const moreButton = document.querySelector('#load-more');
const filterButtons = [...document.querySelectorAll('.filter-btn')];
let activeFilter = 'all';
let showAll = false;
const PAGE_SIZE = 6;

function renderProjects() {
  const filtered = projects.filter(p => activeFilter === 'all' || p.category === activeFilter);
  const visible = showAll ? filtered : filtered.slice(0, PAGE_SIZE);
  grid.replaceChildren();

  visible.forEach((project, i) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.style.setProperty('--project-bg', project.bg);
    card.style.setProperty('--project-accent', project.accent);
    card.style.animationDelay = `${Math.min(i, 7) * 40}ms`;

    const anchor = document.createElement('a');
    anchor.className = 'project-image';
    anchor.href = project.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label', `View ${project.title} (opens new tab)`);
    const placeholder = document.createElement('div');
    placeholder.className = 'project-placeholder';
    const initials = document.createElement('span');
    initials.className = 'project-initial';
    initials.textContent = project.title.split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase();
    const label = document.createElement('span');
    label.className = 'project-label';
    label.textContent = project.title.toUpperCase();
    placeholder.append(initials, label);

    const img = document.createElement('img');
    img.src = `assets/images/${project.image}`;
    img.alt = `${project.title} website screenshot`;
    img.loading = 'lazy';
    img.decoding = 'async';
    // Image missing? The intentional typographic tile remains visible.
    img.addEventListener('error', () => img.remove(), { once: true });
    const arrow = document.createElement('span');
    arrow.className = 'project-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    anchor.append(placeholder, img, arrow);

    const meta = document.createElement('div');
    meta.className = 'project-meta';
    const title = document.createElement('h3');
    title.textContent = project.title;
    const type = document.createElement('span');
    type.textContent = project.type;
    meta.append(title, type);
    const host = document.createElement('span');
    host.className = 'project-url';
    try { host.textContent = new URL(project.url).hostname.replace(/^www\./, ''); }
    catch { host.textContent = 'Visit project'; }
    card.append(anchor, meta, host);
    grid.appendChild(card);
  });

  count.textContent = `${filtered.length} PROJECT${filtered.length === 1 ? '' : 'S'}`;
  moreButton.hidden = filtered.length <= PAGE_SIZE;
  moreButton.innerHTML = showAll ? 'Show fewer projects <span aria-hidden="true">↑</span>' : 'View all projects <span aria-hidden="true">↓</span>';
}

filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  showAll = false;
  filterButtons.forEach(b => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
  renderProjects();
}));
moreButton.addEventListener('click', () => { showAll = !showAll; renderProjects(); if (!showAll) document.querySelector('#work').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); });
renderProjects();

const revealTargets = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, { threshold: .1, rootMargin: '0px 0px -25px 0px' });
  revealTargets.forEach(el => observer.observe(el));
} else { revealTargets.forEach(el => el.classList.add('visible')); }

const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileNav.classList.toggle('open', open);
  mobileNav.inert = !open;
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) setMenu(false); });

const progress = document.querySelector('.scroll-progress');
let ticking = false;
function updateScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { window.requestAnimationFrame(updateScroll); ticking = true; } }, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();

const navLinks = [...document.querySelectorAll('.desktop-nav a')];
const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); });
  }, { rootMargin: '-25% 0px -60% 0px' });
  sections.forEach(section => navObserver.observe(section));
}
document.querySelector('#year').textContent = String(new Date().getFullYear());
