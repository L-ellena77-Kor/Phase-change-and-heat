/* ============================================================
   상태변화와 열의 출입 퀴즈 — 메인 앱 로직
   경량 vanilla JS state machine (프레임워크 없이 구현 — 동시접속 130명 대응)
   ============================================================ */

const screenEl = document.getElementById("screen");

// 2단계 데스매치 전체 제한시간 (초) — 5분
const STAGE2_TIME_LIMIT = 300;

const State = {
  role: null, // 'student' | 'teacher'
  student: null, // { classNo, number, name }
  stage1: { index: 0, quests: [], answers: [], score: 0 },
  stage2: { index: 0, answers: [], score: 0, remaining: STAGE2_TIME_LIMIT, timerId: null },
  teacher: { name: "", token: "" },
  perfect: { stage1: false, stage2: false }
};

function render(html) {
  screenEl.innerHTML = `<div class="screen">${html}</div>`;
}

/* ---------------- 0. 시작 화면 (역할 선택) ---------------- */
function renderRoleSelect() {
  render(`
    <div class="intro-stage">
      <canvas id="particles-intro"></canvas>
      <div class="title-block">
        <div class="eyebrow">중학교 1학년 과학</div>
        <h1>상태변화와 열의 출입</h1>
        <p>네드와 MJ와 함께하는 실험 퀘스트</p>
      </div>
    </div>
    <div class="panel" style="display:flex; flex-direction:column; gap:12px;">
      <button class="btn-primary" id="btn-student">학생으로 시작하기</button>
      <button class="btn-secondary" id="btn-teacher">교사 대시보드</button>
    </div>
  `);
  // 앱을 열자마자 파티클이 촤라락 터지며 시작
  requestAnimationFrame(() => runParticleBurst(document.getElementById("particles-intro"), 1600));
  document.getElementById("btn-student").onclick = renderStudentLogin;
  document.getElementById("btn-teacher").onclick = renderTeacherLogin;
}

/* ---------------- 1. 학생 로그인 ---------------- */
function renderStudentLogin() {
  const classOptions = Array.from({ length: 11 }, (_, i) => i + 1)
    .map(n => `<option value="${n}">${n}반</option>`).join("");
  const numberOptions = Array.from({ length: 33 }, (_, i) => i + 1)
    .map(n => `<option value="${n}">${n}번</option>`).join("");

  render(`
    <div class="title-block"><h1>학생 로그인</h1></div>
    <div class="panel" style="display:flex; flex-direction:column; gap:14px;">
      <div class="field-row">
        <div>
          <label>반</label>
          <select id="in-class">${classOptions}</select>
        </div>
        <div>
          <label>번호</label>
          <select id="in-number">${numberOptions}</select>
        </div>
      </div>
      <div>
        <label>이름</label>
        <input type="text" id="in-name" placeholder="이름을 입력하세요" maxlength="10"/>
      </div>
      <button class="btn-primary" id="btn-login">시작하기</button>
      <button class="btn-secondary" id="btn-back">뒤로</button>
    </div>
  `);
  document.getElementById("btn-back").onclick = renderRoleSelect;
  document.getElementById("btn-login").onclick = async () => {
    const name = document.getElementById("in-name").value.trim();
    if (!name) { alert("이름을 입력해 주세요."); return; }
    const classNo = document.getElementById("in-class").value;
    const number = document.getElementById("in-number").value;
    State.student = { classNo, number, name };
    // 백엔드에 로그인 기록 (실패해도 진행에는 지장 없도록 처리)
    Api.studentLogin(classNo, number, name);
    renderOpening();
  };
}

/* ---------------- 2. 오프닝 연출 ---------------- */
function renderOpening() {
  render(`
    <div class="char-stage">
      <canvas id="particles"></canvas>
      <div class="hf-holder">${HIGHFIVE_SCENE_SVG}</div>
      <div class="swing-holder">${SWINGER_SVG}</div>
    </div>
    <div class="panel">
      <div class="dialogue">
        <div class="bubble greet-b" id="b0">
          <span class="who">네드 &amp; MJ</span>
          <p>안녕! 우리는 열의 행방을 쫓는 수사반이야.</p>
        </div>
        <div class="bubble chocho-b" id="b1">
          <span class="who">네드</span>
          <p>얼음이 녹고 물이 끓으려면 열이 필요해. 물질은 그 열을 어디서 가져올까? 바로 주변이지.</p>
        </div>
        <div class="bubble dangdang-b" id="b2">
          <span class="who">MJ</span>
          <p>열을 내준 주변은 시원해져. 반대로 물질이 열을 내놓으면? 주변은 따뜻해지고!</p>
        </div>
        <div class="bubble greet-b" id="b3">
          <span class="who">네드 &amp; MJ</span>
          <p>이제 너희 차례야. 열의 행방을 쫓아봐!</p>
        </div>
      </div>
      <button class="btn-primary" id="btn-start" style="width:100%; margin-top:16px;">수사 시작!</button>
    </div>
  `);
  const canvas = document.getElementById("particles");

  // 하이파이브 순간(점프 정점)에 맞춰 반짝임과 파티클
  setTimeout(() => {
    const spark = document.getElementById("hf-spark");
    if (spark) spark.classList.add("show");
    runParticleBurst(canvas, 1000);
  }, 2040);

  // 착지해서 정면을 본 뒤 대사가 하나씩 올라오고, 이후 계속 화면에 남습니다
  [3350, 4000, 4650, 5300].forEach((t, i) => {
    setTimeout(() => {
      const el = document.getElementById("b" + i);
      if (el) el.classList.add("show");
    }, t);
  });

  document.getElementById("btn-start").onclick = renderMainMenu;
}

/* ---------------- 3. 메인 메뉴 ---------------- */
async function renderMainMenu() {
  render(`
    <div class="title-block">
      <p class="eyebrow">${State.student.classNo}반 ${State.student.number}번 ${State.student.name}</p>
      <h1>퀘스트를 선택하세요</h1>
    </div>
    <div class="panel" style="display:flex; flex-direction:column; gap:12px;">
      <button class="btn-primary" id="btn-stage1">1단계 · 상태변화와 그래프 (4문제)</button>
      <button class="btn-warm" id="btn-stage2">2단계 · 데스매치 (19문제 · 5분)</button>
      <p class="spinner-note" id="class-avg">우리 반 평균 불러오는 중...</p>
    </div>
  `);
  document.getElementById("btn-stage1").onclick = startStage1;
  document.getElementById("btn-stage2").onclick = renderStage2Intro;

  const avgRes = await Api.getClassAverage(State.student.classNo, "all");
  const avgEl = document.getElementById("class-avg");
  if (avgRes && avgRes.ok) {
    avgEl.textContent = `우리 반(${State.student.classNo}반) 평균 — 1단계 ${avgRes.stage1Avg ?? "-"}점 / 2단계 ${avgRes.stage2Avg ?? "-"}점`;
  } else {
    avgEl.textContent = "";
  }
}

/* ============================================================
   1단계
   ============================================================ */
function startStage1() {
  // 1) 다이어그램 2문항(흡수·방출 순서 섞음) → 2)·3) 가열·냉각 곡선(순서 섞음)
  const diagramQuests = shuffle(STAGE1_QUESTS).map(q => ({ type: "diagram", ...q }));
  const curveQuests = shuffle([CURVE_QUESTIONS.heating, CURVE_QUESTIONS.cooling])
    .map(c => ({ type: "curve", curve: c }));
  const quests = [...diagramQuests, ...curveQuests];
  // 총점: 다이어그램은 문항당 1점, 곡선은 소문항 1개당 1점
  const total = quests.reduce((n, q) => n + (q.type === "curve" ? q.curve.parts.length : 1), 0);
  State.stage1 = { index: 0, quests, total, answers: [], score: 0, startTime: Date.now() };
  renderStage1Quest();
}

function snakeBoardSVG(total, currentIndex) {
  // 지그재그(뱀보드) 좌표 생성
  const cols = total > 12 ? 7 : 4;
  const rows = Math.ceil(total / cols);
  const cellW = 60, cellH = 52, r = 17;
  const points = [];
  for (let i = 0; i < total; i++) {
    const row = Math.floor(i / cols);
    let col = i % cols;
    if (row % 2 === 1) col = cols - 1 - col; // 지그재그
    points.push({ x: 40 + col * cellW, y: 30 + row * cellH });
  }
  const w = 40 + cols * cellW;
  const h = 30 + rows * cellH + 20;
  const pathD = points.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(" ");
  const tiles = points.map((p, i) => {
    const done = i < currentIndex;
    const current = i === currentIndex;
    const fill = current ? "var(--gold)" : done ? "var(--absorb)" : "var(--bg-panel-2)";
    return `<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${fill}" stroke="#0B211D" stroke-width="2"/>
            <text x="${p.x}" y="${p.y+5}" text-anchor="middle" class="board-tile-label" fill="${current ? '#0B211D' : '#F2EFE6'}">${i+1}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}"><path d="${pathD}" stroke="var(--chalk-dim)" stroke-width="3" fill="none" stroke-dasharray="4 6"/>${tiles}</svg>`;
}

function renderStage1Quest() {
  const { index, quests } = State.stage1;
  if (index >= quests.length) { finishStage1(); return; }
  const quest = quests[index];

  render(`
    <div class="panel">
      <div class="quest-header">
        <span class="quest-badge">퀘스트 ${index + 1} / ${quests.length}</span>
        <button class="quit-btn" id="btn-quit1">그만두기</button>
      </div>
      <div id="quest-body" style="margin-top:14px;"></div>
    </div>
  `);

  document.getElementById("btn-quit1").onclick = () => {
    if (confirm("1단계를 그만두고 메인 메뉴로 돌아갈까요? 지금까지 푼 내용은 저장되지 않습니다.")) {
      renderMainMenu();
    }
  };

  const body = document.getElementById("quest-body");

  if (quest.type === "curve") { renderCurveQuest(quest.curve, body); return; }

  const selected = [];

  function paint() {
    const holder = document.getElementById("diagram-holder");
    holder.innerHTML = transitionDiagramSVG(selected);
    bindArrows();
    const btn = document.getElementById("btn-submit-diagram");
    btn.disabled = selected.length !== 3;
    btn.textContent = `확인 (${selected.length}/3 선택)`;
  }

  function bindArrows() {
    document.querySelectorAll(".tr-arrow").forEach(g => {
      const pick = () => {
        const key = g.dataset.key;
        const i = selected.indexOf(key);
        if (i >= 0) selected.splice(i, 1);
        else if (selected.length < 3) selected.push(key);
        paint();
      };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
      });
    });
  }

  body.innerHTML = `
    <p class="quest-text" style="margin-bottom:4px;"><strong>${quest.label}</strong>를 3가지 고르세요.</p>
    <p class="spinner-note" style="margin:0 0 10px;">다이어그램의 화살표를 눌러 선택하세요.</p>
    <div id="diagram-holder"></div>
    <button class="btn-primary" id="btn-submit-diagram" style="margin-top:12px; width:100%;" disabled>확인 (0/3 선택)</button>
  `;
  paint();

  document.getElementById("btn-submit-diagram").onclick = () => {
    const correctKeys = TRANSITIONS.filter(t => t.flow === quest.direction).map(t => t.key);
    const isCorrect = selected.length === 3 && selected.every(k => correctKeys.includes(k));
    const nameOf = k => {
      const t = TRANSITIONS.find(x => x.key === k);
      return `${t.label}(${NODE_POS[t.from].label}→${NODE_POS[t.to].label})`;
    };
    State.stage1.answers.push({
      prompt: quest.label,
      userAnswer: selected.map(nameOf).join(", "),
      correctAnswer: correctKeys.map(nameOf).join(", "),
      correct: isCorrect
    });
    if (isCorrect) State.stage1.score++;

    // 정답을 다이어그램 위에 바로 표시한 뒤 다음으로 넘어감
    document.getElementById("diagram-holder").innerHTML =
      transitionDiagramSVG(selected, quest.direction);
    document.getElementById("btn-submit-diagram").disabled = true;
    setTimeout(() => advanceStage1(isCorrect), isCorrect ? 700 : 2200);
  };
}

/* 가열·냉각 곡선 장문형 문항 */
function renderCurveQuest(curve, body) {
  body.innerHTML = `
    <p class="quest-text" style="margin:0 0 10px;">${curve.intro}</p>
    <div class="graph-wrap">${curveGraphSVG(curve.key)}</div>
    <div id="curve-parts">
      ${curve.parts.map((p, i) => `
        <div class="curve-part">
          <label for="cp-${i}">${p.q}</label>
          <textarea id="cp-${i}" rows="2" placeholder="${p.placeholder}"></textarea>
        </div>
      `).join("")}
    </div>
    <p class="spinner-note" style="margin:10px 0 0;">맞춤법과 띄어쓰기는 자유롭게, 문장으로 써도 되고 명사형으로 끝내도 됩니다.</p>
    <button class="btn-primary" id="btn-submit-curve" style="margin-top:12px; width:100%;">확인</button>
  `;

  document.getElementById("btn-submit-curve").onclick = () => {
    let gained = 0;
    curve.parts.forEach((part, i) => {
      const val = document.getElementById("cp-" + i).value;
      const ok = matchesAll(val, part.groups);
      if (ok) { gained++; State.stage1.score++; }
      State.stage1.answers.push({
        prompt: `[${curve.label}] ${part.q}`,
        userAnswer: (val || "").trim() || "(무응답)",
        correctAnswer: part.sample,
        correct: ok
      });
    });
    // 소문항을 모두 맞혔을 때만 칭찬 화면을 띄웁니다
    advanceStage1(gained === curve.parts.length);
  };
}

function advanceStage1(wasCorrect) {
  if (wasCorrect) {
    showPraise(() => {
      State.stage1.index++;
      renderStage1Quest();
    });
  } else {
    State.stage1.index++;
    renderStage1Quest();
  }
}

function showPraise(onDone) {
  const overlay = document.createElement("div");
  overlay.className = "praise-overlay";
  overlay.innerHTML = `
    <div class="praise-card">
      <div class="thumb">👍</div>
      <div class="praise-text">최고예요!</div>
    </div>`;
  document.body.appendChild(overlay);
  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.pointerEvents = "none";
  overlay.appendChild(canvas);
  requestAnimationFrame(() => {
    canvas.getBoundingClientRect(); // 강제 레이아웃 계산
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    runParticleBurst(canvas, 800);
  });
  setTimeout(() => {
    overlay.remove();
    onDone();
  }, 900);
}

function finishStage1() {
  const { score, total, answers, startTime } = State.stage1;
  const timeSec = Math.round((Date.now() - startTime) / 1000);
  Api.submitStage1(State.student, score, total, answers.filter(a => !a.correct), timeSec);

  const wrongHtml = answers.filter(a => !a.correct).map(a => `
    <div class="wrong-item">
      <div>${a.prompt}</div>
      <div>내 답: <span class="tag-wrong">${a.userAnswer}</span> → 정답: <span class="tag-correct">${a.correctAnswer}</span></div>
    </div>
  `).join("") || `<p class="spinner-note">모든 문제를 맞혔어요! 완벽해요 👏</p>`;

  render(`
    <div class="title-block"><h1>1단계 완료!</h1></div>
    <div class="panel" style="text-align:center;">
      <div class="result-score">${score} / ${total}</div>
    </div>
    <div class="panel">
      <h3>오답 확인 (${answers.filter(a => !a.correct).length}문제)</h3>
      ${wrongHtml}
    </div>
    <div style="display:flex; flex-direction:column; gap:10px;">
      <button class="btn-warm" id="btn-to-stage2">2단계로!</button>
      <div style="display:flex; gap:10px;">
        <button class="btn-secondary" id="btn-retry" style="flex:1;">1단계 다시 도전</button>
        <button class="btn-secondary" id="btn-home1" style="flex:1;">메인 메뉴</button>
      </div>
    </div>
  `);
  document.getElementById("btn-retry").onclick = startStage1;
  document.getElementById("btn-home1").onclick = renderMainMenu;
  document.getElementById("btn-to-stage2").onclick = renderStage2Intro;

  if (score === total) State.perfect.stage1 = true;
  maybeShowHallOfFame();
}

/* ============================================================
   2단계 — 데스매치
   ============================================================ */
const STATE_NAME_CHOICES = ["융해", "기화", "응고", "액화", "승화"];
const FLOW_CHOICES = [{ key: "흡수", group: "absorb" }, { key: "방출", group: "release" }];
const TEMP_CHOICES = [{ key: "낮아짐", flow: "흡수" }, { key: "높아짐", flow: "방출" }];

function renderStage2Intro() {
  render(`
    <div class="title-block">
      <h1>2단계 · 데스매치</h1>
      <p>19개 상황을 5분 안에! 상태변화 이름 + 열의 출입 + 주변 온도 변화를 모두 골라보세요.</p>
    </div>
    <div class="panel">
      <p>⏱ 전체 제한시간 5분 (문제별 시간 제한 없음)</p>
      <p>⚠️ 시간 안에 풀지 못한 문제는 오답으로 처리돼요.</p>
      <p>❌ 탈락 없이 끝까지 진행하고, 종료 후 결과와 오답을 확인해요.</p>
    </div>
    <button class="btn-warm" id="btn-start-stage2">데스매치 시작!</button>
    <button class="btn-secondary" id="btn-menu">메인 메뉴로</button>
  `);
  document.getElementById("btn-menu").onclick = renderMainMenu;
  document.getElementById("btn-start-stage2").onclick = startStage2;
}

function startStage2() {
  State.stage2 = {
    index: 0, answers: [], score: 0,
    order: shuffle(SITUATIONS),   // 매번 순서를 섞어 답을 외워 오는 것을 방지
    remaining: STAGE2_TIME_LIMIT, timerId: null, startTime: Date.now()
  };
  State.stage2.timerId = setInterval(() => {
    State.stage2.remaining--;
    updateTimerDisplay();
    if (State.stage2.remaining <= 0) {
      clearInterval(State.stage2.timerId);
      finishStage2(true);
    }
  }, 1000);
  renderStage2Question();
}

function updateTimerDisplay() {
  const bar = document.getElementById("timer-bar");
  const label = document.getElementById("timer-label");
  if (!bar || !label) return;
  const pct = Math.max(0, (State.stage2.remaining / STAGE2_TIME_LIMIT) * 100);
  bar.style.width = pct + "%";
  const m = Math.floor(State.stage2.remaining / 60);
  const s = String(State.stage2.remaining % 60).padStart(2, "0");
  label.textContent = `${m}:${s}`;
  if (State.stage2.remaining <= 20) bar.style.background = "var(--danger)";
}

function renderStage2Question() {
  const { index, order } = State.stage2;
  if (index >= order.length) { clearInterval(State.stage2.timerId); finishStage2(false); return; }
  const s = order[index];

  render(`
    <div class="panel">
      <div class="timer-label" id="timer-label">5:00</div>
      <div class="timer-bar-wrap"><div class="timer-bar" id="timer-bar"></div></div>
      <div class="board-wrap" style="margin-top:12px;">${snakeBoardSVG(SITUATIONS.length, index)}</div>
    </div>
    <div class="panel">
      <div class="quest-header">
        <span class="quest-badge">${index + 1} / ${SITUATIONS.length}</span>
        <span class="quest-badge score">맞은 개수 ${State.stage2.score}</span>
      </div>
      <div class="quest-situation" style="margin-top:10px;">
        <div class="quest-icon">${ICONS[s.icon]}</div>
        <div class="quest-text">${situationHtml(s)}</div>
      </div>
    </div>
    <div class="panel">
      <p style="margin:0 0 8px; color:var(--chalk-dim);">① 상태변화 이름</p>
      <div class="choice-grid fixed-3" id="grp-name">
        ${STATE_NAME_CHOICES.map(n => `<button class="choice-btn" data-v="${n}">${n}</button>`).join("")}
      </div>
      <p style="margin:14px 0 8px; color:var(--chalk-dim);">② 물질로의 열 출입</p>
      <div class="choice-grid fixed-2" id="grp-flow">
        ${FLOW_CHOICES.map(f => `<button class="choice-btn" data-v="${f.key}">${f.key}</button>`).join("")}
      </div>
      <p style="margin:14px 0 8px; color:var(--chalk-dim);">③ 주변 온도 변화</p>
      <div class="choice-grid fixed-2" id="grp-temp">
        ${TEMP_CHOICES.map(t => `<button class="choice-btn" data-v="${t.key}">${t.key}</button>`).join("")}
      </div>
      <button class="btn-warm" id="btn-next" style="margin-top:16px; width:100%;" disabled>다음</button>
    </div>
  `);
  updateTimerDisplay();

  const picks = { name: null, flow: null, temp: null };
  function bindGroup(groupId, key) {
    const wrap = document.getElementById(groupId);
    wrap.querySelectorAll(".choice-btn").forEach(btn => {
      btn.onclick = () => {
        wrap.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        picks[key] = btn.dataset.v;
        checkReady();
      };
    });
  }
  function checkReady() {
    const btn = document.getElementById("btn-next");
    btn.disabled = !(picks.name && picks.flow && picks.temp);
  }
  bindGroup("grp-name", "name");
  bindGroup("grp-flow", "flow");
  bindGroup("grp-temp", "temp");

  document.getElementById("btn-next").onclick = () => {
    const correct = picks.name === s.change && picks.flow === s.flow &&
      picks.temp === (s.flow === "흡수" ? "낮아짐" : "높아짐");
    State.stage2.answers.push({
      prompt: situationHtml(s),
      userAnswer: `${picks.name} / ${picks.flow} / ${picks.temp}`,
      correctAnswer: `${s.change} / ${s.flow} / ${s.flow === "흡수" ? "낮아짐" : "높아짐"}`,
      correct
    });
    if (correct) State.stage2.score++;
    State.stage2.index++;
    renderStage2Question();
  };
}

function finishStage2(timeUp) {
  // 시간 안에 풀지 못한 나머지 문항은 모두 오답 처리합니다.
  if (timeUp) {
    for (let i = State.stage2.answers.length; i < State.stage2.order.length; i++) {
      const s = State.stage2.order[i];
      State.stage2.answers.push({
        prompt: situationHtml(s),
        userAnswer: "시간 초과 (무응답)",
        correctAnswer: `${s.change} / ${s.flow} / ${s.flow === "흡수" ? "낮아짐" : "높아짐"}`,
        correct: false,
        unanswered: true
      });
    }
  }

  const { score, answers, startTime } = State.stage2;
  const timeSec = Math.round((Date.now() - startTime) / 1000);
  Api.submitStage2(State.student, score, SITUATIONS.length, answers.filter(a => !a.correct), timeSec);

  const wrongList = answers.filter(a => !a.correct);
  const unansweredCount = wrongList.filter(a => a.unanswered).length;

  const wrongHtml = wrongList.map(a => `
    <div class="wrong-item">
      <div>${a.prompt}</div>
      <div>내 답: <span class="tag-wrong">${a.userAnswer}</span></div>
      <div>정답: <span class="tag-correct">${a.correctAnswer}</span></div>
    </div>
  `).join("") || `<p class="spinner-note">19문제를 모두 맞혔어요! 완벽해요 👏</p>`;

  const timeUpNote = unansweredCount > 0
    ? `<p class="spinner-note" style="color:var(--danger);">시간 안에 풀지 못한 ${unansweredCount}문제는 오답으로 처리되었어요.</p>`
    : "";

  render(`
    <div class="title-block"><h1>${timeUp ? "시간 종료!" : "데스매치 완료!"}</h1></div>
    <div class="panel" style="text-align:center;">
      <p class="eyebrow" style="margin:0 0 4px;">${State.student.classNo}반 ${State.student.number}번 ${State.student.name}</p>
      <div class="result-score">${score} / ${SITUATIONS.length}</div>
      <p class="result-headline">19문제 중 <strong>${score}개</strong> 정답!</p>
      ${timeUpNote}
    </div>
    <div class="panel">
      <h3>오답 확인 (${wrongList.length}문제)</h3>
      ${wrongHtml}
    </div>
    <div style="display:flex; gap:10px;">
      <button class="btn-secondary" id="btn-retry2" style="flex:1;">다시 도전</button>
      <button class="btn-primary" id="btn-home" style="flex:1;">메인 메뉴</button>
    </div>
  `);
  document.getElementById("btn-retry2").onclick = startStage2;
  document.getElementById("btn-home").onclick = renderMainMenu;

  if (score === SITUATIONS.length) State.perfect.stage2 = true;
  maybeShowHallOfFame();
}

/* ============================================================
   교사 대시보드
   ============================================================ */
function renderTeacherLogin() {
  render(`
    <div class="title-block"><h1>교사 로그인</h1></div>
    <div class="panel" style="display:flex; flex-direction:column; gap:14px;">
      <div>
        <label>이름</label>
        <input type="text" id="t-name" placeholder="담당 교사 이름"/>
      </div>
      <div>
        <label>비밀번호</label>
        <input type="password" id="t-pass"/>
      </div>
      <button class="btn-primary" id="btn-t-login">로그인</button>
      <button class="btn-secondary" id="btn-back2">뒤로</button>
      <p class="spinner-note" id="t-error"></p>
    </div>
  `);
  document.getElementById("btn-back2").onclick = renderRoleSelect;
  document.getElementById("btn-t-login").onclick = async () => {
    const name = document.getElementById("t-name").value.trim();
    const pass = document.getElementById("t-pass").value;
    if (!name || !pass) { document.getElementById("t-error").textContent = "이름과 비밀번호를 입력하세요."; return; }
    const res = await Api.teacherLogin(name, pass);
    if (res && res.ok && res.token) {
      State.teacher = { name, token: res.token };
      renderTeacherDashboard();
    } else {
      document.getElementById("t-error").textContent = "비밀번호가 올바르지 않습니다.";
    }
  };
}

function renderTeacherDashboard() {
  render(`
    <div class="title-block"><h1>교사 대시보드</h1><p class="eyebrow">${State.teacher.name} 선생님</p></div>
    <div class="panel">
      <div class="tabs">
        <button class="tab-btn active" data-tab="all">전체 랭킹</button>
        <button class="tab-btn" data-tab="class">반별 평균</button>
        <button class="tab-btn" data-tab="feedback">건의사항</button>
      </div>
      <button class="btn-primary" id="btn-refresh" style="margin-top:14px; width:100%;">🔄 새로고침</button>
      <p class="spinner-note" id="last-updated"></p>
    </div>
    <div class="panel danger-zone">
      <h3 style="margin:0 0 6px; font-size:1rem;">새 학년도 준비</h3>
      <p class="spinner-note" style="text-align:left; margin:0 0 12px;">
        학생 기록·점수·건의사항을 모두 지우고 처음 상태로 되돌립니다.
        지운 자료는 되살릴 수 없습니다.
      </p>
      <button class="btn-danger" id="btn-reset">전체 데이터 삭제</button>
    </div>
    <div class="panel" id="rank-area">
      <p class="spinner-note">새로고침 버튼을 눌러 랭킹을 불러오세요.</p>
    </div>
  `);
  let currentTab = "all";
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTab = btn.dataset.tab;
      renderRankArea(currentTab, State._lastRanking);
    };
  });
  document.getElementById("btn-reset").onclick = openResetDialog;
  document.getElementById("btn-refresh").onclick = async () => {
    const btn = document.getElementById("btn-refresh");
    btn.disabled = true; btn.textContent = "불러오는 중...";
    const [res, fb] = await Promise.all([
      Api.getRanking(State.teacher.token),
      Api.getFeedback(State.teacher.token)
    ]);
    btn.disabled = false; btn.textContent = "🔄 새로고침";
    if (res && res.ok) {
      State._lastFeedback = (fb && fb.ok) ? fb.items : [];
      State._lastRanking = res;
      document.getElementById("last-updated").textContent = `마지막 갱신: ${new Date().toLocaleTimeString("ko-KR")}`;
      renderRankArea(currentTab, res);
    } else {
      document.getElementById("rank-area").innerHTML = `<p class="spinner-note">불러오기에 실패했습니다.</p>`;
    }
  };
}

function renderRankArea(tab, data) {
  const area = document.getElementById("rank-area");
  if (!data) { area.innerHTML = `<p class="spinner-note">새로고침 버튼을 눌러 결과를 불러오세요.</p>`; return; }
  if (tab === "feedback") {
    const items = State._lastFeedback || [];
    area.innerHTML = items.length
      ? items.map(f => `
          <div class="fb-item">
            <div class="fb-item-head">${f.time} · ${f.classNo}반 ${f.number}번 ${f.name}</div>
            <div>${(f.text || "").replace(/</g, "&lt;")}</div>
          </div>`).join("")
      : `<p class="spinner-note">아직 등록된 건의사항이 없습니다.</p>`;
    return;
  }
  if (tab === "all") {
    const rows = (data.topStudents || []).map((r, i) => `
      <tr><td>${i + 1}</td><td>${r.classNo}반 ${r.number}번</td><td>${r.name}</td><td>${r.stage1Score ?? "-"}</td><td>${r.stage2Score ?? "-"}</td><td>${r.timeSec ?? "-"}초</td></tr>
    `).join("");
    area.innerHTML = `
      <table class="rank-table">
        <thead><tr><th>순위</th><th>반/번호</th><th>이름</th><th>1단계</th><th>2단계</th><th>풀이시간</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6">데이터 없음</td></tr>`}</tbody>
      </table>`;
  } else {
    const rows = (data.classAverages || []).map(c => `
      <tr><td>${c.classNo}반</td><td>${c.stage1Avg ?? "-"}</td><td>${c.stage2Avg ?? "-"}</td><td>${c.studentCount ?? 0}명</td></tr>
    `).join("");
    area.innerHTML = `
      <table class="rank-table">
        <thead><tr><th>반</th><th>1단계 평균</th><th>2단계 평균</th><th>응시 인원</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="4">데이터 없음</td></tr>`}</tbody>
      </table>`;
  }
}

/* ============================================================
   명예의 전당 — 1단계·2단계를 모두 만점으로 통과했을 때
   ============================================================ */
function maybeShowHallOfFame() {
  if (!State.perfect.stage1 || !State.perfect.stage2) return;
  if (document.getElementById("hof-overlay")) return;
  setTimeout(showHallOfFame, 700);
}

function diamondsSVG() {
  // 글자를 가리지 않도록 카드 가장자리를 따라 배치
  const spots = [
    [4, 8, 20, .95],  [93, 6, 16, .9],  [50, 2, 13, .8],
    [2, 28, 12, .7],  [96, 24, 14, .8], [3, 48, 15, .8],
    [95, 45, 12, .7], [2, 68, 13, .75], [96, 66, 17, .85],
    [4, 88, 15, .8],  [94, 86, 13, .75],[24, 96, 12, .7],
    [74, 96, 14, .8], [50, 97, 11, .65]
  ];
  return spots.map(([x, y, size, op], i) => `
    <svg class="hof-gem" style="left:${x}%; top:${y}%; width:${size}px; animation-delay:${(i * 0.23).toFixed(2)}s; opacity:${op};"
         viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 2h12l4 6-10 14L2 8z" fill="#BFF3FF"/>
      <path d="M6 2l-4 6h8z" fill="#7FD9EE"/>
      <path d="M18 2l4 6h-8z" fill="#7FD9EE"/>
      <path d="M10 2h4l4 6H6z" fill="#E8FBFF"/>
      <path d="M2 8h20L12 22z" fill="#9FE4F5" opacity=".85"/>
    </svg>`).join("");
}

function showHallOfFame() {
  const st = State.student || { classNo: "-", number: "-", name: "학생" };
  const today = new Date();
  const dateStr = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;

  const overlay = document.createElement("div");
  overlay.id = "hof-overlay";
  overlay.className = "hof-overlay";
  overlay.innerHTML = `
    <canvas id="hof-particles"></canvas>
    <div class="hof-card" role="dialog" aria-label="명예의 전당">
      <div class="hof-shine"></div>
      ${diamondsSVG()}
      <div class="hof-inner">
        <div class="hof-crown">👑</div>
        <div class="hof-label">명 예 의 전 당</div>
        <div class="hof-name">${st.classNo}반 ${st.number}번 ${st.name}</div>
        <div class="hof-title">상태 변화와 열의 출입<br><span>Master!</span></div>
        <div class="hof-scores">
          <div><span>1단계</span><strong>12 / 12</strong></div>
          <div class="hof-div"></div>
          <div><span>2단계</span><strong>19 / 19</strong></div>
        </div>
        <p class="hof-praise">
          두 단계를 <strong>한 문제도 틀리지 않고</strong> 모두 통과했어요!<br>
          상태변화의 이름부터 열의 출입, 주변 온도 변화까지<br>
          완벽하게 꿰뚫어 본 진짜 실력입니다. 정말 대단해요! 🎉
        </p>
        <div class="hof-date">${dateStr}</div>
        <div class="hof-notice">📸 이 화면을 캡처하여 선생님께 보여 드리세요!</div>
      </div>
    </div>
    <button class="btn-secondary hof-close" id="hof-close">닫기</button>
  `;
  document.body.appendChild(overlay);

  const canvas = document.getElementById("hof-particles");
  const fire = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    runParticleBurst(canvas, 1500);
  };
  requestAnimationFrame(fire);
  setTimeout(fire, 900);
  setTimeout(fire, 1800);

  document.getElementById("hof-close").onclick = () => overlay.remove();
}

/* 전체 데이터 삭제 — 두 번 확인합니다 */
function openResetDialog() {
  if (document.getElementById("rs-overlay")) return;
  const overlay = document.createElement("div");
  overlay.id = "rs-overlay";
  overlay.className = "fb-overlay";
  overlay.innerHTML = `
    <div class="fb-card panel" role="dialog" aria-label="전체 데이터 삭제 확인">
      <h3 style="margin:0 0 8px; color:var(--danger);">정말 삭제할까요?</h3>
      <p style="margin:0 0 10px; font-size:.94rem; line-height:1.55;">
        아래 자료가 <strong>모두 지워지고 되살릴 수 없습니다.</strong>
      </p>
      <ul style="margin:0 0 12px; padding-left:20px; font-size:.92rem; line-height:1.7; color:var(--chalk-dim);">
        <li>학생 접속 기록</li>
        <li>1단계 · 2단계 점수와 오답</li>
        <li>건의사항</li>
      </ul>
      <p class="spinner-note" style="text-align:left; margin:0 0 12px;">
        작년 기록을 남겨 두시려면, 삭제 전에 구글 시트에서
        <strong>파일 → 사본 만들기</strong>로 백업해 두세요.
      </p>
      <label for="rs-input" style="font-size:.9rem;">계속하려면 아래 칸에 <strong style="color:var(--danger);">삭제</strong> 라고 입력하세요.</label>
      <input type="text" id="rs-input" placeholder="삭제" style="margin-top:6px;" autocomplete="off"/>
      <p class="fb-status" id="rs-status"></p>
      <div style="display:flex; gap:10px; margin-top:10px;">
        <button class="btn-secondary" id="rs-cancel" style="flex:1;">취소</button>
        <button class="btn-danger" id="rs-confirm" style="flex:1;" disabled>삭제합니다</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  const input = document.getElementById("rs-input");
  const confirmBtn = document.getElementById("rs-confirm");
  const close = () => overlay.remove();
  input.focus();
  input.addEventListener("input", () => {
    confirmBtn.disabled = input.value.trim() !== "삭제";
  });
  document.getElementById("rs-cancel").onclick = close;
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });

  confirmBtn.onclick = async () => {
    const status = document.getElementById("rs-status");
    confirmBtn.disabled = true; confirmBtn.textContent = "삭제 중...";
    const res = await Api.resetAllData(State.teacher.token);
    if (res && res.ok) {
      State._lastRanking = null;
      State._lastFeedback = [];
      overlay.querySelector(".fb-card").innerHTML = `
        <div style="text-align:center; padding:10px 0;">
          <div style="font-size:2.6rem;">🧹</div>
          <h3 style="margin:8px 0 4px;">모두 지웠습니다</h3>
          <p class="spinner-note">${res.total || 0}개의 기록을 삭제했어요. 이제 새 학년도에 그대로 쓰실 수 있습니다.</p>
          <button class="btn-primary" id="rs-done" style="width:100%; margin-top:14px;">닫기</button>
        </div>`;
      document.getElementById("rs-done").onclick = () => { close(); renderTeacherDashboard(); };
    } else {
      confirmBtn.disabled = false; confirmBtn.textContent = "삭제합니다";
      status.textContent = (res && res.error === "unauthorized")
        ? "로그인이 만료되었어요. 다시 로그인해 주세요."
        : "삭제에 실패했어요. 잠시 후 다시 시도해 주세요.";
    }
  };
}

/* ============================================================
   앱 문의 및 개선사항
   ============================================================ */
function openFeedback() {
  if (document.getElementById("fb-overlay")) return;
  const student = State.student;
  const overlay = document.createElement("div");
  overlay.id = "fb-overlay";
  overlay.className = "fb-overlay";
  overlay.innerHTML = `
    <div class="fb-card panel" role="dialog" aria-label="앱 문의 및 개선사항">
      <h3 style="margin:0 0 6px;">앱 문의 및 개선사항</h3>
      <p class="spinner-note" style="margin:0 0 12px; text-align:left;">
        고치면 좋을 점이나 궁금한 점을 남겨 주세요.
        <br>욕설·비방이 담긴 글은 등록되지 않습니다.
      </p>
      ${student ? `<p class="fb-who">${student.classNo}반 ${student.number}번 ${student.name}</p>`
                : `<input type="text" id="fb-name" placeholder="이름 (선택)" maxlength="12" style="margin-bottom:10px;"/>`}
      <textarea id="fb-text" rows="5" maxlength="500" placeholder="예) 2단계 시간이 조금 부족해요. 그래프 글씨가 작아서 잘 안 보여요."></textarea>
      <div class="fb-meta"><span id="fb-count">0 / 500</span></div>
      <p class="fb-status" id="fb-status"></p>
      <div style="display:flex; gap:10px; margin-top:10px;">
        <button class="btn-secondary" id="fb-cancel" style="flex:1;">닫기</button>
        <button class="btn-primary" id="fb-send" style="flex:1;">보내기</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  const ta = document.getElementById("fb-text");
  const countEl = document.getElementById("fb-count");
  ta.focus();
  ta.addEventListener("input", () => { countEl.textContent = `${ta.value.length} / 500`; });

  const close = () => overlay.remove();
  document.getElementById("fb-cancel").onclick = close;
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });

  document.getElementById("fb-send").onclick = async () => {
    const status = document.getElementById("fb-status");
    const text = ta.value.trim();
    if (text.length < 5) { status.textContent = "5자 이상 적어 주세요."; return; }

    const nameInput = document.getElementById("fb-name");
    const sender = student || { classNo: "-", number: "-", name: (nameInput && nameInput.value.trim()) || "익명" };

    const btn = document.getElementById("fb-send");
    btn.disabled = true; btn.textContent = "보내는 중...";
    const res = await Api.submitFeedback(sender, text);
    btn.disabled = false; btn.textContent = "보내기";

    if (res && res.ok) {
      overlay.querySelector(".fb-card").innerHTML = `
        <div style="text-align:center; padding:10px 0;">
          <div style="font-size:2.6rem;">📮</div>
          <h3 style="margin:8px 0 4px;">잘 전달되었어요!</h3>
          <p class="spinner-note">소중한 의견 고맙습니다.</p>
          <button class="btn-primary" id="fb-done" style="width:100%; margin-top:14px;">닫기</button>
        </div>`;
      document.getElementById("fb-done").onclick = close;
    } else {
      const msg = {
        blocked: "욕설이나 비방이 담긴 표현이 있어 등록할 수 없어요. 내용을 고쳐서 다시 보내 주세요.",
        too_short: "5자 이상 적어 주세요.",
        too_long: "500자까지 쓸 수 있어요.",
        too_fast: "잠시 후 다시 보내 주세요.",
        no_url: "아직 서버가 연결되지 않았어요.",
        network: "전송에 실패했어요. 인터넷 연결을 확인해 주세요."
      }[res && res.error] || "전송에 실패했어요. 잠시 후 다시 시도해 주세요.";
      status.textContent = msg;
    }
  };
}

/* ---------------- 시작 ---------------- */
document.getElementById("btn-feedback").onclick = openFeedback;
renderRoleSelect();
