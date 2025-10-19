/**
 * Terminal Theme - JavaScript
 * Handles theme toggling and interactive features
 */

(function() {
  'use strict';

  // ============================================
  // Service Worker Registration (PWA Support)
  // ============================================

  if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('[PWA] Service Worker registered:', registration.scope);
        })
        .catch((error) => {
          console.log('[PWA] Service Worker registration failed:', error);
        });
    });
  }

  // ============================================
  // Theme Toggle Functionality
  // ============================================

  const THEME_STORAGE_KEY = 'terminal-theme';
  const THEME_DARK = 'dark';
  const THEME_LIGHT = 'light';

  /**
   * Get the current theme from localStorage or system preference
   */
  function getCurrentTheme() {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme) {
      return storedTheme;
    }

    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return THEME_LIGHT;
    }

    return THEME_DARK;
  }

  /**
   * Apply theme to document
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }

  /**
   * Toggle between light and dark themes
   */
  function toggleTheme() {
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
    applyTheme(newTheme);
  }

  /**
   * Initialize theme on page load
   */
  function initTheme() {
    const theme = getCurrentTheme();
    applyTheme(theme);
  }

  /**
   * Setup theme toggle button
   */
  function setupThemeToggle() {
    const toggleButton = document.getElementById('theme-toggle');
    if (toggleButton) {
      toggleButton.addEventListener('click', toggleTheme);
    }
  }

  // ============================================
  // Mobile Menu Toggle
  // ============================================

  /**
   * Setup mobile menu functionality
   */
  function setupMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
      });

      // Close menu when clicking outside
      document.addEventListener('click', function(event) {
        if (!event.target.closest('.site-nav') && !event.target.closest('.mobile-menu-toggle')) {
          navMenu.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });

      // Close menu when clicking a link
      const navLinks = navMenu.querySelectorAll('.nav-link');
      navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
          navMenu.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================

  /**
   * Setup smooth scrolling for anchor links
   */
  function setupSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function(link) {
      link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Skip if it's just "#"
        if (href === '#') {
          return;
        }

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();

          const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Update URL hash
          if (history.pushState) {
            history.pushState(null, null, href);
          }
        }
      });
    });
  }

  // ============================================
  // Table of Contents Active State
  // ============================================

  /**
   * Highlight active section in TOC based on scroll position
   */
  function setupTOCActiveState() {
    const toc = document.querySelector('.doc-toc');
    if (!toc) return;

    const tocLinks = toc.querySelectorAll('a[href^="#"]');
    if (tocLinks.length === 0) return;

    const observer = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            tocLinks.forEach(function(link) {
              link.classList.remove('active');
              if (link.getAttribute('href') === '#' + id) {
                link.classList.add('active');
              }
            });
          }
        });
      },
      {
        rootMargin: '-100px 0px -66%',
        threshold: 0
      }
    );

    // Observe all headings that are linked in the TOC
    tocLinks.forEach(function(link) {
      const id = link.getAttribute('href').substring(1);
      const heading = document.getElementById(id);
      if (heading) {
        observer.observe(heading);
      }
    });
  }

  // ============================================
  // Code Block Copy Button
  // ============================================

  /**
   * Add copy buttons to code blocks
   */
  function setupCodeCopyButtons() {
    const codeBlocks = document.querySelectorAll('pre code');

    codeBlocks.forEach(function(codeBlock) {
      const pre = codeBlock.parentElement;

      // Create wrapper if it doesn't exist
      if (!pre.parentElement.classList.contains('code-wrapper')) {
        const wrapper = document.createElement('div');
        wrapper.className = 'code-wrapper';
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);
      }

      // Create copy button
      const copyButton = document.createElement('button');
      copyButton.className = 'code-copy-button';
      copyButton.textContent = 'Copy';
      copyButton.setAttribute('aria-label', 'Copy code to clipboard');

      copyButton.addEventListener('click', function() {
        const code = codeBlock.textContent;

        navigator.clipboard.writeText(code).then(function() {
          copyButton.textContent = 'Copied!';
          copyButton.classList.add('copied');

          setTimeout(function() {
            copyButton.textContent = 'Copy';
            copyButton.classList.remove('copied');
          }, 2000);
        }).catch(function(err) {
          console.error('Failed to copy code:', err);
          copyButton.textContent = 'Error';

          setTimeout(function() {
            copyButton.textContent = 'Copy';
          }, 2000);
        });
      });

      pre.parentElement.insertBefore(copyButton, pre);
    });
  }

  // ============================================
  // Image Gallery (for product images)
  // ============================================

  /**
   * Setup image gallery for product pages
   */
  function setupImageGallery() {
    const gallery = document.querySelector('.product-gallery');
    if (!gallery) return;

    const mainImage = document.querySelector('.product-main-image');
    if (!mainImage) return;

    const galleryImages = gallery.querySelectorAll('img');

    galleryImages.forEach(function(img) {
      img.addEventListener('click', function() {
        // Update main image
        const newSrc = this.getAttribute('src');
        mainImage.setAttribute('src', newSrc);

        // Update active state
        galleryImages.forEach(function(i) {
          i.classList.remove('active');
        });
        this.classList.add('active');
      });
    });

    // Set first image as active
    if (galleryImages.length > 0) {
      galleryImages[0].classList.add('active');
    }
  }

  // ============================================
  // Form Enhancement
  // ============================================

  /**
   * Enhance forms with validation and UX improvements
   */
  function setupFormEnhancements() {
    const forms = document.querySelectorAll('form');

    forms.forEach(function(form) {
      const submitButton = form.querySelector('[type="submit"]');

      form.addEventListener('submit', function(e) {
        // Add loading state to submit button
        if (submitButton) {
          const originalText = submitButton.textContent;
          submitButton.textContent = 'Sending...';
          submitButton.disabled = true;

          // If form submission fails, restore button
          setTimeout(function() {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
          }, 5000);
        }
      });

      // Add focus classes for better UX
      const inputs = form.querySelectorAll('input, textarea');
      inputs.forEach(function(input) {
        input.addEventListener('focus', function() {
          this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
          this.parentElement.classList.remove('focused');
        });
      });
    });
  }

  // ============================================
  // Search Enhancement (if search exists)
  // ============================================

  /**
   * Setup search functionality enhancements
   */
  function setupSearchEnhancements() {
    const searchInput = document.querySelector('[type="search"]');
    if (!searchInput) return;

    // Add keyboard shortcut (Ctrl/Cmd + K)
    document.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  // ============================================
  // Terminal Cursor Animation
  // ============================================

  /**
   * Add typing effect to elements with terminal-typing class
   */
  function setupTerminalTyping() {
    const typingElements = document.querySelectorAll('.terminal-typing');

    typingElements.forEach(function(element) {
      const text = element.textContent;
      const speed = parseInt(element.getAttribute('data-typing-speed')) || 50;

      element.textContent = '';
      let i = 0;

      function typeWriter() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(typeWriter, speed);
        }
      }

      // Start typing when element is in viewport
      const observer = new IntersectionObserver(
        function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              typeWriter();
              observer.unobserve(element);
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(element);
    });
  }

  // ============================================
  // Back to Top Button
  // ============================================

  /**
   * Setup back to top button
   */
  function setupBackToTop() {
    // Check if button exists in HTML, if not create it
    let backToTopButton = document.querySelector('.back-to-top');

    if (!backToTopButton) {
      backToTopButton = document.createElement('button');
      backToTopButton.className = 'back-to-top';
      backToTopButton.innerHTML = '↑';
      backToTopButton.setAttribute('aria-label', 'Back to top');
      backToTopButton.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border: 2px solid var(--border-color);
        background-color: var(--bg-secondary);
        color: var(--fg-primary);
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
      `;
      document.body.appendChild(backToTopButton);
    }

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.visibility = 'visible';
      } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
      }
    });

    // Scroll to top on click
    backToTopButton.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ============================================
  // Initialize Everything
  // ============================================

  /**
   * Initialize all functionality when DOM is ready
   */
  function init() {
    initTheme();
    setupThemeToggle();
    setupMobileMenu();
    setupSmoothScroll();
    setupTOCActiveState();
    setupCodeCopyButtons();
    setupImageGallery();
    setupFormEnhancements();
    setupSearchEnhancements();
    setupTerminalTyping();
    setupBackToTop();

    console.log('%c> Terminal theme initialized_', 'color: #00FF00; font-family: monospace;');
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
