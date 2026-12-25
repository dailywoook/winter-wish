// 소원 저장소 주소와 공개 키. 공개 키는 브라우저에 보여도 되는 값이고, 할 수 있는 일은 db/schema.sql의 함수 네 개뿐이다.
// 비밀 키(secret, service_role)와 데이터베이스 비밀번호는 절대 여기에 넣지 않는다.
export const SUPABASE_URL = 'https://vgkmoxogtehhzrncoaej.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx';
// 같은 시간에 들어온 사람들이 서로 보이는 기능. 지금은 꺼 두어 나와 dailywook만 보인다. 다시 켜려면 true로 바꾸고 tools/build.sh를 실행해 올린다
export const TOGETHER = false;
