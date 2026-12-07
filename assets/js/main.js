/**
 * AI & Computer Vision Researcher Portfolio - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initLanguageToggle();
  initThemeToggle();
  initHeaderScroll();
  initScrollSpy();
  initMobileMenu();
  initProjectFilter();
  initProjectModal();
  initEmailCopy();
});

/* --------------------------------------------------------------------------
   0. Language Toggle (Korean / English)
   -------------------------------------------------------------------------- */
function initLanguageToggle() {
  const langToggleBtn = document.getElementById('lang-toggle-btn');
  const savedLang = localStorage.getItem('lang-preference') || 'ko';
  
  setLanguage(savedLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const currentLang = document.documentElement.getAttribute('lang') || 'ko';
      const newLang = currentLang === 'ko' ? 'en' : 'ko';
      setLanguage(newLang);
    });
  }

  function setLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('lang-preference', lang);

    if (langToggleBtn) {
      langToggleBtn.setAttribute('title', lang === 'ko' ? '한국어 / English' : 'English / Korean');
      langToggleBtn.setAttribute('aria-label', lang === 'ko' ? '영문 버전으로 전환' : 'Switch to Korean');
    }

    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('title', lang === 'ko' ? '테마 변경' : 'Toggle Dark/Light Mode');
    }

    // Refresh modal if open
    const modalOverlay = document.getElementById('project-modal');
    if (modalOverlay && modalOverlay.classList.contains('active') && window.currentModalProject) {
      if (typeof window.populateModalWithCurrentLang === 'function') {
        window.populateModalWithCurrentLang();
      }
    }
  }
}

/* --------------------------------------------------------------------------
   1. Theme Toggle (Dark / Light Mode)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  
  // Clean up legacy key
  if (localStorage.getItem('portfolio-theme')) {
    localStorage.removeItem('portfolio-theme');
  }

  // Dark is the absolute default
  const savedTheme = localStorage.getItem('theme-preference') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme-preference', theme);
    
    if (themeIcon) {
      if (theme === 'light') {
        themeIcon.className = 'fa-solid fa-sun';
      } else {
        themeIcon.className = 'fa-solid fa-moon';
      }
    }
  }
}

/* --------------------------------------------------------------------------
   2. Header Scroll Effect
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   3. ScrollSpy & Smooth Scrolling
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 150;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Mobile Menu Navigation
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!mobileToggle || !navMenu) return;

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-open');
    const icon = mobileToggle.querySelector('i');
    if (icon) {
      if (navMenu.classList.contains('mobile-open')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    }
  });

  // Close menu when link clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('mobile-open');
      const icon = mobileToggle.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
    });
  });
}

/* --------------------------------------------------------------------------
   5. Projects Category Filter
   -------------------------------------------------------------------------- */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = (btn.getAttribute('data-filter') || 'all').toLowerCase();

      projectCards.forEach(card => {
        const cardCategory = (card.getAttribute('data-category') || '').toLowerCase();
        if (filterValue === 'all' || cardCategory.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Project Modal Popup
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modalOverlay = document.getElementById('project-modal');
  const detailBtns = document.querySelectorAll('.project-detail-btn');

  if (!modalOverlay) return;

  function ensureModalDOM() {
    if (modalOverlay.querySelector('.modal-content')) return;
    modalOverlay.innerHTML = `
      <div class="modal-content">
        <button id="modal-close-btn" class="modal-close-btn" aria-label="Close modal">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="modal-header">
          <span id="modal-badge" class="badge modal-badge"></span>
          <h3 id="modal-title" class="modal-title"></h3>
          <p id="modal-subtitle" class="modal-subtitle"></p>
        </div>
        <div class="modal-section">
          <h4 class="modal-section-title">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <span class="lang-ko">문제 정의 & 배경 (Problem)</span>
            <span class="lang-en">Problem Definition & Background</span>
          </h4>
          <p id="modal-problem" class="modal-text"></p>
        </div>
        <div class="modal-section">
          <h4 class="modal-section-title">
            <i class="fa-solid fa-lightbulb"></i>
            <span class="lang-ko">해결 방안 & 핵심 구현 (Solution)</span>
            <span class="lang-en">Methodology & Key Solutions</span>
          </h4>
          <p id="modal-solution" class="modal-text"></p>
        </div>
        <div class="modal-section">
          <h4 class="modal-section-title">
            <i class="fa-solid fa-diagram-project"></i>
            <span class="lang-ko">시스템 아키텍처 (Architecture Flow)</span>
            <span class="lang-en">System Architecture Flow</span>
          </h4>
          <div id="modal-architecture" class="architecture-diagram-box"></div>
        </div>
        <div id="modal-figure-section" class="modal-section" style="display: none;">
          <h4 class="modal-section-title">
            <i class="fa-solid fa-image"></i>
            <span class="lang-ko">핵심 시각 연구 자료 (Key Visual / Teaser)</span>
            <span class="lang-en">Key Visual & Research Figure</span>
          </h4>
          <div class="modal-image-container">
            <img id="modal-image" src="" alt="Project Visual Teaser" class="modal-teaser-img">
            <p id="modal-image-caption" class="modal-image-caption"></p>
          </div>
        </div>
        <div class="modal-section">
          <h4 class="modal-section-title">
            <i class="fa-solid fa-chart-line"></i>
            <span class="lang-ko">주요 정량적 성과 & 연구 결과 (Results)</span>
            <span class="lang-en">Key Quantitative Results & Impact</span>
          </h4>
          <ul id="modal-results" class="modal-results-list"></ul>
        </div>
        <div id="modal-links-row" style="margin-top: 2rem; display: flex; gap: 1rem; flex-wrap: wrap;">
          <a id="modal-paper-link" href="https://arxiv.org/abs/2607.09193" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="display: none;">
            <i class="fa-solid fa-file-lines"></i>
            <span class="lang-ko">논문 보기 (arXiv)</span>
            <span class="lang-en">View Paper (arXiv)</span>
          </a>
          <a id="modal-github-link" href="https://github.com/ByungWanLim/YeTI" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="display: none;">
            <i class="fa-brands fa-github"></i>
            <span class="lang-ko">GitHub 저장소 보기</span>
            <span class="lang-en">View GitHub Repository</span>
          </a>
        </div>
      </div>
    `;
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
  }

  window.currentModalProject = null;
  window.populateModalWithCurrentLang = function() {
    if (window.currentModalProject) {
      populateModal(window.currentModalProject);
    }
  };

  // Helper: open modal from any card trigger
  function openModalFromCard(card) {
    if (!card) return;
    const dataScript = card.querySelector('.project-data-json');
    if (!dataScript) return;
    try {
      const project = JSON.parse(dataScript.textContent);
      window.currentModalProject = project;
      ensureModalDOM();
      populateModal(project);
      modalOverlay.setAttribute('aria-hidden', 'false');
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    } catch (err) {
      console.error('Failed to parse project data:', err);
    }
  }

  detailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      openModalFromCard(btn.closest('.project-card'));
    });
  });

  // Teaser wrapper (image + magnifier) — click anywhere to open modal
  document.querySelectorAll('.project-teaser-click').forEach(wrapper => {
    wrapper.style.cursor = 'pointer';
    wrapper.addEventListener('click', (e) => {
      e.stopPropagation();
      openModalFromCard(wrapper.closest('.project-card'));
    });
    wrapper.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModalFromCard(wrapper.closest('.project-card'));
      }
    });
  });

  function closeModal() {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    window.currentModalProject = null;
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  function populateModal(p) {
    const isEn = document.documentElement.getAttribute('lang') === 'en';

    document.getElementById('modal-badge').textContent = (isEn && p.badge_en) ? p.badge_en : (p.badge || p.category);
    document.getElementById('modal-title').textContent = (isEn && p.title_en) ? p.title_en : p.title;
    
    const subtitle = (isEn && p.subtitle_en) ? p.subtitle_en : p.subtitle;
    document.getElementById('modal-subtitle').textContent = `${subtitle} (${p.period})`;

    const problemText = (isEn && p.details.problem_en) ? p.details.problem_en : p.details.problem;
    document.getElementById('modal-problem').innerHTML = problemText;

    const solutionText = (isEn && p.details.solution_en) ? p.details.solution_en : p.details.solution;
    document.getElementById('modal-solution').innerHTML = solutionText;

    const archText = (isEn && p.details.architecture_en) ? p.details.architecture_en : p.details.architecture;
    document.getElementById('modal-architecture').textContent = archText;
    
    // Visual Teaser Figure
    const figureSection = document.getElementById('modal-figure-section');
    const modalImg = document.getElementById('modal-image');
    const modalCaption = document.getElementById('modal-image-caption');
    if (figureSection && modalImg && modalCaption) {
      if (p.teaser_image) {
        modalImg.src = p.teaser_image;
        modalImg.alt = (isEn && p.title_en) ? p.title_en : p.title;
        modalCaption.textContent = (isEn && p.teaser_caption_en) ? p.teaser_caption_en : (p.teaser_caption || '');
        figureSection.style.display = 'block';
      } else {
        figureSection.style.display = 'none';
      }
    }

    // Results list
    const resultsContainer = document.getElementById('modal-results');
    resultsContainer.innerHTML = '';
    const resultsList = (isEn && p.details.results_en) ? p.details.results_en : p.details.results;
    if (resultsList && resultsList.length) {
      resultsList.forEach(res => {
        const li = document.createElement('li');
        li.textContent = res;
        resultsContainer.appendChild(li);
      });
    }

    // Modal Links
    const paperLink = document.getElementById('modal-paper-link');
    if (paperLink) {
      if (p.links && p.links.paper && p.links.paper !== '#' && p.links.paper !== '') {
        paperLink.href = p.links.paper;
        paperLink.style.display = 'inline-flex';
      } else {
        paperLink.style.display = 'none';
      }
    }

    const githubLink = document.getElementById('modal-github-link');
    if (githubLink) {
      if (p.id === 'yeti' && p.links && p.links.github && p.links.github !== '#' && p.links.github !== '') {
        githubLink.href = p.links.github;
        githubLink.style.display = 'inline-flex';
      } else {
        githubLink.style.display = 'none';
      }
    }
  }
}

/* --------------------------------------------------------------------------
   7. Email Copy & Toast Notification
   -------------------------------------------------------------------------- */
function initEmailCopy() {
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast-notification');

  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const email = copyBtn.getAttribute('data-email') || 'pook0612@gmail.com';
    const isEn = document.documentElement.getAttribute('lang') === 'en';
    const successMsg = isEn 
      ? `Email address copied to clipboard! (${email})` 
      : `이메일 주소가 클립보드에 복사되었습니다! (${email})`;
    
    navigator.clipboard.writeText(email).then(() => {
      showToast(successMsg);
    }).catch(err => {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = email;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      showToast(successMsg);
    });
  });

  function showToast(msg) {
    if (!toast) return;
    if (!toast.querySelector('.toast-text')) {
      toast.innerHTML = '<i class="fa-solid fa-circle-check"></i><span class="toast-text"></span>';
    }
    const toastText = toast.querySelector('.toast-text');
    if (toastText) toastText.textContent = msg;
    
    toast.setAttribute('aria-hidden', 'false');
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 3000);
  }
}
