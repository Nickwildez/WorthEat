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
