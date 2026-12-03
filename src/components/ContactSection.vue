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
  note: '',
})

const submitted = ref(false)
const errorMessage = ref('')

const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '')
const whatsappDisplay = import.meta.env.VITE_WHATSAPP_DISPLAY || '+62 853-5373-8170'

const hasOrder = computed(() => cartItems.value.length > 0)

const priceLabel = (item) =>
  item.priceNumber ? formatRupiah(item.priceNumber) : 'harga menyesuaikan konfirmasi'

const itemLabel = (item) => (item.variantLabel ? `${item.name} (${item.variantLabel})` : item.name)

const formatOrderDateTime = (date = new Date()) => {
  const datePart = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date)

  const timePart = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: 'Asia/Jakarta',
  })
    .format(date)
    .replace('.', ':')

  return `${datePart}, ${timePart} WIB`
}

const handlePhoneInput = (event) => {
  const input = event.target
  let value = input.value.replace(/[^\d\s.-]/g, '').replace(/^[\s.-]+/, '')
  const digits = value.replace(/\D/g, '')

  if (!(digits === '' || digits === '0' || digits.startsWith('08'))) {
    input.value = form.phone
    return
  }

  let limited = value
  if (digits.length > 13) {
    let count = 0
    limited = ''
    for (const char of value) {
      if (/\d/.test(char)) {
        if (count === 13) break
        count += 1
      }
      limited += char
    }
  }

  form.phone = limited
  input.value = limited
}

const isValidPhone = (value) => {
  const digits = value.replace(/\D/g, '')
  if (!digits) return true
  return /^08\d{8,11}$/.test(digits)
}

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

  if (!isValidPhone(form.phone)) {
    errorMessage.value =
      'Format nomor tidak valid. Gunakan nomor Indonesia 08xxxxxxxxxx (10–13 digit).'
    return
  }

  const phoneDisplay = form.phone.replace(/^[\s.-]+|[\s.-]+$/g, '') || '-'

  const orderLines = cartItems.value.map(
    (item, index) =>
      `${index + 1}. ${itemLabel(item)} x${item.qty} @ ${priceLabel(item)} = ${
        item.priceNumber ? formatRupiah(item.priceNumber * item.qty) : 'menyesuaikan konfirmasi'
      }`,
  )

  const message = [
    `Halo ${site.name}, saya ingin memesan jajanan.`,
    '',
    '*Data Pelanggan*',
    `Nama: ${form.name}`,
    `No. HP/WA: ${phoneDisplay}`,
    `Tanggal & Jam Pesan: ${formatOrderDateTime()}`,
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
            <span>
              <a :href="site.instagramUrl" target="_blank" rel="noopener noreferrer">
                {{ site.instagram }}
              </a>
            </span>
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
            <div v-for="item in cartItems" :key="item.key" class="order-item">
              <div class="order-item-info">
                <strong>{{ itemLabel(item) }}</strong>
                <span>{{ priceLabel(item) }} / item</span>
              </div>
              <div class="order-item-actions">
                <div class="qty-control">
                  <button type="button" class="qty-btn" @click="decreaseQty(item.key)" aria-label="Kurangi">−</button>
                  <span class="qty-value">{{ item.qty }}</span>
                  <button type="button" class="qty-btn" @click="increaseQty(item.key)" aria-label="Tambah">+</button>
                </div>
                <span class="order-item-total">
                  {{ item.priceNumber ? formatRupiah(item.priceNumber * item.qty) : '-' }}
                </span>
                <button
                  type="button"
                  class="remove-btn"
                  :aria-label="`Hapus ${itemLabel(item)} dari pesanan`"
                  title="Hapus dari pesanan"
                  @click="removeItem(item.key)"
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
            <span>No. HP / WhatsApp <em class="optional">(opsional)</em></span>
            <input
              :value="form.phone"
              type="tel"
              inputmode="tel"
              autocomplete="tel"
              aria-describedby="phone-help"
              placeholder="08xxxxxxxxxx"
              @input="handlePhoneInput"
            />
            <small id="phone-help" class="field-help">
              Boleh dikosongkan. Nomor Indonesia diawali 08, maksimal 13 digit.
            </small>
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

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: start;
}
.contact-info h2 {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  line-height: 1.2;
  margin: 0 0 1rem;
}
.contact-info > p {
  color: var(--muted);
  margin: 0 0 1.75rem;
}
.info-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.info-card {
  padding: 1rem;
  background: var(--surface-alt);
  border-radius: 14px;
  border: 1px solid #e5d5c6;
}
.info-card strong {
  display: block;
  font-size: 0.82rem;
  color: var(--primary);
  margin-bottom: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.info-card span {
  font-size: 0.92rem;
  color: var(--text);
  word-break: break-word;
}
.info-card a {
  color: var(--primary);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
  transition: color 0.2s ease;
}
.info-card a:hover {
  color: var(--primary-dark);
}
#order-form {
  scroll-margin-top: 90px;
}
.contact-form {
  padding: 2rem;
}
.form-back-bar {
  position: sticky;
  top: 88px;
  z-index: 2;
  display: flex;
  justify-content: flex-end;
  margin: -0.75rem -0.75rem 1rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.back-to-menu {
  flex-shrink: 0;
}
.contact-form label {
  display: block;
  margin-bottom: 1.1rem;
}
.contact-form label span {
  display: block;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.45rem;
}
.contact-form .optional {
  font-style: normal;
  font-weight: 400;
  color: var(--muted);
}
.contact-form .field-help {
  display: block;
  margin-top: 0.35rem;
  font-size: 0.8rem;
  font-weight: 400;
  color: var(--muted);
  line-height: 1.4;
}
.contact-form input,
.contact-form textarea,
.contact-form select {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #d5c6b8;
  border-radius: 12px;
  font: inherit;
  color: var(--text);
  background: var(--surface);
  transition: border-color 0.2s;
}
.contact-form input:focus,
.contact-form textarea:focus,
.contact-form select:focus {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
  border-color: #b98b7f;
}
.contact-form textarea {
  resize: vertical;
  min-height: 120px;
}
.contact-form .btn {
  width: 100%;
}
.form-error {
  margin: 0 0 1rem;
  padding: 0.8rem 1rem;
  background: #f6e0dc;
  color: var(--primary-dark);
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
}
.form-success {
  margin: 1rem 0 0;
  padding: 0.85rem 1rem;
  background: #dde8e2;
  color: var(--accent);
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.form-grid label {
  margin-bottom: 0;
}
.order-summary {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 14px;
}
.order-summary-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.85rem;
}
.order-summary-head h3 {
  margin: 0;
  font-size: 1.05rem;
}
.order-count {
  font-size: 0.82rem;
  color: var(--muted);
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}
.empty-order {
  color: var(--muted);
  font-size: 0.92rem;
  padding: 0.75rem;
  background: var(--surface);
  border-radius: 10px;
  border: 1px dashed #cdbbab;
}
.order-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.order-item {
  padding: 0.85rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}
.order-item-info {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.65rem;
}
.order-item-info strong {
  font-size: 0.94rem;
}
.order-item-info span {
  font-size: 0.82rem;
  color: var(--muted);
  white-space: nowrap;
}
.order-item-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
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
  width: 32px;
  height: 32px;
  border: 0;
  background: var(--surface);
  cursor: pointer;
  font-size: 1rem;
  color: var(--text);
}
.qty-btn:hover {
  background: #f5ede2;
}
.qty-value {
  width: 36px;
  text-align: center;
  font-weight: 600;
  font-size: 0.9rem;
}
.order-item-total {
  margin-left: auto;
  font-weight: 700;
  color: var(--primary);
  font-size: 0.9rem;
}
.remove-btn {
  width: 34px;
  height: 34px;
  display: inline-grid;
  place-items: center;
  padding: 0;
  border: 1px solid #f0c9c3;
  border-radius: 10px;
  background: #fdecea;
  color: var(--primary);
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}
.remove-btn svg {
  width: 16px;
  height: 16px;
}
.remove-btn:hover {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}
.remove-btn:active {
  transform: scale(0.94);
}
.order-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.9rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border);
  font-size: 0.95rem;
}
.order-total strong {
  color: var(--primary);
  font-size: 1.1rem;
}

@media (max-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 768px) {
  .info-cards,
  .form-grid {
    grid-template-columns: 1fr;
  }
  #order-form {
    scroll-margin-top: 0;
  }
  .contact-form {
    padding: 1.5rem;
  }
  .order-item-info {
    flex-direction: column;
    gap: 0.15rem;
  }
  .order-item-total {
    margin-left: 0;
  }
}
</style>
