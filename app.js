const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll(".view");
const headerScore = document.querySelector("#headerScore");

const flowSteps = [
  {
    terminal: "$ touch homework.md\n# 作業フォルダでファイルを編集しました",
    explain: "まずは作業フォルダでファイルを編集します。",
    question: "touch homework.md は何をしていますか？",
    choices: ["GitHubへ送っている", "空のファイルを作っている", "履歴を確定している", "リポジトリを複製している"],
    answer: 1
  },
  {
    terminal: "$ git add homework.md\n# 変更をステージングへ乗せました",
    explain: "git add は、次のコミットに含める変更を選ぶ操作です。",
    question: "git add homework.md は何をしていますか？",
    choices: ["変更を次のコミット候補に入れている", "GitHubから最新版を取っている", "履歴を削除している", "ブランチ名を変更している"],
    answer: 0
  },
  {
    terminal: '$ git commit -m "Add homework"\n# ローカル履歴に1つの記録として保存しました',
    explain: "git commit は、ステージング済みの変更を履歴として確定します。",
    question: "git commit -m は何をしていますか？",
    choices: ["リモートに共有している", "ステージング済み変更を説明付きで保存している", "ファイル一覧を表示している", "別フォルダへコピーしている"],
    answer: 1
  },
  {
    terminal: "$ git push origin main\n# GitHub にコミットを共有しました",
    explain: "git push は、自分のPCの履歴をリモートへ送る操作です。",
    question: "git push origin main は何をしていますか？",
    choices: ["ローカルのコミットをGitHubへ送っている", "作業フォルダをGit管理下に置いている", "リモートを新規複製している", "ステージングを空にしている"],
    answer: 0
  }
];

const quizzes = [
  {
    q: "git init は何をするコマンド？",
    choices: ["リモートの変更を取り込む", "このフォルダをGit管理下に置く", "GitHubへ送る", "差分を表示する"],
    answer: 1,
    note: "git init を実行すると .git ディレクトリが作られ、履歴を取れる状態になります。"
  },
  {
    q: "git add の役割は？",
    choices: ["次のコミットに含める変更を選ぶ", "履歴をGitHubへ送る", "リポジトリを複製する", "ユーザー権限を作る"],
    answer: 0,
    note: "add はステージングに乗せる操作です。"
  },
  {
    q: "git commit は何を保存する？",
    choices: ["リモートURL", "IAMポリシー", "ステージング済みの変更を1つの記録として保存", "AWSの請求情報"],
    answer: 2,
    note: "commit はローカル履歴に記録を作ります。"
  },
  {
    q: "git push の説明として正しいものは？",
    choices: ["Git管理を始める", "GitHubなどのリモートへコミットを送る", "新規に丸ごと複製する", "変更を選んで準備する"],
    answer: 1,
    note: "push によって他の人と履歴を共有できます。"
  },
  {
    q: "add と commit が2段階なのはなぜ？",
    choices: ["コマンド数を増やすため", "GitHubが必ず必要だから", "今回記録したい変更だけを選べるようにするため", "AWSで使うため"],
    answer: 2,
    note: "add で選び、commit で確定することで、記録の単位を整理できます。"
  },
  {
    q: "git init で作られる隠しディレクトリは？",
    choices: [".aws", ".github", ".git", ".history"],
    answer: 2,
    note: ".git がリポジトリの本体です。削除すると履歴は失われます。"
  },
  {
    q: "Git はコミットをどう保存している？",
    choices: ["差分だけを永久保存", "スナップショットとして保存", "動画として保存", "ブラウザーのキャッシュに保存"],
    answer: 1,
    note: "差分は2つのスナップショットを比較して表示します。"
  },
  {
    q: "git clone と git pull の違いは？",
    choices: ["cloneは最初の複製、pullは既存リポジトリへの取り込み", "cloneはAWS用、pullはGitHub用", "同じ意味", "pullは履歴を削除する"],
    answer: 0,
    note: "clone は最初の1回、pull は手元にあるリポジトリの更新です。"
  },
  {
    q: "AWSのルートユーザーを日常作業で使わない理由は？",
    choices: ["ログインできないから", "権限が強すぎて漏洩時の被害が大きいから", "無料クレジットが使えないから", "GitHub専用だから"],
    answer: 1,
    note: "ルートにはMFAを設定し、普段はIAMユーザーで作業します。"
  },
  {
    q: "IAMポリシーはどこに付ける運用が推奨？",
    choices: ["ユーザーに毎回直接", "ファイル名に付ける", "グループやロール", "コミットメッセージ"],
    answer: 2,
    note: "グループやロールに権限を付けると、管理しやすく抜け漏れを減らせます。"
  }
];

const terminalHelp = {
  "git init": "Initialized empty Git repository in .git/\n説明: このフォルダをGit管理下に置きました。",
  "git add": "Changes staged for commit.\n説明: 変更を次の記録の候補に乗せました。",
  "git commit": '[main 1a2b3c4] Add homework\n説明: ステージング済みの変更をローカル履歴に保存しました。',
  "git push": "Pushed commits to origin/main.\n説明: GitHubなどのリモートへ履歴を送りました。",
  "git clone": "Cloning into homework-copy...\n説明: リモートのリポジトリ一式を別フォルダへ複製しました。",
  "git pull": "Already up to date.\n説明: リモートの最新変更を手元へ取り込みました。",
  "ls": "homework.md  index.html\n説明: 今いる場所のファイル一覧を表示します。",
  "pwd": "/Users/student/homework-lab\n説明: 今いるフォルダの場所を表示します。"
};

const repoTasks = [
  ["init", "git init", "自分のPCでGit管理を開始します。"],
  ["push", "add / commit / push", "変更を記録してGitHubへ送ります。"],
  ["clone", "git clone", "別フォルダに同じ中身を複製します。"],
  ["change", "変更してpush", "片方でファイルを変更して共有します。"],
  ["pull", "git pull", "もう一方で最新変更を取り込みます。"]
];

const state = {
  flow: 0,
  quizGraded: false,
  quizScore: 0,
  commands: new Set(),
  aws: new Set(),
  repo: new Set()
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("is-active"));
    views.forEach((view) => view.classList.remove("is-active"));
    tab.classList.add("is-active");
    document.querySelector(`#${tab.dataset.view}`).classList.add("is-active");
  });
});

function updateFlow() {
  document.querySelectorAll(".flow-stage").forEach((stage, index) => {
    stage.classList.toggle("is-active", index === state.flow);
  });
  document.querySelector("#flowTerminal").textContent = flowSteps[state.flow].terminal;
  document.querySelector("#flowExplain").textContent = flowSteps[state.flow].explain;
  document.querySelector("#prevFlow").disabled = state.flow === 0;
  renderFlowQuiz();
}

function renderFlowQuiz() {
  const step = flowSteps[state.flow];
  document.querySelector("#flowQuizQuestion").textContent = step.question;
  document.querySelector("#flowQuizResult").textContent = "";
  document.querySelector("#flowQuizChoices").innerHTML = step.choices.map((choice, index) => {
    return `<button type="button" data-flow-answer="${index}">${choice}</button>`;
  }).join("");

  document.querySelectorAll("[data-flow-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = Number(button.dataset.flowAnswer);
      document.querySelectorAll("[data-flow-answer]").forEach((item) => {
        const answer = Number(item.dataset.flowAnswer);
        item.classList.toggle("is-correct", answer === step.answer);
        item.classList.toggle("is-wrong", answer === selected && answer !== step.answer);
      });
      document.querySelector("#flowQuizResult").textContent = selected === step.answer
        ? "正解です。このコマンドの役割を押さえられています。"
        : "もう一度確認しましょう。上の説明と流れを見ると判断できます。";
    });
  });
}

document.querySelector("#prevFlow").addEventListener("click", () => {
  state.flow = Math.max(state.flow - 1, 0);
  updateFlow();
});

document.querySelector("#nextFlow").addEventListener("click", () => {
  state.flow = (state.flow + 1) % flowSteps.length;
  updateFlow();
});

document.querySelector("#resetFlow").addEventListener("click", () => {
  state.flow = 0;
  updateFlow();
});

function renderQuiz() {
  const list = document.querySelector("#quizList");
  list.innerHTML = quizzes.map((item, index) => {
    const choices = item.choices.map((choice, choiceIndex) => `
      <label class="choice" data-question="${index}" data-choice="${choiceIndex}">
        <input type="radio" name="quiz-${index}" value="${choiceIndex}">
        <span>${choice}</span>
      </label>
    `).join("");

    return `
      <article class="quiz-item">
        <p class="quiz-question">Q${index + 1}. ${item.q}</p>
        <div class="choices">${choices}</div>
        <p class="answer-note" id="note-${index}">${item.note}</p>
      </article>
    `;
  }).join("");

  list.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", updateQuizProgress);
  });
  updateQuizProgress();
}

function updateQuizProgress() {
  const answered = quizzes.filter((_, index) => {
    return document.querySelector(`input[name="quiz-${index}"]:checked`);
  }).length;
  document.querySelector("#quizProgress").textContent = `${answered} / ${quizzes.length}`;
}

function gradeQuiz() {
  let score = 0;
  quizzes.forEach((item, index) => {
    const selected = document.querySelector(`input[name="quiz-${index}"]:checked`);
    const labels = document.querySelectorAll(`[data-question="${index}"]`);
    labels.forEach((label) => {
      const choiceIndex = Number(label.dataset.choice);
      label.classList.toggle("is-correct", choiceIndex === item.answer);
      label.classList.toggle("is-wrong", selected && choiceIndex === Number(selected.value) && choiceIndex !== item.answer);
    });

    document.querySelector(`#note-${index}`).classList.add("is-visible");
    if (selected && Number(selected.value) === item.answer) {
      score += 1;
    }
  });

  state.quizGraded = true;
  state.quizScore = score;
  document.querySelector("#quizScore").textContent = `${score * 10}点`;
  updateOverallScore();
}

function retryQuiz() {
  document.querySelectorAll(".choice").forEach((label) => {
    label.classList.remove("is-correct", "is-wrong");
  });
  document.querySelectorAll(".answer-note").forEach((note) => {
    note.classList.remove("is-visible");
  });
  document.querySelectorAll("#quizList input").forEach((input) => {
    input.checked = false;
  });
  state.quizGraded = false;
  state.quizScore = 0;
  document.querySelector("#quizScore").textContent = "0点";
  updateQuizProgress();
  updateOverallScore();
}

document.querySelector("#gradeQuiz").addEventListener("click", gradeQuiz);
document.querySelector("#retryQuiz").addEventListener("click", retryQuiz);

function runCommand(rawCommand) {
  const command = rawCommand.trim().toLowerCase();
  if (!command) return;

  const normalized = Object.keys(terminalHelp).find((key) => command.startsWith(key));
  const output = normalized ? terminalHelp[normalized] : `command not found: ${rawCommand}\nヒント: git init / git add / git commit / git push / git clone / git pull を試してください。`;
  const terminalOutput = document.querySelector("#terminalOutput");
  terminalOutput.textContent += `\n\n$ ${rawCommand}\n${output}`;
  terminalOutput.scrollTop = terminalOutput.scrollHeight;

  if (normalized) {
    state.commands.add(normalized);
    document.querySelector("#terminalBadge").textContent = `${state.commands.size}種類 実行`;
  }
  updateOverallScore();
}

document.querySelector("#terminalInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    runCommand(event.currentTarget.value);
    event.currentTarget.value = "";
  }
});

document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => {
    runCommand(button.dataset.command);
  });
});

function updateAws() {
  state.aws = new Set([...document.querySelectorAll("[data-aws-step]:checked")].map((input) => input.dataset.awsStep));
  const percent = Math.round((state.aws.size / 5) * 100);
  document.querySelector("#awsMeter").style.width = `${percent}%`;
  document.querySelector("#awsBadge").textContent = percent === 100 ? "完了" : `${percent}%`;
  document.querySelector("#awsAdvice").textContent = percent === 100
    ? "よくできました。ルートとIAMユーザーのMFA、グループ運用まで押さえられています。"
    : "日常作業はルートではなく、IAMユーザーで行います。";
  updateOverallScore();
}

document.querySelectorAll("[data-aws-step]").forEach((input) => {
  input.addEventListener("change", updateAws);
});

function renderRepoTasks() {
  const container = document.querySelector("#repoSteps");
  container.innerHTML = repoTasks.map(([id, title, text]) => `
    <div class="repo-step" data-repo="${id}">
      <h3>${title}</h3>
      <p>${text}</p>
      <button type="button" data-repo-button="${id}">完了にする</button>
    </div>
  `).join("");

  document.querySelectorAll("[data-repo-button]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.repoButton;
      state.repo.add(id);
      document.querySelector(`[data-repo="${id}"]`).classList.add("is-done");
      button.textContent = "完了";
      document.querySelector("#repoBadge").textContent = `${state.repo.size} / ${repoTasks.length}`;
      updateOverallScore();
    });
  });
}

function updateOverallScore() {
  const quizPart = state.quizGraded ? state.quizScore / quizzes.length : 0;
  const commandPart = Math.min(state.commands.size / 6, 1);
  const awsPart = state.aws.size / 5;
  const repoPart = state.repo.size / repoTasks.length;
  const total = Math.round(((quizPart * 0.5) + (commandPart * 0.18) + (awsPart * 0.16) + (repoPart * 0.16)) * 100);
  headerScore.textContent = `${total}%`;
}

document.querySelector("#saveReview").addEventListener("click", () => {
  const one = document.querySelector("#reviewOne").value;
  const two = document.querySelector("#reviewTwo").value;
  localStorage.setItem("homework-review-one", one);
  localStorage.setItem("homework-review-two", two);
  document.querySelector("#reviewSaved").textContent = "保存しました。次に開いたときも続きから確認できます。";
});

function restoreReview() {
  document.querySelector("#reviewOne").value = localStorage.getItem("homework-review-one") || "";
  document.querySelector("#reviewTwo").value = localStorage.getItem("homework-review-two") || "";
}

renderQuiz();
renderRepoTasks();
restoreReview();
updateFlow();
updateAws();
updateOverallScore();
