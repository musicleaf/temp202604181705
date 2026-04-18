export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return new Response(html, {
        headers: {
          "content-type": "text/html; charset=UTF-8",
          "cache-control": "no-store",
        },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes" />
  <title>眼和视觉随堂反馈 | 在线自测系统</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    :root {
      --bg1: #f0f9ff;
      --bg2: #e6f0fa;
      --card: #ffffff;
      --text: #1e2a3e;
      --muted: #4a6a86;
      --line: rgba(59, 130, 246, 0.15);
      --primary: #2563eb;
      --primary-2: #1d4ed8;
      --success-bg: #ecfdf5;
      --success-text: #065f46;
      --success-border: #a7f3d0;
      --danger-bg: #fef2f2;
      --danger-text: #991b1b;
      --danger-border: #fecaca;
      --warning-bg: #fff7ed;
      --warning-text: #9a3412;
      --warning-border: #fdba74;
      --shadow1: 0 12px 24px rgba(0, 0, 0, 0.05);
      --shadow2: 0 2px 4px rgba(0, 0, 0, 0.02);
      --shadow3: 0 20px 30px -12px rgba(0, 0, 0, 0.12);
    }

    body {
      background: linear-gradient(135deg, var(--bg1) 0%, var(--bg2) 100%);
      font-family: "Segoe UI", Roboto, "Noto Sans", system-ui, -apple-system, sans-serif;
      padding: 30px 20px;
      color: var(--text);
      min-height: 100vh;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      text-align: center;
      margin-bottom: 32px;
    }

    .header h1 {
      font-size: 2.2rem;
      letter-spacing: -0.5px;
      display: inline-block;
      padding: 0 16px 8px;
      border-bottom: 3px solid #3b82f6;
      color: #0f3b4f;
    }

    .sub {
      color: #2c5f8a;
      margin-top: 12px;
      font-weight: 500;
      line-height: 1.7;
    }

    .badge-offline {
      margin-top: 12px;
      display: inline-block;
      padding: 8px 14px;
      border-radius: 999px;
      font-size: 0.9rem;
      background: #eff6ff;
      color: #1d4ed8;
      border: 1px solid #bfdbfe;
    }

    .quiz-grid {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 40px;
    }

    .question-card {
      background: var(--card);
      border-radius: 28px;
      box-shadow: var(--shadow1), var(--shadow2);
      transition: 0.2s;
      overflow: hidden;
      border: 1px solid var(--line);
    }

    .question-card:hover {
      box-shadow: var(--shadow3);
      transform: translateY(-2px);
    }

    .q-header {
      background: #f8fafc;
      padding: 18px 24px 16px;
      border-bottom: 1px solid rgba(59, 130, 246, 0.08);
    }

    .q-num {
      display: inline-block;
      font-size: 0.92rem;
      color: #2563eb;
      font-weight: 700;
      margin-bottom: 10px;
    }

    .q-text {
      font-size: 1.08rem;
      line-height: 1.8;
      font-weight: 600;
      color: #1f2f46;
    }

    .q-body {
      padding: 20px 24px 24px;
    }

    .options {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    .opt-label {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 14px 16px;
      background: #fbfdff;
      border: 1px solid #dbeafe;
      border-radius: 18px;
      cursor: pointer;
      transition: 0.2s;
      min-height: 64px;
    }

    .opt-label:hover {
      background: #f0f7ff;
      border-color: #93c5fd;
    }

    .opt-label.selected {
      background: #eff6ff;
      border-color: #3b82f6;
      box-shadow: inset 0 0 0 1px rgba(37, 99, 235, 0.15);
    }

    .opt-label.correct {
      background: var(--success-bg);
      border-color: var(--success-border);
    }

    .opt-label.wrong {
      background: var(--danger-bg);
      border-color: var(--danger-border);
    }

    .opt-label input[type="radio"] {
      margin-top: 4px;
      transform: scale(1.1);
      accent-color: var(--primary);
      flex-shrink: 0;
    }

    .opt-label span {
      line-height: 1.7;
      font-size: 0.98rem;
    }

    .feedback-area {
      margin-top: 16px;
      border-radius: 18px;
      padding: 14px 16px;
      line-height: 1.8;
      display: none;
    }

    .feedback-area.success {
      display: block;
      background: var(--success-bg);
      color: var(--success-text);
      border: 1px solid var(--success-border);
    }

    .feedback-area.error {
      display: block;
      background: var(--danger-bg);
      color: var(--danger-text);
      border: 1px solid var(--danger-border);
    }

    .feedback-title {
      font-weight: 800;
      margin-bottom: 6px;
    }

    .submit-section,
    .result-panel {
      background: var(--card);
      border-radius: 28px;
      box-shadow: var(--shadow1), var(--shadow2);
      border: 1px solid var(--line);
      padding: 24px;
    }

    .submit-section {
      margin-bottom: 24px;
    }

    .info-row {
      display: grid;
      grid-template-columns: 1.2fr 1fr auto auto;
      gap: 16px;
      align-items: end;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      color: #23415c;
      font-weight: 700;
    }

    .form-group select,
    .form-group input {
      width: 100%;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1px solid #bfdbfe;
      background: #fff;
      color: var(--text);
      font-size: 1rem;
      outline: none;
    }

    .form-group select:focus,
    .form-group input:focus {
      border-color: #60a5fa;
      box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.16);
    }

    .btn-submit,
    .btn-secondary {
      border: none;
      cursor: pointer;
      border-radius: 16px;
      padding: 13px 18px;
      font-size: 1rem;
      font-weight: 800;
      transition: 0.2s;
      white-space: nowrap;
    }

    .btn-submit {
      background: linear-gradient(135deg, var(--primary), var(--primary-2));
      color: #fff;
      box-shadow: 0 10px 20px rgba(37, 99, 235, 0.22);
    }

    .btn-submit:hover {
      transform: translateY(-1px);
      filter: brightness(1.03);
    }

    .btn-secondary {
      background: #eef2ff;
      color: #3730a3;
      border: 1px solid #c7d2fe;
    }

    .btn-secondary:hover {
      background: #e0e7ff;
    }

    .result-panel {
      display: none;
    }

    .result-panel.show {
      display: block;
    }

    .result-top {
      display: flex;
      justify-content: space-between;
      gap: 18px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }

    .result-title {
      font-size: 1.35rem;
      font-weight: 900;
      color: #173b63;
    }

    .result-meta {
      color: var(--muted);
      line-height: 1.8;
    }

    .score-box {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      margin: 18px 0 22px;
    }

    .score-item {
      background: #f8fbff;
      border: 1px solid #dbeafe;
      border-radius: 18px;
      padding: 16px;
    }

    .score-label {
      color: #5b7a97;
      font-size: 0.92rem;
      margin-bottom: 6px;
    }

    .score-value {
      font-size: 1.5rem;
      font-weight: 900;
      color: #16385d;
    }

    .summary-card {
      border-radius: 20px;
      padding: 16px 18px;
      margin-top: 14px;
      line-height: 1.8;
    }

    .summary-card.good {
      background: var(--success-bg);
      border: 1px solid var(--success-border);
      color: var(--success-text);
    }

    .summary-card.mid {
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      color: #1e3a8a;
    }

    .summary-card.low {
      background: var(--warning-bg);
      border: 1px solid var(--warning-border);
      color: var(--warning-text);
    }

    .local-note {
      margin-top: 16px;
      font-size: 0.95rem;
      color: #4b647d;
      line-height: 1.8;
      background: #f8fafc;
      border: 1px dashed #cbd5e1;
      border-radius: 16px;
      padding: 12px 14px;
    }

    .footer-note {
      text-align: center;
      margin-top: 20px;
      color: #4d6b86;
      font-size: 0.98rem;
      line-height: 1.8;
    }

    .toast {
      position: fixed;
      right: 20px;
      bottom: 20px;
      max-width: 420px;
      background: rgba(15, 23, 42, 0.94);
      color: #fff;
      padding: 14px 16px;
      border-radius: 16px;
      box-shadow: 0 18px 40px rgba(0,0,0,0.25);
      transform: translateY(20px);
      opacity: 0;
      pointer-events: none;
      transition: 0.24s ease;
      z-index: 9999;
      line-height: 1.7;
    }

    .toast.show {
      opacity: 1;
      transform: translateY(0);
    }

    @media (max-width: 900px) {
      .options { grid-template-columns: 1fr; }
      .info-row { grid-template-columns: 1fr; }
      .score-box { grid-template-columns: 1fr 1fr; }
    }

    @media (max-width: 560px) {
      body { padding: 20px 12px; }
      .header h1 { font-size: 1.6rem; }
      .q-header, .q-body, .submit-section, .result-panel { padding-left: 16px; padding-right: 16px; }
      .score-box { grid-template-columns: 1fr; }
      .btn-submit, .btn-secondary { width: 100%; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>👁️ 眼和视觉 · 随堂反馈</h1>
      <div class="sub">✨ 光学世界的探索之旅 | 完成答题，收获专业解析与暖心鼓励 ✨</div>
      <div class="badge-offline">🛡️ 当前为纯前端离线版：不上传成绩，不调用外部接口</div>
    </div>

    <div class="quiz-grid" id="quizContainer"></div>

    <div class="submit-section">
      <div class="info-row">
        <div class="form-group">
          <label for="classSelect">📚 选择班级</label>
          <select id="classSelect">
            <option value="七（1）班">七（1）班</option>
            <option value="七（2）班">七（2）班</option>
            <option value="七（3）班">七（3）班</option>
            <option value="八（1）班">八（1）班</option>
            <option value="八（2）班">八（2）班</option>
          </select>
        </div>

        <div class="form-group">
          <label for="studentId">🆔 学号 (1-30)</label>
          <input type="number" id="studentId" min="1" max="30" placeholder="输入学号" />
        </div>

        <div>
          <button class="btn-submit" id="submitBtn">✍️ 提交成绩并查看解析</button>
        </div>

        <div>
          <button class="btn-secondary" id="resetBtn" type="button">🧹 清空本地记录</button>
        </div>
      </div>
    </div>

    <div id="resultPanel" class="result-panel"></div>

    <div class="footer-note">⭐ 每一份努力都值得被看见，认真完成就是进步的开始！</div>
  </div>

  <div id="toast" class="toast"></div>

  <script>
    const QUIZ_DATA = [
      {
        id: 1,
        question: "小明同学今天在学习眼球结构时，注意到瞳孔的功能与显微镜的某个部件非常相似。这个部件是（ ）",
        options: {
          A: "目镜",
          B: "物镜",
          C: "光圈",
          D: "反光镜"
        },
        answer: "C",
        explanation: "瞳孔的主要作用是调节进入眼内的光线多少，显微镜中与这一作用最相似的是光圈。"
      },
      {
        id: 2,
        question: "《老残游记》写道：如秋水，如寒星，如宝珠，如白水银里头养着两丸黑水银。文中的“白水银”和“黑水银”分别指的是（ ）",
        options: {
          A: "角膜、瞳孔",
          B: "视网膜、瞳孔",
          C: "巩膜、虹膜",
          D: "巩膜、瞳孔"
        },
        answer: "D",
        explanation: "“白水银”对应眼球外部白色部分，即巩膜；“黑水银”通常指中央黑色部分，即瞳孔。"
      },
      {
        id: 3,
        question: "同学们在上课时，一会儿看桌上的书，一会儿抬头看前面的黑板，物像都能落在视网膜上。看得很清楚，这主要是因为( )",
        options: {
          A: "瞳孔可以缩小或放大",
          B: "晶状体的曲度可以调节",
          C: "视网膜可以前后移动调节",
          D: "眼球的前后径能随意调节"
        },
        answer: "B",
        explanation: "看近看远都能成像清晰，主要依靠晶状体曲度的调节，这叫视觉调节。"
      },
      {
        id: 4,
        question: "在脑机接口（BCI）技术中，外部处理器负责把相机捕捉的图像转换为神经刺激信号，其功能类似于人眼球中的（ ）",
        options: {
          A: "角膜——初步聚焦光线",
          B: "瞳孔——调节进光量",
          C: "晶状体——改变曲度以适应不同物距",
          D: "视网膜——将光信号转化为神经冲动"
        },
        answer: "D",
        explanation: "视网膜中的感光细胞可以把光信号转化为神经冲动，因此与题干中的“图像转神经刺激信号”最相似。"
      },
      {
        id: 5,
        question: "当人从电影院出来后，瞳孔的变化是（ ）",
        options: {
          A: "变大",
          B: "变小",
          C: "不变",
          D: "先变小后变大"
        },
        answer: "B",
        explanation: "电影院内较暗，出来后外界光线增强，瞳孔会缩小，以减少进入眼内的光线。"
      },
      {
        id: 6,
        question: "春晚舞蹈《天马行空》中，演员做出各种高难度动作。观众能看清这些动作并形成视觉，其中最后形成视觉的部位是",
        options: {
          A: "视网膜",
          B: "角膜",
          C: "大脑皮层（视觉中枢）",
          D: "视神经"
        },
        answer: "C",
        explanation: "真正形成视觉的部位是大脑皮层中的视觉中枢，而不是眼球本身。"
      },
      {
        id: 7,
        question: "猫在夜晚瞳孔放大成圆形，视网膜后方有一层“照膜”，能将透过视网膜的光线再次反射回感光细胞。这种结构最直接的适应意义是（ ）",
        options: {
          A: "使猫在白天也能看清物体",
          B: "提高夜间对光的利用效率，增强夜视能力",
          C: "保护视网膜免受强光伤害",
          D: "帮助猫分辨颜色"
        },
        answer: "B",
        explanation: "照膜能让弱光被再次利用，最直接的意义就是增强夜间视物能力。"
      },
      {
        id: 8,
        question: "不同人种的眼珠的颜色不同，如白种人是蓝色的，黄种人是黑色的，这颜色来自眼的哪一结构？( )",
        options: {
          A: "角膜",
          B: "巩膜",
          C: "虹膜",
          D: "脉络膜"
        },
        answer: "C",
        explanation: "眼珠颜色主要由虹膜中的色素决定，因此不同人种眼珠颜色差异主要体现在虹膜。"
      }
    ];

    const STORAGE_KEY = "eye_quiz_local_worker_v1";

    const quizContainer = document.getElementById("quizContainer");
    const resultPanel = document.getElementById("resultPanel");
    const submitBtn = document.getElementById("submitBtn");
    const resetBtn = document.getElementById("resetBtn");
    const classSelect = document.getElementById("classSelect");
    const studentIdInput = document.getElementById("studentId");

    function showToast(message) {
      const toast = document.getElementById("toast");
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => {
        toast.classList.remove("show");
      }, 2600);
    }

    function saveLocalState() {
      const answers = {};
      for (const q of QUIZ_DATA) {
        const checked = document.querySelector('input[name="q' + q.id + '"]:checked');
        answers[q.id] = checked ? checked.value : "";
      }

      const payload = {
        className: classSelect.value,
        studentId: studentIdInput.value.trim(),
        answers,
        savedAt: new Date().toISOString()
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    }

    function loadLocalState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
      } catch {
        return null;
      }
    }

    function clearLocalState() {
      localStorage.removeItem(STORAGE_KEY);
    }

    function renderQuiz() {
      quizContainer.innerHTML = QUIZ_DATA.map((q) => {
        const optionsHtml = Object.entries(q.options).map(([key, value]) => {
          return \`
            <label class="opt-label" data-qid="\${q.id}" data-opt="\${key}">
              <input type="radio" name="q\${q.id}" value="\${key}" />
              <span>\${key}. \${value}</span>
            </label>
          \`;
        }).join("");

        return \`
          <div class="question-card" data-qid="\${q.id}">
            <div class="q-header">
              <span class="q-num">第 \${q.id} 题</span>
              <div class="q-text">\${q.question}</div>
            </div>
            <div class="q-body">
              <div class="options">\${optionsHtml}</div>
              <div class="feedback-area" id="fb-\${q.id}"></div>
            </div>
          </div>
        \`;
      }).join("");
    }

    function syncSelectedStyle() {
      for (const q of QUIZ_DATA) {
        const labels = document.querySelectorAll('.opt-label[data-qid="' + q.id + '"]');
        labels.forEach(label => label.classList.remove("selected"));
        const checked = document.querySelector('input[name="q' + q.id + '"]:checked');
        if (checked) {
          const current = checked.closest(".opt-label");
          if (current) current.classList.add("selected");
        }
      }
    }

    function restoreState() {
      const state = loadLocalState();
      if (!state) return;

      if (state.className) classSelect.value = state.className;
      if (state.studentId) studentIdInput.value = state.studentId;

      if (state.answers) {
        for (const [qid, val] of Object.entries(state.answers)) {
          if (!val) continue;
          const input = document.querySelector('input[name="q' + qid + '"][value="' + val + '"]');
          if (input) input.checked = true;
        }
      }

      syncSelectedStyle();
    }

    function lockAndMarkAnswers() {
      for (const q of QUIZ_DATA) {
        const labels = document.querySelectorAll('.opt-label[data-qid="' + q.id + '"]');
        const checked = document.querySelector('input[name="q' + q.id + '"]:checked');
        const feedback = document.getElementById("fb-" + q.id);

        labels.forEach(label => {
          label.classList.remove("correct", "wrong");
          const input = label.querySelector("input");
          input.disabled = true;

          if (input.value === q.answer) {
            label.classList.add("correct");
          }
          if (checked && input.value === checked.value && checked.value !== q.answer) {
            label.classList.add("wrong");
          }
        });

        if (!checked) {
          feedback.className = "feedback-area error";
          feedback.innerHTML = \`
            <div class="feedback-title">⚠️ 本题未作答</div>
            <div>正确答案：<strong>\${q.answer}</strong>。解析：\${q.explanation}</div>
          \`;
          continue;
        }

        const isRight = checked.value === q.answer;
        feedback.className = "feedback-area " + (isRight ? "success" : "error");
        feedback.innerHTML = isRight
          ? \`
            <div class="feedback-title">✅ 回答正确</div>
            <div>解析：\${q.explanation}</div>
          \`
          : \`
            <div class="feedback-title">❌ 回答错误</div>
            <div>你的答案：<strong>\${checked.value}</strong>；正确答案：<strong>\${q.answer}</strong>。</div>
            <div>解析：\${q.explanation}</div>
          \`;
      }
    }

    function unlockQuestions() {
      document.querySelectorAll('.opt-label input[type="radio"]').forEach(input => {
        input.disabled = false;
      });
      document.querySelectorAll(".opt-label").forEach(label => {
        label.classList.remove("correct", "wrong");
      });
      document.querySelectorAll(".feedback-area").forEach(fb => {
        fb.className = "feedback-area";
        fb.innerHTML = "";
      });
    }

    function getLevel(scorePercent) {
      if (scorePercent >= 90) {
        return {
          cls: "good",
          title: "表现优秀",
          text: "你对“眼和视觉”的核心知识掌握得很扎实，基础概念清楚，迁移能力也不错。继续保持这种细致和稳定。"
        };
      }
      if (scorePercent >= 60) {
        return {
          cls: "mid",
          title: "基础较稳",
          text: "整体理解已经具备，但部分题目还存在混淆。建议重点回看：瞳孔与晶状体的作用区别、视觉形成过程、各结构功能对应。"
        };
      }
      return {
        cls: "low",
        title: "仍需巩固",
        text: "目前说明你对知识点还没有形成清晰的对应关系。建议先按“结构 → 功能 → 现象 → 题目”重新整理一遍，再做一次会更好。"
      };
    }

    function renderResult() {
      let correct = 0;
      let answered = 0;

      for (const q of QUIZ_DATA) {
        const checked = document.querySelector('input[name="q' + q.id + '"]:checked');
        if (checked) answered++;
        if (checked && checked.value === q.answer) correct++;
      }

      const total = QUIZ_DATA.length;
      const wrong = total - correct;
      const percent = Math.round((correct / total) * 100);
      const level = getLevel(percent);
      const className = classSelect.value || "未选择";
      const studentId = studentIdInput.value.trim() || "未填写";

        const now = new Date();
      const timeText = now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0") + " " +
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0") + ":" +
        String(now.getSeconds()).padStart(2, "0");

      resultPanel.innerHTML = \`
        <div class="result-top">
          <div>
            <div class="result-title">📊 测评结果</div>
            <div class="result-meta">
              班级：<strong>\${className}</strong><br/>
              学号：<strong>\${studentId}</strong><br/>
              本地生成时间：<strong>\${timeText}</strong>
            </div>
          </div>
          <div class="result-meta">
            当前结果仅保存在你的浏览器本地。<br/>
            不会上传到服务器，不会同步到老师端。
          </div>
        </div>

        <div class="score-box">
          <div class="score-item">
            <div class="score-label">总题数</div>
            <div class="score-value">\${total}</div>
          </div>
          <div class="score-item">
            <div class="score-label">答对题数</div>
            <div class="score-value">\${correct}</div>
          </div>
          <div class="score-item">
            <div class="score-label">作答题数</div>
            <div class="score-value">\${answered}</div>
          </div>
          <div class="score-item">
            <div class="score-label">得分率</div>
            <div class="score-value">\${percent}%</div>
          </div>
        </div>

        <div class="summary-card \${level.cls}">
          <strong>🌟 \${level.title}</strong><br/>
          \${level.text}
        </div>

        <div class="local-note">
          说明：原始网页快照中没有完整保留下来在线提交逻辑，这个版本已改为纯本地版。<br/>
          你现在填写的班级、学号、答案与成绩，只会写入浏览器的 <code>localStorage</code>。
        </div>
      \`;

      resultPanel.classList.add("show");
      resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function validateBeforeSubmit() {
      const studentId = studentIdInput.value.trim();
      if (!studentId) {
        showToast("请先填写学号。");
        studentIdInput.focus();
        return false;
      }

      const n = Number(studentId);
      if (!Number.isInteger(n) || n < 1 || n > 30) {
        showToast("学号范围应为 1 到 30。");
        studentIdInput.focus();
        return false;
      }

      return true;
    }

    function handleSubmit() {
      if (!validateBeforeSubmit()) return;

      saveLocalState();
      lockAndMarkAnswers();
      renderResult();
      showToast("成绩已在本地生成，不会上传。");
    }

    function handleReset() {
      clearLocalState();
      resultPanel.innerHTML = "";
      resultPanel.classList.remove("show");
      studentIdInput.value = "";
      classSelect.selectedIndex = 0;

      document.querySelectorAll('input[type="radio"]').forEach(input => {
        input.checked = false;
      });

      document.querySelectorAll(".opt-label").forEach(label => {
        label.classList.remove("selected", "correct", "wrong");
      });

      unlockQuestions();
      showToast("本地记录已清空。");
    }

    renderQuiz();
    restoreState();

    quizContainer.addEventListener("change", (e) => {
      const target = e.target;
      if (target.matches('input[type="radio"]')) {
        syncSelectedStyle();
        saveLocalState();
      }
    });

    classSelect.addEventListener("change", saveLocalState);
    studentIdInput.addEventListener("input", saveLocalState);
    submitBtn.addEventListener("click", handleSubmit);
    resetBtn.addEventListener("click", handleReset);
  </script>
</body>
</html>`;