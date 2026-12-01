<script setup>
import { computed, reactive, ref } from 'vue'
import { menuCategories, menuItems } from '../data/content'
import { useCart } from '../composables/useCart'

const emit = defineEmits(['order-item'])

const activeMenu = ref('Semua')
const { addItem } = useCart()

const variantQty = reactive({})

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

const variantKey = (item, variant) => `${item.id}::${variant.id}`

const getVariantQty = (item, variant) => variantQty[variantKey(item, variant)] || 0

const changeVariantQty = (item, variant, diff) => {
  const key = variantKey(item, variant)
  const next = Math.max(0, (variantQty[key] || 0) + diff)
  if (next === 0) {
    delete variantQty[key]
    return
  }
  variantQty[key] = next
}

const selectedVariantQty = (item) =>
  item.variants.reduce((sum, variant) => sum + getVariantQty(item, variant), 0)

const orderVariants = (item) => {
  item.variants.forEach((variant) => {
    const qty = getVariantQty(item, variant)
    if (qty > 0) addItem(item, variant, qty)
    delete variantQty[variantKey(item, variant)]
  })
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
          Pilih menu, lalu klik "Pesan Menu Ini" untuk menambahkannya ke pesanan. Khusus Dimsum
          Original dan Dimsum Mentai, tentukan jumlah pada tiap ukuran yang diinginkan.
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
            <template v-if="item.image">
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
            </template>
            <div v-else class="placeholder-image menu-placeholder menu-placeholder-empty">
              <div>
                <div>FOTO MENYUSUL</div>
                <small>{{ item.name }}</small>
              </div>
            </div>
          </div>
          <div class="menu-body">
            <div class="menu-top">
              <h3>{{ item.name }}</h3>
              <span class="price">{{ item.price }}</span>
            </div>
            <p>{{ item.desc }}</p>

            <div v-if="item.variants" class="variant-list">
              <div v-for="variant in item.variants" :key="variant.id" class="variant-row">
                <span class="variant-label">{{ variant.label }}</span>
                <span class="variant-price">{{ variant.price }}</span>
                <div class="qty-control">
                  <button
                    type="button"
                    class="qty-btn"
                    aria-label="Kurangi"
                    @click="changeVariantQty(item, variant, -1)"
                  >
                    −
                  </button>
                  <span class="qty-value">{{ getVariantQty(item, variant) }}</span>
                  <button
                    type="button"
                    class="qty-btn"
                    aria-label="Tambah"
                    @click="changeVariantQty(item, variant, 1)"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <button
              v-if="item.variants"
              class="btn btn-primary btn-sm"
              :disabled="selectedVariantQty(item) === 0"
              @click="orderVariants(item)"
            >
              Tambah ke Pesanan
              <template v-if="selectedVariantQty(item)">({{ selectedVariantQty(item) }})</template>
            </button>
            <button v-else class="btn btn-primary btn-sm" @click="orderItem(item)">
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
.menu-placeholder-empty {
  display: flex;
}
.variant-list {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  margin-bottom: 1rem;
}
.variant-row {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.9rem;
}
.variant-label {
  font-weight: 600;
  color: var(--text);
}
.variant-price {
  color: var(--muted);
  white-space: nowrap;
}
.qty-control {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  background: var(--surface);
}
.qty-btn {
  width: 30px;
  height: 30px;
  border: 0;
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  font-size: 1rem;
  line-height: 1;
}
.qty-btn:hover {
  background: #f5ede2;
}
.qty-value {
  width: 32px;
  text-align: center;
  font-weight: 600;
  font-size: 0.9rem;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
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
