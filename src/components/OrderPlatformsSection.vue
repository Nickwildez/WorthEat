<script setup>
import { site } from '../data/content'
import { useScrollToSection } from '../composables/useScrollToSection'

const { scrollToSection } = useScrollToSection()

// Isi link GoFood / ShopeeFood di sini saat sudah tersedia.
// Contoh: 'https://gofood.link/...'
const gofoodUrl = ''
const shopeefoodUrl = ''

const platforms = [
  {
    name: 'GoFood',
    description: 'Pesan menu Worth Eat lewat aplikasi Gojek.',
    url: gofoodUrl,
    logo: '/images/logo/Gofood.png',
    logoAlt: 'Logo GoFood',
    accent: '#ee2737',
  },
  {
    name: 'ShopeeFood',
    description: 'Pesan menu Worth Eat lewat aplikasi Shopee.',
    url: shopeefoodUrl,
    logo: '/images/logo/ShoopeFood.png',
    logoAlt: 'Logo ShopeeFood',
    accent: '#ee4d2d',
  },
]
</script>

<template>
  <section id="order-online" class="section">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Order Online</span>
        <h2>Pesan Lewat GoFood &amp; ShopeeFood</h2>
        <p>
          Selain pesan langsung via WhatsApp, menu {{ site.name }} juga bisa kamu pesan melalui
          GoFood dan ShopeeFood. Pilih platform favoritmu untuk pemesanan yang lebih praktis.
        </p>
      </div>

      <div class="platform-grid">
        <div v-for="platform in platforms" :key="platform.name" class="card platform-card">
          <div class="platform-top">
            <div class="platform-logo-wrap">
              <img
                :src="platform.logo"
                :alt="platform.logoAlt"
                class="platform-logo"
                loading="lazy"
                width="64"
                height="64"
              />
            </div>

            <div class="platform-heading">
              <span class="platform-label">Tersedia di</span>
              <h3>{{ platform.name }}</h3>
            </div>
          </div>

          <p class="platform-desc">{{ platform.description }}</p>

          <div class="platform-actions">
            <a
              v-if="platform.url"
              :href="platform.url"
              class="btn btn-platform"
              :style="{ '--platform-accent': platform.accent }"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka di {{ platform.name }}
              <span class="btn-arrow" aria-hidden="true">↗</span>
            </a>
            <button
              v-else
              type="button"
              class="btn btn-platform is-disabled"
              :style="{ '--platform-accent': platform.accent }"
              disabled
              aria-disabled="true"
              title="Link belum tersedia"
            >
              Segera hadir
            </button>
            <span v-if="!platform.url" class="platform-note">Link akan segera ditambahkan</span>
          </div>
        </div>
      </div>

      <p class="platform-footnote">
        Atau pesan langsung lewat
        <button type="button" class="inline-link" @click="scrollToSection('#contact')">WhatsApp</button>.
      </p>
    </div>
  </section>
</template>

<style scoped>
.platform-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  max-width: 920px;
  margin: 0 auto;
}

.platform-card {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  /* no box-shadow */
}

.platform-top {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.platform-logo-wrap {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.platform-logo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.platform-label {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 0.2rem;
}

.platform-heading h3 {
  margin: 0;
  font-size: 1.5rem;
  line-height: 1.2;
  color: var(--text);
}

.platform-desc {
  margin: 0;
  color: var(--muted);
  line-height: 1.6;
}

.platform-actions {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.btn-platform {
  background: var(--platform-accent, var(--primary));
  color: #fff;
  border-color: var(--platform-accent, var(--primary));
  min-width: 170px;
}

.btn-platform:hover:not(:disabled) {
  filter: brightness(0.92);
  transform: translateY(-2px);
}

.btn-platform.is-disabled,
.btn-platform:disabled {
  background: #efe7dc;
  color: #7a7067;
  border-color: #d8cdc0;
  cursor: not-allowed;
  transform: none;
}

.btn-arrow {
  font-size: 1rem;
  line-height: 1;
}

.platform-note {
  font-size: 0.85rem;
  color: var(--muted);
}

.platform-footnote {
  margin: 1.5rem 0 0;
  text-align: center;
  color: var(--muted);
  font-size: 0.95rem;
}

.inline-link {
  background: none;
  border: 0;
  padding: 0;
  color: var(--primary);
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.inline-link:hover {
  color: var(--primary-dark);
}

@media (max-width: 768px) {
  .platform-grid {
    grid-template-columns: 1fr;
  }
  .platform-card {
    padding: 1.25rem;
  }
  .btn-platform {
    width: 100%;
  }
  .platform-actions {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
