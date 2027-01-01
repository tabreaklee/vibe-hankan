import { useSyncExternalStore } from 'react'
import { getProductState, subscribeProducts } from './productStore.js'

// 장바구니: { 상품 id: 수량 }. 상품 상세, 장바구니 화면, GNB 숫자가 이 목록 하나를 같이 쓴다.
// 브라우저의 local storage 에 기억해서 새로고침해도, 화면을 옮겨도 남는다.
const STORAGE_KEY = 'hankan-cart'

// 저장된 값이 없거나 망가졌으면 빈 장바구니. 담은 순서는 지키고, 지금 없는 상품은 빼고, 수량은 재고까지만 둔다.
// 상품을 아직 못 불러왔으면 재고를 모르므로 저장된 그대로 둔다. (GNB 숫자가 0 으로 보이지 않게)
const readSaved = () => {
  const { status, products } = getProductState()
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
    return Object.fromEntries(
      Object.entries(saved).flatMap(([id, quantity]) => {
        const stock =
          status === 'ready' ? (products.find((product) => product.id === id)?.stock ?? 0) : Infinity
        return stock > 0 && Number.isInteger(quantity) && quantity > 0 ? [[id, Math.min(quantity, stock)]] : []
      }),
    )
  } catch {
    return {}
  }
}

let cart = readSaved()
const listeners = new Set()

const update = (nextCart) => {
  cart = nextCart
  listeners.forEach((listener) => listener())
}

// 상품을 다 불러오면 지금 상품과 재고에 맞춘다.
subscribeProducts(() => update(readSaved()))

// 다른 브라우저 탭에서 장바구니를 바꾸면 이 탭도 맞춘다. (key 가 null 이면 저장소 전체를 지운 것)
const handleStorage = (event) => {
  if (event.key === STORAGE_KEY || event.key === null) update(readSaved())
}

const subscribe = (listener) => {
  if (listeners.size === 0) window.addEventListener('storage', handleStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', handleStorage)
  }
}

const getCart = () => cart

// 장바구니를 바꾸고 브라우저에 기억한다.
const save = (nextCart) => {
  update(nextCart)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  } catch {
    // 저장하지 못해도 지금 화면의 장바구니는 바뀐다.
  }
}

// 상품을 수량만큼 담는다. 이미 담은 수량과 더해 재고를 넘으면 담지 않고 false 를 돌려준다.
export const addToCart = (product, quantity) => {
  const next = (cart[product.id] ?? 0) + quantity
  if (next > product.stock) return false
  save({ ...cart, [product.id]: next })
  return true
}

// 담은 상품의 수량을 바꾼다. (1개부터 재고까지)
export const changeCartQuantity = (product, quantity) => {
  if (quantity < 1 || quantity > product.stock) return
  save({ ...cart, [product.id]: quantity })
}

export const removeFromCart = (id) => {
  save(Object.fromEntries(Object.entries(cart).filter(([itemId]) => itemId !== id)))
}

// 장바구니를 읽는다. 바뀌면 이 함수를 쓰는 부품이 다시 그려진다.
export const useCart = () => useSyncExternalStore(subscribe, getCart)

// 담은 수량을 모두 더한 숫자 (GNB 장바구니 아이콘)
export const useCartCount = () => Object.values(useCart()).reduce((sum, quantity) => sum + quantity, 0)
