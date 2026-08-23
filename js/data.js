/* ============================================================
   상태변화와 열의 출입 퀴즈 — 문항 데이터
   출처: 초당중학교 1학년 과학 수행평가 대비 자료 (19개 상황)
   ============================================================ */

// 간단한 라인아트 SVG 아이콘 (경량화를 위해 인라인 문자열로 관리)
// 색상은 CSS 변수를 그대로 사용해 다크/라이트 전환에도 대응
const ICONS = {
  // ① 열날 때 물수건
  towel: `<svg viewBox="0 0 100 100">
    <path d="M30 20 q5 -9 0 -16 M50 18 q6 -10 0 -18 M70 20 q5 -9 0 -16" stroke="#5FD3C4" stroke-width="3" fill="none" opacity=".65" stroke-linecap="round"/>
    <rect x="6" y="70" width="88" height="20" rx="9" fill="#3A6B62"/>
    <circle cx="50" cy="58" r="24" fill="#FFD9B0"/>
    <path d="M26 54 q2 -22 24 -22 q22 0 24 22 q-10 -10 -24 -8 q-14 -2 -24 8z" fill="#2B2320"/>
    <rect x="26" y="44" width="48" height="13" rx="6.5" fill="#5FD3C4"/>
    <path d="M32 50.5 h36" stroke="#F2EFE6" stroke-width="2" opacity=".45" stroke-linecap="round"/>
    <path d="M38 63 q4 3 8 0 M54 63 q4 3 8 0" stroke="#2B2320" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M45 72 q5 3 10 0" stroke="#A65A38" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  </svg>`,

  // ② 아이스크림 상자 속 드라이아이스
  ice_box: `<svg viewBox="0 0 100 100">
    <path d="M52 44 q8 -11 18 -5 M58 34 q10 -10 18 -3" stroke="#F2EFE6" stroke-width="3.5" fill="none" opacity=".55" stroke-linecap="round"/>
    <path d="M14 44 L26 24 h60 l-12 20" fill="#5FD3C4" fill-opacity=".14" stroke="#5FD3C4" stroke-width="3" stroke-linejoin="round"/>
    <rect x="14" y="44" width="72" height="44" rx="6" fill="#5FD3C4" fill-opacity=".2" stroke="#5FD3C4" stroke-width="3"/>
    <path d="M14 52 h72" stroke="#5FD3C4" stroke-width="3"/>
    <path d="M30 62 l7 22 l7 -22z" fill="#FFD166"/>
    <circle cx="37" cy="61" r="8" fill="#FF8A5C"/>
    <rect x="52" y="62" width="14" height="13" rx="3" fill="#F2EFE6" opacity=".85"/>
    <rect x="66" y="68" width="11" height="10" rx="3" fill="#F2EFE6" opacity=".7"/>
  </svg>`,

  // ③ 파라핀 온열 치료
  paraffin: `<svg viewBox="0 0 100 100">
    <defs>
      <clipPath id="pf-hand">
        <rect x="27" y="20" width="46" height="30" rx="14"/>
        <rect x="24" y="24" width="11" height="26" rx="5.5" transform="rotate(28 30 32)"/>
        <rect x="29" y="44" width="10" height="28" rx="5"/>
        <rect x="41" y="46" width="10" height="30" rx="5"/>
        <rect x="53" y="45" width="10" height="29" rx="5"/>
        <rect x="65" y="42" width="9" height="24" rx="4.5"/>
      </clipPath>
    </defs>
    <path d="M34 2 h32 v10 q-16 5 -32 0z" fill="#5FD3C4" fill-opacity=".7" stroke="#5FD3C4" stroke-width="2.4"/>
    <rect x="41" y="10" width="18" height="14" rx="7" fill="#FFD9B0" stroke="#E0B48A" stroke-width="1.8"/>
    <g fill="#FFD9B0" stroke="#E0B48A" stroke-width="1.8" stroke-linejoin="round">
      <rect x="27" y="20" width="46" height="30" rx="14"/>
      <rect x="24" y="24" width="11" height="26" rx="5.5" transform="rotate(28 30 32)"/>
      <rect x="29" y="44" width="10" height="28" rx="5"/>
      <rect x="41" y="46" width="10" height="30" rx="5"/>
      <rect x="53" y="45" width="10" height="29" rx="5"/>
      <rect x="65" y="42" width="9" height="24" rx="4.5"/>
    </g>
    <g clip-path="url(#pf-hand)">
      <path d="M10 34 q11 -9 22 -3 q11 6 22 -1 q11 -7 34 -2 V96 H10 Z" fill="#FFD166" fill-opacity=".85"/>
      <path d="M10 34 q11 -9 22 -3 q11 6 22 -1 q11 -7 34 -2" fill="none" stroke="#E8B93F" stroke-width="3"/>
    </g>
    <path d="M34 74 q0 6 2.8 6 q2.8 0 2.8 -6z" fill="#FFD166"/>
    <path d="M46 78 q0 6 2.8 6 q2.8 0 2.8 -6z" fill="#FFD166" opacity=".9"/>
    <path d="M58 76 q0 5 2.5 5 q2.5 0 2.5 -5z" fill="#FFD166" opacity=".8"/>
    <ellipse cx="50" cy="92" rx="30" ry="7" fill="#FFD166" fill-opacity=".7" stroke="#FFD166" stroke-width="2.6"/>
  </svg>`,

  // ④ 양가죽 물주머니
  waterbag: `<svg viewBox="0 0 100 100">
    <path d="M40 26 q10 -14 26 -6" stroke="#8A5238" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M26 44 q6 -14 20 -16 q16 -2 26 8 q14 12 10 30 q-4 18 -24 22 q-22 4 -32 -12 q-8 -14 0 -32z" fill="#C08552" stroke="#8A5238" stroke-width="3"/>
    <path d="M40 24 q6 -8 14 -4 l3 8 q-9 4 -15 1z" fill="#8A5238"/>
    <path d="M30 48 q22 10 42 -2" stroke="#8A5238" stroke-width="2.6" fill="none" opacity=".7"/>
    <path d="M30 48 q22 10 42 -2" stroke="#FFD166" stroke-width="1.6" fill="none" opacity=".35" stroke-dasharray="3 4"/>
    <path d="M34 68 q18 8 34 -2" stroke="#8A5238" stroke-width="2" fill="none" opacity=".4"/>
    <path d="M70 82 q3.6 5 0 8.4 a4.2 4.2 0 0 1 -5.8 -3.6z" fill="#5FD3C4"/>
    <path d="M34 84 q3 4 0 6.6 a3.3 3.3 0 0 1 -4.6 -3z" fill="#5FD3C4" opacity=".8"/>
    <circle cx="52" cy="88" r="2.4" fill="#5FD3C4" opacity=".6"/>
  </svg>`,

  // ⑤ 사과꽃 냉해 예방
  apple: `<svg viewBox="0 0 100 100">
    <path d="M12 86 q14 -32 40 -44" stroke="#6B4A2F" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M30 64 q12 -10 22 -3 q-10 10 -22 3z" fill="#5FD3C4" fill-opacity=".7"/>
    <circle cx="64" cy="36" r="22" fill="#A8E6F0" fill-opacity=".3" stroke="#A8E6F0" stroke-width="2.5"/>
    <g fill="#F2EFE6">
      <ellipse cx="64" cy="25" rx="6.5" ry="8"/>
      <ellipse cx="74" cy="32" rx="8" ry="6.5"/>
      <ellipse cx="70" cy="44" rx="6.5" ry="8"/>
      <ellipse cx="58" cy="44" rx="6.5" ry="8"/>
      <ellipse cx="54" cy="32" rx="8" ry="6.5"/>
    </g>
    <circle cx="64" cy="35" r="6" fill="#FFD166"/>
    <path d="M46 20 l3 -6 l3 6 l6 3 l-6 3 l-3 6 l-3 -6 l-6 -3z" fill="#A8E6F0" opacity=".9"/>
  </svg>`,

  // ⑥ 더운 여름 마당에 물 뿌리기
  yard: `<svg viewBox="0 0 100 100">
    <circle cx="76" cy="20" r="11" fill="#FFD166" fill-opacity=".55"/>
    <path d="M8 82 h84" stroke="#8A5238" stroke-width="6" stroke-linecap="round"/>
    <rect x="10" y="60" width="9" height="20" rx="3" fill="#B9C7C1" fill-opacity=".6"/>
    <path d="M20 62 q22 -26 46 -6" stroke="#5FD3C4" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-dasharray="1 8"/>
    <path d="M20 66 q26 -20 52 4" stroke="#5FD3C4" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-dasharray="1 8" opacity=".8"/>
    <path d="M20 70 q28 -12 56 10" stroke="#5FD3C4" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-dasharray="1 8" opacity=".6"/>
    <ellipse cx="64" cy="80" rx="20" ry="4.5" fill="#5FD3C4" opacity=".45"/>
  </svg>`,

  // ⑦ 스팀 소독기 (젖병 소독기)
  steamer: `<svg viewBox="0 0 100 100">
    <rect x="44" y="10" width="14" height="9" rx="4" fill="#B9C7C1"/>
    <rect x="14" y="19" width="72" height="13" rx="5" fill="#F2EFE6" fill-opacity=".3" stroke="#F2EFE6" stroke-width="3"/>
    <rect x="14" y="32" width="72" height="54" rx="7" fill="#F2EFE6" fill-opacity=".12" stroke="#F2EFE6" stroke-width="3"/>
    <g stroke="#F2EFE6" stroke-width="3.2" fill="none" opacity=".55" stroke-linecap="round">
      <path d="M33 52 q-7 -6 -1 -11 q6 -5 0 -9"/>
      <path d="M50 50 q-7 -6 -1 -11 q6 -5 0 -9"/>
      <path d="M67 52 q-7 -6 -1 -11 q6 -5 0 -9"/>
    </g>
    <g fill="#5FD3C4" fill-opacity=".45" stroke="#5FD3C4" stroke-width="2.5" stroke-linejoin="round">
      <path d="M28 62 q0 -4 4 -6 v-2 h10 v2 q4 2 4 6 v16 h-18z"/>
      <path d="M54 62 q0 -4 4 -6 v-2 h10 v2 q4 2 4 6 v16 h-18z"/>
    </g>
    <path d="M35 54 q2 -6 2 -8 M61 54 q2 -6 2 -8" stroke="#5FD3C4" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="14" y="78" width="72" height="8" rx="4" fill="#B9C7C1" fill-opacity=".35"/>
    <circle cx="74" cy="82" r="3" fill="#FF8A5C"/>
  </svg>`,

  // ⑧ 냉장고 안 증발기
  fridge_evap: `<svg viewBox="0 0 100 100">
    <rect x="22" y="8" width="56" height="84" rx="8" fill="#B9C7C1" fill-opacity=".16" stroke="#B9C7C1" stroke-width="3"/>
    <path d="M22 38 h56" stroke="#B9C7C1" stroke-width="3"/>
    <rect x="68" y="20" width="4" height="12" rx="2" fill="#B9C7C1"/>
    <rect x="68" y="46" width="4" height="12" rx="2" fill="#B9C7C1"/>
    <path d="M30 16 h40 M30 24 h40 M30 32 h40" stroke="#5FD3C4" stroke-width="3" stroke-linecap="round"/>
    <g stroke="#5FD3C4" stroke-width="2.6" stroke-linecap="round">
      <path d="M50 52 v28 M38 58 l24 16 M62 58 l-24 16"/>
      <path d="M50 52 l-4 5 M50 52 l4 5 M50 80 l-4 -5 M50 80 l4 -5"/>
    </g>
  </svg>`,

  // ⑨ 냉장고 뒤쪽 응축기
  fridge_cond: `<svg viewBox="0 0 100 100">
    <rect x="10" y="8" width="52" height="84" rx="8" fill="#B9C7C1" fill-opacity=".16" stroke="#B9C7C1" stroke-width="3"/>
    <path d="M10 38 h52" stroke="#B9C7C1" stroke-width="3"/>
    <path d="M64 26 h24 M64 38 h24 M64 50 h24 M64 62 h24 M64 74 h24" stroke="#FF8A5C" stroke-width="3" stroke-linecap="round"/>
    <path d="M88 26 v12 M64 38 v12 M88 50 v12 M64 62 v12" stroke="#FF8A5C" stroke-width="3" fill="none"/>
    <path d="M72 18 q4 -7 0 -12 M84 18 q4 -7 0 -12" stroke="#FF8A5C" stroke-width="2.8" fill="none" opacity=".75" stroke-linecap="round"/>
  </svg>`,

  // ⑩ 항아리 냉장고
  jar_fridge: `<svg viewBox="0 0 100 100">
    <path d="M8 88 q42 -14 84 0 v8 h-84z" fill="#FFD166" fill-opacity=".35"/>
    <path d="M8 88 q42 -14 84 0" stroke="#FFD166" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M28 42 q0 -20 22 -20 q22 0 22 20 l-3 32 q-1 12 -19 12 q-18 0 -19 -12z" fill="#C08552" stroke="#8A5238" stroke-width="3"/>
    <path d="M26 40 q24 -12 48 0 q-4 8 -24 8 q-20 0 -24 -8z" fill="#5FD3C4" fill-opacity=".45" stroke="#5FD3C4" stroke-width="2.4"/>
    <path d="M32 58 q18 7 36 0" stroke="#8A5238" stroke-width="2.2" fill="none" opacity=".45"/>
    <path d="M34 70 q16 6 32 0" stroke="#8A5238" stroke-width="1.8" fill="none" opacity=".3"/>
    <circle cx="33" cy="64" r="3" fill="#5FD3C4" opacity=".9"/>
    <circle cx="69" cy="58" r="2.6" fill="#5FD3C4" opacity=".75"/>
    <path d="M67 70 q3 4 0 6.6 a3.3 3.3 0 0 1 -4.6 -3z" fill="#5FD3C4"/>
    <path d="M31 76 q2.6 3.6 0 5.8 a2.9 2.9 0 0 1 -4 -2.6z" fill="#5FD3C4" opacity=".8"/>
  </svg>`,

  // ⑪ 액체 이산화탄소 카트리지 (탄산수 제조기)
  co2: `<svg viewBox="0 0 100 100">
    <rect x="40" y="8" width="18" height="24" rx="5" fill="#B9C7C1" fill-opacity=".5" stroke="#B9C7C1" stroke-width="2.5"/>
    <path d="M44 8 h10 v-4 h-10z" fill="#B9C7C1"/>
    <rect x="32" y="32" width="34" height="12" rx="4" fill="#B9C7C1" fill-opacity=".3" stroke="#B9C7C1" stroke-width="2.5"/>
    <path d="M38 50 h22 v28 a8 8 0 0 1 -8 8 h-6 a8 8 0 0 1 -8 -8z" fill="#5FD3C4" fill-opacity=".3" stroke="#5FD3C4" stroke-width="2.8"/>
    <path d="M43 44 h12 v6 h-12z" fill="#5FD3C4" fill-opacity=".5" stroke="#5FD3C4" stroke-width="2.5"/>
    <g fill="#5FD3C4">
      <circle cx="45" cy="72" r="3"/><circle cx="54" cy="66" r="2.4"/>
      <circle cx="48" cy="60" r="2"/><circle cx="55" cy="77" r="2.2"/>
    </g>
    <path d="M70 40 q8 -4 12 2 M72 50 q9 -2 11 5" stroke="#F2EFE6" stroke-width="2.8" fill="none" opacity=".5" stroke-linecap="round"/>
  </svg>`,

  // ⑫ 똑딱이 손난로
  handwarmer: `<svg viewBox="0 0 100 100">
    <path d="M28 24 q4 -8 0 -15 M50 21 q5 -9 0 -17 M72 24 q4 -8 0 -15" stroke="#FF8A5C" stroke-width="3.2" fill="none" opacity=".85" stroke-linecap="round"/>
    <rect x="14" y="38" width="72" height="46" rx="18" fill="#FF8A5C" fill-opacity=".58" stroke="#FF8A5C" stroke-width="3"/>
    <path d="M20 44 q10 -4 18 0" stroke="#F2EFE6" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>
    <g fill="#FFD166" fill-opacity=".8">
      <path d="M36 50 l3.4 7 l7 1.8 l-7 2.2 l-2.6 7 l-3.4 -7 l-7 -1.8 l7 -2.2z"/>
      <path d="M68 56 l2.8 5.6 l5.6 1.4 l-5.6 1.8 l-2 5.6 l-2.8 -5.6 l-5.6 -1.4 l5.6 -1.8z"/>
      <path d="M50 68 l2.4 4.8 l4.8 1.2 l-4.8 1.6 l-1.8 4.8 l-2.4 -4.8 l-4.8 -1.2 l4.8 -1.6z"/>
    </g>
    <rect x="41" y="53" width="20" height="9" rx="4.5" fill="#C9D6D2" stroke="#8A9A96" stroke-width="1.8"/>
    <path d="M45 57.5 h12" stroke="#8A9A96" stroke-width="1.6" stroke-linecap="round"/>
    <g stroke="#FFD166" stroke-width="2.8" stroke-linecap="round">
      <path d="M66 48 l6 -5"/>
      <path d="M70 57 h8"/>
      <path d="M66 67 l6 5"/>
    </g>
  </svg>`,

  // ⑬ 생선 주변에 얼음
  fish: `<svg viewBox="0 0 100 100">
    <ellipse cx="46" cy="46" rx="25" ry="13" fill="#8FB3C9" stroke="#5A7F94" stroke-width="2.8"/>
    <path d="M71 46 l15 -10 v20z" fill="#8FB3C9" stroke="#5A7F94" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M42 34 q7 -7 14 -2" stroke="#5A7F94" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="31" cy="43" r="3.4" fill="#2B2320"/>
    <path d="M52 40 q4 6 0 12" stroke="#5A7F94" stroke-width="2" fill="none" opacity=".6"/>
    <g fill="#A8E6F0" fill-opacity=".6" stroke="#A8E6F0" stroke-width="2.2">
      <rect x="10" y="64" width="20" height="18" rx="4"/>
      <rect x="34" y="70" width="18" height="14" rx="4"/>
      <rect x="56" y="64" width="20" height="18" rx="4"/>
      <rect x="78" y="72" width="14" height="12" rx="3"/>
    </g>
  </svg>`,

  // ⑭ 이글루 안에 물 뿌리기
  igloo: `<svg viewBox="0 0 100 100">
    <path d="M8 80 a40 36 0 0 1 80 0z" fill="#A8E6F0" fill-opacity=".3" stroke="#A8E6F0" stroke-width="3"/>
    <path d="M8 80 h80" stroke="#A8E6F0" stroke-width="3" stroke-linecap="round"/>
    <path d="M16 64 h64 M28 50 h40" stroke="#A8E6F0" stroke-width="2" opacity=".6"/>
    <path d="M38 80 v-13 a12 12 0 0 1 24 0 v13" fill="#16302C" stroke="#A8E6F0" stroke-width="3"/>
    <path d="M92 26 q-10 10 -14 22" stroke="#5FD3C4" stroke-width="3.2" fill="none" stroke-dasharray="1 7" stroke-linecap="round"/>
    <path d="M86 22 q-14 12 -20 26" stroke="#5FD3C4" stroke-width="3.2" fill="none" stroke-dasharray="1 7" stroke-linecap="round" opacity=".75"/>
    <rect x="86" y="14" width="10" height="12" rx="3" fill="#B9C7C1" fill-opacity=".6"/>
  </svg>`,

  // ⑮ 냉각 팩 주머니 조끼
  vest: `<svg viewBox="0 0 100 100">
    <path d="M34 16 L26 88 h48 L66 16 L50 28z" fill="#FFD166" fill-opacity=".32" stroke="#FFD166" stroke-width="3" stroke-linejoin="round"/>
    <path d="M29 56 h42" stroke="#F2EFE6" stroke-width="5" opacity=".65"/>
    <path d="M29 64 h42" stroke="#F2EFE6" stroke-width="2.5" opacity=".4"/>
    <rect x="33" y="34" width="14" height="16" rx="3" fill="#A8E6F0" fill-opacity=".8" stroke="#5FD3C4" stroke-width="2.2"/>
    <rect x="53" y="34" width="14" height="16" rx="3" fill="#A8E6F0" fill-opacity=".8" stroke="#5FD3C4" stroke-width="2.2"/>
    <path d="M50 28 v48" stroke="#FFD166" stroke-width="2" opacity=".5"/>
  </svg>`,

  // ⑯ 땀이 증발하면 체온이 낮아짐
  sweat: `<svg viewBox="0 0 100 100">
    <path d="M30 88 v-18 a16 16 0 0 1 32 0 v18z" fill="#5FD3C4" fill-opacity=".45"/>
    <circle cx="46" cy="44" r="20" fill="#FFD9B0"/>
    <path d="M26 40 q3 -20 20 -20 q17 0 20 20 q-9 -9 -20 -7 q-11 -2 -20 7z" fill="#2B2320"/>
    <path d="M37 46 h6 M50 46 h6" stroke="#2B2320" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M40 55 q6 5 12 0" stroke="#A65A38" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M70 40 q3.5 5 0 8 a4 4 0 0 1 -5.5 -3.5z" fill="#5FD3C4"/>
    <path d="M78 56 q3 4 0 6.5 a3.2 3.2 0 0 1 -4.5 -3z" fill="#5FD3C4" opacity=".8"/>
    <path d="M76 28 q5 -7 0 -13 M86 34 q5 -7 0 -13" stroke="#5FD3C4" stroke-width="2.6" fill="none" opacity=".65" stroke-linecap="round"/>
  </svg>`,

  // ⑰ 쿨링포그 (안개형 냉각)
  fog: `<svg viewBox="0 0 100 100">
    <path d="M14 90 V32 M50 90 V32 M86 90 V32" stroke="#8A5238" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 32 h84" stroke="#8A5238" stroke-width="6" stroke-linecap="round"/>
    <path d="M20 32 v6 M32 32 v6 M44 32 v6 M56 32 v6 M68 32 v6 M80 32 v6" stroke="#8A5238" stroke-width="3" opacity=".6"/>
    <circle cx="32" cy="40" r="3.6" fill="#C9D6D2"/>
    <circle cx="68" cy="40" r="3.6" fill="#C9D6D2"/>
    <g fill="#5FD3C4">
      <ellipse cx="34" cy="56" rx="22" ry="9" opacity=".3"/>
      <ellipse cx="66" cy="60" rx="24" ry="10" opacity=".26"/>
      <ellipse cx="48" cy="70" rx="30" ry="11" opacity=".22"/>
      <ellipse cx="40" cy="82" rx="26" ry="8" opacity=".16"/>
    </g>
    <g stroke="#F2EFE6" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".45">
      <path d="M22 52 h18 M50 58 h20 M30 66 h22 M58 74 h18"/>
    </g>
    <path d="M32 44 v5 M68 44 v5" stroke="#5FD3C4" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>
  </svg>`,

  // ⑱ 스팀 난방기의 방열판
  radiator: `<svg viewBox="0 0 100 100">
    <path d="M28 26 q5 -8 0 -14 M50 24 q6 -9 0 -16 M72 26 q5 -8 0 -14" stroke="#FF8A5C" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <rect x="16" y="36" width="68" height="46" rx="6" fill="#B9C7C1" fill-opacity=".18" stroke="#B9C7C1" stroke-width="3"/>
    <path d="M27 36 v46 M38 36 v46 M50 36 v46 M62 36 v46 M73 36 v46" stroke="#B9C7C1" stroke-width="3"/>
    <path d="M16 46 h68 M16 72 h68" stroke="#B9C7C1" stroke-width="3"/>
    <path d="M84 60 h8" stroke="#B9C7C1" stroke-width="4" stroke-linecap="round"/>
    <circle cx="50" cy="59" r="6" fill="#FF8A5C" fill-opacity=".5"/>
  </svg>`,

  // ⑲ 샤워 후 뿌옇게 흐려진 거울
  mirror: `<svg viewBox="0 0 100 100">
    <rect x="22" y="8" width="56" height="80" rx="9" fill="#B9C7C1" fill-opacity=".25" stroke="#B9C7C1" stroke-width="3"/>
    <rect x="28" y="14" width="44" height="68" rx="6" fill="#F2EFE6" fill-opacity=".3"/>
    <path d="M38 66 q6 -24 26 -36" stroke="#16302C" stroke-width="8" fill="none" stroke-linecap="round" opacity=".65"/>
    <g fill="#5FD3C4">
      <circle cx="36" cy="26" r="2.6" opacity=".8"/>
      <circle cx="60" cy="34" r="2.2" opacity=".7"/>
      <circle cx="44" cy="46" r="2.4" opacity=".75"/>
      <circle cx="64" cy="58" r="2.8" opacity=".7"/>
      <circle cx="35" cy="70" r="2.2" opacity=".65"/>
    </g>
    <path d="M62 72 q3 4 0 6.5 a3.2 3.2 0 0 1 -4.5 -3z" fill="#5FD3C4" opacity=".8"/>
  </svg>`
};

// 19개 상황 (2단계 데스매치용 — PDF 원본 순서/정답 그대로)
// underline: 상태가 변하기 전 물질의 이름 (문제 화면에서 밑줄로 표시됨)
const SITUATIONS = [
  { id: 1,  text: "몸에 열이 날 때 미지근한 물수건으로 몸을 닦아 준다.", underline: "물수건", icon: "towel", change: "기화", flow: "흡수" },
  { id: 2,  text: "아이스크림을 포장할 때 드라이아이스를 함께 넣어 준다.", underline: "드라이아이스", icon: "ice_box", change: "승화", flow: "흡수" },
  { id: 3,  text: "액체 파라핀에 손을 담갔다가 빼면 액체 파라핀이 굳는다.", underline: "액체 파라핀", icon: "paraffin", change: "응고", flow: "방출" },
  { id: 4,  text: "사막에서는 양가죽 물주머니를 사용하는데 물이 작은 틈으로 조금씩 새어 나온다.", underline: "물이", icon: "waterbag", change: "기화", flow: "흡수" },
  { id: 5,  text: "기온이 영하로 떨어질 때 농부는 사과꽃에 물을 뿌려 얼린다.", underline: "물을", icon: "apple", change: "응고", flow: "방출" },
  { id: 6,  text: "더운 여름 마당에 물을 뿌린다.", underline: "물을", icon: "yard", change: "기화", flow: "흡수" },
  { id: 7,  text: "수증기를 이용한 고온 살균 처리 장치(젖병 소독기)", underline: "수증기", icon: "steamer", change: "액화", flow: "방출" },
  { id: 8,  text: "냉장고 안 증발기에서는 액체 냉매가 기체로 된다.", underline: "액체 냉매", icon: "fridge_evap", change: "기화", flow: "흡수" },
  { id: 9,  text: "냉장고 뒤쪽 응축기에서 기체 냉매가 액체로 변한다.", underline: "기체 냉매", icon: "fridge_cond", change: "액화", flow: "방출" },
  { id: 10, text: "이집트에서는 물이 새어 나오는 초벌구이한 물항아리를 사용한다.", underline: "물이", icon: "jar_fridge", change: "기화", flow: "흡수" },
  { id: 11, text: "이산화탄소 카트리지를 터뜨리면 액체 이산화탄소가 빠져 나온다. (탄산수 제조기)", underline: "액체 이산화탄소", icon: "co2", change: "기화", flow: "흡수" },
  { id: 12, text: "똑딱이 손난로를 자극하면 안에 액체 물질이 단단하게 굳는다.", underline: "액체 물질", icon: "handwarmer", change: "응고", flow: "방출" },
  { id: 13, text: "생선 장수가 생선 주변에 얼음을 쌓아둔다.", underline: "얼음", icon: "fish", change: "융해", flow: "흡수" },
  { id: 14, text: "추운 겨울에는 이글루 안에 물을 뿌린다.", underline: "물을", icon: "igloo", change: "응고", flow: "방출" },
  { id: 15, text: "여름철 실외 근무자들은 냉각 팩(얼음) 주머니 조끼를 입는다.", underline: "냉각 팩(얼음)", icon: "vest", change: "융해", flow: "흡수" },
  { id: 16, text: "운동할 때 흘린 땀이 증발하면 체온이 낮아진다.", underline: "땀이", icon: "sweat", change: "기화", flow: "흡수" },
  { id: 17, text: "한여름 도심의 공원에 쿨링포그를 설치해 물을 안개처럼 뿌린다.", underline: "물을", icon: "fog", change: "기화", flow: "흡수" },
  { id: 18, text: "스팀 난방기의 방열판에서는 수증기가 물이 된다.", underline: "수증기", icon: "radiator", change: "액화", flow: "방출" },
  { id: 19, text: "샤워 후 욕실의 수증기가 닿은 거울이 뿌옇게 흐려진다.", underline: "수증기", icon: "mirror", change: "액화", flow: "방출" }
];

// 상황 문장에서 밑줄 대상 물질명에 <u> 태그를 씌워 반환
function situationHtml(s) {
  if (!s.underline) return s.text;
  const idx = s.text.indexOf(s.underline);
  if (idx === -1) return s.text;
  return s.text.slice(0, idx) +
    `<u class="subject">${s.underline}</u>` +
    s.text.slice(idx + s.underline.length);
}

// 배열 섞기 (Fisher-Yates)
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* 1단계 — 상태변화 삼각 다이어그램의 6개 화살표
   고체 · 액체 · 기체를 삼각형으로 배치하고, 그 사이 6개 변화를 직접 고르게 합니다. */
const TRANSITIONS = [
  { key: "yunghae",       label: "융해", from: "solid",  to: "liquid", flow: "흡수" },
  { key: "eunggo",        label: "응고", from: "liquid", to: "solid",  flow: "방출" },
  { key: "gihwa",         label: "기화", from: "liquid", to: "gas",    flow: "흡수" },
  { key: "aekhwa",        label: "액화", from: "gas",    to: "liquid", flow: "방출" },
  { key: "seunghwa_up",   label: "승화", from: "solid",  to: "gas",    flow: "흡수" },
  { key: "seunghwa_down", label: "승화", from: "gas",    to: "solid",  flow: "방출" }
];

// 단답형 정답 허용 목록 (증발은 오답 처리, 띄어쓰기는 관대하게 채점)
const VALID_CHANGE_NAMES = ["융해", "기화", "응고", "액화", "승화"];

function normalizeAnswer(str) {
  return (str || "").toString().replace(/\s+/g, "").trim();
}

function isCorrectShortAnswer(userInput, correctChange) {
  const norm = normalizeAnswer(userInput);
  if (norm === "증발") return false; // 증발은 오답 처리 (기화로만 인정)
  return norm === correctChange && VALID_CHANGE_NAMES.includes(norm);
}

// 1단계 두 문제: 흡수하는 변화 3개 고르기 / 방출하는 변화 3개 고르기
const STAGE1_QUESTS = [
  { direction: "흡수", label: "열을 흡수하는 변화" },
  { direction: "방출", label: "열을 방출하는 변화" }
];


/* ============================================================
   1단계 2)·3)번 — 가열 곡선 / 냉각 곡선 (장문형)
   맞춤법·띄어쓰기는 관대하게, 문장형·명사형 모두 정답 처리합니다.
   ============================================================ */

// 채점용 정규화: 공백·문장부호를 모두 제거
function normText(str) {
  return (str || "").toString().replace(/[\s.,·!?~"'()\[\]{}\-_/]/g, "");
}

// groups: [[동의어...], [동의어...]] — 각 묶음에서 하나씩 모두 들어 있어야 정답
function matchesAll(answer, groups) {
  const a = normText(answer);
  if (!a) return false;
  return groups.every(g => g.some(word => a.includes(normText(word))));
}

const CURVE_QUESTIONS = {
  heating: {
    key: "heating",
    label: "가열 곡선",
    intro: "다음 그래프는 어떤 <strong>고체</strong> 물질을 가열했을 때의 온도 변화를 나타낸 것입니다.",
    parts: [
      {
        q: "1) B-C 구간에서 일어나는 상태변화의 명칭",
        placeholder: "예: 승화",
        groups: [["융해"]],
        sample: "융해"
      },
      {
        q: "2) D-E 구간에서 일어나는 상태변화의 명칭",
        placeholder: "예: 승화",
        groups: [["기화"]],
        sample: "기화"
      },
      {
        q: "3) B-C 구간에서 물질은 어떤 상태로 존재하는가?",
        placeholder: "예: 고체, 액체",
        groups: [["고체"], ["액체"]],
        sample: "고체와 액체가 함께 존재한다"
      },
      {
        q: "4) D-E 구간에서 물질은 어떤 상태로 존재하는가?",
        placeholder: "예: 고체, 액체",
        groups: [["액체"], ["기체"]],
        sample: "액체와 기체가 함께 존재한다"
      },
      {
        q: "5) 계속 가열하는데도 B-C, D-E 구간에서 온도가 일정하게 유지되는 까닭을 쓰시오.",
        placeholder: "문장으로 써도 되고, '~때문' 처럼 끝내도 됩니다",
        groups: [
          ["열", "에너지"],
          ["상태변화", "상태", "융해", "기화", "녹", "끓"],
          ["사용", "쓰", "이용", "들어", "소모", "쓰임"]
        ],
        sample: "가해 준 열이 모두 상태변화에 사용되어 온도를 높이는 데 쓰이지 않기 때문"
      }
    ]
  },
  cooling: {
    key: "cooling",
    label: "냉각 곡선",
    intro: "다음 그래프는 어떤 <strong>기체</strong> 물질을 냉각할 때의 온도 변화를 나타낸 것입니다.",
    parts: [
      {
        q: "1) B-C 구간에서 일어나는 상태변화의 명칭",
        placeholder: "예: 승화",
        groups: [["액화"]],
        sample: "액화"
      },
      {
        q: "2) D-E 구간에서 일어나는 상태변화의 명칭",
        placeholder: "예: 승화",
        groups: [["응고"]],
        sample: "응고"
      },
      {
        q: "3) B-C 구간에서 물질은 어떤 상태로 존재하는가?",
        placeholder: "예: 고체, 액체",
        groups: [["기체"], ["액체"]],
        sample: "기체와 액체가 함께 존재한다"
      },
      {
        q: "4) D-E 구간에서 물질은 어떤 상태로 존재하는가?",
        placeholder: "예: 고체, 액체",
        groups: [["액체"], ["고체"]],
        sample: "액체와 고체가 함께 존재한다"
      },
      {
        q: "5) 계속 냉각하는데도 B-C, D-E 구간에서 온도가 일정하게 유지되는 까닭을 쓰시오.",
        placeholder: "문장으로 써도 되고, '~때문' 처럼 끝내도 됩니다",
        groups: [
          ["열", "에너지"],
          ["방출", "내놓", "잃", "나오", "내보"],
          ["상태변화", "상태", "액화", "응고", "얼", "굳"]
        ],
        sample: "상태변화가 일어나면서 물질이 열을 방출하여, 그 열이 온도가 내려가는 것을 막아 주기 때문"
      }
    ]
  }
};

/* 가열·냉각 곡선 그래프 SVG */
function curveGraphSVG(type) {
  const heating = type === "heating";
  const pts = heating
    ? { A: [62, 196], B: [122, 150], C: [178, 150], D: [242, 96], E: [302, 96], F: [366, 44] }
    : { A: [62, 44], B: [122, 100], C: [186, 100], D: [250, 150], E: [306, 150], F: [366, 200] };
  const order = ["A", "B", "C", "D", "E", "F"];
  const line = order.map((k, i) => (i ? "L" : "M") + pts[k][0] + " " + pts[k][1]).join(" ");
  const dots = order.map(k => {
    const [x, y] = pts[k];
    const up = (k === "A" && !heating) || k === "B" || k === "D" || k === "F";
    return `<circle cx="${x}" cy="${y}" r="4" fill="#F2EFE6"/>
            <text x="${x}" y="${up ? y - 11 : y + 20}" text-anchor="middle" font-size="16"
                  font-family="'Do Hyeon', sans-serif" fill="#FFD166">${k}</text>`;
  }).join("");

  return `
  <svg viewBox="0 0 400 250" class="curve-graph" xmlns="http://www.w3.org/2000/svg">
    <path d="M48 18 V216 H386" stroke="var(--chalk-dim)" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M48 18 l-5 8 M48 18 l5 8" stroke="var(--chalk-dim)" stroke-width="2.5" fill="none"/>
    <path d="M386 216 l-8 -5 M386 216 l-8 5" stroke="var(--chalk-dim)" stroke-width="2.5" fill="none"/>
    <text x="18" y="120" font-size="14" font-family="'Do Hyeon', sans-serif" fill="var(--chalk-dim)"
          transform="rotate(-90 18 120)" text-anchor="middle">온도(℃)</text>
    <text x="330" y="240" font-size="14" font-family="'Do Hyeon', sans-serif" fill="var(--chalk-dim)"
          text-anchor="middle">${heating ? "가열" : "냉각"} 시간(분)</text>
    <path d="${line}" stroke="#5FD3C4" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}
  </svg>`;
}
