function openNav() {
  const expanded = document.getElementById('navDemo').classList.toggle('w3-show');
  document.querySelector('[aria-controls="navDemo"]').setAttribute('aria-expanded', String(expanded));
}

document.querySelectorAll('#navDemo a').forEach(link => link.addEventListener('click', openNav));

/*-----------------------------------------------------------------------------------------*/
/* Service Worker Registration */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('./sw.js')
      .then(function(reg) {
        console.log('SW registered:', reg.scope);
      })
      .catch(function(err) {
        console.warn('SW registration failed:', err);
      });
  });
}

/*-----------------------------------------------------------------------------------------*/
/* PWA Install prompt */
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.getElementById('pwa-install-btn');
  if (btn) {
    btn.style.display = 'inline-flex';
    btn.addEventListener('click', () => {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(() => {
        deferredPrompt = null;
        btn.style.display = 'none';
      });
    });
  }
});

window.addEventListener('appinstalled', () => {
  const btn = document.getElementById('pwa-install-btn');
  if (btn) btn.style.display = 'none';
});

(function() {
  const CONFIG_URL = 'projects.json';

  // ─── Iframe Modal ─────────────────────────────────────────────────────────
  let modalEl = null;
  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.className = 'iframe-modal';
    modalEl.innerHTML = `
      <div class="iframe-modal-backdrop" data-close></div>
      <div class="iframe-modal-inner">
        <div class="iframe-modal-header">
          <span class="iframe-modal-title"></span>
          <div class="iframe-modal-actions">
            <a class="iframe-modal-open" target="_blank" rel="noopener noreferrer" aria-label="Abrir en nueva pestaña">
              <i class="fa fa-external-link"></i>
            </a>
            <button class="iframe-modal-close" data-close aria-label="Cerrar">×</button>
          </div>
        </div>
        <div class="iframe-modal-body">
          <iframe title="Project preview" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" loading="lazy"></iframe>
          <div class="iframe-modal-fallback" hidden>
            <p>Este sitio no permite embeberse en otra página.</p>
            <a class="iframe-modal-fallback-btn" target="_blank" rel="noopener noreferrer">Abrir en nueva pestaña ↗</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);

    // Close on backdrop / X button
    modalEl.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-close')) closeModal();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalEl.classList.contains('open')) closeModal();
    });

    return modalEl;
  }

  function openModal(project) {
    const el = ensureModal();
    const iframe = el.querySelector('iframe');
    const title = el.querySelector('.iframe-modal-title');
    const openLink = el.querySelector('.iframe-modal-open');
    const fallback = el.querySelector('.iframe-modal-fallback');
    const fallbackBtn = el.querySelector('.iframe-modal-fallback-btn');

    title.textContent = project.name;
    openLink.href = project.liveUrl;
    fallbackBtn.href = project.liveUrl;
    fallback.hidden = true;
    iframe.hidden = false;

    // Try to load iframe; if blocked by X-Frame-Options or CSP, show fallback.
    // (onload fires even on blocked pages, so we check post-load with a small delay.)
    iframe.onload = () => {
      try {
        // If cross-origin and blocked, accessing contentWindow.location throws.
        // We can't reliably detect X-Frame-Options blocking, so trust the load event.
      } catch (err) {
        iframe.hidden = true;
        fallback.hidden = false;
      }
    };

    iframe.src = project.liveUrl;
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    const iframe = modalEl.querySelector('iframe');
    iframe.src = 'about:blank';
    document.body.style.overflow = '';
  }

  // ─── Wire up ──────────────────────────────────────────────────────────────
  async function init() {
    let data;
    try {
      const res = await fetch(CONFIG_URL, { cache: 'no-store' });
      if (!res.ok) throw new Error('projects.json not found');
      data = await res.json();
    } catch (err) {
      console.warn('Project previews disabled:', err.message);
      return;
    }

    // Wire the optional project preview.
    const hosts = document.querySelectorAll('[data-project]');
    hosts.forEach((host) => {
      const key = host.getAttribute('data-project');
      const project = data.projects[key];
      if (!project) return;

      const interactBtn = host.querySelector('[data-interact]');
      if (interactBtn) {
        interactBtn.addEventListener('click', (e) => {
          e.preventDefault();
          if (project.embeddable) {
            openModal(project);
          } else {
            window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
          }
        });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// Reusable gallery image switcher
function setProjectImage(projectId, imagePath, thumbElement) {
  const mainImg = document.getElementById(projectId + 'MainImage');
  if (mainImg) {
    mainImg.src = imagePath;
  }
  if (thumbElement && thumbElement.parentElement) {
    const thumbs = thumbElement.parentElement.querySelectorAll('.thumb-img');
    thumbs.forEach(thumb => {
      thumb.classList.toggle('active', thumb === thumbElement);
      thumb.setAttribute('aria-pressed', String(thumb === thumbElement));
    });
    if (mainImg) mainImg.alt = thumbElement.querySelector('img').alt;
  }
}

/*-----------------------------------------------------------------------------------------*/
/* Bilingual Language Switcher (EN / ES) */
function setPortfolioLang(lang) {
  const validLang = lang === 'es' ? 'es' : 'en';
  document.documentElement.setAttribute('data-lang', validLang);
  document.documentElement.setAttribute('lang', validLang);
  try {
    localStorage.setItem('portfolio_lang', validLang);
  } catch (e) {}

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-set-lang') === validLang);
    btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === validLang ? 'true' : 'false');
  });

  document.querySelectorAll('[data-placeholder-en]').forEach((el) => {
    const nextPlaceholder = el.getAttribute('data-placeholder-' + validLang);
    if (nextPlaceholder) el.setAttribute('placeholder', nextPlaceholder);
  });

  if (validLang === 'es') {
    document.title = 'Ignacio Gabriel Fernández — Desarrollador de software';
  } else {
    document.title = 'Ignacio Gabriel Fernández — Software Developer';
  }
}

(function initPortfolioLang() {
  let saved = 'en';
  try {
    const stored = localStorage.getItem('portfolio_lang');
    if (stored === 'es' || stored === 'en') saved = stored;
  } catch (e) {}
  setPortfolioLang(saved);
})();

