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

<style scoped>
/* Gallery - Pinterest style masonry with CSS columns */
.gallery-grid {
  display: block;
  columns: 3;
  column-gap: 1rem;
}
.gallery-item {
  display: block;
  width: 100%;
  margin: 0 0 1rem;
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
  transition: transform 0.25s ease;
}
.gallery-item:hover {
  transform: translateY(-3px);
}
.gallery-img {
  width: 100%;
  height: auto;
  object-fit: cover;
  display: block;
}
.gallery-placeholder {
  display: none;
  height: auto;
  min-height: 220px;
  width: 100%;
}

@media (max-width: 1024px) {
  .gallery-grid {
    columns: 2;
  }
}
@media (max-width: 768px) {
  .gallery-grid {
    columns: 2;
    column-gap: 0.75rem;
  }
  .gallery-item {
    margin-bottom: 0.75rem;
  }
}
</style>
