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
        <h2>Rasa Rumahan dalam Setiap Jajanan</h2>
        <p>
          {{ site.name }} adalah UMKM jajanan rumahan yang menghadirkan camilan dan makanan ringan
          dengan cita rasa yang akrab di lidah. Kami percaya makanan enak tidak perlu rumit, cukup
          dibuat dengan bahan yang segar dan perhatian yang tulus.
        </p>
        <p>
          Mulai dari pangsit kuah, cireng, dimsum, sampai cibay dan lumpia, setiap pesanan kami siapkan
          dengan higienis dan dikirim langsung kepada Anda melalui WhatsApp.
        </p>
        <div class="about-points">
          <div class="point"><span>✓</span> Bahan segar dan higienis</div>
          <div class="point"><span>✓</span> Rasa rumahan yang akrab</div>
          <div class="point"><span>✓</span> Pemesanan praktis via WhatsApp</div>
        </div>
        <button class="btn btn-primary" @click="scrollToSection('#menu')">Lihat Menu</button>
      </div>
    </div>
  </section>
</template>
