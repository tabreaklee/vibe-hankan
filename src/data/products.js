// 상품 가상 데이터 목록
// image 는 public/images/temp 안의 파일 이름이다.
// best: 베스트 섹션에 보여 줌 / isNew: 신상품 섹션에 보여 줌

export const products = [
  { id: 1, name: '수납 바구니', category: '수납', price: 2000, image: 'temp-basket.svg', best: true },
  { id: 2, name: '머그컵', category: '주방', price: 3000, image: 'temp-mug.svg', best: true },
  { id: 3, name: '칫솔꽂이', category: '욕실', price: 2000, image: 'temp-toothbrush-holder.svg', best: true },
  { id: 4, name: '스프링 노트', category: '문구', price: 1000, image: 'temp-notebook.svg', best: true },
  { id: 5, name: '밀폐용기 3종', category: '주방', price: 5000, image: 'temp-container.svg', isNew: true },
  { id: 6, name: '극세사 수건', category: '욕실', price: 3000, image: 'temp-towel.svg', isNew: true },
  { id: 7, name: '문걸이 후크', category: '수납', price: 1000, image: 'temp-hook.svg', isNew: true },
  { id: 8, name: '볼펜 3자루', category: '문구', price: 1000, image: 'temp-pen.svg', isNew: true },
]

export const bestProducts = products.filter((product) => product.best)
export const newProducts = products.filter((product) => product.isNew)
