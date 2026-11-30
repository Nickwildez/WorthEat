<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { navItems, site } from '../data/content'
import { useScrollToSection } from '../composables/useScrollToSection'

const menuOpen = ref(false)
const scrolled = ref(false)
const { scrollToSection } = useScrollToSection()

const closeMenu = () => {
  menuOpen.value = false
}

const navigate = (href) => {
  scrollToSection(href)
  closeMenu()
}

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="navbar" :class="{ scrolled }">
    <div class="container nav-inner">
      <a href="#home" class="brand" @click.prevent="navigate('#home')">
        <img src="/images/logo.jpeg" :alt="`Logo ${site.name}`" class="brand-logo" />
        <span class="brand-text">
          <strong>{{ site.name }}</strong>
          <small>{{ site.category }}</small>
        </span>
      </a>

      <button
        class="menu-toggle"
        :aria-expanded="menuOpen"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        <span></span><span></span><span></span>
      </button>

      <nav class="nav-links" :class="{ open: menuOpen }">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          @click.prevent="navigate(item.href)"
        >
          {{ item.label }}
        </a>
        <button class="btn btn-primary nav-cta" @click="navigate('#contact')">Pesan Sekarang</button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--bg);
  border-bottom: 1px solid transparent;
  transition:
    background 0.25s ease,
    border-color 0.25s ease;
}
.navbar.scrolled {
  background: var(--bg);
  border-color: var(--border);
}
.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 76px;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}
.nav-links a {
  color: var(--text);
  font-weight: 500;
  font-size: 0.95rem;
  transition: color 0.2s;
}
.nav-links a:hover {
  color: var(--primary);
}
.nav-cta {
  padding: 0.7rem 1.1rem;
  margin-left: 0.25rem;
}
.menu-toggle {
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
.menu-toggle span {
  display: block;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
}

@media (max-width: 768px) {
  .menu-toggle {
    display: inline-flex;
  }
  .nav-links {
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
  }
  .nav-links.open {
    display: flex;
  }
  .nav-links a {
    padding: 0.75rem 0.5rem;
    border-bottom: 1px solid #ece2d6;
  }
  .nav-cta {
    margin: 0.75rem 0 0;
    width: 100%;
  }
}
</style>
