/* ============================================================
   상태변화 삼각 다이어그램
   고체 · 액체 · 기체를 삼각형으로 배치하고, 입자 배열을 함께 보여줍니다.
   6개 화살표는 각각 클릭(터치)해서 선택할 수 있습니다.
   ============================================================ */

const NODE_POS = {
  solid:  { x: 320, y: 128, label: "고체" },
  liquid: { x: 118, y: 420, label: "액체" },
  gas:    { x: 522, y: 420, label: "기체" }
};
const NODE_R = 62;

/* 각 상태의 입자 배열 그리기 */
function particlesFor(state, cx, cy) {
  let pts = [];
  if (state === "solid") {
    // 규칙적으로 빽빽하게 배열
    for (let r = -1; r <= 1; r++) {
      for (let c = -1; c <= 1; c++) {
        pts.push([cx + c * 24, cy + r * 24]);
      }
    }
  } else if (state === "liquid") {
    // 가까이 붙어 있지만 배열이 불규칙
    pts = [
      [cx - 26, cy - 18], [cx + 2, cy - 26], [cx + 28, cy - 12],
      [cx - 30, cy + 12], [cx - 4, cy + 4], [cx + 24, cy + 16],
      [cx - 14, cy + 32], [cx + 14, cy + 34]
    ];
  } else {
    // 멀리 흩어져 자유롭게 운동
    pts = [
      [cx - 34, cy - 30], [cx + 26, cy - 34], [cx + 40, cy + 6],
      [cx - 8, cy - 4], [cx - 40, cy + 18], [cx + 12, cy + 32]
    ];
  }
  return pts.map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="var(--chalk)" opacity="0.85"/>`
  ).join("");
}

/* 두 노드 사이의 화살표 좌표를 계산 (평행하게 어긋나도록 offset 적용) */
function arrowGeometry(fromKey, toKey, offset) {
  const a = NODE_POS[fromKey], b = NODE_POS[toKey];
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const px = -uy, py = ux; // 수직 방향
  const gap = NODE_R + 12;
  return {
    x1: a.x + ux * gap + px * offset,
    y1: a.y + uy * gap + py * offset,
    x2: b.x - ux * gap + px * offset,
    y2: b.y - uy * gap + py * offset
  };
}

/* 다이어그램 전체 SVG 생성
   selectedKeys: 현재 선택된 화살표 key 배열
   reveal: 채점 후 정답/오답을 표시할지 여부 (null이면 표시 안 함) */
function transitionDiagramSVG(selectedKeys = [], reveal = null) {
  // 노드(고체/액체/기체) 그리기
  const nodes = Object.entries(NODE_POS).map(([key, pos]) => {
    // 삼각형 꼭대기에 있는 노드는 이름표를 원 위에 두어 화살표와 겹치지 않게 합니다.
    const isTop = pos.y < 250;
    const labelY = isTop ? pos.y - NODE_R - 16 : pos.y + NODE_R + 28;
    return `
    <g>
      <circle cx="${pos.x}" cy="${pos.y}" r="${NODE_R}" fill="var(--bg-panel-2)" stroke="var(--chalk-dim)" stroke-width="2"/>
      ${particlesFor(key, pos.x, pos.y)}
      <text x="${pos.x}" y="${labelY}" text-anchor="middle"
            font-size="26" font-family="var(--font-display)" fill="var(--gold)">${pos.label}</text>
    </g>`;
  }).join("");

  // 화살표 6개 — 같은 변끼리 서로 어긋나게 배치
  // 화살표의 수직 방향은 진행 방향을 따라 계산되므로, 서로 반대로 향하는 짝에
  // 같은 offset 값을 주면 자동으로 반대편으로 갈라집니다.
  const OFFSET = 30;
  const offsets = {
    yunghae: OFFSET, eunggo: OFFSET,           // 고체 ↔ 액체
    gihwa: OFFSET, aekhwa: OFFSET,             // 액체 ↔ 기체
    seunghwa_up: OFFSET, seunghwa_down: OFFSET // 고체 ↔ 기체
  };

  const arrows = TRANSITIONS.map(t => {
    const g = arrowGeometry(t.from, t.to, offsets[t.key]);
    const selected = selectedKeys.includes(t.key);

    let stroke = "var(--chalk-dim)";
    let width = 4;
    if (selected) { stroke = "var(--gold)"; width = 7; }
    if (reveal) {
      const shouldPick = t.flow === reveal;
      if (selected && shouldPick) stroke = "var(--absorb)";
      else if (selected && !shouldPick) stroke = "var(--danger)";
      else if (!selected && shouldPick) { stroke = "var(--absorb)"; width = 6; }
    }

    // 라벨 위치: 각 화살표의 바깥쪽으로 더 밀어내어 짝끼리 겹치지 않게 함
    const mx = (g.x1 + g.x2) / 2, my = (g.y1 + g.y2) / 2;
    const dx = g.x2 - g.x1, dy = g.y2 - g.y1;
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len; // 화살표에 수직인 방향
    const sign = Math.sign(offsets[t.key]) || 1;
    const lx = mx + px * sign * 30;
    const ly = my + py * sign * 30 + 7;

    return `
      <g class="tr-arrow ${selected ? 'is-selected' : ''}" data-key="${t.key}" role="button" tabindex="0"
         aria-label="${t.label} ${NODE_POS[t.from].label}에서 ${NODE_POS[t.to].label}로">
        <line x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}"
              stroke="transparent" stroke-width="42" stroke-linecap="round"/>
        <line x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}"
              stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"
              marker-end="url(#ah-${t.key})"/>
        <text x="${lx}" y="${ly}" text-anchor="middle" font-size="21"
              font-family="var(--font-display)" fill="${selected || (reveal && stroke !== 'var(--chalk-dim)') ? stroke : 'var(--chalk)'}">${t.label}</text>
      </g>`;
  }).join("");

  // 화살표 머리 정의 (선 색과 맞추기 위해 key별로 생성)
  const markers = TRANSITIONS.map(t => {
    const g = arrowGeometry(t.from, t.to, offsets[t.key]);
    const selected = selectedKeys.includes(t.key);
    let color = "var(--chalk-dim)";
    if (selected) color = "var(--gold)";
    if (reveal) {
      const shouldPick = t.flow === reveal;
      if (selected && shouldPick) color = "var(--absorb)";
      else if (selected && !shouldPick) color = "var(--danger)";
      else if (!selected && shouldPick) color = "var(--absorb)";
    }
    return `<marker id="ah-${t.key}" viewBox="0 0 10 10" refX="8" refY="5"
              markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="${color}"/>
            </marker>`;
  }).join("");

  return `
    <svg viewBox="0 0 640 545" class="tr-diagram" xmlns="http://www.w3.org/2000/svg">
      <defs>${markers}</defs>
      ${arrows}
      ${nodes}
    </svg>`;
}
