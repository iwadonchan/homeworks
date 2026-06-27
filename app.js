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

const gitDrills = [
  {
    title: "新しい宿題フォルダをGitで管理したい",
    prompt: "まだGit管理されていないフォルダで、最初に打つコマンドを入力してください。",
    stage: "作業フォルダ",
    hint: "Git管理を開始する",
    accept: [/^git init$/],
    example: "git init",
    success: "Initialized empty Git repository in /home/student/homework-week01/.git/"
  },
  {
    title: "編集したファイルを次の記録候補に入れたい",
    prompt: "homework.md を編集しました。この変更を次のコミットに含める準備をしてください。",
    stage: "作業フォルダ → ステージング",
    hint: "変更をステージングに乗せる",
    accept: [/^git add homework\.md$/, /^git add \.$/, /^git add -A$/],
    example: "git add homework.md",
    success: "Changes to be committed:\n  modified: homework.md"
  },
  {
    title: "ステージング済みの変更を履歴に残したい",
    prompt: "ステージングに乗せた変更を、説明メッセージ付きでローカル履歴へ保存してください。",
    stage: "ステージング → ローカル履歴",
    hint: "commit に -m を付けてメッセージを書く",
    accept: [/^git commit -m\s+['\"].+['\"]$/],
    example: 'git commit -m "Add homework"',
    success: "[main 8f4a21c] Add homework\n 1 file changed, 4 insertions(+)"
  },
  {
    title: "ローカルのコミットをGitHubへ共有したい",
    prompt: "自分のPCにあるコミットを、GitHub の main ブランチへ送ってください。",
    stage: "ローカル履歴 → GitHub",
    hint: "push で origin main へ送る",
    accept: [/^git push origin main$/, /^git push$/],
    example: "git push origin main",
    success: "To github.com:sparta/homework-week01.git\n   8f4a21c..9b7d110  main -> main"
  },
  {
    title: "GitHubのリポジトリを別フォルダに複製したい",
    prompt: "別の場所で同じ中身を使うため、https://github.com/sparta/homework-week01.git を新しく複製してください。",
    stage: "GitHub → 別フォルダ",
    hint: "clone の後にURLを書く",
    accept: [/^git clone https:\/\/github\.com\/sparta\/homework-week01\.git$/],
    example: "git clone https://github.com/sparta/homework-week01.git",
    success: "Cloning into 'homework-week01'...\nReceiving objects: 100%, done."
  },
  {
    title: "GitHub側の最新変更を手元に取り込みたい",
    prompt: "すでにclone済みのフォルダがあります。GitHubに増えた変更を手元へ取り込んでください。",
    stage: "GitHub → 手元のリポジトリ",
    hint: "pull で最新変更を取り込む",
    accept: [/^git pull$/, /^git pull origin main$/],
    example: "git pull",
    success: "Updating 9b7d110..d3c2a55\nFast-forward\n homework.md | 2 ++"
  }
];

const linuxDrills = [
  {
    title: "今いる場所を確認したい",
    prompt: "ターミナルで現在の作業ディレクトリを表示するコマンドを入力してください。",
    stage: "現在地の確認",
    hint: "print working directory",
    accept: [/^pwd$/],
    example: "pwd",
    success: "/home/student/homework-week01"
  },
  {
    title: "フォルダの中身を確認したい",
    prompt: "今いるフォルダにどんなファイルがあるか一覧表示してください。",
    stage: "一覧表示",
    hint: "list の短いコマンド",
    accept: [/^ls$/, /^ls -la$/, /^ls -l$/],
    example: "ls",
    success: "homework.md  index.html  notes.txt"
  },
  {
    title: "宿題メモのファイルを作りたい",
    prompt: "空のファイル memo.md を作成してください。",
    stage: "ファイル作成",
    hint: "touch の後にファイル名を書く",
    accept: [/^touch memo\.md$/],
    example: "touch memo.md",
    success: "created: memo.md"
  },
  {
    title: "新しく作ったファイルがあるか確認したい",
    prompt: "memo.md が増えたか確認するため、もう一度ファイル一覧を表示してください。",
    stage: "作成後の確認",
    hint: "フォルダの中身を一覧表示する",
    accept: [/^ls$/, /^ls -la$/, /^ls -l$/],
    example: "ls",
    success: "homework.md  index.html  memo.md  notes.txt"
  }
];

const state = {
  flow: 0,
  quizGraded: false,
  quizScore: 0,
  gitDrillIndex: 0,
  gitDrillsDone: new Set(),
  linuxDrillIndex: 0,
  linuxDrillsDone: new Set()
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

function normalizeGitDrillCommand(command) {
  return command.trim().replace(/\s+/g, " ");
}

function resetDrillOutput(outputSelector) {
  document.querySelector(outputSelector).textContent = `student@sparta:~/homework-week01\n$`;
}

function flashDrill(selector) {
  const panel = document.querySelector(selector);
  panel.classList.remove("drill-success");
  window.requestAnimationFrame(() => {
    panel.classList.add("drill-success");
  });
  window.setTimeout(() => {
    panel.classList.remove("drill-success");
  }, 820);
}

function appendNextPrompt(outputSelector) {
  const output = document.querySelector(outputSelector);
  output.textContent += "\n# 次のシチュエーションへ進みました\n$";
  output.scrollTop = output.scrollHeight;
}

function renderGitDrill() {
  const drill = gitDrills[state.gitDrillIndex];
  document.querySelector("#gitDrillBadge").textContent = `${state.gitDrillIndex + 1} / ${gitDrills.length}`;
  document.querySelector("#gitDrillTitle").textContent = drill.title;
  document.querySelector("#gitDrillPrompt").textContent = drill.prompt;
  document.querySelector("#gitDrillStage").textContent = drill.stage;
  document.querySelector("#gitDrillHint").textContent = `ヒント: ${drill.hint}`;
  document.querySelector("#gitDrillInput").value = "";
  document.querySelector("#gitDrillFeedback").textContent = "正しいコマンドを打つと、次のシチュエーションへ進みます。";
  document.querySelector("#gitDrillFeedback").classList.remove("is-correct", "is-wrong");
}

function runGitDrillCommand(rawCommand) {
  const command = normalizeGitDrillCommand(rawCommand);
  if (!command) return;

  const drill = gitDrills[state.gitDrillIndex];
  const output = document.querySelector("#gitDrillOutput");
  const feedback = document.querySelector("#gitDrillFeedback");
  const isCorrect = drill.accept.some((pattern) => pattern.test(command));
  output.textContent += ` ${rawCommand}\n`;

  if (isCorrect) {
    output.textContent += `${drill.success}\n$`;
    state.gitDrillsDone.add(state.gitDrillIndex);
    feedback.textContent = state.gitDrillIndex === gitDrills.length - 1
      ? "完了です。資料範囲のGitコマンドを一通り手で打てました。"
      : "正解です。次のシチュエーションへ進みます。";
    feedback.classList.add("is-correct");
    feedback.classList.remove("is-wrong");
    output.scrollTop = output.scrollHeight;
    flashDrill(".git-drill");
    updateOverallScore();

    if (state.gitDrillIndex < gitDrills.length - 1) {
      window.setTimeout(() => {
        state.gitDrillIndex += 1;
        renderGitDrill();
        appendNextPrompt("#gitDrillOutput");
      }, 850);
    } else {
      document.querySelector("#gitDrillBadge").textContent = `${gitDrills.length} / ${gitDrills.length} 完了`;
    }
    return;
  }

  output.textContent += `command rejected: この状況では別のGitコマンドを使います。\n$`;
  output.scrollTop = output.scrollHeight;
  feedback.textContent = `惜しいです。${drill.hint}コマンドを考えてください。`;
  feedback.classList.add("is-wrong");
  feedback.classList.remove("is-correct");
}

document.querySelector("#gitDrillInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    runGitDrillCommand(event.currentTarget.value);
    event.currentTarget.value = "";
  }
});

document.querySelector("#gitDrillHintButton").addEventListener("click", () => {
  const drill = gitDrills[state.gitDrillIndex];
  document.querySelector("#gitDrillFeedback").textContent = `入力例: ${drill.example}`;
  document.querySelector("#gitDrillFeedback").classList.remove("is-correct", "is-wrong");
});

document.querySelector("#gitDrillReset").addEventListener("click", () => {
  state.gitDrillIndex = 0;
  state.gitDrillsDone.clear();
  renderGitDrill();
  resetDrillOutput("#gitDrillOutput");
  updateOverallScore();
});

function renderLinuxDrill() {
  const drill = linuxDrills[state.linuxDrillIndex];
  document.querySelector("#linuxDrillBadge").textContent = `${state.linuxDrillIndex + 1} / ${linuxDrills.length}`;
  document.querySelector("#linuxDrillTitle").textContent = drill.title;
  document.querySelector("#linuxDrillPrompt").textContent = drill.prompt;
  document.querySelector("#linuxDrillStage").textContent = drill.stage;
  document.querySelector("#linuxDrillHint").textContent = `ヒント: ${drill.hint}`;
  document.querySelector("#linuxDrillInput").value = "";
  document.querySelector("#linuxDrillFeedback").textContent = "正しいコマンドを打つと、次のシチュエーションへ進みます。";
  document.querySelector("#linuxDrillFeedback").classList.remove("is-correct", "is-wrong");
}

function runLinuxDrillCommand(rawCommand) {
  const command = normalizeGitDrillCommand(rawCommand);
  if (!command) return;

  const drill = linuxDrills[state.linuxDrillIndex];
  const output = document.querySelector("#linuxDrillOutput");
  const feedback = document.querySelector("#linuxDrillFeedback");
  const isCorrect = drill.accept.some((pattern) => pattern.test(command));
  output.textContent += ` ${rawCommand}\n`;

  if (isCorrect) {
    output.textContent += `${drill.success}\n$`;
    state.linuxDrillsDone.add(state.linuxDrillIndex);
    feedback.textContent = state.linuxDrillIndex === linuxDrills.length - 1
      ? "完了です。今回出てきたLinuxコマンドを手で打てました。"
      : "正解です。次のシチュエーションへ進みます。";
    feedback.classList.add("is-correct");
    feedback.classList.remove("is-wrong");
    output.scrollTop = output.scrollHeight;
    flashDrill(".linux-drill");
    updateOverallScore();

    if (state.linuxDrillIndex < linuxDrills.length - 1) {
      window.setTimeout(() => {
        state.linuxDrillIndex += 1;
        renderLinuxDrill();
        appendNextPrompt("#linuxDrillOutput");
      }, 850);
    } else {
      document.querySelector("#linuxDrillBadge").textContent = `${linuxDrills.length} / ${linuxDrills.length} 完了`;
    }
    return;
  }

  output.textContent += `command rejected: この状況では別のLinuxコマンドを使います。\n$`;
  output.scrollTop = output.scrollHeight;
  feedback.textContent = `惜しいです。${drill.hint}コマンドを考えてください。`;
  feedback.classList.add("is-wrong");
  feedback.classList.remove("is-correct");
}

document.querySelector("#linuxDrillInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    runLinuxDrillCommand(event.currentTarget.value);
    event.currentTarget.value = "";
  }
});

document.querySelector("#linuxDrillHintButton").addEventListener("click", () => {
  const drill = linuxDrills[state.linuxDrillIndex];
  document.querySelector("#linuxDrillFeedback").textContent = `入力例: ${drill.example}`;
  document.querySelector("#linuxDrillFeedback").classList.remove("is-correct", "is-wrong");
});

document.querySelector("#linuxDrillReset").addEventListener("click", () => {
  state.linuxDrillIndex = 0;
  state.linuxDrillsDone.clear();
  renderLinuxDrill();
  resetDrillOutput("#linuxDrillOutput");
  updateOverallScore();
});

function updateOverallScore() {
  const quizPart = state.quizGraded ? state.quizScore / quizzes.length : 0;
  const gitPart = state.gitDrillsDone.size / gitDrills.length;
  const linuxPart = state.linuxDrillsDone.size / linuxDrills.length;
  const total = Math.round(((quizPart * 0.5) + (gitPart * 0.3) + (linuxPart * 0.2)) * 100);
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
restoreReview();
updateFlow();
renderGitDrill();
renderLinuxDrill();
updateOverallScore();
