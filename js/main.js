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

  // 6. RA & Evaluation Criteria Tooltips
  const CURRICULUM_RA = {
    RA1: {
      title: 'Aplica técnicas de análisis de datos que integran, procesan y analizan la información, adaptando e implementando sistemas que las utilicen.',
      criteria: {
        a: 'Se han identificado conceptos básicos de matemática discreta, lógica algorítmica y complejidad computacional, y su aplicación para el tratamiento automático de la información por medio de sistemas computacionales.',
        b: 'Se ha extraído de forma automática información y conocimiento a partir de grandes volúmenes de datos.',
        c: 'Se han combinado diferentes fuentes y tipos de datos.',
        d: 'Se ha construido un conjunto de datos complejos y se han relacionado entre sí.',
        e: 'Se han establecido objetivos y prioridades, secuenciación y organización del tiempo de realización.',
        f: 'Se han seleccionado e integrado sistemas de información que satisfacen las necesidades del problema.',
        g: 'Se han determinado criterios de coste y calidad necesarios para la eficacia y eficiencia de la implementación de un sistema Big Data.',
      },
    },
    RA2: {
      title: 'Configura cuadros de mando en diferentes entornos computacionales usando técnicas de análisis de datos.',
      criteria: {
        a: 'Se han clasificado diferentes librerías e implementaciones de las técnicas de representación de la información.',
        b: 'Se ha cruzado información sobre el objetivo a conseguir y la naturaleza de los datos.',
        c: 'Se ha realizado un cuadro de mandos utilizando técnicas sencillas.',
        d: 'Se han utilizado técnicas predictivas complejas para anticiparse a lo que ocurra.',
        e: 'Se ha evaluado el impacto del análisis de datos en la consecución de los objetivos propuestos.',
      },
    },
    RA3: {
      title: 'Gestiona y almacena datos facilitando la búsqueda de respuestas en grandes conjuntos de datos.',
      criteria: {
        a: 'Se han extraído y almacenado datos de diversas fuentes, para ser tratados en distintos escenarios.',
        b: 'Se ha fijado el objetivo de extraer valor de los datos para lo que es necesario contar con tecnologías eficientes.',
        c: 'Se ha comprobado que la revolución digital exige poder almacenar y procesar ingentes cantidades de datos de distinto tipo y descubrir su valor.',
        d: 'Se han desarrollado sistemas de gestión, almacenamiento y procesamiento de grandes volúmenes de datos de manera eficiente y segura, teniendo en cuenta la normativa existente.',
        e: 'Se han utilizado habilidades científicas en entornos de trabajo multidisciplinares.',
      },
    },
    RA4: {
      title: 'Aplica herramientas para la visualización de datos utilizadas en las soluciones Big Data facilitando las tareas de análisis y presentación de resultados.',
      criteria: {
        a: 'Se han examinado distintos escenarios y tipologías de datos no estructurados.',
        b: 'Se ha implantado la aplicación de la BI (Business Intelligence) para la extracción de valor.',
        c: 'Se ha reconocido la importancia de almacenar grandes volúmenes de datos de forma distribuida y redundante en un clúster de máquinas.',
        d: 'Se han determinado las diferencias en el entorno de aplicaciones relacionadas que facilitan el procesamiento de datos de manera rápida, eficiente y eficaz.',
        e: 'Se ha comprobado la manera de programar y procesar automáticamente la estructura de datos.',
        f: 'Se han valorado las diferentes formas de visualizar los datos que nos interese representar gráficamente, facilitando así las tareas de análisis y presentación de resultados.',
      },
    },
  };

  function parseRaText(rawText) {
    const text = rawText.replace(/\s+/g, ' ').trim();
    if (!text) return null;

    const groupedMatch = text.match(/^(RA[1-4])\s*:\s*([a-z](?:\s*,\s*[a-z])*)$/i);
    if (groupedMatch) {
      const ra = groupedMatch[1].toUpperCase();
      const letters = groupedMatch[2].split(',').map((s) => s.trim().toLowerCase());
      return { mode: 'criteria', items: letters.map((ce) => ({ ra, ce })) };
    }

    const dottedMatch = text.match(/^(?:RA[1-4]\s*\.\s*[a-z])(?:\s*,\s*RA[1-4]\s*\.\s*[a-z])*$/i);
    if (dottedMatch) {
      const items = text.split(',').map((part) => {
        const m = part.trim().match(/^(RA[1-4])\s*\.\s*([a-z])$/i);
        return { ra: m[1].toUpperCase(), ce: m[2].toLowerCase() };
      });
      return { mode: 'criteria', items };
    }

    const standaloneMatch = text.match(/^(RA[1-4])$/i);
    if (standaloneMatch) {
      return { mode: 'ra', ra: standaloneMatch[1].toUpperCase() };
    }

    return null;
  }

  const raTargets = [];
  document.querySelectorAll('.badge-ra, .meta-pill, code').forEach((el) => {
    if (el.closest('pre') || el.closest('.filter-btn')) return;
    const parsed = parseRaText(el.textContent);
    if (parsed) raTargets.push({ el, parsed });
  });

  if (raTargets.length) {
    const tooltip = document.createElement('div');
    tooltip.className = 'ra-tooltip';
    tooltip.id = 'ra-tooltip-popup';
    tooltip.setAttribute('role', 'tooltip');
    tooltip.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tooltip);

    let activeTarget = null;
    let pinnedTarget = null;

    function buildTooltipContent(parsed) {
      tooltip.textContent = '';

      if (parsed.mode === 'ra') {
        const raObj = CURRICULUM_RA[parsed.ra];
        if (!raObj) return false;

        const header = document.createElement('div');
        header.className = 'ra-tooltip-header';
        header.textContent = `${parsed.ra} · Resultado de Aprendizaje`;
        tooltip.appendChild(header);

        const desc = document.createElement('p');
        desc.className = 'ra-tooltip-desc';
        desc.textContent = raObj.title;
        tooltip.appendChild(desc);
        return true;
      }

      const uniqueRas = Array.from(new Set(parsed.items.map((item) => item.ra)));
      const singleRa = uniqueRas.length === 1 ? uniqueRas[0] : null;

      const header = document.createElement('div');
      header.className = 'ra-tooltip-header';
      if (singleRa) {
        header.textContent = parsed.items.length === 1
          ? `${singleRa} · Criterio de evaluación`
          : `${singleRa} · Criterios de evaluación`;
      } else {
        header.textContent = 'Criterios de evaluación';
      }
      tooltip.appendChild(header);

      if (singleRa && CURRICULUM_RA[singleRa]) {
        const desc = document.createElement('p');
        desc.className = 'ra-tooltip-desc';
        desc.textContent = CURRICULUM_RA[singleRa].title;
        tooltip.appendChild(desc);
      }

      const list = document.createElement('ul');
      list.className = 'ra-tooltip-list';

      parsed.items.forEach(({ ra, ce }) => {
        const raObj = CURRICULUM_RA[ra];
        const li = document.createElement('li');
        const codeSpan = document.createElement('span');
        codeSpan.className = 'ra-tooltip-code';
        codeSpan.textContent = singleRa ? `${ce})` : `${ra}.${ce}`;

        const textSpan = document.createElement('span');
        if (raObj && raObj.criteria[ce]) {
          textSpan.textContent = raObj.criteria[ce];
        } else if (raObj) {
          const validLetters = Object.keys(raObj.criteria).join(', ');
          textSpan.textContent = `Criterio no definido en el currículo oficial (${ra}: ${validLetters}).`;
        } else {
          textSpan.textContent = 'Criterio no definido en el currículo oficial.';
        }

        li.appendChild(codeSpan);
        li.appendChild(textSpan);
        list.appendChild(li);
      });

      tooltip.appendChild(list);
      return true;
    }

    function positionTooltip(target) {
      const margin = 12;
      const gap = 10;
      tooltip.style.left = '0px';
      tooltip.style.top = '0px';

      const rect = target.getBoundingClientRect();
      const ttRect = tooltip.getBoundingClientRect();

      let left = rect.left + rect.width / 2 - ttRect.width / 2;
      left = Math.max(margin, Math.min(left, window.innerWidth - ttRect.width - margin));

      let top = rect.top - ttRect.height - gap;
      if (top < margin) {
        top = rect.bottom + gap;
      }
      top = Math.max(margin, Math.min(top, window.innerHeight - ttRect.height - margin));

      tooltip.style.left = `${Math.round(left)}px`;
      tooltip.style.top = `${Math.round(top)}px`;
    }

    function showTooltip(target, parsed) {
      if (!buildTooltipContent(parsed)) return;
      if (activeTarget && activeTarget !== target) {
        activeTarget.removeAttribute('aria-describedby');
      }
      activeTarget = target;
      target.setAttribute('aria-describedby', tooltip.id);
      tooltip.classList.add('visible');
      tooltip.setAttribute('aria-hidden', 'false');
      positionTooltip(target);
    }

    function hideTooltip() {
      if (activeTarget) {
        activeTarget.removeAttribute('aria-describedby');
        activeTarget = null;
      }
      tooltip.classList.remove('visible');
      tooltip.setAttribute('aria-hidden', 'true');
    }

    raTargets.forEach(({ el, parsed }) => {
      el.classList.add('has-ra-tooltip');
      if (!el.hasAttribute('tabindex')) {
        el.setAttribute('tabindex', '0');
      }

      el.addEventListener('mouseenter', () => showTooltip(el, parsed));
      el.addEventListener('mouseleave', () => {
        if (pinnedTarget !== el) hideTooltip();
      });
      el.addEventListener('focus', () => showTooltip(el, parsed));
      el.addEventListener('blur', () => {
        if (pinnedTarget === el) pinnedTarget = null;
        if (activeTarget === el) hideTooltip();
      });
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pinnedTarget === el) {
          pinnedTarget = null;
          hideTooltip();
        } else {
          pinnedTarget = el;
          showTooltip(el, parsed);
        }
      });
    });

    document.addEventListener('click', () => {
      if (pinnedTarget || activeTarget) {
        pinnedTarget = null;
        hideTooltip();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && (pinnedTarget || activeTarget)) {
        pinnedTarget = null;
        hideTooltip();
      }
    });

    const dismissOnViewportChange = () => {
      if (pinnedTarget || activeTarget) {
        pinnedTarget = null;
        hideTooltip();
      }
    };
    window.addEventListener('scroll', dismissOnViewportChange, { passive: true });
    window.addEventListener('resize', dismissOnViewportChange, { passive: true });
  }
});
