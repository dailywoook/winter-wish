# 두고 가는 저녁, 겨울 소원

눈 덮인 들판과 언 강을 걸으며 짧은 소원을 등불이나 선물 상자로 두고 가는 페이지입니다.

https://dailywoook.github.io/winter-wish/

- `main` 브랜치에 올린 파일이 GitHub Pages에 그대로 올라갑니다. 화면은 여러 파일을 하나로 묶은 `app.js`만 읽습니다.
- 다른 `.js` 파일을 고친 뒤에는 `tools/build.sh 다음숫자`를 실행해 `app.js`와 `index.html`의 `v=숫자`를 새로 만들고 함께 올립니다. Node.js가 필요합니다.
- 장면은 `winter.js`, 화면과 소원 쓰기는 `wish.js`, 저장소 연결은 `store.js`에 있습니다.
- 소원은 Supabase에 저장됩니다. 주소와 공개 키는 `config.js`, 표와 규칙은 `db/schema.sql`에 있습니다. 비밀 키와 데이터베이스 비밀번호는 이 저장소에 넣지 않습니다.

들판에는 나와 dailywook만 보입니다. 같은 시간에 들어온 사람들이 서로 보이고 부딪히는 기능도 있지만 지금은 꺼 두었습니다(`config.js`의 `TOGETHER`가 `false`). 자리와 움직임만 Supabase Realtime으로 주고받고 저장하지 않습니다(`together.js`, `guests.js`). 켜려면 `TOGETHER`를 `true`로 바꾸고 묶어서 올립니다. 이미 들어와 있는 사람까지 바로 끊으려면 Supabase 대시보드의 Realtime 설정에서 서비스를 끕니다. 두 경우 모두 혼자 걷는 화면으로 돌아갑니다.

## 소원 관리

- 화면에서 지우는 것은 관리자만 할 수 있습니다. 주소 끝에 `#admin`을 붙여 열고 비밀번호를 넣으면 그 기기에 지우기 단추가 보입니다. 권한은 서버의 `winter_remove`가 다시 확인합니다.
- 비밀번호를 처음 정하거나 잊었을 때는 한 번만 쓰는 번호(16진수 32자)를 새로 만들어 아래 SQL을 실행하고, `#admin-번호`를 붙인 주소를 엽니다. 번호는 이 저장소에 넣지 않습니다.

  ```sql
  update winter.admin set ticket = encode(sha256(convert_to('번호', 'UTF8')), 'hex'), until = now() + interval '3 days' where one;
  ```
- 방문자 수는 관리자의 기기에서 `#admin`을 열 때만 보입니다(오늘, 전체). 기기마다 하루에 한 번만 세고 누구인지는 남기지 않습니다. 시험할 때는 주소에 `?count=0`을 붙이면 세지 않습니다. 수는 서버의 `winter_visits`가 관리자의 기기에만 줍니다.
- 다른 사람은 신고할 수 있고, 서로 다른 세 곳에서 신고하면 가려집니다.
- 직접 지우려면 Supabase의 Table Editor에서 스키마를 `winter`로 바꾸고 `wishes` 표에서 행을 지우거나 `hidden`을 켭니다.

들판에는 dailywook 캐릭터가 늘 있습니다. 모습은 `keeper.js`, 들르는 자리는 `wish.js`의 `SPOTS`, 움직임과 하는 일은 `walker.js`, 눈에 쓰는 글씨는 `scribe.js`(쓰는 말은 `wish.js`의 `NOTES`)에서 고칩니다. 각자의 화면에서만 움직이며 서버에 잇지 않습니다.
