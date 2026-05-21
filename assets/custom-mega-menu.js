/**
 * Custom Mega Menu - JavaScript
 * Version: 1.2.1
 */

if (!customElements.get('custom-mega-menu')) {
  class CustomMegaMenu extends HTMLElement {
    constructor() {
      super();
      this.trigger = this.dataset.trigger || 'hover';
      this.mobileStyle = this.dataset.mobileStyle || 'drawer-left';
      this.header = this.querySelector('.cmm__header');
      this.menuItems = this.querySelectorAll('.cmm__menu-item--has-dropdown');
      this.backdrop = this.querySelector('.cmm__backdrop');
      this.mobileToggle = this.querySelector('.cmm__mobile-toggle');
      this.mobileDrawer = this.querySelector('.cmm__mobile-drawer');
      this.mobileClose = this.querySelector('.cmm__mobile-close');
      this.mobileToggleSubs = this.querySelectorAll('.cmm__mobile-toggle-sub');
    }

    connectedCallback() {
      this.initDesktopMenu();
      this.initMobileMenu();
      this.initSticky();
    }

    initDesktopMenu() {
      this.menuItems.forEach((item) => {
        if (this.trigger === 'hover') {
          let timeout;
          item.addEventListener('mouseenter', () => {
            clearTimeout(timeout);
            this.closeAllDropdowns();
            this.openDropdown(item);
          });
          item.addEventListener('mouseleave', () => {
            timeout = setTimeout(() => {
              this.closeDropdown(item);
            }, 150);
          });
        } else {
          const link = item.querySelector('.cmm__menu-link');
          link.addEventListener('click', (e) => {
            if (item.classList.contains('cmm__menu-item--has-dropdown')) {
              e.preventDefault();
              if (item.classList.contains('is-active')) {
                this.closeDropdown(item);
              } else {
                this.closeAllDropdowns();
                this.openDropdown(item);
              }
            }
          });
        }
      });

      // Close on backdrop click
      if (this.backdrop) {
        this.backdrop.addEventListener('click', () => {
          this.closeAllDropdowns();
        });
      }

      // Close on Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.closeAllDropdowns();
          this.closeMobileMenu();
        }
      });
    }

    openDropdown(item) {
      item.classList.add('is-active');
      const link = item.querySelector('.cmm__menu-link');
      if (link) link.setAttribute('aria-expanded', 'true');
      if (this.backdrop) this.backdrop.classList.add('is-active');
    }

    closeDropdown(item) {
      item.classList.remove('is-active');
      const link = item.querySelector('.cmm__menu-link');
      if (link) link.setAttribute('aria-expanded', 'false');
      if (this.backdrop) this.backdrop.classList.remove('is-active');
    }

    closeAllDropdowns() {
      this.menuItems.forEach((item) => this.closeDropdown(item));
    }

    initMobileMenu() {
      if (this.mobileToggle) {
        this.mobileToggle.addEventListener('click', () => {
          this.openMobileMenu();
        });
      }

      if (this.mobileClose) {
        this.mobileClose.addEventListener('click', () => {
          this.closeMobileMenu();
        });
      }

      this.mobileToggleSubs.forEach((btn) => {
        btn.addEventListener('click', () => {
          const parent = btn.closest('.cmm__mobile-item--has-children');
          if (parent) {
            parent.classList.toggle('is-open');
            btn.setAttribute('aria-expanded', parent.classList.contains('is-open'));
          }
        });
      });

      // Close mobile on backdrop
      if (this.backdrop) {
        this.backdrop.addEventListener('click', () => {
          this.closeMobileMenu();
        });
      }
    }

    openMobileMenu() {
      if (this.mobileDrawer) {
        this.mobileDrawer.setAttribute('aria-hidden', 'false');
        if (this.mobileToggle) this.mobileToggle.setAttribute('aria-expanded', 'true');
        if (this.backdrop) this.backdrop.classList.add('is-active');
        document.body.style.overflow = 'hidden';
      }
    }

    closeMobileMenu() {
      if (this.mobileDrawer) {
        this.mobileDrawer.setAttribute('aria-hidden', 'true');
        if (this.mobileToggle) this.mobileToggle.setAttribute('aria-expanded', 'false');
        if (this.backdrop) this.backdrop.classList.remove('is-active');
        document.body.style.overflow = '';
      }
    }

    initSticky() {
      if (!this.classList.contains('cmm--sticky')) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            this.classList.add('cmm--is-sticky');
          } else {
            this.classList.remove('cmm--is-sticky');
          }
        },
        { threshold: 0, rootMargin: '-1px 0px 0px 0px' }
      );

      // Create sentinel element
      const sentinel = document.createElement('div');
      sentinel.style.height = '1px';
      sentinel.style.position = 'absolute';
      sentinel.style.top = '0';
      sentinel.style.left = '0';
      sentinel.style.right = '0';
      sentinel.style.pointerEvents = 'none';
      this.style.position = 'relative';
      this.prepend(sentinel);
      observer.observe(sentinel);
    }
  }

  customElements.define('custom-mega-menu', CustomMegaMenu);
}
