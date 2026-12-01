/* ==========================================================================
   SISTEMAS DE BIG DATA — Portal de Retos
   Interactive Enhancements: Mobile Nav, RA Filter, Lightbox, Copy Code, TOC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const expanded = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(expanded));
    });
  }

  // 2. Curriculum Matrix Filter (Home Page)
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const matrixRows = document.querySelectorAll('tbody tr[data-ra]');
  if (filterButtons.length && matrixRows.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        matrixRows.forEach((row) => {
          if (filter === 'all' || row.dataset.ra.split(' ').includes(filter)) {
            row.style.display = '';
          } else {
            row.style.display = 'none';
          }
        });
      });
    });
  }

  // 3. Image Lightbox for Diagrams & Figures
  const zoomableImages = document.querySelectorAll('.figure-card img');
  if (zoomableImages.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-label', 'Vista ampliada de imagen');
    const lbImg = document.createElement('img');
    lightbox.appendChild(lbImg);
    document.body.appendChild(lightbox);

    zoomableImages.forEach((img) => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lightbox.classList.add('open');
      });
    });

    lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lightbox.classList.remove('open');
    });
  }

  // 4. Copy-to-Clipboard Buttons on <pre> Code Blocks
  document.querySelectorAll('pre').forEach((pre) => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'Copiar';
    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code') ? pre.querySelector('code').innerText : pre.innerText;
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = '¡Copiado!';
        setTimeout(() => (btn.textContent = 'Copiar'), 1800);
      } catch {
        btn.textContent = 'Error';
        setTimeout(() => (btn.textContent = 'Copiar'), 1500);
      }
    });
    pre.appendChild(btn);
  });

  // 5. Active TOC Highlight on Scroll
  const tocLinks = document.querySelectorAll('.toc-list a');
  if (tocLinks.length) {
    const sections = Array.from(tocLinks)
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tocLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: '-18% 0px -70% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
});
