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
          Pilih menu, lalu klik "Pesan Menu Ini" untuk menambahkannya ke pesanan. Menu bertanda
          "Menu Tidak Diketahui" belum memiliki nama dan harga, silakan tanyakan via WhatsApp.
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
