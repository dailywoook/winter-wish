// 들어온 사람마다 다른 옷과 부츠 색. 와다 산조의 '배색사전'(1930년대)에 실린 두 색 배색에서 골랐다. 첫 값은 책의 배색 번호
// 색 값: https://github.com/mattdesl/dictionary-of-colour-combinations
export const LOOKS = [
  [89, '#f99d1b', '#40456a'], // 주황 노랑, 남보라
  [6, '#f48067', '#051230'], // 석류 분홍, 짙은 남색
  [5, '#437742', '#064f6e'], // 초록, 청록 남색
  [58, '#00b49b', '#793327'], // 바다 초록, 적갈색
  [48, '#b73f74', '#005b8d'], // 자주 분홍, 파랑
  [42, '#e2b540', '#4f4086'], // 황토 노랑, 보라
  [71, '#d8a37b', '#ab2439'], // 연어 살구, 다홍
  [77, '#da525d', '#064f6e'], // 붉은 분홍, 청록 남색
  [19, '#87c540', '#653514'], // 연두, 밤색
  [67, '#5a82b3', '#12354e'], // 하늘, 짙은 청색
  [103, '#c27544', '#4e1d4c'], // 계피, 어두운 자주
  [63, '#0093a5', '#6d4145'], // 청록, 팥색
];
// 처음 들어올 때 하나를 뽑고, 다음에 다시 와도 같은 옷을 입는다. ?look=번호로 미리 볼 수 있다
export function myLook() {
  const ask = LOOKS.find(l => l[0] === +new URLSearchParams(location.search).get('look')); if (ask) return ask;
  let mine = null; try { const no = +localStorage.getItem('look'); mine = LOOKS.find(l => l[0] === no); } catch {}
  if (!mine) { mine = LOOKS[Math.floor(Math.random() * LOOKS.length)]; try { localStorage.setItem('look', mine[0]); } catch {} }
  return mine;
}
