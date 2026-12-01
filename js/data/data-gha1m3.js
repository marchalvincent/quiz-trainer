/* GH-200 Quiz Trainer — data: GitHub Actions CD (GHA1M3) — Deploy to Azure & manage workflow runs
   Sources: flashcards GH-200/GHA1M3 Units 2-3 + Questions/GH-200/GHA1M3 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= GHA1M3 · Unit 2 — Deploy to Azure ================= */
{
  group: "ghact", module: "GHA1M3 · Unit 2", source: "flashcard", type: "single",
  question: "What are the two CD workflow trigger options highlighted for deployment scenarios?",
  code: "on:\n  pull_request:\n    types: [labeled]",
  options: [
    { text: "ChatOps (chat clients/bots triggering actions, e.g. a PR comment) and labels on pull requests (e.g. `stage` or `spin up environment`)", correct: true,
      explanation: "Both give humans a lightweight, auditable way to trigger deployments." },
    { text: "Cron schedules and repository_dispatch only", correct: false,
      explanation: "Valid triggers in general, but not the two CD options highlighted." },
    { text: "Git tags and release creation only", correct: false,
      explanation: "Common in the wild, but the module teaches ChatOps and PR labels." },
    { text: "Merge queue events and deployment API calls", correct: false,
      explanation: "Not the taught pair." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Unit 2", source: "flashcard", type: "single",
  question: "How do you run a deployment job only when the `stage` label is applied to a pull request?",
  code: null,
  options: [
    { text: "if: contains(github.event.pull_request.labels.*.name, 'stage')", correct: true,
      explanation: "The `contains` expression scans the label names of the triggering PR." },
    { text: "if: github.event.label == 'stage'", correct: false,
      explanation: "Labels arrive as objects in an array — the wildcard + contains pattern handles that." },
    { text: "on: pull_request: labels: [stage]", correct: false,
      explanation: "The `on` block filters activity *types*, not label names — filtering by name needs the job `if`." },
    { text: "needs: label-check with a matrix on label names", correct: false,
      explanation: "Overengineered and not a real filtering mechanism." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Unit 2", source: "flashcard", type: "single",
  question: "How do you securely provide Azure credentials to a workflow?",
  code: "steps:\n  - name: \"Login via Azure CLI\"\n    uses: azure/login@v1\n    with:\n      creds: ${{ secrets.AZURE_CREDENTIALS }}",
  options: [
    { text: "Store them in GitHub Secrets and reference them as `${{ secrets.AZURE_CREDENTIALS }}` — never in plain text in the workflow", correct: true,
      explanation: "Secrets are encrypted, masked in logs, and injected only at runtime." },
    { text: "Commit an `azure-credentials.json` to a private repository", correct: false,
      explanation: "Private repos leak (forks, clones, history) — credentials never belong in git." },
    { text: "Pass them as workflow_dispatch inputs at each run", correct: false,
      explanation: "Inputs appear in run metadata — not a secret channel." },
    { text: "Base64-encode them inside the workflow env block", correct: false,
      explanation: "Encoding is not encryption — trivially reversible." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Unit 2", source: "flashcard", type: "multi",
  question: "Which GitHub Actions are used to deploy a container-based web app to Azure Web Apps?",
  code: null,
  options: [
    { text: "azure/login@v1 — login to Azure with credentials from GitHub Secrets", correct: true, explanation: "The authentication step." },
    { text: "azure/docker-login@v1 — login to a container registry", correct: true, explanation: "e.g. GitHub Packages, before pushing/pulling images." },
    { text: "azure/webapps-deploy@v1 — deploy the container to Azure Web Apps", correct: true, explanation: "The actual deployment step." },
    { text: "azure/aks-deploy@v1 — the required deployment action", correct: false, explanation: "The scenario targets Web Apps, and this specific trio is the taught set." },
    { text: "actions/azure-publish@v1", correct: false, explanation: "Invented action name." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Unit 2", source: "flashcard", type: "single",
  question: "How can you create and destroy Azure resources from a workflow based on PR labels?",
  code: "jobs:\n  set-up-azure-resources:\n    if: contains(github.event.pull_request.labels.*.name, 'spin up environment')\n  destroy-azure-resources:\n    if: contains(github.event.pull_request.labels.*.name, 'destroy environment')",
  options: [
    { text: "Two jobs gated by label conditionals, running Azure CLI commands (`az group create`, `az appservice plan create`, `az webapp create`) in their steps", correct: true,
      explanation: "Labels become environment lifecycle switches." },
    { text: "A single job with a matrix over [create, destroy]", correct: false,
      explanation: "A matrix runs ALL combinations — you want exactly one path per label." },
    { text: "GitHub automatically provisions Azure environments for labeled PRs", correct: false,
      explanation: "Nothing automatic — the workflow you write does the provisioning." },
    { text: "Via Azure DevOps pipelines called from the workflow", correct: false,
      explanation: "The Azure CLI inside the workflow suffices." }
  ]
},

/* ================= GHA1M3 · Unit 3 — Artifacts, badges, protections ================= */
{
  group: "ghact", module: "GHA1M3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you customize the retention period of an individual artifact?",
  code: "- uses: actions/upload-artifact@v2\n  with:\n    name: my-artifact\n    path: my_file.txt\n    retention-days: 10",
  options: [
    { text: "Set `retention-days` on the upload-artifact step — the 90-day default can also be changed at repository, organization, or enterprise level", correct: true,
      explanation: "Per-artifact override plus hierarchical defaults." },
    { text: "Set `expires-in: 10d` on the artifact", correct: false,
      explanation: "Wrong parameter name — it's retention-days." },
    { text: "Artifacts always live 90 days; only deletion shortens that", correct: false,
      explanation: "retention-days customizes it directly." },
    { text: "Retention is configurable only via the REST API", correct: false,
      explanation: "The workflow parameter and settings both work." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you manually delete an artifact, and what's the caveat?",
  code: null,
  options: [
    { text: "Actions tab → workflow → run → Artifacts section → trash can icon (or the Artifacts REST API) — once deleted, an artifact cannot be restored", correct: true,
      explanation: "Deletion is permanent." },
    { text: "Artifacts can only expire; manual deletion isn't possible", correct: false,
      explanation: "The trash icon and API both delete on demand." },
    { text: "Delete the workflow run — artifacts survive in cold storage for 30 days", correct: false,
      explanation: "No cold-storage grace period exists." },
    { text: "git rm the artifact file and push", correct: false,
      explanation: "Artifacts live in Actions storage, not the repository." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you add a workflow status badge to your README?",
  code: "![example branch parameter.](https://github.com/mona/special-octo-eureka/actions/workflows/grading.yml/badge.svg?branch=my-workflow)",
  options: [
    { text: "Add the badge.svg markdown URL (customizable with `branch` and `event` parameters), or generate it via Actions tab → workflow → Create status badge", correct: true,
      explanation: "The badge reflects the latest run status of that workflow." },
    { text: "Enable badges in repository Settings → Badges", correct: false,
      explanation: "No such settings page — badges are markdown image links." },
    { text: "Install the shields.io GitHub App", correct: false,
      explanation: "Native badge URLs need no third-party service." },
    { text: "Status badges require GitHub Pro", correct: false,
      explanation: "Badges are free platform functionality." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Unit 3", source: "flashcard", type: "single",
  question: "What are the two environment protection rules available for public repositories?",
  code: null,
  options: [
    { text: "Required reviewers (a person or team must approve the job) and wait timer (delays the job a configured number of minutes)", correct: true,
      explanation: "The core gating pair for deployment environments in public repos." },
    { text: "Branch protection and CODEOWNERS", correct: false,
      explanation: "Real features, but they protect code review — not environment deployment gates." },
    { text: "IP allowlists and OIDC federation", correct: false,
      explanation: "Security features, not environment protection rules." },
    { text: "Required status checks and merge queues", correct: false,
      explanation: "Those gate merging, not environment jobs." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you set up required-reviewer protection for production deployments?",
  code: null,
  options: [
    { text: "Create a `production` environment in the repository, configure the required reviewers rule, and reference `environment: production` in the workflow job", correct: true,
      explanation: "The job pauses until an authorized reviewer approves." },
    { text: "Add `reviewers: [team]` to the job YAML", correct: false,
      explanation: "Reviewers are configured on the environment in settings, not in the workflow." },
    { text: "Protect the main branch with required approvals", correct: false,
      explanation: "That gates code merges — deployment gating uses environments." },
    { text: "Set the workflow file's CODEOWNERS to the ops team", correct: false,
      explanation: "CODEOWNERS governs file review, not job execution." }
  ]
},

/* ================= GHA1M3 · Quiz ================= */
{
  group: "ghact", module: "GHA1M3 · Quiz", source: "quiz", type: "single",
  question: "How do you grant your GitHub repository access to Azure?",
  code: null,
  options: [
    { text: "Manage credentials using GitHub Secrets and use that secret name in the workflow", correct: true,
      explanation: "Store Azure credentials as a secret, reference `${{ secrets.AZURE_CREDENTIALS }}` in azure/login." },
    { text: "It happens automatically", correct: false,
      explanation: "No implicit trust exists between GitHub and Azure subscriptions." },
    { text: "Authenticate to Azure with GitHub", correct: false,
      explanation: "Your GitHub identity doesn't authenticate workflows to Azure — service credentials do." },
    { text: "Manage credentials by generating tokens locally", correct: false,
      explanation: "Local tokens on developer machines can't safely reach the runner — secrets are the channel." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Quiz", source: "quiz", type: "single",
  question: "What can trigger a workflow for deploying to Microsoft Azure?",
  code: null,
  options: [
    { text: "Any event, just like any other Action", correct: true,
      explanation: "CD workflows use the same trigger system: push, PR, labels, schedule, manual dispatch…" },
    { text: "Only commit events", correct: false,
      explanation: "Push is one trigger among many." },
    { text: "Any events that affect the repository's default branch", correct: false,
      explanation: "Events on any branch — plus non-branch events like schedule — can trigger deployment." },
    { text: "Only manual approvals through environments", correct: false,
      explanation: "Environments gate jobs — they aren't the trigger." }
  ]
},
{
  group: "ghact", module: "GHA1M3 · Quiz", source: "quiz", type: "single",
  question: "How do you make sure that your Azure credentials are not stored in plain text in your repository?",
  code: null,
  options: [
    { text: "Use GitHub Secrets to securely store your Azure credentials", correct: true,
      explanation: "Secrets are encrypted, masked in logs, and referenced via `${{ secrets.SECRET_NAME }}`." },
    { text: "Use your GitHub token to authenticate into Azure", correct: false,
      explanation: "GITHUB_TOKEN authenticates to GitHub APIs — Azure doesn't accept it." },
    { text: "Put your credentials directly in your workflow file", correct: false,
      explanation: "That IS plain-text storage — the exact thing to avoid." },
    { text: "Encrypt the workflow file with git-crypt", correct: false,
      explanation: "The runner couldn't read it, and GitHub Secrets already solve this natively." }
  ]
}
);
