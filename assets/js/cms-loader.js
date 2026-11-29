document.addEventListener('DOMContentLoaded', async () => {
  const SOCIAL_ICONS = {
    facebook: '<svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7H8v-3h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12H16l-.4 3h-2.1v7A10 10 0 0 0 22 12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zm4.2 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-2.4a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.5h-3.2v13.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .8.1V9.5a6 6 0 1 0 5.1 5.9V8.8a8 8 0 0 0 4.6 1.5V7.1c-.3 0-.6-.2-.8-.4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.3 3.3 0 0 0-3.3-3.3c-.9 0-1.9.5-2.4 1.3v-1.1h-2.8v8.4h2.8v-4.9c0-.8.7-1.4 1.4-1.4s1.4.6 1.4 1.4v4.9h2.9M6.9 8.6a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4m1.4 9.9v-8.4H5.5v8.4h2.8z"/></svg>',
    default: '<svg viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>'
  };

  function getSocialIcon(label) {
    const key = (label || '').toLowerCase();
    for (const name of Object.keys(SOCIAL_ICONS)) {
      if (name !== 'default' && key.includes(name)) return SOCIAL_ICONS[name];
    }
    return SOCIAL_ICONS.default;
  }

  function getYouTubeId(url) {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return match ? match[1] : null;
  }

  function createProjectCard(item) {
    const imgs = Array.isArray(item.images) ? item.images : (item.images ? [item.images] : []);
    const ytId = getYouTubeId(item.youtube_url);
    let mediaHTML = '';

    if (ytId) {
      mediaHTML = `
        <div class="video-embed">
          <iframe src="https://www.youtube.com/embed/${ytId}" title="${item.title}" loading="lazy" allowfullscreen></iframe>
        </div>`;
    } else if (imgs.length > 1) {
      const slides = imgs.map((src, i) =>
        `<img src="${src}" alt="${item.title} ${i + 1}" class="carousel-slide ${i === 0 ? 'is-active' : ''}" loading="lazy">`
      ).join('');
      mediaHTML = `
        <div class="carousel carousel-landscape" data-cms-carousel>
          <div class="carousel-track">${slides}</div>
          <button type="button" class="carousel-btn carousel-prev" aria-label="Sebelumnya">&#10094;</button>
          <button type="button" class="carousel-btn carousel-next" aria-label="Berikutnya">&#10095;</button>
          <div class="carousel-dots"></div>
        </div>`;
    } else if (imgs.length === 1) {
      mediaHTML = `<img src="${imgs[0]}" alt="${item.title}" loading="lazy">`;
    }

    const titleHTML = item.external_url
      ? `<a href="${item.external_url}" target="_blank" rel="noopener">${item.title} &#8599;</a>`
      : item.title;

    return `
      <article class="project-card">
        ${mediaHTML}
        <h3 class="card-title">${titleHTML}</h3>
        <p class="card-category">${item.sub_category || item.category}</p>
        ${item.description ? `<p style="text-align:center;font-size:0.86rem;color:#b8cdd9;margin-top:6px;">${item.description}</p>` : ''}
      </article>`;
  }

  function initCmsCarousels() {
    document.querySelectorAll('[data-cms-carousel]').forEach((carousel) => {
      const slides = carousel.querySelectorAll('.carousel-slide');
      const prev = carousel.querySelector('.carousel-prev');
      const next = carousel.querySelector('.carousel-next');
      const dotsWrap = carousel.querySelector('.carousel-dots');
      let idx = 0;

      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
        dot.addEventListener('click', () => go(i));
        dotsWrap.appendChild(dot);
      });

      const dots = dotsWrap.querySelectorAll('.carousel-dot');
      function go(n) {
        slides[idx].classList.remove('is-active');
        dots[idx].classList.remove('is-active');
        idx = (n + slides.length) % slides.length;
        slides[idx].classList.add('is-active');
        dots[idx].classList.add('is-active');
      }
      prev.addEventListener('click', () => go(idx - 1));
      next.addEventListener('click', () => go(idx + 1));
    });
  }

  // 1. Muat Pengaturan Profil & Tautan (data/site.json)
  try {
    const siteRes = await fetch('/data/site.json');
    if (siteRes.ok) {
      const site = await siteRes.json();

      const setEl = (id, fn) => {
        const el = document.getElementById(id);
        if (el) fn(el);
      };

      if (site.site_name) setEl('cms-site-name', (el) => { el.textContent = site.site_name; });
      if (site.intro_text) setEl('cms-intro', (el) => { el.textContent = site.intro_text; });
      if (site.about_text) setEl('cms-about', (el) => { el.textContent = site.about_text; });
      if (site.location) setEl('cms-location', (el) => { el.textContent = site.location; });
      if (site.whatsapp_url) setEl('cms-whatsapp', (el) => { el.href = site.whatsapp_url; });

      if (site.hero_banner) {
        setEl('cms-banner', (el) => {
          el.src = site.hero_banner;
          el.style.display = 'block';
        });
      }

      if (site.trusted_by_image) {
        setEl('cms-trusted-by', (el) => {
          el.src = site.trusted_by_image;
          el.style.display = 'block';
        });
      }

      if (site.email) {
        setEl('cms-email', (el) => {
          el.textContent = site.email;
          el.href = `mailto:${site.email}`;
        });
      }

      if (Array.isArray(site.socials) && site.socials.length > 0) {
        setEl('cms-socials', (el) => {
          el.innerHTML = site.socials.map((s) =>
            `<a href="${s.url}" target="_blank" rel="noopener" class="social-btn" aria-label="${s.label}" title="${s.label}">${getSocialIcon(s.label)}</a>`
          ).join('');
        });
      }
    }
  } catch (err) {
    console.warn('Gagal memuat site.json:', err);
  }

  // 2. Muat Daftar Karya (data/portfolio.json)
  try {
    const portRes = await fetch('/data/portfolio.json');
    if (portRes.ok) {
      const { projects = [] } = await portRes.json();

      const containers = [
        { id: 'cms-newest', filter: (p) => p.section === 'Newest Project' },
        { id: 'cms-graphic', filter: (p) => p.section === 'Featured Graphic Design' },
        { id: 'cms-video', filter: (p) => p.section === 'Featured Videography' },
        { id: 'cms-photo', filter: (p) => p.section === 'Featured Photography' },
        { id: 'cms-all-work', filter: () => true }
      ];

      containers.forEach(({ id, filter }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const matched = projects.filter(filter);
        if (matched.length > 0) {
          el.innerHTML = matched.map(createProjectCard).join('');
        } else {
          el.innerHTML = '<p style="color:#b8cdd9;font-size:0.9rem;">Belum ada proyek di bagian ini. Tambahkan melalui dashboard Pages CMS.</p>';
        }
      });

      initCmsCarousels();
    }
  } catch (err) {
    console.warn('Gagal memuat portfolio.json:', err);
  }
});