import { useSyncExternalStore } from 'react'
import { getProductState, subscribeProducts } from './productStore.js'

// 찜 목록: 찜한 상품 id 배열. 하트 버튼과 GNB 숫자가 이 목록 하나를 같이 쓴다.
// 브라우저의 local storage 에 기억해서 새로고침해도, 화면을 옮겨도 남는다.
const STORAGE_KEY = 'hankan-wishlist'

// 저장된 값이 없거나 망가졌으면 빈 목록. 지금 없는 상품은 빼서 숫자가 틀리지 않게 한다.
// 상품을 아직 못 불러왔으면 저장된 그대로 둔다. (GNB 숫자가 0 으로 보이지 않게)
const readSaved = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    const { status, products } = getProductState()
    if (status !== 'ready') return saved
    return products.map(({ id }) => id).filter((id) => saved.includes(id))
  } catch {
    return []
  }
}

let wishIds = readSaved()
const listeners = new Set()

const update = (nextIds) => {
  wishIds = nextIds
  listeners.forEach((listener) => listener())
}

// 상품을 다 불러오면 지금 있는 상품에 맞춘다.
subscribeProducts(() => update(readSaved()))

// 다른 브라우저 탭에서 찜을 바꾸면 이 탭도 맞춘다. (key 가 null 이면 저장소 전체를 지운 것)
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

const getWishIds = () => wishIds

// 찜하지 않은 상품이면 넣고, 이미 찜한 상품이면 뺀다.
export const toggleWish = (id) => {
  update(wishIds.includes(id) ? wishIds.filter((wishId) => wishId !== id) : [...wishIds, id])
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishIds))
  } catch {
    // 저장하지 못해도 지금 화면의 찜은 바뀐다.
  }
}

// 찜한 상품 id 배열을 읽는다. 찜이 바뀌면 이 함수를 쓰는 부품이 다시 그려진다.
export const useWishIds = () => useSyncExternalStore(subscribe, getWishIds)
