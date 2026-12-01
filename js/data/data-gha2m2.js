/* GH-200 Quiz Trainer — data: Custom GitHub Actions (GHA2M2) — Create and publish custom actions
   Sources: flashcards GH-200/GHA2M2 Units 2-3 + Questions/GH-200/GHA2M2 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= GHA2M2 · Unit 2 — Create a custom action ================= */
{
  group: "ghpkg", module: "GHA2M2 · Unit 2", source: "flashcard", type: "single",
  question: "What are the key characteristics of the three custom action types?",
  code: null,
  options: [
    { text: "Docker container actions (environment packaged with the code, Linux only, slower — container build/retrieve), JavaScript actions (no bundled environment, run on any OS VM, simpler and faster), composite run steps actions (combine multiple shell commands)", correct: true,
      explanation: "Environment control vs portability vs shell-script reuse." },
    { text: "Docker actions are fastest since layers are cached", correct: false,
      explanation: "Inverted — Docker actions are *slower* due to container build/retrieval." },
    { text: "JavaScript actions are Linux-only; Docker actions run anywhere", correct: false,
      explanation: "Exactly inverted." },
    { text: "Composite actions require TypeScript for type safety", correct: false,
      explanation: "Composite actions combine shell steps — no TypeScript involved." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 2", source: "flashcard", type: "multi",
  question: "Which files make up a Docker container action?",
  code: null,
  options: [
    { text: "A `Dockerfile` defining the image", correct: true, explanation: "The environment definition." },
    { text: "An `action.yml` metadata file with `runs.using: docker` and `runs.image: Dockerfile`", correct: true, explanation: "Wires the action to its container." },
    { text: "An `entrypoint.sh` describing the image entry point", correct: true, explanation: "What executes when the container starts." },
    { text: "A `README.md` committed alongside", correct: true, explanation: "Part of the commit-and-push list." },
    { text: "An `index.js` with the action logic", correct: false, explanation: "index.js belongs to JavaScript actions — the Docker action's logic lives in the container." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 2", source: "flashcard", type: "single",
  question: "What are the steps to build a JavaScript action?",
  code: null,
  options: [
    { text: "Create `action.yml` (inputs, outputs, how to start the action), create `index.js` with the logic using the Actions Toolkit, then commit action.yml, index.js, node_modules, package.json, package-lock.json, README.md", correct: true,
      explanation: "Dependencies ship with the action (or get bundled with ncc)." },
    { text: "Create a Dockerfile wrapping node:latest and an entrypoint.sh", correct: false,
      explanation: "That's the Docker action recipe — JavaScript actions skip containers entirely." },
    { text: "Publish the logic to npm, then reference the package in action.yml", correct: false,
      explanation: "The code lives in the action repository, not npm." },
    { text: "Only action.yml is needed; GitHub compiles the JavaScript from it", correct: false,
      explanation: "action.yml is metadata — index.js carries the logic." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you create a packaged composite action and reference it?",
  code: "runs:\n  using: \"composite\"\n  steps:\n    - uses: actions/checkout@v4\n    - uses: actions/setup-node@v4\n      with:\n        node-version: ${{ inputs.node-version }}",
  options: [
    { text: "Create `.github/actions/my-composite-action/` with an action.yml using `runs.using: \"composite\"` and its steps; reference it with `uses: ./.github/actions/my-composite-action`", correct: true,
      explanation: "The relative `./` path targets an action in the same repository." },
    { text: "Add a `composite:` block directly in the calling workflow", correct: false,
      explanation: "Composite actions are separate action.yml files, not workflow blocks." },
    { text: "Create composite.yml in .github/workflows/", correct: false,
      explanation: "The workflows directory holds workflows — actions live in their own directories with action.yml." },
    { text: "Composite actions must live in a dedicated public repository", correct: false,
      explanation: "Same-repo private composite actions work fine under .github/actions/." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the benefits of composite actions?",
  code: null,
  options: [
    { text: "Reusability — define once, use in multiple workflows", correct: true, explanation: "One definition, many callers." },
    { text: "Maintainability — reduce duplication by centralizing logic", correct: true, explanation: "Fix once, everywhere benefits." },
    { text: "Modularity — combine shell commands or other actions into a single unit", correct: true, explanation: "Steps become a named building block." },
    { text: "Isolation — each composite step runs in its own container", correct: false, explanation: "Composite steps run on the job's runner — no per-step containers." },
    { text: "Speed — composite actions run natively faster than plain steps", correct: false, explanation: "They execute the same steps; the gain is organizational." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you enable debug logging when troubleshooting a JavaScript action?",
  code: null,
  options: [
    { text: "Set repository secrets `ACTIONS_STEP_DEBUG=true` (step-level logs, reveals `core.debug()` messages) and `ACTIONS_RUNNER_DEBUG=true` (runner diagnostics)", correct: true,
      explanation: "Same switches as workflow debugging — they also unlock action-internal debug output." },
    { text: "Pass `debug: true` as an input to the action", correct: false,
      explanation: "Unless the action implements such an input itself, the platform switches are the mechanism." },
    { text: "Run the workflow with `gh workflow run --debug`", correct: false,
      explanation: "No such CLI flag controls step debug logs." },
    { text: "console.log statements are automatically promoted to debug logs", correct: false,
      explanation: "console.log always prints — core.debug() is the gated channel." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 2", source: "flashcard", type: "multi",
  question: "What are best practices for debugging JavaScript actions?",
  code: null,
  options: [
    { text: "Use `core.debug()` for verbose logs shown only when debug is enabled", correct: true, explanation: "Noise-free by default, verbose on demand." },
    { text: "Use try/catch with `core.setFailed()` to handle errors gracefully", correct: true, explanation: "Failures surface with clear messages instead of raw stack traces." },
    { text: "Bundle code with `@vercel/ncc` into a single file", correct: true, explanation: "One file, no node_modules headaches." },
    { text: "Test locally with the `act` CLI tool", correct: true, explanation: "Run workflows locally before pushing." },
    { text: "Commit .env files with test credentials for reproducibility", correct: false, explanation: "Credentials never belong in the repository — debug practices don't change that." }
  ]
},

/* ================= GHA2M2 · Unit 3 — Publish a custom action ================= */
{
  group: "ghpkg", module: "GHA2M2 · Unit 3", source: "flashcard", type: "single",
  question: "What are the two visibility options for a GitHub Action?",
  code: null,
  options: [
    { text: "Public (usable by any workflow anywhere — best in its own repository for independent versioning and releases) and private (only workflows in the same repository — stored in `.github/actions/action-name`)", correct: true,
      explanation: "Visibility drives both storage location and repository strategy." },
    { text: "Internal and external", correct: false,
      explanation: "Internal visibility exists for *repositories* in enterprises — the action options taught are public/private." },
    { text: "Marketplace and non-marketplace", correct: false,
      explanation: "Marketplace publication is optional for public actions — not a visibility level." },
    { text: "Organization-wide and repository-only", correct: false,
      explanation: "Close, but the taught pair is public vs private (same-repo)." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 3", source: "flashcard", type: "multi",
  question: "What should a good README.md for a GitHub Action include?",
  code: null,
  options: [
    { text: "A detailed description of what the action does", correct: true, explanation: "The what and why." },
    { text: "Required and optional input/output arguments", correct: true, explanation: "The contract consumers code against." },
    { text: "Secrets and environment variables the action uses", correct: true, explanation: "Security-relevant configuration made explicit." },
    { text: "An example of how to use the action in a workflow", correct: true, explanation: "Copy-paste onboarding." },
    { text: "The full source code inlined for auditability", correct: false, explanation: "The code lives in the repo — inlining it in the README adds nothing." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 3", source: "flashcard", type: "single",
  question: "What are the recommended release management strategies for actions?",
  code: "- uses: actions/javascript-action@2522385f6f7ba04fe7327647b213799853a8f55c",
  options: [
    { text: "Tags with semantic versioning (move major tags like `v1` to the latest stable), full commit SHAs for maximum security (can't be deleted or moved), new major versions for breaking changes, beta tags before stable", correct: true,
      explanation: "Consumers choose their stability/security trade-off." },
    { text: "One eternal `latest` tag that always points to main", correct: false,
      explanation: "Floating latest gives consumers zero stability guarantees." },
    { text: "Publish each version as a separate repository", correct: false,
      explanation: "Versioning happens with tags/SHAs in ONE repository." },
    { text: "Never move major tags — v1 must stay on the first v1.0.0 commit", correct: false,
      explanation: "Inverted — the convention is precisely to move `v1` to the latest stable v1.x.x." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Unit 3", source: "flashcard", type: "multi",
  question: "What are the requirements to publish an action to the GitHub Marketplace?",
  code: null,
  options: [
    { text: "The action must be in a public repository", correct: true, explanation: "Marketplace actions are public by definition." },
    { text: "Each repository must contain a single action", correct: true, explanation: "One repo, one action." },
    { text: "The action.yml metadata file must be in the root directory", correct: true, explanation: "Not in a subfolder." },
    { text: "The name in action.yml must be unique on the Marketplace (and not match an existing user, org, category, or GitHub feature)", correct: true, explanation: "Naming collisions are rejected." },
    { text: "The action must be verified by GitHub staff before listing", correct: false, explanation: "Verification badges exist for partners, but staff review isn't a publication requirement." }
  ]
},

/* ================= GHA2M2 · Quiz ================= */
{
  group: "ghpkg", module: "GHA2M2 · Quiz", source: "quiz", type: "single",
  question: "You need to create a custom GitHub Action written in Ruby. Which action type would you choose?",
  code: null,
  options: [
    { text: "Docker container action", correct: true,
      explanation: "The container packages any language environment — Ruby included. JavaScript actions only run JS/TS." },
    { text: "JavaScript action", correct: false,
      explanation: "JavaScript actions execute JavaScript/TypeScript, not Ruby." },
    { text: "Run step", correct: false,
      explanation: "A run step isn't a distributable action type." },
    { text: "Bash script", correct: false,
      explanation: "A script is content, not an action type." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Quiz", source: "quiz", type: "single",
  question: "Which keywords are required for a valid action.yml file?",
  code: null,
  options: [
    { text: "name, runs, description", correct: true,
      explanation: "Display name, execution definition, and short description are mandatory; branding and inputs are optional." },
    { text: "name, runs, composite", correct: false,
      explanation: "`composite` is a *value* of runs.using, not a required keyword." },
    { text: "name, description, branding", correct: false,
      explanation: "branding is optional Marketplace polish — runs is the missing required key." },
    { text: "name, description, composite", correct: false,
      explanation: "Same trap — runs is required, composite isn't a top-level key." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Quiz", source: "quiz", type: "single",
  question: "Which workflow command would set the debug message to \"This is an error message\"?",
  code: null,
  options: [
    { text: "echo::error::message=This is an error message", correct: true,
      explanation: "Workflow commands follow `::command::parameter=value` — here the error command with its message parameter." },
    { text: "echo::error::This is an error message", correct: false,
      explanation: "Missing the `message=` parameter assignment." },
    { text: "echo error=This is an error message", correct: false,
      explanation: "Missing the `::` command delimiters entirely." },
    { text: "echo::error::This is an error message::", correct: false,
      explanation: "Trailing delimiters aren't the syntax — the parameter form is." }
  ]
},
{
  group: "ghpkg", module: "GHA2M2 · Quiz", source: "quiz", type: "single",
  question: "Which file is used to define a composite action?",
  code: null,
  options: [
    { text: "action.yml", correct: true,
      explanation: "All three action types are defined by action.yml — composite ones set `runs.using: \"composite\"`." },
    { text: "Dockerfile", correct: false,
      explanation: "Dockerfiles belong to container actions — and even those still need action.yml." },
    { text: "workflow.yml", correct: false,
      explanation: "Workflows and actions are different artifacts." },
    { text: "package.json", correct: false,
      explanation: "JavaScript packaging metadata — not an action definition." }
  ]
}
);
