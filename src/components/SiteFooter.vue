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

<style scoped>
.footer {
  background: #211b18;
  color: #efe7e2;
  padding: 3.5rem 0 0;
}
.footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid #3d3530;
}
.footer-brand .brand-text small {
  color: #b8aaa1;
}
.footer-inner p {
  color: #b8aaa1;
  max-width: 400px;
  margin: 1rem 0 0;
  font-size: 0.94rem;
}
.footer-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  flex-wrap: wrap;
}
.footer-links a {
  color: #d9cdc4;
  font-size: 0.94rem;
  transition: color 0.2s;
}
.footer-links a:hover {
  color: #fff;
}
.footer-bottom {
  padding: 1.25rem 0;
  font-size: 0.85rem;
  color: #9c8f87;
}

@media (max-width: 768px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
