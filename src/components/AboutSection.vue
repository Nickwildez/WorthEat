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
  <section id="about" class="section">
    <div class="container about-grid">
      <div class="image-frame about-image">
        <img
          src="/images/menu/menu-03.jpeg"
          alt="Pangsit Kuah Worth Eat"
          class="about-photo"
          @error="handleImageError"
        />
        <div class="placeholder-image">
          <div>
            <div>IMAGE PLACEHOLDER</div>
            <small>Foto menu Worth Eat</small>
          </div>
        </div>
      </div>
      <div class="about-copy">
        <span class="eyebrow">Tentang Kami</span>
        <h2>Jajanan yang biasa kami buat sendiri</h2>
        <p>
          {{ site.name }} adalah usaha jajanan rumahan. Kami membuat pangsit, cireng, dimsum,
          cibay, dan lumpia untuk pesanan harian.
        </p>
        <p>
          Pemesanan dilakukan lewat WhatsApp. Silakan tanya stok, harga, dan jadwal pengambilan
          sebelum memesan.
        </p>
        <div class="about-points">
          <div class="point"><span>✓</span> Bahan segar</div>
          <div class="point"><span>✓</span> Resep rumahan</div>
          <div class="point"><span>✓</span> Pesan lewat WhatsApp</div>
        </div>
        <button class="btn btn-primary" @click="scrollToSection('#menu')">Lihat Menu</button>
      </div>
    </div>
  </section>
</template>
