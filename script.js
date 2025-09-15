// Initialize AOS (scroll animations)
AOS.init({ once: true, duration: 700 });

// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
const menuOpen = document.getElementById('menuOpen');
const menuClose = document.getElementById('menuClose');

menuBtn.addEventListener('click', () => {
  mobileNav.classList.toggle('hidden');
  menuOpen.classList.toggle('hidden');
  menuClose.classList.toggle('hidden');
});

// Set year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Small accessibility: close mobile nav on link click
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.add('hidden')));

// Add keyboard escape handler to close nav
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    mobileNav.classList.add('hidden');
    menuOpen.classList.remove('hidden');
    menuClose.classList.add('hidden');
  }
});

// Sections dropdown (desktop)
const sectionsBtn = document.getElementById('sectionsBtn');
const sectionsMenu = document.getElementById('sectionsMenu');
const sectionToggles = Array.from(document.querySelectorAll('.section-toggle'));

sectionsBtn && sectionsBtn.addEventListener('click', (e) => {
  const expanded = sectionsBtn.getAttribute('aria-expanded') === 'true';
  sectionsBtn.setAttribute('aria-expanded', String(!expanded));
  sectionsMenu.classList.toggle('hidden');
});

// Toggle handler
function setSectionVisibility(name, visible){
  const el = document.getElementById(name);
  if(!el) return;
  el.style.display = visible ? '' : 'none';
  localStorage.setItem('section_'+name, visible ? '1' : '0');
}

sectionToggles.forEach(cb => cb.addEventListener('change', (e) => {
  const name = e.target.dataset.section;
  setSectionVisibility(name, e.target.checked);
}));

// Initialize toggles from localStorage (default: show all)
function initSectionToggles(){
  sectionToggles.forEach(cb => {
    const name = cb.dataset.section;
    const saved = localStorage.getItem('section_'+name);
    const isVisible = saved === null ? true : saved === '1';
    cb.checked = isVisible;
    setSectionVisibility(name, isVisible);
  });
}

document.addEventListener('DOMContentLoaded', initSectionToggles);

// Hero tilt effect (mouse move)
const heroImg = document.querySelector('.tilt-wrap');
if(heroImg){
  heroImg.addEventListener('mousemove', (e) => {
    const rect = heroImg.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = y * 6; const ry = x * -6;
    heroImg.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  });
  heroImg.addEventListener('mouseleave', () => heroImg.style.transform = '');
}

// Stagger project card entrance (small enhancement on load)
const projectCards = Array.from(document.querySelectorAll('section#projects article'));
projectCards.forEach((c, i) => { c.style.animationDelay = `${i * 80}ms`; });

// Enhance section show/hide with classes
function setSectionVisibility(name, visible){
  const el = document.getElementById(name);
  if(!el) return;
  if(visible){
    el.classList.remove('section-hidden');
    el.classList.add('section-visible');
    el.style.display = '';
  } else {
    el.classList.remove('section-visible');
    el.classList.add('section-hidden');
    // keep it collapsed after transition
    setTimeout(()=> el.style.display = 'none', 300);
  }
  localStorage.setItem('section_'+name, visible ? '1' : '0');
}
