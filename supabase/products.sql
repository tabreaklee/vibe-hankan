-- 전체를 한 묶음으로 실행한다 (중간에 오류가 나면 모두 취소되어 이전 상태로 남는다)
begin;

-- 이미 products 표가 있으면 지운다 (다시 실행하면 표에서 직접 고친 내용도 사라지고 아래 값으로 돌아간다)
drop table if exists public.products;

-- 상품 표를 만든다 (sale_price 는 할인가로 없으면 비워 두고, stock 이 0 이면 품절이다)
create table public.products (
  id text primary key,
  name text not null,
  category text not null,
  price integer not null,
  sale_price integer,
  stock integer not null check (stock >= 0),
  image text not null,
  description text not null,
  is_new boolean not null,
  is_best boolean not null,
  sort_order integer not null
);

-- src/data/products.js 의 상품 24개를 적힌 순서대로 넣는다
insert into public.products
  (id, name, category, price, sale_price, stock, image, description, is_new, is_best, sort_order)
values
  ('storage-basket', '수납 바구니', '수납', 2000, null, 12, 'storage-basket.webp', '책상 위 잡동사니를 한 번에 담는 가벼운 바구니입니다.', false, false, 1),
  ('drawer-organizer', '서랍 정리함', '수납', 3000, null, 8, 'drawer-organizer.webp', '칸을 나눠 양말·속옷을 서랍 안에서 깔끔하게 정리합니다.', false, true, 2),
  ('folding-box', '접이식 수납함', '수납', 5000, 3000, 5, 'folding-box.webp', '안 쓸 때는 납작하게 접어 두는 자취방 맞춤 수납함입니다.', false, false, 3),
  ('hangers', '옷걸이 10개', '수납', 3000, 2000, 17, 'hangers.webp', '미끄럼 방지 홈이 있어 옷이 흘러내리지 않습니다.', false, false, 4),
  ('pouch', '정리 파우치', '수납', 1000, null, 15, 'pouch.webp', '충전기·화장품을 가방 속에서 한데 모아 줍니다.', false, false, 5),
  ('cable-clip', '케이블 클립', '수납', 1000, null, 30, 'cable-clip.webp', '책상 모서리에 붙여 충전 선이 떨어지지 않게 잡아 줍니다.', true, false, 6),
  ('mug', '머그컵', '주방', 3000, null, 9, 'mug.webp', '손에 쏙 들어오는 크기의 매일 쓰는 머그컵입니다.', false, false, 7),
  ('spatula', '실리콘 주걱', '주방', 2000, null, 11, 'spatula.webp', '코팅 팬을 긁지 않는 부드러운 실리콘 주걱입니다.', false, false, 8),
  ('food-container', '밀폐용기 3종', '주방', 5000, 3000, 6, 'food-container.webp', '반찬·남은 밥을 크기별로 나눠 담는 밀폐용기 세트입니다.', false, true, 9),
  ('scrubber', '수세미 3개', '주방', 1000, null, 25, 'scrubber.webp', '거품이 잘 나는 수세미 3개를 한 번에 채웁니다.', false, false, 10),
  ('measuring-spoon', '계량스푼', '주방', 2000, null, 7, 'measuring-spoon.webp', '레시피 따라 요리할 때 양을 딱 맞춰 줍니다.', true, false, 11),
  ('glass-cup', '유리컵 2개', '주방', 3000, null, 4, 'glass-cup.webp', '물·커피 어디에나 어울리는 투명한 유리컵 2개입니다.', false, false, 12),
  ('toothbrush-holder', '칫솔꽂이', '욕실', 2000, null, 10, 'toothbrush-holder.webp', '물 빠짐 구멍이 있어 칫솔을 깨끗하게 말려 줍니다.', false, false, 13),
  ('shower-ball', '샤워볼', '욕실', 1000, null, 20, 'shower-ball.webp', '조금만 써도 거품이 풍성한 샤워볼입니다.', false, false, 14),
  ('towel', '극세사 수건', '욕실', 3000, 2000, 14, 'towel.webp', '물기를 빠르게 흡수하고 금방 마르는 극세사 수건입니다.', false, true, 15),
  ('bath-mat', '규조토 발매트', '욕실', 5000, null, 0, 'bath-mat.webp', '젖은 발을 올리면 물기가 금세 사라지는 발매트입니다.', false, false, 16),
  ('dispenser', '디스펜서 용기', '욕실', 2000, null, 9, 'dispenser.webp', '샴푸·주방세제를 옮겨 담아 깔끔하게 쓰는 용기입니다.', true, false, 17),
  ('non-slip-mat', '미끄럼방지 매트', '욕실', 3000, null, 3, 'non-slip-mat.webp', '욕실 바닥에 깔아 미끄러지지 않게 잡아 줍니다.', false, false, 18),
  ('spring-note', '스프링 노트', '문구', 1000, null, 28, 'spring-note.webp', '가계부·할 일 메모에 딱 좋은 얇은 스프링 노트입니다.', false, false, 19),
  ('gel-pen', '젤펜 3색', '문구', 2000, null, 22, 'gel-pen.webp', '검정·파랑·빨강 3색이 부드럽게 써지는 젤펜입니다.', false, true, 20),
  ('sticky-notes', '점착 메모지 세트', '문구', 1000, null, 18, 'sticky-notes.webp', '냉장고·모니터에 붙여 두는 메모지 세트입니다.', false, false, 21),
  ('desk-calendar', '탁상 달력', '문구', 3000, 2000, 6, 'desk-calendar.webp', '월세·공과금 날짜를 한눈에 챙기는 탁상 달력입니다.', false, false, 22),
  ('pencil-holder', '연필꽂이', '문구', 2000, null, 13, 'pencil-holder.webp', '책상 위 펜과 가위를 한곳에 세워 두는 연필꽂이입니다.', false, false, 23),
  ('masking-tape', '마스킹테이프 5종', '문구', 3000, null, 10, 'masking-tape.webp', '다이어리 꾸미기와 라벨 붙이기에 쓰는 테이프 5종입니다.', true, false, 24);

-- RLS(줄마다 권한 규칙)를 켠다 (규칙에 없는 추가·수정·삭제는 막힌다)
alter table public.products enable row level security;

-- 누구나 상품을 '보기'만 할 수 있는 규칙을 만든다
create policy "누구나 상품 보기"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- Supabase 가 새 표에 자동으로 준 권한이 있을 수 있어 먼저 모두 거둔다
revoke all on table public.products from anon, authenticated;

-- Data API 에서 products 표의 보기(select)만 허락한다
grant select on table public.products to anon, authenticated;

commit;
