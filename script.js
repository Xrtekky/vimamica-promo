/**
 * Logică interactivă pentru Comuna Vima Mică.
 * Toate datele (sate, galerie foto, itinerarii) sunt citite din data.js.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 0. Navbar scroll state & Hero quick explore bar
  const navbar = document.querySelector('.navbar');
  const heroForm = document.getElementById('hero-explore-form');
  const quickVillage = document.getElementById('quick-village');
  const quickSection = document.getElementById('quick-section');

  function updateNavbar() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const villageVal = quickVillage ? quickVillage.value : 'all';
      const targetId = quickSection ? quickSection.value : '#sate';
      const targetEl = document.querySelector(targetId);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      if (villageVal !== 'all' && targetId === '#sate') {
        setTimeout(() => openVillageModal(villageVal), 450);
      }
    });
  }

  // 1. Mobile Navigation
  const mobileBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Render & Filter Villages from VILLAGES_DATA (data.js)
  const villagesGrid = document.getElementById('villages-grid');
  const villagesAllBtn = document.getElementById('villages-all-btn');
  const filterBtns = document.querySelectorAll('[data-filter]');

  if (villagesAllBtn) {
    villagesAllBtn.textContent = `Toate satele (${VILLAGES_DATA.length})`;
  }

  if (villagesGrid) {
    villagesGrid.innerHTML = VILLAGES_DATA.map(
      (v) => `
      <article class="village-card" data-village="${v.id}" data-category="${v.categories.join(' ')}" tabindex="0" role="button" aria-label="Vezi detalii despre ${v.name}">
        <div>
          <div class="village-top">
            <span class="village-role">${v.role}</span>
          </div>
          <h3>${v.name}</h3>
          <p>${v.shortDesc}</p>
        </div>
        <div>
          <div class="village-tags">
            ${v.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <span class="village-more">Vezi detalii și activități →</span>
        </div>
      </article>
    `
    ).join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      document.querySelectorAll('.village-card').forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        card.classList.toggle('hidden', filter !== 'all' && !categories.includes(filter));
      });
    });
  });

  // 3. Village Modal (delegated)
  const modal = document.getElementById('village-modal');
  const modalClose = document.getElementById('modal-close');
  const modalRole = document.getElementById('modal-role');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalNature = document.getElementById('modal-nature');
  const modalActivities = document.getElementById('modal-activities');

  function openVillageModal(id) {
    const data = VILLAGES_DATA.find((v) => v.id === id);
    if (!data || !modal) return;
    modalRole.textContent = data.role;
    modalTitle.textContent = data.name;
    modalSummary.textContent = data.summary;
    modalHighlights.textContent = data.highlights;
    modalNature.textContent = data.nature;
    modalActivities.textContent = data.activities;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeVillageModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (villagesGrid) {
    villagesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.village-card');
      if (card) openVillageModal(card.dataset.village);
    });
    villagesGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.village-card');
        if (card) {
          e.preventDefault();
          openVillageModal(card.dataset.village);
        }
      }
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeVillageModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVillageModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeVillageModal();
  });

  // 4. Attractions Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const target = document.getElementById(`tab-${btn.dataset.tab}`);
      if (target) target.classList.add('active');
    });
  });

  // 5. Itinerary Switcher
  const itinBtns = document.querySelectorAll('.itin-btn');
  const itinTimeline = document.getElementById('itinerary-timeline');

  function renderItinerary(key) {
    if (!itinTimeline || !ITINERARIES[key]) return;
    itinTimeline.innerHTML = ITINERARIES[key]
      .map(
        (step) => `
        <div class="timeline-step">
          <div class="step-time">${step.time}</div>
          <div class="step-content">
            <h4>${step.title}</h4>
            <p>${step.desc}</p>
          </div>
        </div>
      `
      )
      .join('');
  }

  itinBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      itinBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderItinerary(btn.dataset.itin);
    });
  });

  renderItinerary('1-zi');

  // 6. Render & Filter Album Foto from GALLERY_ITEMS (data.js)
  const galleryGrid = document.getElementById('gallery-grid');
  const galleryAllBtn = document.getElementById('gallery-all-btn');
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxCredit = document.getElementById('lightbox-credit');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let currentGalleryIndex = 0;

  if (galleryAllBtn) {
    galleryAllBtn.textContent = `Toate fotografiile (${GALLERY_ITEMS.length})`;
  }

  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY_ITEMS.map(
      (item, idx) => `
      <figure class="gallery-item" data-index="${idx}" data-gallery-cat="${item.category}" tabindex="0" role="button" aria-label="Deschide fotografia ${item.title}">
        <img src="${item.src}" alt="${item.title}" loading="lazy">
        <figcaption class="gallery-overlay">
          <span class="gallery-badge">${item.badge}</span>
          <h3>${item.title}</h3>
          <span>${item.subtitle}</span>
        </figcaption>
      </figure>
    `
    ).join('');
  }

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.galleryFilter;

      document.querySelectorAll('.gallery-item').forEach((card) => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.galleryCat !== filter);
      });
    });
  });

  function renderLightbox(index) {
    const item = GALLERY_ITEMS[index];
    if (!item) return;
    currentGalleryIndex = index;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxCredit.textContent = item.credit;
  }

  function openLightbox(index) {
    if (!lightboxModal) return;
    renderLightbox(index);
    lightboxModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (galleryGrid) {
    galleryGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.gallery-item');
      if (card) openLightbox(Number(card.dataset.index));
    });
    galleryGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.gallery-item');
        if (card) {
          e.preventDefault();
          openLightbox(Number(card.dataset.index));
        }
      }
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      renderLightbox((currentGalleryIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      renderLightbox((currentGalleryIndex + 1) % GALLERY_ITEMS.length);
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      renderLightbox((currentGalleryIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
    if (e.key === 'ArrowRight') {
      renderLightbox((currentGalleryIndex + 1) % GALLERY_ITEMS.length);
    }
  });
});
