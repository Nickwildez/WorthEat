<script setup>
import { computed, reactive, ref } from 'vue'
import { site } from '../data/content'
import { useCart } from '../composables/useCart'
import { useScrollToSection } from '../composables/useScrollToSection'

const {
  cartItems,
  increaseQty,
  decreaseQty,
  removeItem,
  clearCart,
  totalItems,
  totalPrice,
  formatRupiah,
} = useCart()

const { scrollToSection } = useScrollToSection()
const backToMenu = () => scrollToSection('#menu')

const form = reactive({
  name: '',
  phone: '',
  type: 'Pemesanan',
  date: '',
  time: '',
  guests: '',
  note: '',
})

const submitted = ref(false)
const errorMessage = ref('')

const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '')
const whatsappDisplay = import.meta.env.VITE_WHATSAPP_DISPLAY || '+62 856-9264-1269'

const hasOrder = computed(() => cartItems.value.length > 0)

const priceLabel = (item) =>
  item.priceNumber ? formatRupiah(item.priceNumber) : 'harga menyesuaikan konfirmasi'

const submitForm = () => {
  errorMessage.value = ''

  if (!hasOrder.value) {
    errorMessage.value = 'Pilih minimal satu menu terlebih dahulu sebelum mengirim pesanan.'
    return
  }

  if (!whatsappNumber) {
    errorMessage.value = 'Nomor WhatsApp belum dikonfigurasi. Isi VITE_WHATSAPP_NUMBER di file .env.'
    return
  }

  const orderLines = cartItems.value.map(
    (item, index) =>
      `${index + 1}. ${item.name} x${item.qty} @ ${priceLabel(item)} = ${
        item.priceNumber ? formatRupiah(item.priceNumber * item.qty) : 'menyesuaikan konfirmasi'
      }`,
  )

  const message = [
    `Halo ${site.name}, saya ingin memesan jajanan.`,
    '',
    '*Data Pelanggan*',
    `Nama: ${form.name}`,
    `No. HP/WA: ${form.phone || '-'}`,
    `Jenis: ${form.type}`,
    `Tanggal: ${form.date || '-'}`,
    `Jam: ${form.time || '-'}`,
    `Jumlah Porsi: ${form.guests || '-'}`,
    '',
    '*Detail Pesanan*',
    ...orderLines,
    '',
    `*Total Item: ${totalItems.value}*`,
    `*Total Harga: ${totalPrice.value ? formatRupiah(totalPrice.value) : 'menyesuaikan konfirmasi'}*`,
    '',
    '*Catatan Tambahan*',
    form.note || '-',
  ].join('\n')

  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
  window.open(waUrl, '_blank', 'noopener,noreferrer')

  submitted.value = true
  clearCart()
  form.name = ''
  form.phone = ''
  form.type = 'Pemesanan'
  form.date = ''
  form.time = ''
  form.guests = ''
  form.note = ''

  setTimeout(() => {
    submitted.value = false
  }, 6000)
}
</script>

<template>
  <section id="contact" class="section">
    <div class="container contact-grid">
      <div class="contact-info">
        <span class="eyebrow">Pemesanan</span>
        <h2>Kirim Pesanan ke WhatsApp</h2>
        <p>
          Pilih jajanan dari bagian Menu, lalu lengkapi data pemesanan. Saat dikirim, pesan akan
          otomatis diarahkan ke WhatsApp {{ site.name }} dengan detail pesanan dan total harga.
        </p>

        <div class="info-cards">
          <div class="info-card">
            <strong>Pemesanan</strong>
            <span>Via WhatsApp / Instagram</span>
          </div>
          <div class="info-card">
            <strong>WhatsApp</strong>
            <span>{{ whatsappDisplay }}</span>
          </div>
          <div class="info-card">
            <strong>Instagram</strong>
            <span>{{ site.instagram }}</span>
          </div>
          <div class="info-card">
            <strong>Jam Operasional</strong>
            <span>Hubungi kami via WhatsApp</span>
          </div>
        </div>
      </div>

      <form id="order-form" class="card contact-form" @submit.prevent="submitForm">
        <div class="form-back-bar">
          <button type="button" class="btn btn-outline btn-sm back-to-menu" @click="backToMenu">
            ← Kembali ke Menu
          </button>
        </div>

        <div class="order-summary">
          <div class="order-summary-head">
            <h3>Pesanan Anda</h3>
            <span class="order-count">{{ totalItems }} item</span>
          </div>

          <div v-if="!hasOrder" class="empty-order">
            Belum ada menu dipilih. Klik "Pesan Menu Ini" di bagian Menu.
          </div>

          <div v-else class="order-list">
            <div v-for="item in cartItems" :key="item.id" class="order-item">
              <div class="order-item-info">
                <strong>{{ item.name }}</strong>
                <span>{{ priceLabel(item) }} / item</span>
              </div>
              <div class="order-item-actions">
                <div class="qty-control">
                  <button type="button" class="qty-btn" @click="decreaseQty(item.id)" aria-label="Kurangi">−</button>
                  <span class="qty-value">{{ item.qty }}</span>
                  <button type="button" class="qty-btn" @click="increaseQty(item.id)" aria-label="Tambah">+</button>
                </div>
                <span class="order-item-total">
                  {{ item.priceNumber ? formatRupiah(item.priceNumber * item.qty) : '-' }}
                </span>
                <button
                  type="button"
                  class="remove-btn"
                  :aria-label="`Hapus ${item.name} dari pesanan`"
                  title="Hapus dari pesanan"
                  @click="removeItem(item.id)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v5" />
                    <path d="M14 11v5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div class="order-total">
            <span>Total Harga</span>
            <strong>{{ totalPrice ? formatRupiah(totalPrice) : '-' }}</strong>
          </div>
        </div>

        <div class="form-grid">
          <label>
            <span>Nama</span>
            <input v-model="form.name" type="text" required placeholder="Nama Anda" />
          </label>
          <label>
            <span>No. HP / WhatsApp</span>
            <input v-model="form.phone" type="tel" required placeholder="08xxxxxxxxxx" />
          </label>
        </div>

        <div class="form-grid">
          <label>
            <span>Jenis Kebutuhan</span>
            <select v-model="form.type">
              <option>Pemesanan</option>
              <option>Takeaway</option>
              <option>Delivery</option>
              <option>Pesanan Rombongan</option>
            </select>
          </label>
          <label>
            <span>Jumlah Porsi</span>
            <input v-model="form.guests" type="number" min="1" placeholder="Contoh: 4" />
          </label>
        </div>

        <div class="form-grid">
          <label>
            <span>Tanggal</span>
            <input v-model="form.date" type="date" />
          </label>
          <label>
            <span>Jam</span>
            <input v-model="form.time" type="time" />
          </label>
        </div>

        <label>
          <span>Catatan Tambahan</span>
          <textarea
            v-model="form.note"
            rows="4"
            placeholder="Contoh: tanpa chili oil, pedas sedang, saus terpisah, dll."
          ></textarea>
        </label>

        <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>

        <button type="submit" class="btn btn-primary">Kirim ke WhatsApp</button>

        <p v-if="submitted" class="form-success" role="status">
          WhatsApp dibuka dengan detail pesanan Anda. Silakan kirim pesan tersebut di WhatsApp.
        </p>
      </form>
    </div>
  </section>
</template>
