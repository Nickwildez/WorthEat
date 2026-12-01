import { computed, ref } from 'vue'

const cartItems = ref([])

const parsePrice = (price) => {
  if (typeof price === 'number') return price
  const digits = String(price).replace(/[^\d]/g, '')
  return digits ? Number(digits) : 0
}

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

const buildKey = (item, variant) => (variant ? `${item.id}::${variant.id}` : item.id)

export function useCart() {
  const addItem = (item, variant = null, qty = 1) => {
    const source = variant || item
    const priceNumber = source.priceNumber ?? parsePrice(source.price)
    const key = buildKey(item, variant)
    const existing = cartItems.value.find((entry) => entry.key === key)
    if (existing) {
      existing.qty += qty
      return
    }
    cartItems.value.push({
      key,
      id: item.id,
      variantId: variant?.id ?? null,
      variantLabel: variant?.label ?? '',
      name: item.name,
      price: variant ? variant.price : item.price,
      priceNumber,
      qty,
    })
  }

  const removeItem = (key) => {
    cartItems.value = cartItems.value.filter((item) => item.key !== key)
  }

  const increaseQty = (key) => {
    const item = cartItems.value.find((entry) => entry.key === key)
    if (item) item.qty += 1
  }

  const decreaseQty = (key) => {
    const item = cartItems.value.find((entry) => entry.key === key)
    if (!item) return
    if (item.qty > 1) {
      item.qty -= 1
    } else {
      removeItem(key)
    }
  }

  const clearCart = () => {
    cartItems.value = []
  }

  const totalItems = computed(() => cartItems.value.reduce((sum, item) => sum + item.qty, 0))
  const totalPrice = computed(() =>
    cartItems.value.reduce((sum, item) => sum + item.priceNumber * item.qty, 0),
  )

  return {
    cartItems,
    addItem,
    removeItem,
    increaseQty,
    decreaseQty,
    clearCart,
    totalItems,
    totalPrice,
    formatRupiah,
  }
}
