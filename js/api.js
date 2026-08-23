/* ============================================================
   Google Apps Script 웹앱과의 통신
   ⚠️ 배포 후 GAS 웹앱 URL을 아래 GAS_URL 에 반드시 채워 넣어야 합니다.
   (gas/README.md 참고)
   ============================================================ */
const GAS_URL = "https://script.google.com/macros/s/AKfycbyG-cSslhL5DDibtHbf838479rUfQlXY_zejdPy7wJxQlu1LOb0c9N8OdLBTsjbY_fk/exec";

// Apps Script CORS 프리플라이트를 피하기 위해 text/plain 으로 전송하고
// 서버(Code.gs)에서 JSON.parse 로 직접 파싱합니다.
async function callApi(action, payload = {}) {
  if (!GAS_URL || GAS_URL.indexOf("script.google.com") === -1) {
    console.error("GAS_URL이 아직 설정되지 않았습니다. js/api.js 를 확인하세요.");
    return { ok: false, error: "no_url" };
  }
  const body = JSON.stringify({ action, ...payload });
  try {
    const res = await fetch(GAS_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body
    });
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("API 호출 실패:", err);
    return { ok: false, error: "network" };
  }
}

const Api = {
  studentLogin: (classNo, number, name) =>
    callApi("studentLogin", { classNo, number, name }),

  submitStage1: (student, score, total, wrongList, timeSec) =>
    callApi("submitStage1", { student, score, total, wrongList, timeSec }),

  submitStage2: (student, score, total, wrongList, timeSec) =>
    callApi("submitStage2", { student, score, total, wrongList, timeSec }),

  getClassAverage: (classNo, stage) =>
    callApi("getClassAverage", { classNo, stage }),

  teacherLogin: (teacherName, password) =>
    callApi("teacherLogin", { teacherName, password }),

  getRanking: (token) =>
    callApi("getRanking", { token }),

  submitFeedback: (student, text) =>
    callApi("submitFeedback", {
      text,
      classNo: student ? student.classNo : "-",
      number: student ? student.number : "-",
      name: student ? student.name : "익명"
    }),

  getFeedback: (token) =>
    callApi("getFeedback", { token }),

  resetAllData: (token) =>
    callApi("resetAllData", { token, confirm: "RESET" })
};
