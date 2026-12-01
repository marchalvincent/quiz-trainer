/* GH-200 Quiz Trainer — data: GitHub Actions CI (GHA1M2) — Build continuous integration workflows
   Sources: flashcards GH-200/GHA1M2 Units 2-5 + Questions/GH-200/GHA1M2 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= GHA1M2 · Unit 2 — Workflows for CI ================= */
{
  group: "ghact", module: "GHA1M2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you create a CI workflow from a template in GitHub?",
  code: null,
  options: [
    { text: "In the repository, select Actions > New workflow, search for a template (e.g. \"Node.js\"), then select Configure to create the template-based .yml in `.github/workflows/`", correct: true,
      explanation: "Templates give you a working starting point tailored to your stack." },
    { text: "Clone the template repository and copy its Dockerfile", correct: false,
      explanation: "Workflow templates are YAML files offered in the Actions tab — no cloning involved." },
    { text: "Run `gh workflow init nodejs` from the CLI", correct: false,
      explanation: "Invented command — the flow goes through the Actions tab UI." },
    { text: "Enable CI in Settings > Actions > Templates", correct: false,
      explanation: "No such settings toggle exists." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 2", source: "flashcard", type: "single",
  question: "What does the Node.js CI template workflow do?",
  code: "on:\n  push:\n    branches: [ \"main\" ]\n  pull_request:\n    branches: [ \"main\" ]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    strategy:\n      matrix:\n        node-version: [14.x, 16.x, 18.x]\n    steps:\n    - uses: actions/checkout@v3\n    - uses: actions/setup-node@v3\n      with:\n        node-version: ${{ matrix.node-version }}\n        cache: 'npm'\n    - run: npm ci\n    - run: npm run build --if-present\n    - run: npm test",
  options: [
    { text: "Runs on push/PR to main, tests 3 Node.js versions via a matrix, installs dependencies with `npm ci`, builds if a build script exists, and runs tests", correct: true,
      explanation: "The canonical CI template: checkout → setup-node → install → build → test." },
    { text: "Deploys the app to Azure on every push to main", correct: false,
      explanation: "This is CI (build/test) — no deployment step exists here." },
    { text: "Runs tests only on the latest Node.js version to save minutes", correct: false,
      explanation: "The matrix explicitly tests 14.x, 16.x, and 18.x." },
    { text: "Publishes the package to npm when tests pass", correct: false,
      explanation: "No publish step — just build and test." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the benefits of reusable workflows?",
  code: null,
  options: [
    { text: "Consistency — same automation standards across all projects", correct: true, explanation: "One source of truth for the process." },
    { text: "Efficiency — no copy-pasting, just reference the reusable workflow", correct: true, explanation: "Like calling a function instead of duplicating code." },
    { text: "Easier updates — change once, all callers benefit automatically", correct: true, explanation: "Central maintenance." },
    { text: "Scalability — ideal for platform/DevOps teams managing multiple services", correct: true, explanation: "One team maintains the pipeline for many repos." },
    { text: "Faster runs — reusable workflows execute on cached runners", correct: false, explanation: "Invented — reuse is about maintenance, not runtime speed." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you make a workflow reusable?",
  code: "on:\n  workflow_call:\n    inputs:\n      node-version:\n        required: true\n        type: string\n    secrets:\n      npm-token:\n        required: true",
  options: [
    { text: "Configure it with the `workflow_call` event (declaring inputs and secrets), then call it with `uses: org/repo/.github/workflows/file.yml@v1`", correct: true,
      explanation: "workflow_call turns a workflow into a callable unit." },
    { text: "Add `reusable: true` at the top of the YAML", correct: false,
      explanation: "No such key — the trigger event defines reusability." },
    { text: "Move it to the org's `.github` repository — location makes it reusable", correct: false,
      explanation: "Tricky — that's where workflow *templates* live; reusable workflows need workflow_call." },
    { text: "Publish it to the GitHub Marketplace", correct: false,
      explanation: "The Marketplace distributes *actions*, not reusable workflows." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 2", source: "flashcard", type: "multi",
  question: "What are best practices for reusable workflows?",
  code: null,
  options: [
    { text: "Centralize them in one repository for cross-team sharing", correct: true, explanation: "One place to find and maintain them." },
    { text: "Version them with branches or tags (e.g. `@v1`)", correct: true, explanation: "Callers pin a version and upgrade deliberately." },
    { text: "Document inputs and secrets clearly", correct: true, explanation: "Callers need the contract." },
    { text: "Combine with composite actions for step-level reuse", correct: true, explanation: "Workflows reuse jobs; composite actions reuse steps." },
    { text: "Inline secrets values in the reusable workflow so callers don't manage them", correct: false, explanation: "Secrets are declared and passed by callers — never hardcoded." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 2", source: "flashcard", type: "single",
  question: "What is a build matrix in GitHub Actions?",
  code: "strategy:\n  matrix:\n    os: [ubuntu-latest, windows-latest]\n    node-version: [16.x, 18.x]",
  options: [
    { text: "A strategy to test across multiple OSes and language versions simultaneously — this example produces 4 builds (2 OS × 2 versions)", correct: true,
      explanation: "The cartesian product of all matrix dimensions." },
    { text: "A dependency graph ordering jobs by their needs", correct: false,
      explanation: "Job ordering uses `needs:` — the matrix multiplies job instances." },
    { text: "A caching table shared between workflow runs", correct: false,
      explanation: "Caching is `actions/cache` — unrelated." },
    { text: "A list of runners to try in order until one is free", correct: false,
      explanation: "Every combination runs; there's no fallback semantics." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 2", source: "flashcard", type: "single",
  question: "Why separate build and test jobs in a CI workflow?",
  code: null,
  options: [
    { text: "It makes log data easier to work with when running multiple build targets, and enables clearer failure diagnosis", correct: true,
      explanation: "A red X tells you immediately whether build or test failed." },
    { text: "Jobs in the same workflow can't run more than 10 steps", correct: false,
      explanation: "Invented limit." },
    { text: "Tests can't run on the same runner as builds", correct: false,
      explanation: "They can — separation is an organizational choice." },
    { text: "GitHub bills separated jobs at a lower rate", correct: false,
      explanation: "Billing is per runner-minute regardless of job structure." }
  ]
},

/* ================= GHA1M2 · Unit 3 — Manage and debug workflows ================= */
{
  group: "ghact", module: "GHA1M2 · Unit 3", source: "flashcard", type: "multi",
  question: "How can you identify what triggered a GitHub Actions workflow?",
  code: null,
  options: [
    { text: "The event type shown at the top of the run in the Actions tab", correct: true, explanation: "push, workflow_dispatch, etc. appear on the run page." },
    { text: "Using `github.event_name` in a workflow step", correct: true, explanation: "`echo \"Triggered by ${{ github.event_name }}\"`." },
    { text: "The `event` property of the run object in the API", correct: true, explanation: "Programmatic access to the trigger." },
    { text: "Inferring from repository activity (commit → push, PR → pull_request…)", correct: true, explanation: "Observed behavior maps to trigger events." },
    { text: "The workflow file's `trigger-log` section", correct: false, explanation: "No such YAML section exists." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 3", source: "flashcard", type: "single",
  question: "A workflow ran right after an external service called the GitHub API. Which trigger event does that indicate?",
  code: null,
  options: [
    { text: "repository_dispatch", correct: true,
      explanation: "External systems POST to /dispatches — the signature of repository_dispatch." },
    { text: "workflow_dispatch", correct: false,
      explanation: "workflow_dispatch is the manual UI/API trigger by a user — external services use repository_dispatch." },
    { text: "schedule", correct: false,
      explanation: "Schedule runs at fixed times, not after API calls." },
    { text: "webhook_received", correct: false,
      explanation: "Invented event name." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 3", source: "flashcard", type: "single",
  question: "What does a workflow configuration file specify?",
  code: null,
  options: [
    { text: "When it runs (`on`), what it does (`jobs`/`steps`), where it runs (`runs-on`), why (its purpose), and how it behaves (`env`, `if`, `timeout-minutes`)", correct: true,
      explanation: "The five W's of reading any workflow file." },
    { text: "Only the trigger events — jobs are configured in the UI", correct: false,
      explanation: "Everything lives in the YAML file." },
    { text: "The runner hardware specs and network configuration", correct: false,
      explanation: "You pick a runner label; hardware/network aren't specified in the workflow." },
    { text: "Repository permissions and branch protection rules", correct: false,
      explanation: "Those are repository settings, not workflow file contents." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 3", source: "flashcard", type: "single",
  question: "What is the recommended sequence to diagnose a failed workflow run?",
  code: null,
  options: [
    { text: "Actions tab → find the failed run (red X) → open the run summary → expand jobs/steps to find the failure → review errors, stack traces, exit codes → check the .yml for env vars, conditionals, missing dependencies", correct: true,
      explanation: "Outside-in: from run status to step logs to configuration." },
    { text: "Re-run the workflow first — most failures are transient", correct: false,
      explanation: "Re-running before reading logs wastes evidence and minutes." },
    { text: "Delete and recreate the workflow file", correct: false,
      explanation: "Destructive guessing, not diagnosis." },
    { text: "Check GitHub status page, then open a support ticket", correct: false,
      explanation: "Platform outages are rare — your logs come first." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 3", source: "flashcard", type: "single",
  question: "What is a workflow artifact, and how long does GitHub store artifacts by default?",
  code: null,
  options: [
    { text: "A product of a workflow run other than a log entry (compiled binary, container…) — uploaded with `actions/upload-artifact`, downloaded with `actions/download-artifact`, stored for 90 days by default", correct: true,
      explanation: "Artifacts persist outputs beyond the ephemeral runner." },
    { text: "The runner's full filesystem snapshot, stored for 30 days", correct: false,
      explanation: "Only what you explicitly upload is stored — and the default is 90 days." },
    { text: "A tagged Docker image pushed to GHCR automatically", correct: false,
      explanation: "Publishing images is a separate, explicit step." },
    { text: "The workflow logs archive, stored indefinitely", correct: false,
      explanation: "Artifacts are non-log products, and retention is bounded." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 3", source: "flashcard", type: "single",
  question: "How do you pass artifact data between jobs, and what enforces the ordering?",
  code: "jobs:\n  build:\n    steps:\n      - uses: actions/upload-artifact@main\n        with:\n          name: webpack artifacts\n          path: public/\n  test:\n    needs: build\n    steps:\n      - uses: actions/download-artifact@main\n        with:\n          name: webpack artifacts\n          path: public",
  options: [
    { text: "Upload in one job, download in the other, and declare `needs: build` on the consumer so it waits for the producer", correct: true,
      explanation: "Without `needs`, jobs run in parallel and the artifact might not exist yet." },
    { text: "Artifacts are visible across jobs automatically; `needs` is optional decoration", correct: false,
      explanation: "Without the dependency, the download can race ahead of the upload." },
    { text: "Use a shared workspace path — runners mount a common volume", correct: false,
      explanation: "Each job gets a fresh runner — no shared filesystem." },
    { text: "Pass the file content through job outputs", correct: false,
      explanation: "Outputs carry small strings — files travel as artifacts." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 3", source: "flashcard", type: "single",
  question: "How can you automate adding a label to a pull request after approval?",
  code: null,
  options: [
    { text: "Use the `pull_request_review` event with an action like `pullreminders/label-when-approved-action`, env vars for required approvals and label name, and `secrets.GITHUB_TOKEN` so the action can modify the repository", correct: true,
      explanation: "The token grants the action write access to apply the label." },
    { text: "Enable auto-labeling in branch protection rules", correct: false,
      explanation: "Branch protection gates merges — it doesn't apply labels." },
    { text: "Use the `label` event with a review filter", correct: false,
      explanation: "Inverted — the trigger is the review, the label is the effect." },
    { text: "Labels can only be added manually by maintainers", correct: false,
      explanation: "Workflow automation handles this fine with the right token." }
  ]
},

/* ================= GHA1M2 · Unit 4 — Environment variables ================= */
{
  group: "ghact", module: "GHA1M2 · Unit 4", source: "flashcard", type: "single",
  question: "What is the difference between default environment variables and contexts?",
  code: null,
  options: [
    { text: "Default env variables (e.g. `$GITHUB_REF`, uppercase) exist only within the runner; contexts (e.g. `github.ref`, lowercase) are available at any point, including `if` conditionals evaluated before the runner starts", correct: true,
      explanation: "That's why job-level `if` uses `github.ref`, not `$GITHUB_REF`." },
    { text: "They're synonyms — contexts are the new name for env variables", correct: false,
      explanation: "Their availability windows differ fundamentally." },
    { text: "Contexts are read-only copies of env variables updated per step", correct: false,
      explanation: "Contexts are a separate data model, not copies." },
    { text: "Env variables are encrypted; contexts are plain text", correct: false,
      explanation: "Encryption is the domain of secrets, not this distinction." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 4", source: "flashcard", type: "multi",
  question: "Which of the following are real workflow contexts?",
  code: null,
  options: [
    { text: "`github` — information about the workflow run", correct: true, explanation: "The most-used context." },
    { text: "`secrets` — names and values of available secrets", correct: true, explanation: "Accessed as `${{ secrets.MY_SECRET }}`." },
    { text: "`needs` — outputs of dependency jobs", correct: true, explanation: "How job outputs flow to dependents." },
    { text: "`matrix` — matrix properties for the current job", correct: true, explanation: "e.g. `${{ matrix.node-version }}`." },
    { text: "`workflow` — the parsed YAML of the current file", correct: false, explanation: "No such context exists." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 4", source: "flashcard", type: "single",
  question: "At which levels can you define custom environment variables in a workflow?",
  code: "env:\n  DAY_OF_WEEK: Monday           # Workflow-level\n\njobs:\n  greeting_job:\n    runs-on: ubuntu-latest\n    env:\n      Greeting: Hello           # Job-level\n    steps:\n      - name: \"Say Hello\"\n        run: echo \"$Greeting $First_Name. Today is $DAY_OF_WEEK!\"\n        env:\n          First_Name: Mona      # Step-level",
  options: [
    { text: "Workflow, job, and step level — narrower scopes are visible only within them", correct: true,
      explanation: "Three nesting levels of the `env:` block." },
    { text: "Repository and organization level only", correct: false,
      explanation: "Those exist as `vars`/settings — but the workflow file itself has the three `env` scopes." },
    { text: "Job level only — workflow-level env was removed", correct: false,
      explanation: "All three levels are current." },
    { text: "Step level only, since env vars live on the runner", correct: false,
      explanation: "Higher scopes cascade down to steps." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you pass a custom environment variable from one step to subsequent steps?",
  code: "steps:\n  - name: Set the value\n    run: echo \"action_state=yellow\" >> \"$GITHUB_ENV\"\n  - name: Use the value\n    run: printf '%s\\n' \"$action_state\"  # outputs 'yellow'",
  options: [
    { text: "Write the key=value pair to the `$GITHUB_ENV` file — the setting step can't read the new value, only subsequent steps can", correct: true,
      explanation: "The runner ingests GITHUB_ENV between steps." },
    { text: "Use `export action_state=yellow` — exports persist across steps", correct: false,
      explanation: "Each step runs in a fresh shell — plain exports die with it." },
    { text: "Use `set-output` and read it via `steps.<id>.outputs`", correct: false,
      explanation: "Tricky — outputs are a real mechanism (for values between steps/jobs), but the env-var pattern taught is GITHUB_ENV." },
    { text: "Env vars can't cross step boundaries at all", correct: false,
      explanation: "GITHUB_ENV exists precisely for that." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 4", source: "flashcard", type: "multi",
  question: "What environment protection rules are available in GitHub Actions?",
  code: null,
  options: [
    { text: "Required reviewers — up to 6 listed, only 1 must approve", correct: true, explanation: "A human gate before the job proceeds." },
    { text: "Wait timer — delay a job for 1 to 43,200 minutes (up to 30 days)", correct: true, explanation: "A cooling-off period after triggering." },
    { text: "Branch and tag protection — restrict which refs can deploy to the environment", correct: true, explanation: "Only approved branches reach production." },
    { text: "Custom protection rules via GitHub Apps for partner gating systems", correct: true, explanation: "Integrate external approval systems." },
    { text: "Time-of-day windows restricting deployments to business hours", correct: false, explanation: "Not a built-in protection rule — you'd build it with a custom rule or wait timer logic." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you add protections to a deployment environment and use it in a workflow?",
  code: null,
  options: [
    { text: "Settings → Environments → New environment, configure the protection rules, then reference it in a job with `environment: production`", correct: true,
      explanation: "The job pauses at the environment's gates before running." },
    { text: "Declare the rules inline in the workflow under `protection:`", correct: false,
      explanation: "Protections are repository settings, not YAML keys." },
    { text: "Create a CODEOWNERS entry for the environment name", correct: false,
      explanation: "CODEOWNERS governs code review, not deployment gating." },
    { text: "Add the environment name to branch protection settings", correct: false,
      explanation: "Branch protection and environments are separate systems." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you run a custom script file in a workflow?",
  code: null,
  options: [
    { text: "Use the `run` keyword pointing at the script with the `shell` attribute, e.g. `run: ./.github/scripts/build.sh` + `shell: bash`", correct: true,
      explanation: "Scripts checked into the repo run like any command." },
    { text: "Use `uses: ./.github/scripts/build.sh`", correct: false,
      explanation: "`uses` references *actions* (directories with action.yml), not raw scripts." },
    { text: "Scripts must be converted to composite actions first", correct: false,
      explanation: "Direct `run` execution works fine." },
    { text: "Use the `script` keyword with inline content only", correct: false,
      explanation: "No `script` keyword exists (github-script is an action, different thing)." }
  ]
},

/* ================= GHA1M2 · Unit 5 — Cache, share and debug ================= */
{
  group: "ghact", module: "GHA1M2 · Unit 5", source: "flashcard", type: "single",
  question: "How do you cache dependencies in a workflow, and what makes a good cache key?",
  code: "- name: Cache NPM dependencies\n  uses: actions/cache@v2\n  with:\n    path: ~/.npm\n    key: ${{ runner.os }}-npm-cache-${{ hashFiles('**/package-lock.json') }}\n    restore-keys: |\n      ${{ runner.os }}-npm-cache-",
  options: [
    { text: "Use `actions/cache` with required `key` and `path` (plus optional `restore-keys`) — including the OS and a hash of the lockfile invalidates the cache when dependencies change", correct: true,
      explanation: "Content-derived keys mean automatic, correct invalidation." },
    { text: "Set `cache: true` on the job — GitHub caches everything automatically", correct: false,
      explanation: "Caching is explicit (though setup-* actions offer built-in shortcuts like `cache: 'npm'`)." },
    { text: "Use a static key like `my-cache` for maximum hit rate", correct: false,
      explanation: "A static key never invalidates — you'd restore stale dependencies forever." },
    { text: "Caches persist automatically because runners are reused between jobs", correct: false,
      explanation: "Inverted — runners are FRESH per job, which is exactly why the cache action exists." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 5", source: "flashcard", type: "single",
  question: "Why is caching dependencies useful in GitHub Actions?",
  code: null,
  options: [
    { text: "Jobs on GitHub-hosted runners start in a clean VM each time — caching reuses previously downloaded dependencies, making workflows faster and more efficient", correct: true,
      explanation: "No cache = full dependency download every single run." },
    { text: "It reduces repository size by deduplicating node_modules", correct: false,
      explanation: "Caches live in Actions storage, not the repository." },
    { text: "It's required for matrix builds to share state", correct: false,
      explanation: "Matrix jobs are independent — cache is an optimization, not a requirement." },
    { text: "Cached dependencies skip security scanning", correct: false,
      explanation: "Nothing security-related — and skipping scans would be a bug, not a feature." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 5", source: "flashcard", type: "single",
  question: "How do you enable debug logging for workflow runs?",
  code: null,
  options: [
    { text: "Set repository secrets (admin access required): `ACTIONS_RUNNER_DEBUG=true` for run diagnostics and `ACTIONS_STEP_DEBUG=true` for step diagnostics", correct: true,
      explanation: "Two independent switches for two log levels." },
    { text: "Add `--debug` to each run command", correct: false,
      explanation: "That flags your commands, not the Actions platform logging." },
    { text: "Set `debug: true` in the workflow YAML", correct: false,
      explanation: "No such workflow key — the switches are secrets/variables." },
    { text: "Debug logs are always captured; you just download them", correct: false,
      explanation: "Diagnostic logging is opt-in via those secrets." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 5", source: "flashcard", type: "single",
  question: "How can you access workflow logs via the GitHub REST API?",
  code: null,
  options: [
    { text: "GET /repos/{owner}/{repo}/actions/runs/{run_id}/logs — requires the `repo` scope for private repositories", correct: true,
      explanation: "Programmatic log retrieval for tooling and archival." },
    { text: "GET /repos/{owner}/{repo}/logs?run={run_id}", correct: false,
      explanation: "Wrong path shape — logs hang off the run resource." },
    { text: "POST /repos/{owner}/{repo}/actions/logs/export", correct: false,
      explanation: "Invented endpoint." },
    { text: "Logs are UI-only and can't be fetched via the API", correct: false,
      explanation: "The endpoint exists — downloading logs is supported." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Unit 5", source: "flashcard", type: "single",
  question: "When should you use an installation access token from a GitHub App?",
  code: null,
  options: [
    { text: "When authenticating as the app installation to access resources via the REST/GraphQL API — as a Bearer token, or as the HTTP password for Git operations (`x-access-token:TOKEN@github.com`)", correct: true,
      explanation: "App installations act with their own identity and permissions." },
    { text: "Whenever GITHUB_TOKEN lacks permissions — installation tokens are its automatic fallback", correct: false,
      explanation: "No automatic fallback — you explicitly mint and use installation tokens." },
    { text: "Only for GraphQL queries; REST uses PATs", correct: false,
      explanation: "Installation tokens work on both APIs." },
    { text: "For git clone over SSH", correct: false,
      explanation: "The Git usage is HTTPS with x-access-token, not SSH." }
  ]
},

/* ================= GHA1M2 · Quiz ================= */
{
  group: "ghact", module: "GHA1M2 · Quiz", source: "quiz", type: "single",
  question: "What action do you use to save artifacts from a GitHub Actions workflow?",
  code: null,
  options: [
    { text: "actions/upload-artifact", correct: true,
      explanation: "Uploads run products to artifact storage — download-artifact retrieves them later." },
    { text: "actions/checkout@v3", correct: false,
      explanation: "checkout copies your repository code onto the runner." },
    { text: "actions/download-artifact", correct: false,
      explanation: "The retrieval half — saving is upload-artifact." },
    { text: "actions/cache", correct: false,
      explanation: "cache speeds up dependency reuse — it isn't artifact storage." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Quiz", source: "quiz", type: "single",
  question: "Which of the following options is a way that you CANNOT use GitHub Actions workflows?",
  code: null,
  options: [
    { text: "Upload a new secret to GitHub Secrets", correct: true,
      explanation: "Workflows consume secrets but cannot create or modify them — that's a settings/API operation outside the workflow." },
    { text: "Automatically run test suites on each push", correct: false,
      explanation: "The classic CI scenario — fully supported." },
    { text: "Kick off a review process", correct: false,
      explanation: "Review automation (labels, reminders, assignments) is a standard use." },
    { text: "Automate common repetitive tasks like welcoming new contributors", correct: false,
      explanation: "Greeting bots are a canonical Actions example." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Quiz", source: "quiz", type: "single",
  question: "Which action would you use to access a repository's code from the virtual machine provided by GitHub Actions?",
  code: null,
  options: [
    { text: "actions/checkout", correct: true,
      explanation: "It checks out the repository's code onto the runner VM — nearly every workflow's first step." },
    { text: "actions/upload-artifact", correct: false,
      explanation: "That stores run products — it doesn't fetch code." },
    { text: "npm install", correct: false,
      explanation: "A shell command installing packages — it needs the code already present." },
    { text: "actions/setup-node", correct: false,
      explanation: "Installs Node.js on the runner — not the repository code." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Quiz", source: "quiz", type: "single",
  question: "How many builds does this matrix produce?",
  code: "strategy:\n  matrix:\n    os: [ubuntu-latest, windows-latest]\n    node-version: [14.x, 16.x, 18.x]",
  options: [
    { text: "Six", correct: true,
      explanation: "2 operating systems × 3 Node.js versions = 6 job instances." },
    { text: "Three", correct: false,
      explanation: "That counts only the Node versions — the OS dimension doubles it." },
    { text: "Five", correct: false,
      explanation: "The matrix is a product (2×3), not a sum (2+3)." },
    { text: "Two", correct: false,
      explanation: "That counts only the OS dimension." }
  ]
},
{
  group: "ghact", module: "GHA1M2 · Quiz", source: "quiz", type: "single",
  question: "How can you pass data between jobs in a GitHub Actions workflow?",
  code: null,
  options: [
    { text: "By using the `outputs` keyword", correct: true,
      explanation: "Job outputs expose computed values that dependent jobs read via the `needs` context (files travel as artifacts)." },
    { text: "By using the `needs` keyword", correct: false,
      explanation: "Tricky — `needs` expresses *ordering* and gives access to outputs, but the data itself is declared with `outputs`." },
    { text: "By using the `env` keyword", correct: false,
      explanation: "Env vars don't cross job boundaries — each job gets a fresh runner." },
    { text: "By using the `secrets` keyword", correct: false,
      explanation: "Secrets inject credentials — they're not a data-passing channel between jobs." }
  ]
}
);
