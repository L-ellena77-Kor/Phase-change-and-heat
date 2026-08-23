/* ============================================================
   네드 & MJ — 오프닝 연출
   구조: walkx(가로 이동) > 그림자 + walky(점프) > turn(마주보기) > 몸 + 팔
   네드는 왼쪽에서, MJ는 오른쪽에서 달려와 점프 하이파이브를 합니다.
   네드: 퉁퉁한 체형 · 갈색 피부 · 삼각플라스크
   MJ:   뽀글머리 · 디지털 온도계
   ============================================================ */

const HIGHFIVE_SCENE_SVG = `
<svg viewBox="0 0 360 282" xmlns="http://www.w3.org/2000/svg" class="hf-svg">
  <!-- ===== 네드 (남학생 · 왼쪽에서 등장) ===== -->
  <g id="walkx-chocho">
    <ellipse class="ground-shadow" id="sh-chocho" cx="100" cy="240" rx="52" ry="8" fill="#000" opacity="0.22"/>
    <g class="name-tag">
      <rect x="60" y="250" width="80" height="28" rx="14" fill="#24473F" stroke="#5FD3C4" stroke-width="2.5"/>
      <text x="100" y="270" text-anchor="middle" font-size="21" font-family="'Do Hyeon', sans-serif" fill="#5FD3C4">네드</text>
    </g>
    <g id="walky-chocho">
    <g id="turn-chocho">
      <!-- 바깥쪽 팔 + 삼각플라스크 -->
      <path d="M70 178 Q44 192 34 204" stroke="#2E5B52" stroke-width="17" stroke-linecap="round" fill="none"/>
      <g transform="translate(6 184)">
        <path d="M20 4 v16 L6 48 a6 6 0 0 0 5 9 h30 a6 6 0 0 0 5 -9 L32 20 V4 z"
              fill="#5FD3C4" fill-opacity=".3" stroke="#5FD3C4" stroke-width="3.5"/>
        <path d="M11 40 h30 l4 8 a6 6 0 0 1 -5 9 h-28 a6 6 0 0 1 -5 -9 z" fill="#5FD3C4" fill-opacity=".75"/>
        <rect x="15" y="0" width="22" height="7" rx="3" fill="#5FD3C4"/>
      </g>
      <!-- 몸통 (통통한 체형) -->
      <path d="M64 232 V180 a36 32 0 0 1 72 0 v52 z" fill="#2E5B52"/>
      <!-- 안쪽 팔: 내린 자세 / 번쩍 든 자세 -->
      <g id="armdown-chocho">
        <path d="M134 182 Q148 202 148 218" stroke="#2E5B52" stroke-width="17" stroke-linecap="round" fill="none"/>
        <circle cx="148" cy="222" r="10" fill="#C68642"/>
      </g>
      <g id="armup-chocho">
        <path d="M134 180 Q158 130 166 68" stroke="#2E5B52" stroke-width="17" stroke-linecap="round" fill="none"/>
        <path d="M166 66 q-4 -16 6 -20 q10 -3 12 10 q9 -6 13 3 q7 -2 6 8 q-1 14 -14 20 q-16 6 -23 -21 z" fill="#C68642"/>
      </g>
      <!-- 머리 (둥글고 큼직하게) -->
      <circle cx="100" cy="114" r="41" fill="#C68642"/>
      <!-- 통통한 볼 -->
      <circle cx="72" cy="128" r="9" fill="#A66A2E" opacity=".45"/>
      <circle cx="128" cy="128" r="9" fill="#A66A2E" opacity=".45"/>
      <!-- 머리카락: 짧고 각진 스타일 -->
      <path d="M59 110 Q59 62 100 62 Q141 62 141 110 Q134 88 120 83 Q100 92 80 85 Q66 90 59 110 Z" fill="#2B2320"/>
      <!-- 눈: 외꺼풀, 직선형 날카로운 눈매 (눈썹 없음) -->
      <path d="M78 114 L96 110" stroke="#2B2320" stroke-width="5" stroke-linecap="round"/>
      <path d="M104 110 L122 114" stroke="#2B2320" stroke-width="5" stroke-linecap="round"/>
      <!-- 웃는 입 -->
      <path d="M86 133 Q100 143 114 133" stroke="#6B3A1E" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>
    </g>
  </g>

  <!-- ===== MJ (여학생 · 오른쪽에서 등장) ===== -->
  <g id="walkx-dangdang">
    <ellipse class="ground-shadow" id="sh-dangdang" cx="260" cy="240" rx="44" ry="7" fill="#000" opacity="0.22"/>
    <g class="name-tag">
      <rect x="222" y="250" width="76" height="28" rx="14" fill="#24473F" stroke="#FF8A5C" stroke-width="2.5"/>
      <text x="260" y="270" text-anchor="middle" font-size="21" font-family="'Do Hyeon', sans-serif" fill="#FF8A5C">MJ</text>
    </g>
    <g id="walky-dangdang">
    <g id="turn-dangdang">
      <!-- 길게 늘어뜨린 곱슬머리 (팔·몸통 뒤로 가도록 먼저 그림) -->
      <g fill="#4A2E22">
        <circle cx="224" cy="142" r="16"/><circle cx="218" cy="164" r="15"/>
        <circle cx="222" cy="186" r="14"/><circle cx="230" cy="205" r="13"/>
        <circle cx="240" cy="219" r="11"/>
        <circle cx="296" cy="142" r="16"/><circle cx="302" cy="164" r="15"/>
        <circle cx="298" cy="186" r="14"/><circle cx="290" cy="205" r="13"/>
        <circle cx="280" cy="219" r="11"/>
      </g>
      <!-- 바깥쪽 팔 + 탐침이 달린 디지털 온도계 -->
      <path d="M282 168 Q310 182 320 196" stroke="#8A5238" stroke-width="15" stroke-linecap="round" fill="none"/>
      <g transform="translate(307 160)">
        <rect x="0" y="0" width="23" height="42" rx="7" fill="#FF8A5C" fill-opacity=".3" stroke="#FF8A5C" stroke-width="3.5"/>
        <rect x="5" y="7" width="13" height="13" rx="2" fill="#FF8A5C"/>
        <path d="M6 27 h11 M6 33 h11" stroke="#FF8A5C" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M11.5 42 V64" stroke="#C9D6D2" stroke-width="4" stroke-linecap="round"/>
        <circle cx="11.5" cy="66" r="3.4" fill="#C9D6D2"/>
      </g>
      <!-- 몸통 -->
      <path d="M234 232 V172 a26 26 0 0 1 52 0 v60 z" fill="#8A5238"/>
      <!-- 안쪽 팔 -->
      <g id="armdown-dangdang">
        <path d="M234 174 Q220 196 220 214" stroke="#8A5238" stroke-width="15" stroke-linecap="round" fill="none"/>
        <circle cx="220" cy="218" r="9" fill="#FFE3C4"/>
      </g>
      <g id="armup-dangdang">
        <path d="M234 172 Q208 128 194 66" stroke="#8A5238" stroke-width="15" stroke-linecap="round" fill="none"/>
        <path d="M194 66 q4 -16 -6 -20 q-10 -3 -12 10 q-9 -6 -13 3 q-7 -2 -6 8 q1 14 14 20 q16 6 23 -21 z" fill="#FFE3C4"/>
      </g>
      <!-- 머리 위쪽 곱슬 뭉치 -->
      <g fill="#4A2E22">
        <circle cx="222" cy="128" r="16"/><circle cx="220" cy="104" r="16"/>
        <circle cx="230" cy="84" r="16"/><circle cx="248" cy="73" r="16"/>
        <circle cx="270" cy="72" r="16"/><circle cx="289" cy="82" r="16"/>
        <circle cx="299" cy="102" r="16"/><circle cx="300" cy="126" r="15"/>
      </g>
      <!-- 얼굴 -->
      <circle cx="260" cy="118" r="37" fill="#FFE3C4"/>
      <!-- 앞머리 곱슬 -->
      <g fill="#4A2E22">
        <circle cx="234" cy="100" r="12"/><circle cx="248" cy="90" r="12"/>
        <circle cx="264" cy="88" r="12"/><circle cx="280" cy="94" r="12"/>
        <circle cx="290" cy="108" r="11"/>
      </g>
      <!-- 눈썹 -->
      <path d="M238 111 Q247 105 256 110" stroke="#4A2E22" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M264 110 Q273 105 282 111" stroke="#4A2E22" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <!-- 눈: 크고 둥글고 반짝임 -->
      <circle cx="247" cy="126" r="10" fill="#2B2320"/>
      <circle cx="275" cy="126" r="10" fill="#2B2320"/>
      <circle cx="250.5" cy="122" r="3.6" fill="#fff"/>
      <circle cx="278.5" cy="122" r="3.6" fill="#fff"/>
      <circle cx="244" cy="131" r="1.8" fill="#fff" opacity=".8"/>
      <circle cx="272" cy="131" r="1.8" fill="#fff" opacity=".8"/>
      <!-- 웃는 입 -->
      <path d="M249 143 Q260 152 271 143" stroke="#A65A38" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>
    </g>
  </g>

  <!-- ===== 하이파이브 순간의 반짝임 ===== -->
  <g id="hf-spark" opacity="0">
    <path d="M175 48 l5 -22 l5 22 l22 5 l-22 5 l-5 22 l-5 -22 l-22 -5 z" fill="#FFD166"/>
    <path d="M140 38 l3 -12 l3 12 l12 3 l-12 3 l-3 12 l-3 -12 l-12 -3 z" fill="#FFD166" opacity=".85"/>
    <path d="M216 40 l2.5 -10 l2.5 10 l10 2.5 l-10 2.5 l-2.5 10 l-2.5 -10 l-10 -2.5 z" fill="#FFD166" opacity=".85"/>
  </g>
</svg>`;

/* ============================================================
   거미줄을 타고 날아다니는 깜짝 손님
   1호: 왼쪽 → 오른쪽 (도중에 오른쪽 거미줄이 붙음)
   2호: 오른쪽 → 왼쪽 (도중에 왼쪽 거미줄이 붙음)
   3호: 왼쪽 → 가운데로 날아와 MJ 옆에 웅크려 앉음 (계속 남아 있음)
   (원작 의상을 그대로 옮기지 않고 이 앱의 색으로 새로 그린 인물입니다)
   ============================================================ */
const SWINGER_SVG = `
<svg viewBox="0 0 360 282" xmlns="http://www.w3.org/2000/svg" class="swing-layer" aria-hidden="true">
  <g class="web-deco" id="web-right" stroke="#F2EFE6" fill="none" stroke-width="1.8" stroke-linecap="round">
    <g transform="translate(360 0) scale(-1 1)">
      <g>
        <path d="M0 0 L86 0 M0 0 L83 22 M0 0 L74 43 M0 0 L61 61 M0 0 L43 74 M0 0 L22 83 M0 0 L0 86"/>
        <path d="M26 0 A34 34 0 0 1 0 26"/>
        <path d="M48 0 A62 62 0 0 1 0 48"/>
        <path d="M70 0 A91 91 0 0 1 0 70"/>
        <path d="M86 0 A112 112 0 0 1 0 86"/>
      </g>
    </g>
  </g>
  <g class="web-deco" id="web-left" stroke="#F2EFE6" fill="none" stroke-width="1.8" stroke-linecap="round">
    <g>
      <path d="M0 0 L86 0 M0 0 L83 22 M0 0 L74 43 M0 0 L61 61 M0 0 L43 74 M0 0 L22 83 M0 0 L0 86"/>
        <path d="M26 0 A34 34 0 0 1 0 26"/>
        <path d="M48 0 A62 62 0 0 1 0 48"/>
        <path d="M70 0 A91 91 0 0 1 0 70"/>
        <path d="M86 0 A112 112 0 0 1 0 86"/>
    </g>
  </g>

  <g id="swing-x">
    <g id="swing-y">
      <g id="swing-rig">
        <path id="web-line" d="M0 4 V-120" stroke="#F2EFE6" stroke-width="2.4" opacity=".75"
              stroke-dasharray="7 5" stroke-linecap="round"/>
        <g transform="translate(0 4) scale(1.45)">
          <circle cx="0" cy="0" r="4.4" fill="#FFD9B0"/>
          <path d="M0 3 L9 21" stroke="#E05B5B" stroke-width="6" stroke-linecap="round"/>
          <path d="M10 20 q9 3 8 13 l-2 13 q-9 3 -13 -3 l-1 -13 q0 -8 8 -10z" fill="#E05B5B"/>
          <path d="M12 26 L27 33" stroke="#E05B5B" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="29" cy="34" r="4" fill="#FFD9B0"/>
          <path d="M8 45 q-9 9 -17 11" stroke="#4A6FD8" stroke-width="6" fill="none" stroke-linecap="round"/>
          <path d="M15 46 q10 7 11 17" stroke="#4A6FD8" stroke-width="6" fill="none" stroke-linecap="round"/>
          <circle cx="-1" cy="28" r="9" fill="#E05B5B"/>
          <path d="M-7 26 q4 -4 7 0 q-4 4 -7 0z" fill="#F2EFE6"/>
          <path d="M1 26 q4 -4 7 0 q-4 4 -7 0z" fill="#F2EFE6"/>
        </g>
      </g>
    </g>
  </g>

  <g transform="translate(184 238)">
    <g id="perch">
      <ellipse cx="0" cy="2" rx="30" ry="5" fill="#000" opacity=".22"/>
      <g transform="scale(1.35)">
        <!-- 다리: 무릎을 옆으로 벌려 세우고 발은 바닥에 -->
        <path d="M-4 -18 L-24 -38 L-17 -2" stroke="#4A6FD8" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M4 -18 L24 -40 L17 -2" stroke="#4A6FD8" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- 등을 둥글게 만 몸통 -->
        <path d="M-8 -41 q8 -5 16 0 l3 21 q-11 5 -22 0z" fill="#E05B5B"/>
        <!-- 바닥을 짚은 팔 -->
        <path d="M-8 -40 L-22 -7" stroke="#E05B5B" stroke-width="5.5" fill="none" stroke-linecap="round"/>
        <circle cx="-23" cy="-4" r="4.2" fill="#FFD9B0"/>
        <!-- 무릎에 걸친 팔 -->
        <path d="M8 -40 L22 -37" stroke="#E05B5B" stroke-width="5.5" fill="none" stroke-linecap="round"/>
        <circle cx="24" cy="-37" r="4" fill="#FFD9B0"/>
        <!-- 고개를 살짝 숙인 머리 -->
        <circle cx="0" cy="-50" r="9.5" fill="#E05B5B"/>
        <path d="M-7 -52 q4.8 -4.8 8 0 q-4.8 4.8 -8 0z" fill="#F2EFE6"/>
        <path d="M1 -52 q4.8 -4.8 8 0 q-4.8 4.8 -8 0z" fill="#F2EFE6"/>
      </g>
    </g>
  </g>
</svg>`;
