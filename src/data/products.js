// 상품 가상 데이터 목록
// id 와 이미지 파일 이름을 같게 맞춘다. image 는 public/images/products 안의 파일 이름이다.
// price: 정가 / salePrice: 할인가(없으면 null) / stock: 재고 수량(0 이면 품절) / desc: 한 줄 설명
// isNew: 신상품이면 true (신상품 섹션) / best: 베스트이면 true (베스트 섹션)

export const products = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, salePrice: null, stock: 12, image: 'storage-basket.webp', desc: '책상 위 잡동사니를 한 번에 담는 가벼운 바구니입니다.', isNew: false, best: false },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, salePrice: null, stock: 8, image: 'drawer-organizer.webp', desc: '칸을 나눠 양말·속옷을 서랍 안에서 깔끔하게 정리합니다.', isNew: false, best: true },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 5000, salePrice: 3000, stock: 5, image: 'folding-box.webp', desc: '안 쓸 때는 납작하게 접어 두는 자취방 맞춤 수납함입니다.', isNew: false, best: false },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, salePrice: 2000, stock: 17, image: 'hangers.webp', desc: '미끄럼 방지 홈이 있어 옷이 흘러내리지 않습니다.', isNew: false, best: false },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 1000, salePrice: null, stock: 15, image: 'pouch.webp', desc: '충전기·화장품을 가방 속에서 한데 모아 줍니다.', isNew: false, best: false },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, salePrice: null, stock: 30, image: 'cable-clip.webp', desc: '책상 모서리에 붙여 충전 선이 떨어지지 않게 잡아 줍니다.', isNew: true, best: false },

  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, salePrice: null, stock: 9, image: 'mug.webp', desc: '손에 쏙 들어오는 크기의 매일 쓰는 머그컵입니다.', isNew: false, best: false },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, salePrice: null, stock: 11, image: 'spatula.webp', desc: '코팅 팬을 긁지 않는 부드러운 실리콘 주걱입니다.', isNew: false, best: false },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 5000, salePrice: 3000, stock: 6, image: 'food-container.webp', desc: '반찬·남은 밥을 크기별로 나눠 담는 밀폐용기 세트입니다.', isNew: false, best: true },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, salePrice: null, stock: 25, image: 'scrubber.webp', desc: '거품이 잘 나는 수세미 3개를 한 번에 채웁니다.', isNew: false, best: false },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, salePrice: null, stock: 7, image: 'measuring-spoon.webp', desc: '레시피 따라 요리할 때 양을 딱 맞춰 줍니다.', isNew: true, best: false },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 3000, salePrice: null, stock: 4, image: 'glass-cup.webp', desc: '물·커피 어디에나 어울리는 투명한 유리컵 2개입니다.', isNew: false, best: false },

  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, salePrice: null, stock: 10, image: 'toothbrush-holder.webp', desc: '물 빠짐 구멍이 있어 칫솔을 깨끗하게 말려 줍니다.', isNew: false, best: false },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, salePrice: null, stock: 20, image: 'shower-ball.webp', desc: '조금만 써도 거품이 풍성한 샤워볼입니다.', isNew: false, best: false },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 3000, salePrice: 2000, stock: 14, image: 'towel.webp', desc: '물기를 빠르게 흡수하고 금방 마르는 극세사 수건입니다.', isNew: false, best: true },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, salePrice: null, stock: 0, image: 'bath-mat.webp', desc: '젖은 발을 올리면 물기가 금세 사라지는 발매트입니다.', isNew: false, best: false },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, salePrice: null, stock: 9, image: 'dispenser.webp', desc: '샴푸·주방세제를 옮겨 담아 깔끔하게 쓰는 용기입니다.', isNew: true, best: false },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000, salePrice: null, stock: 3, image: 'non-slip-mat.webp', desc: '욕실 바닥에 깔아 미끄러지지 않게 잡아 줍니다.', isNew: false, best: false },

  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, salePrice: null, stock: 28, image: 'spring-note.webp', desc: '가계부·할 일 메모에 딱 좋은 얇은 스프링 노트입니다.', isNew: false, best: false },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, salePrice: null, stock: 22, image: 'gel-pen.webp', desc: '검정·파랑·빨강 3색이 부드럽게 써지는 젤펜입니다.', isNew: false, best: true },
  { id: 'sticky-notes', name: '점착 메모지 세트', category: '문구', price: 1000, salePrice: null, stock: 18, image: 'sticky-notes.webp', desc: '냉장고·모니터에 붙여 두는 메모지 세트입니다.', isNew: false, best: false },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 3000, salePrice: 2000, stock: 6, image: 'desk-calendar.webp', desc: '월세·공과금 날짜를 한눈에 챙기는 탁상 달력입니다.', isNew: false, best: false },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, salePrice: null, stock: 13, image: 'pencil-holder.webp', desc: '책상 위 펜과 가위를 한곳에 세워 두는 연필꽂이입니다.', isNew: false, best: false },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, salePrice: null, stock: 10, image: 'masking-tape.webp', desc: '다이어리 꾸미기와 라벨 붙이기에 쓰는 테이프 5종입니다.', isNew: true, best: false },
]

export const bestProducts = products.filter((product) => product.best)
export const newProducts = products.filter((product) => product.isNew)
