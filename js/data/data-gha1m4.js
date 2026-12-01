/* GH-200 Quiz Trainer — data: GitHub Script (GHA1M4) — Automate GitHub via the API
   Sources: flashcards GH-200/GHA1M4 Unit 2 + Questions/GH-200/GHA1M4 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= GHA1M4 · Unit 2 — What is GitHub Script ================= */
{
  group: "ghact", module: "GHA1M4 · Unit 2", source: "flashcard", type: "single",
  question: "What is GitHub Script?",
  code: null,
  options: [
    { text: "A GitHub Action (`actions/github-script`) providing a pre-authenticated Octokit client, letting you write JavaScript directly in a workflow file — runs in Node.js", correct: true,
      explanation: "API automation without any authentication or dependency setup." },
    { text: "GitHub's proprietary scripting language for workflow files", correct: false,
      explanation: "It's plain JavaScript inside an action — not a language." },
    { text: "The shell syntax used in `run:` steps", correct: false,
      explanation: "run steps use your shell — GitHub Script is a distinct action." },
    { text: "A CLI tool for scripting local Git operations", correct: false,
      explanation: "It targets the GitHub API from workflows, not local Git." }
  ]
},
{
  group: "ghact", module: "GHA1M4 · Unit 2", source: "flashcard", type: "single",
  question: "What is Octokit?",
  code: null,
  options: [
    { text: "The official collection of clients for the GitHub API — `octokit/rest.js` gives JavaScript access to automate commits, PRs, issues, users, projects, organizations…", correct: true,
      explanation: "Virtually anything on GitHub is scriptable through it." },
    { text: "GitHub's webhook delivery service", correct: false,
      explanation: "Webhooks push events out; Octokit calls the API in." },
    { text: "The runtime environment of GitHub-hosted runners", correct: false,
      explanation: "Runners are VMs — Octokit is an API client library." },
    { text: "A GitHub App marketplace category", correct: false,
      explanation: "It's a client library, not a marketplace concept." }
  ]
},
{
  group: "ghact", module: "GHA1M4 · Unit 2", source: "flashcard", type: "single",
  question: "What is the difference between GitHub Script and using octokit/rest.js directly?",
  code: null,
  options: [
    { text: "GitHub Script provides a PRE-AUTHENTICATED client named `github` — no setup, dependencies, or auth needed; plus `context`, `core`, and `io` variables", correct: true,
      explanation: "`github.issues.createComment({...})` instead of configuring octokit yourself." },
    { text: "GitHub Script uses GraphQL while octokit/rest.js uses REST", correct: false,
      explanation: "Both speak REST (GraphQL access also exists, but that's not the difference)." },
    { text: "GitHub Script runs server-side on GitHub; octokit runs on the runner", correct: false,
      explanation: "Both execute on the runner within your job." },
    { text: "There is no difference — github-script simply imports octokit", correct: false,
      explanation: "The pre-authentication and injected helpers ARE the difference." }
  ]
},
{
  group: "ghact", module: "GHA1M4 · Unit 2", source: "flashcard", type: "multi",
  question: "Which variables does GitHub Script provide to your script?",
  code: null,
  options: [
    { text: "`github` — the pre-authenticated Octokit client", correct: true, explanation: "The main API entry point." },
    { text: "`context` — the context of the workflow run", correct: true, explanation: "Repo, issue number, event payload, etc." },
    { text: "`core` — reference to @actions/core", correct: true, explanation: "Logging, inputs/outputs, failure marking." },
    { text: "`io` — reference to @actions/io", correct: true, explanation: "Filesystem helpers." },
    { text: "`runner` — direct shell access to the VM", correct: false, explanation: "No shell object is injected — run steps handle shell work." }
  ]
},
{
  group: "ghact", module: "GHA1M4 · Unit 2", source: "flashcard", type: "single",
  question: "How do you auto-comment on newly opened issues using GitHub Script?",
  code: "on:\n  issues:\n    types: [opened]\njobs:\n  comment:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/github-script@0.8.0\n        with:\n          github-token: ${{secrets.GITHUB_TOKEN}}\n          script: |\n            github.issues.createComment({\n              issue_number: context.issue.number,\n              owner: context.repo.owner,\n              repo: context.repo.repo,\n              body: \"\ud83c\udf89 You've created this issue comment using GitHub Script!!!\"\n            })",
  options: [
    { text: "Trigger on `issues: types: [opened]`, pass `github-token: ${{secrets.GITHUB_TOKEN}}`, and call `github.issues.createComment` with values from `context`", correct: true,
      explanation: "The context object supplies issue number, owner, and repo automatically." },
    { text: "Trigger on `issue_comment` and call `octokit.rest.issues.create`", correct: false,
      explanation: "issue_comment fires on comments (not new issues), and the injected client is `github`." },
    { text: "Use a `run:` step calling `gh issue comment` — github-script can't comment", correct: false,
      explanation: "The gh CLI works too, but createComment is exactly what github-script does." },
    { text: "Webhook the issues event to an Azure Function", correct: false,
      explanation: "Massive overkill for an in-workflow one-liner." }
  ]
},
{
  group: "ghact", module: "GHA1M4 · Unit 2", source: "flashcard", type: "single",
  question: "How can you use a separate JavaScript file with GitHub Script instead of inline code?",
  code: "- uses: actions/github-script@v2\n  with:\n    script: |\n      const path = require('path')\n      const scriptPath = path.resolve('./path/to/script.js')\n      console.log(require(scriptPath)({context}))",
  options: [
    { text: "Store the script in your repository and `require()` it from the inline script, passing the needed variables like `{context}`", correct: true,
      explanation: "Keeps complex logic versioned, testable, and out of the YAML." },
    { text: "Use `script-file: ./path/to/script.js` on the action", correct: false,
      explanation: "Plausible parameter, but it doesn't exist — you require() the file." },
    { text: "Scripts must be inline; external files aren't supported", correct: false,
      explanation: "The require() pattern is the documented approach." },
    { text: "Publish the script as an npm package first", correct: false,
      explanation: "A local repo file needs no packaging." }
  ]
},

/* ================= GHA1M4 · Quiz ================= */
{
  group: "ghact", module: "GHA1M4 · Quiz", source: "quiz", type: "single",
  question: "What is GitHub Script?",
  code: null,
  options: [
    { text: "A workflow action that enables GitHub API access from GitHub Actions", correct: true,
      explanation: "actions/github-script injects a pre-authenticated Octokit client for JavaScript written in the workflow." },
    { text: "A programming language that compiles to JavaScript", correct: false,
      explanation: "It executes plain JavaScript — nothing compiles." },
    { text: "An automation syntax for GitHub shell", correct: false,
      explanation: "Invented concept — no GitHub shell syntax exists." },
    { text: "A GitHub CLI extension for scripting", correct: false,
      explanation: "The gh CLI is a separate tool — GitHub Script is a workflow action." }
  ]
},
{
  group: "ghact", module: "GHA1M4 · Quiz", source: "quiz", type: "single",
  question: "What is the difference between GitHub Script and GitHub Actions?",
  code: null,
  options: [
    { text: "GitHub Actions is a workflow engine that automates the execution of actions; GitHub Script is one of the actions available for use in a workflow", correct: true,
      explanation: "Engine vs one action within it." },
    { text: "GitHub Actions automates build/release pipelines and was written in the GitHub Script programming language", correct: false,
      explanation: "GitHub Script isn't a language, let alone the platform's implementation language." },
    { text: "GitHub Actions automates workflows inside GitHub; GitHub Script automates workflows outside of GitHub", correct: false,
      explanation: "GitHub Script runs INSIDE workflows — it targets the GitHub API." },
    { text: "They are two names for the same feature", correct: false,
      explanation: "One contains the other." }
  ]
},
{
  group: "ghact", module: "GHA1M4 · Quiz", source: "quiz", type: "single",
  question: "Why would someone use this YAML with a GitHub Script action?",
  code: "if: contains(github.event.issue.labels.*.name, 'bug')",
  options: [
    { text: "To ensure the script runs only when the target issue is labeled as a bug", correct: true,
      explanation: "The condition scans the triggering issue's labels and gates execution on the `bug` label." },
    { text: "To make sure new issue names don't violate the bug reporting policy", correct: false,
      explanation: "The expression inspects labels, not issue titles." },
    { text: "To automatically flag commits matching the labels namespace pattern as bugs", correct: false,
      explanation: "Nothing here touches commits — it's an issue-label filter." },
    { text: "To create the `bug` label if it doesn't exist", correct: false,
      explanation: "`if` conditions never create anything — they only gate." }
  ]
}
);
