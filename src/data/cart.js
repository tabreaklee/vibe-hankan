import { useSyncExternalStore } from 'react'
import { getProductState, subscribeProducts } from './productStore.js'

// 장바구니: { 상품 id: 수량 }. 상품 상세, 장바구니 화면, GNB 숫자가 이 목록 하나를 같이 쓴다.
// 브라우저의 local storage 에 기억해서 새로고침해도, 화면을 옮겨도 남는다.
const STORAGE_KEY = 'hankan-cart'

// 저장된 장바구니를 읽는다. 값이 없거나 망가졌으면 빈 장바구니. 담은 순서는 지킨다.
// - 지금 없는 상품은 뺀다. 품절된 상품은 장바구니 화면에서 알려 주도록 그대로 둔다.
// - 재고보다 많으면 재고까지로 줄이고, 줄인 상품 id 를 reducedIds 에 남긴다.
// - 상품을 아직 못 불러왔으면 재고를 모르므로 저장된 그대로 둔다. (GNB 숫자가 0 으로 보이지 않게)
const readSaved = () => {
  const { status, products } = getProductState()
  const cart = {}
  const reducedIds = []
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
    for (const [id, quantity] of Object.entries(saved)) {
      if (!Number.isInteger(quantity) || quantity < 1) continue
      const product = products.find((item) => item.id === id)
      if (status === 'ready' && !product) continue
      const isOver = product && product.stock > 0 && quantity > product.stock
      if (isOver) reducedIds.push(id)
      cart[id] = isOver ? product.stock : quantity
    }
  } catch {
    // 읽지 못하면 빈 장바구니로 시작한다.
  }
  return { cart, reducedIds }
}

let { cart, reducedIds } = readSaved()
const listeners = new Set()

const update = (next) => {
  cart = next.cart
  reducedIds = next.reducedIds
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
const getReducedIds = () => reducedIds

// 장바구니를 바꾸고 브라우저에 기억한다. 손님이 직접 바꾼 상품(id)은 '재고까지 줄였다'는 안내를 지운다.
const save = (nextCart, id) => {
  update({ cart: nextCart, reducedIds: reducedIds.filter((item) => item !== id) })
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  } catch {
    // 저장하지 못해도 지금 화면의 장바구니는 바뀐다.
  }
}

// 상품을 수량만큼 담는다. 이미 담은 상품이면 수량을 더한다.
// 합친 수량이 재고보다 많으면 재고까지만 담고 false 를 돌려준다.
export const addToCart = (product, quantity) => {
  const next = (cart[product.id] ?? 0) + quantity
  save({ ...cart, [product.id]: Math.min(next, product.stock) }, product.id)
  return next <= product.stock
}

// 담은 상품의 수량을 바꾼다. (1개부터 재고까지)
export const changeCartQuantity = (product, quantity) => {
  if (quantity < 1 || quantity > product.stock) return
  save({ ...cart, [product.id]: quantity }, product.id)
}

export const removeFromCart = (id) => {
  save(Object.fromEntries(Object.entries(cart).filter(([itemId]) => itemId !== id)), id)
}

// 삭제한 상품을 원래 자리(index)에 되돌린다. 그사이 다시 담았으면 그대로 둔다.
export const restoreToCart = (id, quantity, index) => {
  if (cart[id]) return
  const entries = Object.entries(cart)
  entries.splice(index, 0, [id, quantity])
  save(Object.fromEntries(entries), id)
}

// 장바구니를 읽는다. 바뀌면 이 함수를 쓰는 부품이 다시 그려진다.
export const useCart = () => useSyncExternalStore(subscribe, getCart)

// 담아 둔 수량이 재고보다 많아서 재고까지로 줄인 상품 id 배열
export const useReducedIds = () => useSyncExternalStore(subscribe, getReducedIds)

// 담은 수량을 모두 더한 숫자 (GNB 장바구니 아이콘)
export const useCartCount = () => Object.values(useCart()).reduce((sum, quantity) => sum + quantity, 0)
