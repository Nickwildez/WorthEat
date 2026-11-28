<script setup>
import { galleryImages, site } from '../data/content'

const handleImageError = (event) => {
  event.target.style.display = 'none'
  const fallback = event.target.nextElementSibling
  if (fallback) fallback.style.display = 'flex'
}
</script>

<template>
  <section id="gallery" class="section section-alt">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Galeri</span>
        <h2>Jajanan & Momen {{ site.name }}</h2>
        <p>Koleksi foto jajanan dan daftar harga {{ site.name }}.</p>
      </div>
      <div class="gallery-grid">
        <div v-for="(image, index) in galleryImages" :key="image.src" class="image-frame gallery-item">
          <img
            :src="image.src"
            :alt="image.alt"
            :width="image.width"
            :height="image.height"
            class="gallery-img"
            loading="lazy"
            @error="handleImageError"
          />
          <div class="placeholder-image gallery-placeholder">
            <div>
              <div>IMAGE PLACEHOLDER</div>
              <small>Gallery {{ index + 1 }}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
