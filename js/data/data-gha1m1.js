/* GH-200 Quiz Trainer — data: GitHub Actions basics (GHA1M1) — Automate development tasks
   Sources: flashcards GH-200/GHA1M1 Units 2-4 + Questions/GH-200/GHA1M1 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= GHA1M1 · Unit 2 — How GitHub Actions automates tasks ================= */
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "In what two categories do GitHub features generally fall?",
  code: null,
  options: [
    { text: "Communication (code reviews, issues, project boards, wikis) and automation (GitHub Actions)", correct: true,
      explanation: "GitHub pairs collaboration features with workflow automation at every step of development." },
    { text: "Version control and hosting", correct: false,
      explanation: "Those are underlying capabilities — the feature taxonomy taught is communication vs automation." },
    { text: "CI and CD", correct: false,
      explanation: "CI/CD is one *use* of the automation category, not the split itself." },
    { text: "Public and private features", correct: false,
      explanation: "Visibility isn't a feature category." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "What is GitHub Actions?",
  code: null,
  options: [
    { text: "Packaged scripts to automate tasks in a software-development workflow — triggered by code pushes, timed intervals, or manually", correct: true,
      explanation: "Configurable to drive complex workflows matching your organization's needs." },
    { text: "A managed build server product sold separately from GitHub", correct: false,
      explanation: "Actions is integrated into GitHub, not a separate product." },
    { text: "GitHub's REST API for repository automation", correct: false,
      explanation: "The API can trigger workflows, but Actions is the workflow engine itself." },
    { text: "A marketplace of third-party CI tools that replace workflows", correct: false,
      explanation: "The Marketplace distributes actions — it doesn't replace the workflow model." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "multi",
  question: "Where can you find GitHub Actions to use in your workflows?",
  code: null,
  options: [
    { text: "The Actions tab in a repository (templates with a Configure button)", correct: true, explanation: "Ready-made templates surface directly in the repo." },
    { text: "The GitHub Marketplace", correct: true, explanation: "Discover and purchase tools that extend your workflow." },
    { text: "Open-source projects (e.g., the GitHub Actions organization)", correct: true, explanation: "Community actions are freely reusable." },
    { text: "Writing your own from scratch", correct: true, explanation: "And optionally publishing them to the Marketplace." },
    { text: "The Azure portal's DevOps blade", correct: false, explanation: "Azure DevOps is a separate product — not a source of GitHub Actions." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the recommendations for using open-source GitHub Actions?",
  code: null,
  options: [
    { text: "Review the action's `action.yml` for inputs, outputs, and what the code does", correct: true, explanation: "Know what you're running before you run it." },
    { text: "Check if the action is in the GitHub Marketplace and whether it is verified", correct: true, explanation: "Verified creators add a trust signal." },
    { text: "Pin the version with a Git ref, SHA, or tag", correct: true, explanation: "Unpinned actions can change under your feet." },
    { text: "Fork every action into your organization before use", correct: false, explanation: "Forking is an option for high-security contexts, but it's not part of the baseline recommendations." },
    { text: "Only use actions written in JavaScript for auditability", correct: false, explanation: "Language isn't a security recommendation — reviewing the code is." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "What are the three types of GitHub Actions?",
  code: null,
  options: [
    { text: "Container actions (environment in the action's code, Linux only), JavaScript actions (no bundled environment, run on Linux/macOS/Windows), composite actions (combine multiple workflow steps)", correct: true,
      explanation: "Each type trades portability against environment control." },
    { text: "Embedded actions, composite actions, and container actions", correct: false,
      explanation: "'Embedded actions' don't exist — the third type is JavaScript actions." },
    { text: "Workflows, triggers, and composite actions", correct: false,
      explanation: "Workflows and triggers are workflow components, not action types." },
    { text: "Docker actions, shell actions, and Python actions", correct: false,
      explanation: "Shell/Python are things you can *run*, not action types." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "Which action type only runs on Linux runners?",
  code: null,
  options: [
    { text: "Container actions — the environment is part of the action's code", correct: true,
      explanation: "Docker-based actions need a Linux runner; JavaScript actions run on all three OSes." },
    { text: "JavaScript actions", correct: false,
      explanation: "JavaScript actions run on Linux, macOS, AND Windows VMs." },
    { text: "Composite actions", correct: false,
      explanation: "Composite actions run wherever their bundled steps can run." },
    { text: "All action types are Linux-only", correct: false,
      explanation: "Only container actions carry that restriction." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "In the anatomy of a container action, what do the `inputs`, `runs`, and `branding` sections do?",
  code: "name: \"Hello Actions\"\ninputs:\n  MY_NAME:\n    required: true\n    default: \"World\"\nruns:\n  uses: \"docker\"\n  image: \"Dockerfile\"\nbranding:\n  icon: \"mic\"\n  color: \"purple\"",
  options: [
    { text: "`inputs` defines variables, `runs` with `docker` points to the Dockerfile, `branding` personalizes the Marketplace listing", correct: true,
      explanation: "The action.yml metadata file drives everything about how an action is consumed." },
    { text: "`inputs` lists secrets, `runs` declares the runner OS, `branding` sets the repo icon", correct: false,
      explanation: "Secrets are workflow-side; the runner OS is chosen by the *workflow's* runs-on." },
    { text: "`inputs` maps environment variables, `runs` schedules execution, `branding` signs the action", correct: false,
      explanation: "No scheduling or signing lives in action.yml." },
    { text: "All three sections are optional documentation", correct: false,
      explanation: "`runs` is the required execution definition." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "What is a GitHub Actions workflow and where does it live?",
  code: null,
  options: [
    { text: "An automated process set up in your repository — a `.yml` file in the `.github/workflows` directory, with at least one job, triggered by events", correct: true,
      explanation: "Location and structure are conventions the platform enforces." },
    { text: "A YAML file at the repository root named `workflow.yml`", correct: false,
      explanation: "Workflows must live under `.github/workflows/`." },
    { text: "A pipeline definition stored in GitHub's database, edited only via the UI", correct: false,
      explanation: "Workflows are versioned files in the repo — the UI is just an editor." },
    { text: "A JSON manifest in the `.github` folder", correct: false,
      explanation: "Workflows are YAML, in the `workflows` subdirectory." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the possible sources for referencing actions in a workflow?",
  code: null,
  options: [
    { text: "A published Docker container image on Docker Hub", correct: true, explanation: "`uses: docker://image:tag` style references." },
    { text: "Any public repository", correct: true, explanation: "`uses: owner/repo@ref` is the common form." },
    { text: "The same repository as the workflow file (relative path `./path-to-action`)", correct: true, explanation: "Local actions ship with the code they serve." },
    { text: "An enterprise marketplace", correct: true, explanation: "Enterprises can curate their own action catalogs." },
    { text: "A Gist containing the action.yml", correct: false, explanation: "Gists aren't a supported action source." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the security best practice for referencing actions in a workflow?",
  code: null,
  options: [
    { text: "Use a full commit SHA (e.g. `actions/checkout@c2c1744e079e0dd11c8e0af4a96064ca4f6a2e9e`) so the workflow always uses the exact same code", correct: true,
      explanation: "Tags can be moved to different commits — SHAs cannot." },
    { text: "Use the `@latest` tag so security patches arrive automatically", correct: false,
      explanation: "Auto-updating references are exactly the supply-chain risk pinning avoids." },
    { text: "Use a major version tag like `@v3`, which GitHub locks against changes", correct: false,
      explanation: "Tricky — `@v3` is common practice, but tags are mutable; only the SHA is immutable." },
    { text: "Reference the default branch `@main` of the action", correct: false,
      explanation: "The least stable option of all." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the difference between GitHub-hosted and self-hosted runners?",
  code: null,
  options: [
    { text: "GitHub-hosted: fresh VM per job, managed by GitHub, `runs-on: ubuntu-latest` — quick and simple. Self-hosted: your own custom environment — custom hardware, specific OS, IP allowlists, private network access", correct: true,
      explanation: "Managed convenience vs environmental control." },
    { text: "GitHub-hosted runners are Linux-only; self-hosted support all OSes", correct: false,
      explanation: "GitHub hosts Linux, Windows, and macOS runners." },
    { text: "Self-hosted runners are free; GitHub-hosted are billed per minute", correct: false,
      explanation: "Self-hosted machines have their own infrastructure costs, and GitHub-hosted minutes are free within plan quotas." },
    { text: "Self-hosted runners can only run container actions", correct: false,
      explanation: "No such restriction exists." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 2", source: "flashcard", type: "single",
  question: "What are GitHub-hosted larger runners?",
  code: null,
  options: [
    { text: "GitHub-hosted runners with more vCPUs, RAM, and SSD (e.g. `ubuntu-latest-16core` = 16 vCPUs, 64 GB RAM) for resource-intensive workflows — same preinstalled tools as standard runners", correct: true,
      explanation: "Large codebases, comprehensive tests, data processing, video rendering." },
    { text: "Self-hosted machines registered with a 'large' label", correct: false,
      explanation: "Larger runners are GitHub-managed, not self-hosted." },
    { text: "Runners with different preinstalled toolsets optimized for big builds", correct: false,
      explanation: "Tricky — the toolset is identical to standard runners; only resources differ." },
    { text: "A free tier upgrade automatically applied to busy repositories", correct: false,
      explanation: "Larger runners incur additional costs and are explicitly configured." }
  ]
},

/* ================= GHA1M1 · Unit 3 — Components of GitHub Actions ================= */
{
  group: "ghact", module: "GHA1M1 · Unit 3", source: "flashcard", type: "single",
  question: "What are the four main components of a GitHub Actions workflow?",
  code: null,
  options: [
    { text: "Workflow (the automated process), job (a section bound to a runner via `runs-on:`), step (an individual task), action (a standalone command executed in a step)", correct: true,
      explanation: "Workflow ⊃ jobs ⊃ steps ⊃ actions/commands." },
    { text: "Pipeline, stage, task, and script", correct: false,
      explanation: "Azure DevOps vocabulary — GitHub uses workflow/job/step/action." },
    { text: "Trigger, runner, container, and artifact", correct: false,
      explanation: "Real concepts, but not the four structural components." },
    { text: "Event, webhook, job, and secret", correct: false,
      explanation: "Events trigger workflows but the component hierarchy is workflow/job/step/action." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 3", source: "flashcard", type: "single",
  question: "How do workflow components relate to each other?",
  code: null,
  options: [
    { text: "An event triggers the workflow, which contains a job; the job uses steps to dictate which actions run", correct: true,
      explanation: "The causal chain: event → workflow → job → steps → actions." },
    { text: "An action triggers a step, which schedules a job inside a workflow", correct: false,
      explanation: "Reversed — actions are the innermost element, not the trigger." },
    { text: "Jobs subscribe to events independently of the workflow", correct: false,
      explanation: "Events are declared at workflow level (`on:`), not per job." },
    { text: "Steps run in parallel across jobs by default", correct: false,
      explanation: "Steps run *sequentially* within a job; it's jobs that can parallelize." }
  ]
},

/* ================= GHA1M1 · Unit 4 — Configure a workflow ================= */
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you configure a workflow to run on a schedule, and what is the shortest interval?",
  code: "on:\n  schedule:\n    - cron: '*/15 * * * *'  # every 15 minutes\n    - cron: '0 3 * * SUN'   # every Sunday at 3:00am",
  options: [
    { text: "Use the `schedule` event with POSIX cron syntax (minute, hour, day, month, weekday) — the shortest interval is every 5 minutes", correct: true,
      explanation: "Multiple cron lines can coexist under one schedule event." },
    { text: "Use the `timer` event with ISO 8601 durations — shortest interval 1 minute", correct: false,
      explanation: "No `timer` event exists, and 1-minute scheduling isn't offered." },
    { text: "Use `schedule` with cron — shortest interval every 15 minutes", correct: false,
      explanation: "Tricky — the example uses 15 minutes, but the platform minimum is 5." },
    { text: "Schedules are set in repository settings, not in the workflow file", correct: false,
      explanation: "The schedule lives in the workflow's `on:` block." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "What is `workflow_dispatch` and how is it used?",
  code: "on:\n  workflow_dispatch:\n    inputs:\n      logLevel:\n        description: 'Log level'\n        required: true\n        default: 'warning'",
  options: [
    { text: "An event enabling manual triggering from the REST API or the Run workflow button in the Actions tab — with optional inputs rendered as form elements", correct: true,
      explanation: "You choose the branch and fill the declared inputs in the UI." },
    { text: "An event fired when any workflow in the repository completes", correct: false,
      explanation: "That's `workflow_run` — dispatch is the manual trigger." },
    { text: "A CLI-only trigger requiring the gh extension", correct: false,
      explanation: "UI and REST API both work — no CLI requirement." },
    { text: "A deprecated alias of `repository_dispatch`", correct: false,
      explanation: "Both events coexist with different purposes (UI/API vs external systems)." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "What is `repository_dispatch` and when is it used?",
  code: null,
  options: [
    { text: "An event for activity occurring OUTSIDE GitHub — send a POST to `/repos/{owner}/{repo}/dispatches` with an event name, and configure `on: repository_dispatch`; used for external CI/CD tools, multi-repo deployments, outside automation", correct: true,
      explanation: "The bridge between external systems and your workflows." },
    { text: "An event that mirrors the repository to a backup location", correct: false,
      explanation: "Nothing to do with replication." },
    { text: "The webhook GitHub sends to external services on each push", correct: false,
      explanation: "Inverted direction — repository_dispatch receives FROM external systems." },
    { text: "A manual trigger available only to repository admins", correct: false,
      explanation: "It's API-triggered, not a UI permission feature." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "What are the two `repository_dispatch` parameters?",
  code: null,
  options: [
    { text: "`event_type` (required — custom string, accessible as `github.event.action`) and `client_payload` (optional — free-form JSON accessible as `github.event.client_payload.*`)", correct: true,
      explanation: "Name the event, optionally attach data." },
    { text: "`event_name` (required) and `payload` (required)", correct: false,
      explanation: "Close but wrong names — and the payload is optional." },
    { text: "`trigger` and `data`", correct: false,
      explanation: "Invented parameter names." },
    { text: "`branch` (required) and `inputs` (optional)", correct: false,
      explanation: "Those belong to workflow_dispatch's world, not repository_dispatch." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you trigger a workflow only on specific webhook event activity types?",
  code: "on:\n  check_run:\n    types: [rerequested, requested_action]",
  options: [
    { text: "Use the `types` attribute under the event to filter activity types", correct: true,
      explanation: "Without `types`, every activity type of the event triggers the workflow." },
    { text: "Use an `if` condition on `github.event_type` in each job", correct: false,
      explanation: "Workable as a fallback, but the declarative filter is `types` on the event." },
    { text: "Register a webhook with the desired types in repository settings", correct: false,
      explanation: "Repo webhooks are for external services — workflow filtering is in the YAML." },
    { text: "Create one workflow file per activity type", correct: false,
      explanation: "Unnecessary duplication — `types` handles it in one file." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "How are `if` conditionals used in workflow files?",
  code: "jobs:\n  prod-check:\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest",
  options: [
    { text: "The `if` keyword evaluates an expression at runtime to conditionally run a job or step — GitHub auto-evaluates some expressions without `${{ }}`", correct: true,
      explanation: "Here the job only runs for the main branch." },
    { text: "`if` blocks work only at step level, never on jobs", correct: false,
      explanation: "Both jobs and steps accept `if` — the example shows a job-level condition." },
    { text: "Conditions must always be wrapped in `${{ }}` or they're treated as strings", correct: false,
      explanation: "Inverted — `if` expressions are evaluated automatically without the wrapper." },
    { text: "`if` conditions are evaluated at YAML parse time, before the event", correct: false,
      explanation: "They're runtime evaluations against the event context." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "How can you disable a workflow without deleting its file?",
  code: null,
  options: [
    { text: "In the Actions tab, select the workflow and choose Disable workflow (also possible via the REST API) — useful when a workflow misbehaves but shouldn't be deleted", correct: true,
      explanation: "The file stays in the repo; runs stop until re-enabled." },
    { text: "Rename the file extension from .yml to .yml.disabled", correct: false,
      explanation: "That's technically a file change hack — the platform feature is the Disable button." },
    { text: "Comment out the `on:` block and commit", correct: false,
      explanation: "Works but modifies the file — the point is disabling WITHOUT touching it." },
    { text: "Set `enabled: false` at the top of the workflow YAML", correct: false,
      explanation: "No such workflow key exists." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "What is an organization's templated workflow?",
  code: null,
  options: [
    { text: "A workflow template defined in the organization's `.github` repository (in `workflow-templates`) — any member with write access finds it under Actions > New workflow in a 'Workflows created by <org>' section", correct: true,
      explanation: "One template, consistent workflows across all org repos." },
    { text: "A paid feature generating workflows from natural language", correct: false,
      explanation: "Templates are plain files, not AI generation." },
    { text: "A workflow automatically copied into every new repository", correct: false,
      explanation: "Templates are *offered* in the New workflow screen, not auto-installed." },
    { text: "A protected workflow that only org admins can edit or run", correct: false,
      explanation: "Templates are about reuse, not protection." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Unit 4", source: "flashcard", type: "single",
  question: "Rank action version references from most to least secure/stable.",
  code: "- uses: actions/setup-node@c46424ee  # commit SHA\n- uses: actions/setup-node@v1.2      # minor version tag\n- uses: actions/setup-node@v1        # major version tag\n- uses: actions/setup-node@main      # branch",
  options: [
    { text: "Commit SHA (most secure) > minor version tag > major version tag > branch (least stable)", correct: true,
      explanation: "The more precise the ref, the less the referenced code can drift." },
    { text: "Branch > major tag > minor tag > SHA — branches receive security fixes fastest", correct: false,
      explanation: "Fast-moving refs are the least *stable* — the ranking is about immutability." },
    { text: "Major version tag is most secure since it's officially maintained", correct: false,
      explanation: "Tags are mutable — maintenance doesn't equal immutability." },
    { text: "All references are equivalent once the action is verified", correct: false,
      explanation: "Verification doesn't freeze future commits." }
  ]
},

/* ================= GHA1M1 · Quiz ================= */
{
  group: "ghact", module: "GHA1M1 · Quiz", source: "quiz", type: "single",
  question: "What are GitHub Actions used for?",
  code: null,
  options: [
    { text: "All of these functions: automating development tasks, facilitating CI/CD, and integrating infrastructure as code", correct: true,
      explanation: "Actions covers automation across the whole software-development lifecycle." },
    { text: "To automate software development tasks only", correct: false,
      explanation: "Too narrow — CI/CD and IaC integration are also core uses." },
    { text: "To facilitate CI/CD only", correct: false,
      explanation: "CI/CD is one use case among several." },
    { text: "To integrate infrastructure as code only", correct: false,
      explanation: "IaC is possible but far from the only function." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Quiz", source: "quiz", type: "single",
  question: "What are the three types of GitHub Actions?",
  code: null,
  options: [
    { text: "Container actions, JavaScript actions, and composite actions", correct: true,
      explanation: "Container (Linux-only, bundled environment), JavaScript (cross-OS), composite (bundle multiple steps)." },
    { text: "Embedded actions, composite actions, and container actions", correct: false,
      explanation: "'Embedded actions' is invented — JavaScript actions is the missing real type." },
    { text: "Workflows, triggers, and composite actions", correct: false,
      explanation: "Workflows and triggers are structural concepts, not action types." },
    { text: "Docker actions, VM actions, and marketplace actions", correct: false,
      explanation: "Marketplace is a distribution channel, not a type." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Quiz", source: "quiz", type: "single",
  question: "Which of the following could NOT be used as an event trigger (`on:`)?",
  code: null,
  options: [
    { text: "Opening a new tab in your browser", correct: true,
      explanation: "Browser activity isn't a GitHub event — workflows react only to GitHub-side events (push, pull_request, issues…)." },
    { text: "Making a commit", correct: false,
      explanation: "The push event covers commits — a valid trigger." },
    { text: "Merging a branch", correct: false,
      explanation: "Merges surface through push/pull_request events — valid triggers." },
    { text: "Opening an issue", correct: false,
      explanation: "The issues event with the opened type — a valid trigger." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Quiz", source: "quiz", type: "single",
  question: "What are the two types of manual events that can trigger a GitHub Actions workflow?",
  code: null,
  options: [
    { text: "workflow_dispatch and repository_dispatch", correct: true,
      explanation: "workflow_dispatch = UI/REST API trigger; repository_dispatch = external systems via the API." },
    { text: "workflow_run and push_manual", correct: false,
      explanation: "workflow_run reacts to other workflows finishing; push_manual doesn't exist." },
    { text: "manual_run and external_trigger", correct: false,
      explanation: "Both invented." },
    { text: "workflow_trigger and repository_webhook", correct: false,
      explanation: "Both invented — close-sounding but wrong." }
  ]
},
{
  group: "ghact", module: "GHA1M1 · Quiz", source: "quiz", type: "single",
  question: "What is the primary benefit of using GitHub's larger hosted runners?",
  code: null,
  options: [
    { text: "They provide additional CPU and memory resources for running resource-intensive jobs", correct: true,
      explanation: "More vCPUs, RAM, and SSD for heavy workflows — same preinstalled tools as standard runners." },
    { text: "They are available at no additional cost beyond standard runners", correct: false,
      explanation: "Larger runners incur additional costs." },
    { text: "They come with completely different pre-installed tools compared to standard runners", correct: false,
      explanation: "The toolset is identical — only the resources grow." },
    { text: "Repository-level policies cannot be configured to control access to larger runners", correct: false,
      explanation: "Access policies CAN be configured — this statement is false." }
  ]
}
);
