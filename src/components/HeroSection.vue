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

<style scoped>
.hero {
  padding: 4.5rem 0 5rem;
  background: var(--hero-bg);
  color: var(--hero-text);
  overflow: hidden;
}
.hero .eyebrow {
  color: var(--hero-accent);
}
.hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 3rem;
  align-items: center;
}
.hero-copy h1 {
  font-size: clamp(2.2rem, 5.5vw, 4rem);
  line-height: 1.1;
  margin: 0 0 1.25rem;
  letter-spacing: -0.02em;
}
.hero-copy h1 span {
  color: var(--hero-accent);
}
.hero-copy > p {
  color: var(--hero-muted);
  font-size: 1.05rem;
  max-width: 58ch;
  margin: 0 0 1.75rem;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 2.25rem;
}
.hero-actions .btn-primary {
  background: var(--hero-text);
  color: var(--hero-bg);
}
.hero-actions .btn-primary:hover {
  background: #f3e3dc;
}
.hero-actions .btn-outline {
  background: transparent;
  border-color: rgb(255 248 243 / 0.65);
  color: var(--hero-text);
}
.hero-actions .btn-outline:hover {
  border-color: var(--hero-text);
  background: rgb(255 248 243 / 0.1);
}
.hero-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.85rem;
}
.stat-card {
  padding: 1rem 0.75rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  text-align: center;
}
.stat-card strong {
  display: block;
  font-size: 1.35rem;
  color: var(--primary);
  line-height: 1.2;
}
.stat-card span {
  font-size: 0.78rem;
  color: var(--muted);
  line-height: 1.3;
}
.hero-visual {
  position: relative;
}
.hero-image {
  position: relative;
  min-height: 480px;
}
.hero-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-image .placeholder-image {
  display: none;
  min-height: 480px;
}
.floating-card {
  position: absolute;
  left: -1rem;
  bottom: 2rem;
  background: var(--surface);
  padding: 1.1rem 1.25rem;
  border-radius: 14px;
  max-width: 240px;
  border: 1px solid var(--border);
}
.floating-card strong {
  display: block;
  margin-bottom: 0.25rem;
  color: var(--accent);
}
.floating-card p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--muted);
  line-height: 1.45;
}

@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
  .hero-image,
  .hero-image .placeholder-image {
    min-height: 400px;
  }
  .floating-card {
    left: 1rem;
    bottom: 1rem;
  }
}
@media (max-width: 768px) {
  .hero {
    padding: 3rem 0 4rem;
  }
  .hero-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  .hero-image,
  .hero-image .placeholder-image {
    min-height: 320px;
  }
  .floating-card {
    position: static;
    max-width: none;
    margin-top: 1rem;
  }
}
@media (max-width: 480px) {
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .hero-actions .btn {
    width: 100%;
  }
  .stat-card {
    padding: 0.85rem 0.5rem;
  }
  .stat-card strong {
    font-size: 1.15rem;
  }
}
</style>
