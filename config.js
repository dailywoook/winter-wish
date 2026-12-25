// 소원 저장소 주소와 공개 키. 공개 키는 브라우저에 보여도 되는 값이고, 할 수 있는 일은 db/schema.sql의 함수 네 개뿐이다.
// 비밀 키(secret, service_role)와 데이터베이스 비밀번호는 절대 여기에 넣지 않는다.
export const SUPABASE_URL = 'https://vgkmoxogtehhzrncoaej.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_9Uyy42knmtE7ZB3s3L1qDQ_8R0bLQhx';
// 같은 시간에 들어온 사람들이 서로 보이는 기능. 문제가 생기면 false로 바꾸고 tools/build.sh를 실행해 올린다. 지금 연결된 사람까지 바로 끊으려면 Supabase의 Realtime 설정에서 서비스를 끈다
export const TOGETHER = true;
