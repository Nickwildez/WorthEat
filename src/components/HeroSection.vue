<script setup>
import { site } from '../data/content'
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
        <span class="eyebrow">Jajanan Rumahan</span>
        <h1>Pangsit, cireng, dimsum. <span>Dibuat rumahan.</span></h1>
        <p>
          Pilih menu favoritmu, masukkan ke daftar pesanan, lalu kirim lewat WhatsApp.
          Kami konfirmasi ketersediaan dan totalnya sebelum pesanan diproses.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" @click="scrollToSection('#menu')">Lihat Menu</button>
          <button class="btn btn-outline" @click="scrollToSection('#contact')">Pesan Sekarang</button>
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
        <p class="hero-caption">
          <span>Dimsum Goreng Keju</span>
          <span>Rp20.000</span>
        </p>
      </div>
    </div>
  </section>
</template>
