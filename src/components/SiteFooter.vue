<script setup>
import { site } from '../data/content'
import { useScrollToSection } from '../composables/useScrollToSection'

const { scrollToSection } = useScrollToSection()
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <div class="brand footer-brand">
          <img src="/images/logo.jpeg" :alt="`Logo ${site.name}`" class="brand-logo" />
          <span class="brand-text">
            <strong>{{ site.name }}</strong>
            <small>{{ site.category }}</small>
          </span>
        </div>
        <p>
          UMKM jajanan rumahan dengan cita rasa segar dan akrab di lidah. Pemesanan praktis langsung
          melalui WhatsApp.
        </p>
      </div>
      <div class="footer-links">
        <a href="#about" @click.prevent="scrollToSection('#about')">Tentang</a>
        <a href="#menu" @click.prevent="scrollToSection('#menu')">Menu</a>
        <a href="#gallery" @click.prevent="scrollToSection('#gallery')">Galeri</a>
        <a href="#contact" @click.prevent="scrollToSection('#contact')">Kontak</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© 2026 {{ site.name }}. All rights reserved.</span>
    </div>
  </footer>
</template>
