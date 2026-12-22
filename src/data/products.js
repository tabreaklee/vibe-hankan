// 상품 가상 데이터 목록
// id 와 이미지 파일 이름을 같게 맞춘다. image 는 public/images/products 안의 파일 이름이다.
// best: 베스트 섹션에 보여 줌 / isNew: 신상품 섹션에 보여 줌
// salePrice: 할인가(없으면 정가만) / stock: 재고 수량(0 이면 품절) / desc: 상세 modal 설명

export const products = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, image: 'storage-basket.png', best: true, stock: 12, desc: '책상 위 잡동사니를 한 번에 담는 가벼운 바구니예요.' },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, image: 'drawer-organizer.png', stock: 8, desc: '칸을 나눠 양말·속옷을 서랍 안에서 깔끔하게 정리해요.' },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 5000, salePrice: 4000, image: 'folding-box.png', isNew: true, stock: 5, desc: '안 쓸 때는 납작하게 접어 두는 자취방 맞춤 수납함이에요.' },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, image: 'hangers.png', stock: 0, desc: '미끄럼 방지 홈이 있어 옷이 흘러내리지 않아요.' },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 2000, image: 'pouch.png', stock: 15, desc: '충전기·화장품을 가방 속에서 한데 모아 줘요.' },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, image: 'cable-clip.png', stock: 30, desc: '책상 모서리에 붙여 충전 선이 떨어지지 않게 잡아 줘요.' },

  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, salePrice: 2500, image: 'mug.png', best: true, stock: 9, desc: '손에 쏙 들어오는 크기의 매일 쓰는 머그컵이에요.' },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, image: 'spatula.png', stock: 11, desc: '코팅 팬을 긁지 않는 부드러운 실리콘 주걱이에요.' },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 5000, image: 'food-container.png', isNew: true, stock: 6, desc: '반찬·남은 밥을 크기별로 나눠 담는 밀폐용기 세트예요.' },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, image: 'scrubber.png', stock: 25, desc: '거품이 잘 나는 수세미 3개를 한 번에 채워요.' },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, image: 'measuring-spoon.png', stock: 7, desc: '레시피 따라 요리할 때 양을 딱 맞춰 줘요.' },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 4000, image: 'glass-cup.png', stock: 4, desc: '물·커피 어디에나 어울리는 투명한 유리컵 2개예요.' },

  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, image: 'toothbrush-holder.png', best: true, stock: 10, desc: '물 빠짐 구멍이 있어 칫솔을 깨끗하게 말려 줘요.' },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, image: 'shower-ball.png', stock: 20, desc: '조금만 써도 거품이 풍성한 샤워볼이에요.' },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 3000, image: 'towel.png', isNew: true, stock: 14, desc: '물기를 빠르게 흡수하고 금방 마르는 극세사 수건이에요.' },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, salePrice: 4500, image: 'bath-mat.png', stock: 3, desc: '젖은 발을 올리면 물기가 금세 사라지는 발매트예요.' },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, image: 'dispenser.png', stock: 9, desc: '샴푸·주방세제를 옮겨 담아 깔끔하게 쓰는 용기예요.' },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000, image: 'non-slip-mat.png', stock: 0, desc: '욕실 바닥에 깔아 미끄러지지 않게 잡아 줘요.' },

  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, image: 'spring-note.png', best: true, stock: 40, desc: '가계부·할 일 메모에 딱 좋은 얇은 스프링 노트예요.' },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, image: 'gel-pen.png', isNew: true, stock: 0, desc: '검정·파랑·빨강 3색이 부드럽게 써지는 젤펜이에요.' },
  { id: 'sticky-notes', name: '포스트잇 세트', category: '문구', price: 2000, image: 'sticky-notes.png', stock: 18, desc: '냉장고·모니터에 붙여 두는 메모지 세트예요.' },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 3000, image: 'desk-calendar.png', stock: 6, desc: '월세·공과금 날짜를 한눈에 챙기는 탁상 달력이에요.' },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, image: 'pencil-holder.png', stock: 12, desc: '책상 위 펜과 가위를 한곳에 세워 두는 연필꽂이예요.' },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, image: 'masking-tape.png', stock: 10, desc: '다이어리 꾸미기와 라벨 붙이기에 쓰는 테이프 5종이에요.' },
]

export const bestProducts = products.filter((product) => product.best)
export const newProducts = products.filter((product) => product.isNew)
