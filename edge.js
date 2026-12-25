// 아이폰 맨 위와 맨 아래의 띠. 시계와 주소창 자리를 풍경으로 채우는 방법은 iOS 버전마다 달라서 쓰지 않는다
// 반대로 띠의 색을 먼저 정하고(index.html 머리의 띠 스크립트) 풍경과 창이 모두 그 색에서 번져 나오게 한다. 어느 버전에서나 똑같이 이어진다
// 색은 시각에 따라서만 바뀐다. 아이폰이 아닌 화면에서는 ?edge=band로 본다
export function makeEdge() {
  let shown = null, jumped = false, at = 0;
  return {
    frame(hour) {
      const t = performance.now(); if (t - at < 100) return; at = t;
      const d = shown == null ? 0 : Math.abs(hour - shown); if (d > .3) jumped = true;
      if (shown == null || d > .02) { shown = hour; self.paintBand(hour); }
      // 시간을 바꾸면 Safari가 띠의 색을 다시 읽도록 띠를 새것으로 바꿔 끼운다
      else if (jumped) { jumped = false; for (const id of ['edge', 'sill']) { const old = document.getElementById(id); old?.replaceWith(old.cloneNode()); } }
    },
  };
}
