<script setup>
import NavBar from "./components/NavBar.vue";
import HeroSection from "./components/HeroSection.vue";
import AboutSection from "./components/AboutSection.vue";
import MenuSection from "./components/MenuSection.vue";
import GallerySection from "./components/GallerySection.vue";
import ContactSection from "./components/ContactSection.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { useScrollToSection } from "./composables/useScrollToSection";

const { scrollToSection } = useScrollToSection();

const handleOrderItem = () => {
  const orderForm = document.querySelector("#order-form");

  if (orderForm) {
    orderForm.scrollIntoView({
      behavior: "smooth",
      block: window.matchMedia("(max-width: 768px)").matches ? "center" : "start",
    });
    return;
  }

  scrollToSection("#contact");
};
</script>

<template>
  <div>
    <NavBar />
    <main>
      <HeroSection />
      <AboutSection />
      <MenuSection @order-item="handleOrderItem" />
      <GallerySection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
:deep(.navbar) {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--bg);
  border-bottom: 1px solid transparent;
  transition:
    background 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}
:deep(.navbar.scrolled) {
  background: var(--bg);
  border-color: var(--border);
  box-shadow: 0 4px 20px #e3d8cb;
}
:deep(.nav-inner) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 76px;
}
:deep(.brand) {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}
:deep(.brand-logo) {
  width: 48px;
  height: 42px;
  object-fit: contain;
  object-position: center;
  flex-shrink: 0;
}
:deep(.brand-text) {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}
:deep(.brand-text strong) {
  font-size: 1.05rem;
}
:deep(.brand-text small) {
  color: var(--muted);
  font-size: 0.76rem;
}
:deep(.nav-links) {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}
:deep(.nav-links a) {
  color: var(--text);
  font-weight: 500;
  font-size: 0.95rem;
  transition: color 0.2s;
}
:deep(.nav-links a:hover) {
  color: var(--primary);
}
:deep(.nav-cta) {
  padding: 0.7rem 1.1rem;
  margin-left: 0.25rem;
}
:deep(.menu-toggle) {
  display: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  background: var(--surface);
  border-radius: 10px;
  padding: 10px;
  cursor: pointer;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
}
:deep(.menu-toggle span) {
  display: block;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
}

/* Hero */
:deep(.hero) {
  padding: 4.5rem 0 5rem;
  background: #f5ede2;
  overflow: hidden;
}
:deep(.hero-grid) {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 3rem;
  align-items: center;
}
:deep(.hero-copy h1) {
  font-size: clamp(2.2rem, 5.5vw, 4rem);
  line-height: 1.1;
  margin: 0 0 1.25rem;
  letter-spacing: -0.02em;
}
:deep(.hero-copy h1 span) {
  color: var(--primary);
}
:deep(.hero-copy > p) {
  color: var(--muted);
  font-size: 1.05rem;
  max-width: 58ch;
  margin: 0 0 1.75rem;
}
:deep(.hero-actions) {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 2.25rem;
}
:deep(.hero-stats) {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.85rem;
}
:deep(.stat-card) {
  padding: 1rem 0.75rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  text-align: center;
}
:deep(.stat-card strong) {
  display: block;
  font-size: 1.35rem;
  color: var(--primary);
  line-height: 1.2;
}
:deep(.stat-card span) {
  font-size: 0.78rem;
  color: var(--muted);
  line-height: 1.3;
}
:deep(.hero-visual) {
  position: relative;
}
:deep(.image-frame) {
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
}
:deep(.hero-image) {
  position: relative;
  min-height: 480px;
}
:deep(.hero-photo) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
:deep(.hero-image .placeholder-image) {
  display: none;
  min-height: 480px;
}
:deep(.floating-card) {
  position: absolute;
  left: -1rem;
  bottom: 2rem;
  background: var(--surface);
  padding: 1.1rem 1.25rem;
  border-radius: 14px;
  box-shadow: 0 12px 30px #ded2c4;
  max-width: 240px;
  border: 1px solid var(--border);
}
:deep(.floating-card strong) {
  display: block;
  margin-bottom: 0.25rem;
  color: var(--accent);
}
:deep(.floating-card p) {
  margin: 0;
  font-size: 0.9rem;
  color: var(--muted);
  line-height: 1.45;
}

/* About */
:deep(.about-grid) {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 3rem;
  align-items: center;
}
:deep(.about-image) {
  position: relative;
  min-height: 420px;
}
:deep(.about-photo) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
:deep(.about-image .placeholder-image) {
  display: none;
  min-height: 420px;
}
:deep(.about-copy h2) {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  line-height: 1.2;
  margin: 0 0 1rem;
}
:deep(.about-copy p) {
  color: var(--muted);
  margin: 0 0 1rem;
}
:deep(.about-points) {
  margin: 1.5rem 0;
  display: grid;
  gap: 0.65rem;
}
:deep(.point) {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-weight: 500;
}
:deep(.point span) {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #dde8e2;
  color: var(--accent);
  display: grid;
  place-items: center;
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
}

/* Cards */
:deep(.card) {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: 0 2px 8px #e6dbcf;
}

/* Menu */
:deep(.filter-tabs) {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
  margin-bottom: 2.5rem;
}
:deep(.tab-btn) {
  padding: 0.65rem 1.25rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
:deep(.tab-btn:hover) {
  border-color: #c9b4a4;
  color: var(--text);
}
:deep(.tab-btn.active) {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
  box-shadow: 0 6px 16px #e2c3bc;
}
:deep(.menu-grid) {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
:deep(.menu-card) {
  overflow: hidden;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}
:deep(.menu-card:hover) {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}
:deep(.menu-image) {
  position: relative;
  height: 210px;
  background: #efe5d8;
}
:deep(.menu-img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
:deep(.menu-placeholder) {
  display: none;
  height: 100%;
  border: 0;
  border-bottom: 1px dashed #cdbbab;
  border-radius: 0;
  position: absolute;
  inset: 0;
}
:deep(.menu-body) {
  padding: 1.25rem;
}
:deep(.menu-top) {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}
:deep(.menu-body h3) {
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.3;
}
:deep(.price) {
  color: var(--primary);
  font-weight: 700;
  white-space: nowrap;
}
:deep(.menu-body p) {
  margin: 0 0 1rem;
  color: var(--muted);
  font-size: 0.92rem;
}
:deep(.btn-sm) {
  padding: 0.55rem 1rem;
  font-size: 0.88rem;
}

/* Gallery - Pinterest style masonry with CSS columns */
:deep(.gallery-grid) {
  display: block;
  columns: 3;
  column-gap: 1rem;
}
:deep(.gallery-item) {
  display: block;
  width: 100%;
  margin: 0 0 1rem;
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
  transition: transform 0.25s ease;
}
:deep(.gallery-item:hover) {
  transform: translateY(-3px);
}
:deep(.gallery-img) {
  width: 100%;
  height: auto;
  object-fit: cover;
  display: block;
}
:deep(.gallery-placeholder) {
  display: none;
  height: auto;
  min-height: 220px;
  width: 100%;
}

/* Contact */
:deep(.contact-grid) {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: start;
}
:deep(.contact-info h2) {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  line-height: 1.2;
  margin: 0 0 1rem;
}
:deep(.contact-info > p) {
  color: var(--muted);
  margin: 0 0 1.75rem;
}
:deep(.info-cards) {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
:deep(.info-card) {
  padding: 1rem;
  background: var(--surface-alt);
  border-radius: 14px;
  border: 1px solid #e5d5c6;
}
:deep(.info-card strong) {
  display: block;
  font-size: 0.82rem;
  color: var(--primary);
  margin-bottom: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
:deep(.info-card span) {
  font-size: 0.92rem;
  color: var(--text);
  word-break: break-word;
}
:deep(#order-form) {
  scroll-margin-top: 90px;
}
:deep(.contact-form) {
  padding: 2rem;
}
:deep(.form-back-bar) {
  position: sticky;
  top: 88px;
  z-index: 2;
  display: flex;
  justify-content: flex-end;
  margin: -0.75rem -0.75rem 1rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
:deep(.back-to-menu) {
  flex-shrink: 0;
}
:deep(.contact-form label) {
  display: block;
  margin-bottom: 1.1rem;
}
:deep(.contact-form label span) {
  display: block;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.45rem;
}
:deep(.contact-form input),
:deep(.contact-form textarea),
:deep(.contact-form select) {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #d5c6b8;
  border-radius: 12px;
  font: inherit;
  color: var(--text);
  background: var(--surface);
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}
:deep(.contact-form input:focus),
:deep(.contact-form textarea:focus),
:deep(.contact-form select:focus) {
  outline: none;
  border-color: #b98b7f;
  box-shadow: 0 0 0 4px #ead9d2;
}
:deep(.contact-form textarea) {
  resize: vertical;
  min-height: 120px;
}
:deep(.contact-form .btn) {
  width: 100%;
}
:deep(.form-error) {
  margin: 0 0 1rem;
  padding: 0.8rem 1rem;
  background: #f6e0dc;
  color: var(--primary-dark);
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
}
:deep(.form-success) {
  margin: 1rem 0 0;
  padding: 0.85rem 1rem;
  background: #dde8e2;
  color: var(--accent);
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
}
:deep(.form-grid) {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
:deep(.form-grid label) {
  margin-bottom: 0;
}
:deep(.order-summary) {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 14px;
}
:deep(.order-summary-head) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.85rem;
}
:deep(.order-summary-head h3) {
  margin: 0;
  font-size: 1.05rem;
}
:deep(.order-count) {
  font-size: 0.82rem;
  color: var(--muted);
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}
:deep(.empty-order) {
  color: var(--muted);
  font-size: 0.92rem;
  padding: 0.75rem;
  background: var(--surface);
  border-radius: 10px;
  border: 1px dashed #cdbbab;
}
:deep(.order-list) {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
:deep(.order-item) {
  padding: 0.85rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}
:deep(.order-item-info) {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.65rem;
}
:deep(.order-item-info strong) {
  font-size: 0.94rem;
}
:deep(.order-item-info span) {
  font-size: 0.82rem;
  color: var(--muted);
  white-space: nowrap;
}
:deep(.order-item-actions) {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}
:deep(.qty-control) {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  background: var(--surface);
}
:deep(.qty-btn) {
  width: 32px;
  height: 32px;
  border: 0;
  background: var(--surface);
  cursor: pointer;
  font-size: 1rem;
  color: var(--text);
}
:deep(.qty-btn:hover) {
  background: #f5ede2;
}
:deep(.qty-value) {
  width: 36px;
  text-align: center;
  font-weight: 600;
  font-size: 0.9rem;
}
:deep(.order-item-total) {
  margin-left: auto;
  font-weight: 700;
  color: var(--primary);
  font-size: 0.9rem;
}
:deep(.remove-btn) {
  width: 34px;
  height: 34px;
  display: inline-grid;
  place-items: center;
  padding: 0;
  border: 1px solid #f0c9c3;
  border-radius: 10px;
  background: #fdecea;
  color: var(--primary);
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}
:deep(.remove-btn svg) {
  width: 16px;
  height: 16px;
}
:deep(.remove-btn:hover) {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}
:deep(.remove-btn:active) {
  transform: scale(0.94);
}
:deep(.order-total) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.9rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border);
  font-size: 0.95rem;
}
:deep(.order-total strong) {
  color: var(--primary);
  font-size: 1.1rem;
}

/* Footer */
:deep(.footer) {
  background: #211b18;
  color: #efe7e2;
  padding: 3.5rem 0 0;
}
:deep(.footer-inner) {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid #3d3530;
}
:deep(.footer-brand .brand-text small) {
  color: #b8aaa1;
}
:deep(.footer-inner p) {
  color: #b8aaa1;
  max-width: 400px;
  margin: 1rem 0 0;
  font-size: 0.94rem;
}
:deep(.footer-links) {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  flex-wrap: wrap;
}
:deep(.footer-links a) {
  color: #d9cdc4;
  font-size: 0.94rem;
  transition: color 0.2s;
}
:deep(.footer-links a:hover) {
  color: #fff;
}
:deep(.footer-bottom) {
  padding: 1.25rem 0;
  font-size: 0.85rem;
  color: #9c8f87;
}

/* Responsive */
@media (max-width: 1024px) {
  :deep(.hero-grid),
  :deep(.about-grid),
  :deep(.contact-grid) {
    grid-template-columns: 1fr;
  }
  :deep(.hero-image),
  :deep(.hero-image .placeholder-image) {
    min-height: 400px;
  }
  :deep(.floating-card) {
    left: 1rem;
    bottom: 1rem;
  }
  :deep(.menu-grid) {
    grid-template-columns: repeat(2, 1fr);
  }
  :deep(.gallery-grid) {
    columns: 2;
  }
}
@media (max-width: 768px) {
  :deep(.menu-toggle) {
    display: inline-flex;
  }
  :deep(.nav-links) {
    display: none;
    position: absolute;
    top: calc(100% + 1px);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    background: var(--surface);
    padding: 1rem;
    border-bottom: 1px solid var(--border);
    box-shadow: 0 12px 30px #ded2c4;
  }
  :deep(.nav-links.open) {
    display: flex;
  }
  :deep(.nav-links a) {
    padding: 0.75rem 0.5rem;
    border-bottom: 1px solid #ece2d6;
  }
  :deep(.nav-cta) {
    margin: 0.75rem 0 0;
    width: 100%;
  }
  :deep(.hero) {
    padding: 3rem 0 4rem;
  }
  :deep(.hero-stats) {
    grid-template-columns: repeat(2, 1fr);
  }
  :deep(.hero-image),
  :deep(.hero-image .placeholder-image) {
    min-height: 320px;
  }
  :deep(.floating-card) {
    position: static;
    max-width: none;
    margin-top: 1rem;
  }
  :deep(.menu-grid),
  :deep(.info-cards),
  :deep(.form-grid) {
    grid-template-columns: 1fr;
  }
  :deep(.gallery-grid) {
    columns: 2;
    column-gap: 0.75rem;
  }
  :deep(.gallery-item) {
    margin-bottom: 0.75rem;
  }
  :deep(.footer-inner) {
    flex-direction: column;
    align-items: flex-start;
  }
  :deep(#order-form) {
    scroll-margin-top: 0;
  }
  :deep(.contact-form) {
    padding: 1.5rem;
  }
  :deep(.order-item-info) {
    flex-direction: column;
    gap: 0.15rem;
  }
  :deep(.order-item-total) {
    margin-left: 0;
  }
}
@media (max-width: 480px) {
  :deep(.hero-actions) {
    flex-direction: column;
    align-items: stretch;
  }
  :deep(.hero-actions .btn) {
    width: 100%;
  }
  :deep(.stat-card) {
    padding: 0.85rem 0.5rem;
  }
  :deep(.stat-card strong) {
    font-size: 1.15rem;
  }
}
</style>
