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

export function useCart() {
  const addItem = (item) => {
    const priceNumber = item.priceNumber ?? parsePrice(item.price)
    const existing = cartItems.value.find((entry) => entry.id === item.id)
    if (existing) {
      existing.qty += 1
      return
    }
    cartItems.value.push({
      id: item.id,
      name: item.name,
      price: item.price,
      priceNumber,
      qty: 1,
    })
  }

  const removeItem = (id) => {
    cartItems.value = cartItems.value.filter((item) => item.id !== id)
  }

  const increaseQty = (id) => {
    const item = cartItems.value.find((entry) => entry.id === id)
    if (item) item.qty += 1
  }

  const decreaseQty = (id) => {
    const item = cartItems.value.find((entry) => entry.id === id)
    if (!item) return
    if (item.qty > 1) {
      item.qty -= 1
    } else {
      removeItem(id)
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
