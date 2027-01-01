import { createClient } from '@supabase/supabase-js'

// Supabase 접속 부품. 주소와 키는 .env.local 에서 읽는다. (.env.local 을 바꾸면 npm run dev 를 다시 켠다)
// VITE_ 로 시작하는 값은 누구나 볼 수 있으므로 Publishable key 만 쓴다.
const connect = () => {
  try {
    return createClient(
      import.meta.env.VITE_SUPABASE_URL,
      import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    )
  } catch (error) {
    // 값이 비었거나 주소가 틀려도 사이트 전체가 멈추지 않게 null 로 둔다.
    console.error('Supabase 에 접속할 수 없습니다. .env.local 의 주소와 키를 확인하세요.', error)
    return null
  }
}

export const supabase = connect()
