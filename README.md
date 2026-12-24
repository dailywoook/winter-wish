# 두고 가는 저녁, 겨울 소원

눈 덮인 들판과 언 강을 걸으며 짧은 소원을 등불이나 선물 상자로 두고 가는 페이지입니다.

https://dailywoook.github.io/winter-wish/

- 빌드 과정이 없습니다. `main` 브랜치에 올린 파일이 GitHub Pages에 그대로 올라갑니다.
- 장면은 `winter.js`, 화면과 소원 쓰기는 `wish.js`, 저장소 연결은 `store.js`에 있습니다.
- 소원은 Supabase에 저장됩니다. 주소와 공개 키는 `config.js`, 표와 규칙은 `db/schema.sql`에 있습니다. 비밀 키와 데이터베이스 비밀번호는 이 저장소에 넣지 않습니다.

## 소원 관리

- 쓴 사람은 자기 소원을, 길 주인은 자기 길의 소원을 화면에서 지울 수 있습니다.
- 다른 사람은 신고할 수 있고, 서로 다른 세 곳에서 신고하면 가려집니다.
- 직접 지우려면 Supabase의 Table Editor에서 스키마를 `winter`로 바꾸고 `wishes` 표에서 행을 지우거나 `hidden`을 켭니다.
