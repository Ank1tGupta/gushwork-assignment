// ===== Image Gallery Slider =====
(function () {
  const images = document.querySelectorAll('.gallery-img');
  const thumbs = document.querySelectorAll('.thumb');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  let current = 0;

  function goTo(index) {
    // wrap around
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;

    images.forEach((img) => img.classList.remove('active'));
    thumbs.forEach((t) => t.classList.remove('active'));

    images[index].classList.add('active');
    if (thumbs[index]) thumbs[index].classList.add('active');
    current = index;
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => goTo(idx));
  });

  // Auto-advance every 5 seconds
  let autoplay = setInterval(() => goTo(current + 1), 5000);

  // Pause autoplay on hover
  const gallery = document.getElementById('gallery');
  gallery.addEventListener('mouseenter', () => clearInterval(autoplay));
  gallery.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => goTo(current + 1), 5000);
  });
})();

// ===== FAQ Accordion =====
(function () {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

// ===== Applications Carousel =====
(function () {
  const wrap = document.getElementById('appsCarouselWrap');
  const prevBtn = document.getElementById('appsPrev');
  const nextBtn = document.getElementById('appsNext');

  if (!wrap || !prevBtn || !nextBtn) return;

  const scrollAmount = 340; // card width (320) + gap (20)

  nextBtn.addEventListener('click', () => {
    wrap.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    wrap.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });
})();

// ===== Manufacturing Process Pins/Tabs =====
(function () {
  const tabs = document.querySelectorAll('.process-tab');
  const steps = document.querySelectorAll('.process-step');
  const nextStepBtn = document.getElementById('nextStep');
  const prevStepBtn = document.getElementById('prevStep');
  let currentStep = 1;
  const totalSteps = steps.length;

  function switchStep(index) {
    if (index < 1 || index > totalSteps) return;
    currentStep = index;

    // Update Tabs
    tabs.forEach((t) => {
      t.classList.remove('active');
      if (parseInt(t.getAttribute('data-step')) === currentStep) {
        t.classList.add('active');
      }
    });

    // Update Content
    steps.forEach((step, idx) => {
      step.style.display = 'none';
      step.classList.remove('active');
      if (step.id === `step${currentStep}`) {
        step.style.display = 'grid'; // matches CSS
        step.classList.add('active');
      }
    });

    // Scroll active tab into view for desktop horizontal scroll
    const activeTab = document.querySelector(`.process-tab[data-step="${currentStep}"]`);
    if (activeTab && activeTab.parentElement) {
      activeTab.parentElement.scrollTo({
        left: activeTab.offsetLeft - activeTab.parentElement.offsetWidth / 2 + activeTab.offsetWidth / 2,
        behavior: 'smooth'
      });
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetStep = parseInt(tab.getAttribute('data-step'));
      switchStep(targetStep);
    });
  });

  // Step gallery arrows (desktop) should change steps, not images
  const stepNavArrows = document.querySelectorAll('.mini-arrow[data-step-nav]');
  stepNavArrows.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const dir = btn.getAttribute('data-step-nav');
      if (dir === 'next') {
        let nextIdx = currentStep + 1;
        if (nextIdx > totalSteps) nextIdx = 1;
        switchStep(nextIdx);
        return;
      }
      if (dir === 'prev') {
        let prevIdx = currentStep - 1;
        if (prevIdx < 1) prevIdx = totalSteps;
        switchStep(prevIdx);
      }
    });
  });

  if (nextStepBtn) {
    nextStepBtn.addEventListener('click', () => {
      let nextIdx = currentStep + 1;
      if (nextIdx > totalSteps) nextIdx = 1;
      switchStep(nextIdx);
    });
  }

  if (prevStepBtn) {
    prevStepBtn.addEventListener('click', () => {
      let prevIdx = currentStep - 1;
      if (prevIdx < 1) prevIdx = totalSteps;
      switchStep(prevIdx);
    });
  }

  // Mini-Sliders inside steps
  const nextMini = document.querySelectorAll('.mini-next');
  const prevMini = document.querySelectorAll('.mini-prev');

  nextMini.forEach((btn) => {
    btn.addEventListener('click', () => {
      // If this arrow is meant to navigate steps, ignore mini-slider logic
      if (btn.matches('[data-step-nav]')) return;
      const slider = btn.closest('.mini-slider');
      const slides = slider.querySelectorAll('.mini-slide');
      let activeIdx = Array.from(slides).findIndex((s) => s.classList.contains('active'));

      slides[activeIdx].classList.remove('active');
      let nextIdx = (activeIdx + 1) % slides.length;
      slides[nextIdx].classList.add('active');
    });
  });


  prevMini.forEach((btn) => {
    btn.addEventListener('click', () => {
      // If this arrow is meant to navigate steps, ignore mini-slider logic
      if (btn.matches('[data-step-nav]')) return;
      const slider = btn.closest('.mini-slider');
      const slides = slider.querySelectorAll('.mini-slide');
      let activeIdx = Array.from(slides).findIndex((s) => s.classList.contains('active'));

      slides[activeIdx].classList.remove('active');
      let nextIdx = (activeIdx - 1 + slides.length) % slides.length;
      slides[nextIdx].classList.add('active');
    });
  });
})();

// ===== Quote Request Modal =====
(function () {
  const modal = document.getElementById('quoteModal');
  const modalClose = document.getElementById('modalClose');
  const body = document.body;

  if (!modal) return;

  // Select only buttons with the specific 'modal-trigger' class
  const modalTriggers = document.querySelectorAll('.modal-trigger');

  function openModal(e) {
    if (e) e.preventDefault();
    modal.classList.add('active');
    body.classList.add('modal-open');
  }

  function closeModal() {
    modal.classList.remove('active');
    body.classList.remove('modal-open');
  }

  modalTriggers.forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Close on background click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Form submission prevention for demo
  const form = document.getElementById('modalForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Form submitted successfully!');
      closeModal();
    });
  }

  // --- CATALOGUE MODAL LOGIC ---
  const catModal = document.getElementById('catalogueModal');
  const catModalClose = document.getElementById('catalogueModalClose');
  const catTriggers = document.querySelectorAll('.catalogue-modal-trigger');

  if (catModal) {
    function openCatModal(e) {
      if (e) e.preventDefault();
      catModal.classList.add('active');
      body.classList.add('modal-open');
    }

    function closeCatModal() {
      catModal.classList.remove('active');
      body.classList.remove('modal-open');
    }

    catTriggers.forEach(btn => btn.addEventListener('click', openCatModal));
    if (catModalClose) catModalClose.addEventListener('click', closeCatModal);

    catModal.addEventListener('click', (e) => {
      if (e.target === catModal) closeCatModal();
    });

    const catForm = document.getElementById('catalogueForm');
    if (catForm) {
      catForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Catalogue download started!');
        closeCatModal();
      });
    }
  }
})();

// ===== Image Zoom Feature =====
(function () {
  const imgMain = document.querySelector('.gallery-main');
  const result = document.getElementById('zoomResult');
  const lens = document.getElementById('zoomLens');

  if (!imgMain || !result || !lens) return;

  function showZoom() {
    lens.style.display = 'block';
    result.style.display = 'block';
  }

  function hideZoom() {
    lens.style.display = 'none';
    result.style.display = 'none';
  }

  function handleZoom(e) {
    const activeImg = imgMain.querySelector('.gallery-img.active');
    if (!activeImg) return;

    // Set high-res background
    result.style.backgroundImage = `url("${activeImg.src}")`;

    // Calculate magnification
    const cx = result.offsetWidth / lens.offsetWidth;
    const cy = result.offsetHeight / lens.offsetHeight;
    result.style.backgroundSize = (activeImg.width * cx) + "px " + (activeImg.height * cy) + "px";

    let pos, x, y;
    pos = getCursorPos(e, activeImg);

    // Position lens
    x = pos.x - (lens.offsetWidth / 2);
    y = pos.y - (lens.offsetHeight / 2);

    // Prevent lens from going outside
    if (x > activeImg.width - lens.offsetWidth) x = activeImg.width - lens.offsetWidth;
    if (x < 0) x = 0;
    if (y > activeImg.height - lens.offsetHeight) y = activeImg.height - lens.offsetHeight;
    if (y < 0) y = 0;

    lens.style.left = x + "px";
    lens.style.top = y + "px";

    // Update result background
    result.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
  }

  function getCursorPos(e, img) {
    let a, x = 0, y = 0;
    e = e || window.event;
    a = img.getBoundingClientRect();
    x = e.pageX - a.left;
    y = e.pageY - a.top;
    x = x - window.pageXOffset;
    y = y - window.pageYOffset;
    return { x: x, y: y };
  }

  imgMain.addEventListener('mouseenter', (e) => {
    showZoom();
    handleZoom(e);
  });

  imgMain.addEventListener('mousemove', handleZoom);

  imgMain.addEventListener('mouseleave', () => {
    hideZoom();
  });
})();

// ===== Sticky Price Header Visibility =====
(function () {
  const stickyHeader = document.getElementById('stickyPriceHeader');
  const heroSection = document.getElementById('heroSection');

  if (!stickyHeader || !heroSection) return;

  function handleScroll() {
    const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > heroBottom - 100) {
      stickyHeader.classList.add('visible');
    } else {
      stickyHeader.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleScroll);
  // Initial check
  handleScroll();
})();


