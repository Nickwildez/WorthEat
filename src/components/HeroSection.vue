<script setup>
import { site, stats } from '../data/content'
import { useScrollToSection } from '../composables/useScrollToSection'

const { scrollToSection } = useScrollToSection()
const handleImageError = (event) => {
  event.target.style.display = 'none'
  const fallback = event.target.nextElementSibling
  if (fallback) fallback.style.display = 'flex'
}
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">UMKM Jajanan Rumahan</span>
        <h1>Jajanan Enak dengan <span>Cita Rasa Rumahan</span></h1>
        <p>
          {{ site.name }} menghadirkan pilihan jajanan favorit yang dibuat segar dan higienis.
          Dari pangsit kuah hingga cireng renyah, semua siap menemani hari Anda.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" @click="scrollToSection('#menu')">Lihat Menu</button>
          <button class="btn btn-outline" @click="scrollToSection('#contact')">Pesan Sekarang</button>
        </div>
        <div class="hero-stats">
          <div v-for="stat in stats" :key="stat.label" class="stat-card">
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="image-frame hero-image">
          <img
            src="/images/menu/menu-01.jpeg"
            alt="Dimsum Goreng Keju Worth Eat"
            class="hero-photo"
            @error="handleImageError"
          />
          <div class="placeholder-image">
            <div>
              <div>IMAGE PLACEHOLDER</div>
              <small>Foto menu Worth Eat</small>
            </div>
          </div>
        </div>
        <div class="floating-card">
          <strong>{{ site.tagline }}</strong>
          <p>Jajanan rumahan yang segar, renyah, dan dibuat dengan telaten.</p>
        </div>
      </div>
    </div>
  </section>
</template>
