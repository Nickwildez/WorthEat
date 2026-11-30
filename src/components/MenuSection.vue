<script setup>
import { computed, ref } from 'vue'
import { menuCategories, menuItems } from '../data/content'
import { useCart } from '../composables/useCart'

const emit = defineEmits(['order-item'])

const activeMenu = ref('Semua')
const { addItem } = useCart()

const filteredMenu = computed(() =>
  activeMenu.value === 'Semua'
    ? menuItems
    : menuItems.filter((item) => item.category === activeMenu.value),
)

const handleImageError = (event) => {
  event.target.style.display = 'none'
  const fallback = event.target.nextElementSibling
  if (fallback) fallback.style.display = 'flex'
}

const orderItem = (item) => {
  addItem(item)
  emit('order-item', item)
}
</script>

<template>
  <section id="menu" class="section section-alt">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Menu Jajanan</span>
        <h2>Pilihan Jajanan Favorit</h2>
        <p>
          Pilih menu, lalu klik "Pesan Menu Ini" untuk menambahkannya ke pesanan. Beberapa menu
          Dimsum belum memiliki deskripsi dan harga, silakan tanyakan via WhatsApp.
        </p>
      </div>

      <div class="filter-tabs" role="tablist" aria-label="Kategori menu">
        <button
          v-for="cat in menuCategories"
          :key="cat"
          class="tab-btn"
          :class="{ active: activeMenu === cat }"
          @click="activeMenu = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="menu-grid">
        <article v-for="item in filteredMenu" :key="item.id" class="card menu-card">
          <div class="menu-image">
            <img
              :src="item.image"
              :alt="item.name"
              class="menu-img"
              loading="lazy"
              @error="handleImageError"
            />
            <div class="placeholder-image menu-placeholder">
              <div>
                <div>IMAGE PLACEHOLDER</div>
                <small>{{ item.image }}</small>
              </div>
            </div>
          </div>
          <div class="menu-body">
            <div class="menu-top">
              <h3>{{ item.name }}</h3>
              <span class="price">{{ item.price }}</span>
            </div>
            <p>{{ item.desc }}</p>
            <button class="btn btn-primary btn-sm" @click="orderItem(item)">
              Pesan Menu Ini
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
  margin-bottom: 2.5rem;
}
.tab-btn {
  padding: 0.65rem 1.25rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.tab-btn:hover {
  border-color: #c9b4a4;
  color: var(--text);
}
.tab-btn.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}
.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.menu-card {
  overflow: hidden;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease;
}
.menu-card:hover {
  transform: translateY(-4px);
  border-color: var(--primary);
}
.menu-image {
  position: relative;
  height: 210px;
  background: #efe5d8;
}
.menu-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.menu-placeholder {
  display: none;
  height: 100%;
  border: 0;
  border-bottom: 1px dashed #cdbbab;
  border-radius: 0;
  position: absolute;
  inset: 0;
}
.menu-body {
  padding: 1.25rem;
}
.menu-top {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}
.menu-body h3 {
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.3;
}
.price {
  color: var(--primary);
  font-weight: 700;
  white-space: nowrap;
}
.menu-body p {
  margin: 0 0 1rem;
  color: var(--muted);
  font-size: 0.92rem;
}
.btn-sm {
  padding: 0.55rem 1rem;
  font-size: 0.88rem;
}

@media (max-width: 1024px) {
  .menu-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 768px) {
  .menu-grid {
    grid-template-columns: 1fr;
  }
}
</style>
