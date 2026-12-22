// 상품 가상 데이터 목록
// id 와 이미지 파일 이름을 같게 맞춘다. image 는 public/images/products 안의 파일 이름이다.
// best: 베스트 섹션에 보여 줌 / isNew: 신상품 섹션에 보여 줌

export const products = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, image: 'storage-basket.png', best: true },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, image: 'drawer-organizer.png' },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 5000, image: 'folding-box.png', isNew: true },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, image: 'hangers.png' },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 2000, image: 'pouch.png' },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, image: 'cable-clip.png' },

  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, image: 'mug.png', best: true },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, image: 'spatula.png' },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 5000, image: 'food-container.png', isNew: true },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, image: 'scrubber.png' },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, image: 'measuring-spoon.png' },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 4000, image: 'glass-cup.png' },

  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, image: 'toothbrush-holder.png', best: true },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, image: 'shower-ball.png' },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 3000, image: 'towel.png', isNew: true },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, image: 'bath-mat.png' },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, image: 'dispenser.png' },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000, image: 'non-slip-mat.png' },

  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, image: 'spring-note.png', best: true },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, image: 'gel-pen.png', isNew: true },
  { id: 'sticky-notes', name: '포스트잇 세트', category: '문구', price: 2000, image: 'sticky-notes.png' },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 3000, image: 'desk-calendar.png' },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, image: 'pencil-holder.png' },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, image: 'masking-tape.png' },
]

export const bestProducts = products.filter((product) => product.best)
export const newProducts = products.filter((product) => product.isNew)
