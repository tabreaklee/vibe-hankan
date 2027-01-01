import { useSyncExternalStore } from 'react'
import { supabase } from '../lib/supabase.js'

// 상품 목록: Supabase 의 products 표에서 한 번 불러와 모든 화면이 같이 쓴다.
// status: 'loading' 불러오는 중 / 'ready' 다 불러옴 / 'error' 실패
let state = { status: 'loading', products: [] }
let isLoading = false // 같은 요청을 두 번 보내지 않게
const listeners = new Set()

const TIMEOUT = 10000 // 10초 안에 답이 없으면 실패로 본다

const update = (nextState) => {
  state = nextState
  listeners.forEach((listener) => listener())
}

// DB 칸 이름을 화면 코드가 쓰는 이름으로 바꾼다.
const toProduct = (row) => ({
  id: row.id,
  name: row.name,
  category: row.category,
  price: row.price,
  salePrice: row.sale_price,
  stock: row.stock,
  image: row.image,
  desc: row.description,
  isNew: row.is_new,
  best: row.is_best,
})

// 사이트가 열릴 때(main.jsx) 한 번, 실패하면 '다시 시도' 버튼이 부른다.
export const loadProducts = async () => {
  if (isLoading || state.status === 'ready') return
  isLoading = true
  update({ status: 'loading', products: [] })
  try {
    if (!supabase) throw new Error('Supabase 접속 정보가 없습니다.')
    const { data, error } = await supabase
      .from('products')
      .select('id, name, category, price, sale_price, stock, image, description, is_new, is_best')
      .order('sort_order')
      .abortSignal(AbortSignal.timeout(TIMEOUT))
    if (error) throw error
    update({ status: 'ready', products: data.map(toProduct) })
  } catch (error) {
    console.error('상품을 불러오지 못했습니다.', error)
    update({ status: 'error', products: [] })
  } finally {
    isLoading = false
  }
}

export const getProductState = () => state

export const subscribeProducts = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// { status, products } 를 읽는다. 바뀌면 이 함수를 쓰는 부품이 다시 그려진다.
export const useProducts = () => useSyncExternalStore(subscribeProducts, getProductState)
