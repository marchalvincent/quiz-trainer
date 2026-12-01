/* AI-200 Quiz Trainer — data: Azure Container Apps (CA2) — Manage Containers
   Sources: flashcards CA2 Units 2-6 + Questions/CA2 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= CA2 · Unit 2 — Update images and manage revisions ================= */
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "What is the difference between image tags and image digests in Azure Container Apps?",
  code: null,
  options: [
    { text: "Tags are mutable, convenient names that can change over time; digests are immutable identifiers guaranteeing exactly which artifact is running", correct: true,
      explanation: "`dev`/`staging` tags move; `sha256:<hash>` never does." },
    { text: "Tags identify the registry, digests identify the repository", correct: false,
      explanation: "Both identify a specific image version — at different levels of guarantee." },
    { text: "Digests are shorthand aliases generated from tags at push time", correct: false,
      explanation: "Digests derive from image *content*, not from tags." },
    { text: "Tags work only with public registries, digests only with ACR", correct: false,
      explanation: "Both reference styles work with any OCI registry." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "Why are image digests preferred over tags for AI solutions in production?",
  code: null,
  options: [
    { text: "AI solutions require traceability — a digest proves which artifact served requests during an incident, while a tag can be reassigned", correct: true,
      explanation: "Correlating behavior with a specific model build demands immutable references." },
    { text: "Digest-referenced images start faster because the platform skips tag resolution", correct: false,
      explanation: "Startup time is unrelated to the reference style." },
    { text: "Tags expire after 90 days in ACR while digests are permanent", correct: false,
      explanation: "Tags don't expire — the issue is their mutability, not lifetime." },
    { text: "Digests are required by Container Apps for images larger than 1 GB", correct: false,
      explanation: "Invented rule." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "What happens in Azure Container Apps when you update a container image?",
  code: null,
  options: [
    { text: "A new revision is created with the updated template — you can verify its health before routing traffic to it", correct: true,
      explanation: "The revision model prevents production traffic from hitting a failing version." },
    { text: "Running replicas hot-swap the image without restarting", correct: false,
      explanation: "Containers are immutable — new image means new replicas under a new revision." },
    { text: "The existing revision is updated in place and restarted", correct: false,
      explanation: "Revisions are immutable snapshots — updates create new ones." },
    { text: "Traffic is immediately split 50/50 between old and new image", correct: false,
      explanation: "Traffic splitting is an explicit multiple-revision-mode configuration, not a default." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "What CLI command updates a Container App to a digest-based image reference?",
  code: null,
  options: [
    { text: "az containerapp update --name <app> --resource-group <rg> --image <registry>/<repo>@sha256:<digest>", correct: true,
      explanation: "The `@sha256:` reference pins the exact artifact." },
    { text: "az containerapp update --name <app> --resource-group <rg> --image <registry>/<repo>:sha256-<digest>", correct: false,
      explanation: "A colon would make it a *tag* named sha256-… — digests use `@`." },
    { text: "az containerapp revision update --image <registry>/<repo>@sha256:<digest>", correct: false,
      explanation: "Revisions aren't updated — the app update creates a new one." },
    { text: "az containerapp update --digest sha256:<digest>", correct: false,
      explanation: "No `--digest` flag — the digest is part of the `--image` reference." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you confirm that a Container App recorded the expected image after an update?",
  code: null,
  options: [
    { text: "az containerapp show --name <app> --resource-group <rg> --query properties.template.containers", correct: true,
      explanation: "The template's container list shows the image reference actually recorded." },
    { text: "az containerapp image list --name <app>", correct: false,
      explanation: "`image list` doesn't exist." },
    { text: "az acr repository show --name <registry> --image <repo>", correct: false,
      explanation: "That inspects the registry side — not what the *app* recorded." },
    { text: "az containerapp logs show --type system | grep image", correct: false,
      explanation: "System logs may mention pulls, but the authoritative check is the template query." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "What are the two revision modes in Azure Container Apps and what do they enable?",
  code: null,
  options: [
    { text: "Single revision mode (one active revision, simpler operations) and multiple revision mode (several active revisions — canary rollouts and traffic splitting)", correct: true,
      explanation: "Multiple mode lets you validate new versions with a subset of traffic." },
    { text: "Automatic mode and manual mode, controlling whether updates deploy immediately", correct: false,
      explanation: "Invented names — the modes govern *how many* revisions are active." },
    { text: "Blue mode and green mode, mirroring blue/green deployment slots", correct: false,
      explanation: "Blue/green is a *pattern you can implement* with multiple revision mode — not a mode name." },
    { text: "Stateless and stateful modes, determining replica persistence", correct: false,
      explanation: "No such revision modes exist." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "What does it mean for a revision to be \"active\" in Azure Container Apps?",
  code: null,
  options: [
    { text: "It is in an operational state that allows it to receive traffic — a revision can exist without being active", correct: true,
      explanation: "Inactive revisions remain useful for investigation and rollback planning." },
    { text: "It is the revision currently receiving 100% of traffic", correct: false,
      explanation: "Tricky — in multiple revision mode several active revisions can share traffic; active ≠ sole recipient." },
    { text: "It has at least one running replica at this moment", correct: false,
      explanation: "An active revision can be scaled to zero — activation is about traffic *eligibility*." },
    { text: "It passed all its health probes in the last hour", correct: false,
      explanation: "Health and activation are related but distinct — activation is an operational state." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "Why keep inactive revisions instead of deleting them immediately?",
  code: null,
  options: [
    { text: "They preserve evidence for troubleshooting and maintain rollback options without losing configuration history", correct: true,
      explanation: "Deactivate to stop traffic, keep the revision for diagnosis." },
    { text: "Deleting revisions breaks the FQDN of the container app", correct: false,
      explanation: "The app FQDN is independent of revision lifecycle." },
    { text: "Inactive revisions continue serving cached responses", correct: false,
      explanation: "Inactive revisions serve nothing — that's the point of deactivation." },
    { text: "Azure charges a deletion fee per revision", correct: false,
      explanation: "Invented fee." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "Which command deactivates a revision, and why is deactivation preferred over deletion during an incident?",
  code: null,
  options: [
    { text: "az containerapp revision deactivate --name <app> --resource-group <rg> --revision <revision-name> — it preserves evidence and rollback options; deletion is irreversible", correct: true,
      explanation: "Stop the bleeding without destroying the crime scene." },
    { text: "az containerapp revision disable … — disabling can be batched across revisions", correct: false,
      explanation: "The verb is `deactivate`, not `disable`." },
    { text: "az containerapp revision pause … — pausing keeps replicas warm for fast rollback", correct: false,
      explanation: "`pause` doesn't exist, and deactivation doesn't keep replicas warm." },
    { text: "az containerapp stop --revision <revision-name>", correct: false,
      explanation: "`stop` operates at app level — it can't target a single revision." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "single",
  question: "What controls how many inactive revisions Container Apps retains before automatic purging?",
  code: null,
  options: [
    { text: "The `--max-inactive-revisions` parameter — the platform auto-purges inactive revisions beyond 100 by default", correct: true,
      explanation: "Part of defining a retention strategy for rollout cleanup." },
    { text: "The `--revision-history-limit` parameter, defaulting to 10", correct: false,
      explanation: "That's the Kubernetes Deployment field — Container Apps uses `--max-inactive-revisions` with a 100 threshold." },
    { text: "The environment's retention policy, set at creation", correct: false,
      explanation: "Retention is configured per app, not on the environment." },
    { text: "Nothing — inactive revisions are kept forever unless deleted", correct: false,
      explanation: "Auto-purge kicks in beyond the threshold." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the four best practices for safe rollout and cleanup in Azure Container Apps?",
  code: null,
  options: [
    { text: "Use image digests for production — immutable references auditable during incident review", correct: true, explanation: "Traceability from incident back to artifact." },
    { text: "Verify revision health before shifting traffic — status, probe signals, and logs", correct: true, explanation: "Health first, traffic second." },
    { text: "Deactivate before investigating — preserves evidence and reduces risk", correct: true, explanation: "Deactivation beats deletion mid-incident." },
    { text: "Define a retention strategy with `--max-inactive-revisions`", correct: true, explanation: "Control the auto-purge threshold intentionally." },
    { text: "Delete all inactive revisions after each successful rollout", correct: false, explanation: "That destroys your rollback path and diagnostic history." }
  ]
},

/* ================= CA2 · Unit 3 — App lifecycle ================= */
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "single",
  question: "What are the three lifecycle actions in Azure Container Apps and when should each be used?",
  code: null,
  options: [
    { text: "Scale to zero (configuration-based, event-driven workloads), stop (explicit action guaranteeing no replicas, incident mitigation), restart (clears transient failure states)", correct: true,
      explanation: "Three tools with distinct intents — automatic economy, hard off-switch, state reset." },
    { text: "Pause, resume, and recycle", correct: false,
      explanation: "Invented action names." },
    { text: "Deallocate, start, and redeploy", correct: false,
      explanation: "Deallocate is VM vocabulary — not a Container Apps lifecycle action." },
    { text: "Drain, cordon, and restart", correct: false,
      explanation: "Drain/cordon are Kubernetes *node* operations, hidden from Container Apps users." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "single",
  question: "Why should restart be used with caution for AI services?",
  code: null,
  options: [
    { text: "AI services often load large models at startup — aggressive restarting increases cold start frequency, adding latency and overhead", correct: true,
      explanation: "Restart with intent, not as a reflex." },
    { text: "Restarting invalidates the model weights cached in the registry", correct: false,
      explanation: "Registries store images — restarts don't touch them." },
    { text: "Each restart creates a new revision, cluttering the history", correct: false,
      explanation: "Restarts don't create revisions — only template/config changes do." },
    { text: "Restarts drop the app's secrets, requiring re-creation", correct: false,
      explanation: "Secrets persist across restarts." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "single",
  question: "What is the key difference between stopping an app and scaling it to zero?",
  code: null,
  options: [
    { text: "Scaling to zero is automatic and configuration-driven; stopping is an explicit operator action that guarantees no replicas start", correct: true,
      explanation: "Scale-to-zero can wake up on traffic — a stopped app stays down until started." },
    { text: "Stopping preserves in-memory state; scaling to zero loses it", correct: false,
      explanation: "Both terminate replicas — no in-memory state survives either." },
    { text: "Scaling to zero stops billing; stopping keeps idle charges running", correct: false,
      explanation: "Inverted intuition — neither runs replicas, so neither accrues per-replica compute cost." },
    { text: "Stopping affects only the latest revision; scale-to-zero affects all", correct: false,
      explanation: "Stop operates at app level, covering all revisions." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "single",
  question: "At what level do `az containerapp stop` and `az containerapp start` operate?",
  code: null,
  options: [
    { text: "At the app level — affecting the entire container app and all its revisions", correct: true,
      explanation: "Stop/start are global switches for the app." },
    { text: "At the revision level — only the active revision is affected", correct: false,
      explanation: "Revision-level control is deactivation, not stop." },
    { text: "At the replica level — replicas are stopped one by one", correct: false,
      explanation: "No per-replica stop exists." },
    { text: "At the environment level — all apps in the environment stop", correct: false,
      explanation: "Each app stops individually; the environment keeps running." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "single",
  question: "When is revision deactivation preferred over stopping the entire app?",
  code: null,
  options: [
    { text: "When the problem is limited to a single revision — stopping is too broad; deactivating is a safer, targeted first step", correct: true,
      explanation: "Match the scope of the action to the scope of the problem." },
    { text: "When you need to guarantee zero replicas across all revisions", correct: false,
      explanation: "That's exactly the case for `stop`, not deactivation." },
    { text: "When the app is in single revision mode", correct: false,
      explanation: "Mode doesn't drive this decision — problem scope does." },
    { text: "Never — deactivation is deprecated in favor of stop", correct: false,
      explanation: "Both are current, complementary tools." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "single",
  question: "What does restarting a Container App do, and what should always accompany it?",
  code: null,
  options: [
    { text: "It forces all replicas to restart, clearing transient failure states — always pair it with log inspection to confirm it fixed the issue rather than delaying the next failure", correct: true,
      explanation: "Restart is not a substitute for understanding the root cause." },
    { text: "It re-pulls the image from the registry — pair it with a registry credential check", correct: false,
      explanation: "Restart reuses the revision's image; it's not an image refresh mechanism." },
    { text: "It rolls back to the previous revision — pair it with a traffic review", correct: false,
      explanation: "Restart never changes revisions." },
    { text: "It resets secrets and env vars to defaults — pair it with a config export", correct: false,
      explanation: "Configuration is untouched by restarts." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "multi",
  question: "What are the five common failure patterns to validate when diagnosing a failing revision?",
  code: null,
  options: [
    { text: "Image pull failures — bad credentials or incorrect image reference", correct: true, explanation: "The container never starts at all." },
    { text: "Port mismatches — container listens on a different port than ingress expects", correct: true, explanation: "The app runs but traffic can't reach it." },
    { text: "Missing configuration — env vars or secrets absent or misnamed", correct: true, explanation: "Startup crashes from unread config." },
    { text: "Probe failures and resource pressure (OOM kills, CPU throttling)", correct: true, explanation: "Wrong probe paths/timeouts, or limits killing the container." },
    { text: "Revision name collisions with a previously deleted revision", correct: false, explanation: "Invented — revision names are suffixed and don't collide this way." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "single",
  question: "What CLI query gives an at-a-glance comparison of all revisions' health state?",
  code: null,
  options: [
    { text: "az containerapp revision list … --query \"[].{name:name,active:properties.active,health:properties.healthState}\" -o table", correct: true,
      explanation: "A compact table of name/active/health for every revision." },
    { text: "az containerapp revision health --all -o table", correct: false,
      explanation: "`revision health` doesn't exist." },
    { text: "az containerapp show --query revisionsHealth", correct: false,
      explanation: "No such property on the app resource." },
    { text: "az containerapp revision list --health-only", correct: false,
      explanation: "`--health-only` is invented — the JMESPath query does the shaping." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 3", source: "flashcard", type: "single",
  question: "What is the recommended first step when a revision fails?",
  code: null,
  options: [
    { text: "Confirm which revision is failing and check that the platform's reported health state aligns with what the logs show", correct: true,
      explanation: "Anchor the diagnosis before applying any fix — a repeatable checklist starts here." },
    { text: "Restart the app to clear transient state, then investigate if it recurs", correct: false,
      explanation: "Restart-first hides evidence and may just delay the failure." },
    { text: "Roll back to the previous image immediately", correct: false,
      explanation: "Rollback may be right *after* identifying the failing revision — not before." },
    { text: "Double CPU and memory to rule out resource pressure", correct: false,
      explanation: "Changing resources blindly mutates the system before you understand it." }
  ]
},

/* ================= CA2 · Unit 4 — Monitor logs and troubleshoot ================= */
{
  group: "ca", module: "CA2 · Unit 4", source: "flashcard", type: "single",
  question: "When is log streaming most useful in Azure Container Apps?",
  code: null,
  options: [
    { text: "When you can reproduce an issue quickly — like an exception-triggering request or a startup crash loop — seeing events as they happen", correct: true,
      explanation: "It also confirms whether a configuration change actually improved things." },
    { text: "For long-term trend analysis across weeks of traffic", correct: false,
      explanation: "Trends belong to Log Analytics queries — streaming is for the live moment." },
    { text: "When the app is scaled to zero and you need historical logs", correct: false,
      explanation: "Streaming shows *current* output — a scaled-to-zero app emits nothing." },
    { text: "As a permanent audit trail for compliance", correct: false,
      explanation: "Streams aren't retained — audit needs a log destination." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 4", source: "flashcard", type: "single",
  question: "What should log streaming be paired with for effective filtering?",
  code: null,
  options: [
    { text: "Structured logging — so you can filter by request identifiers and revision identifiers during investigation", correct: true,
      explanation: "Unstructured text makes correlation needlessly painful." },
    { text: "Verbose log levels — DEBUG everywhere maximizes visibility", correct: false,
      explanation: "Blanket DEBUG drowns the signal in noise; structure beats volume." },
    { text: "A second terminal running `az containerapp replica list` in a loop", correct: false,
      explanation: "Polling replicas doesn't help filter log content." },
    { text: "Azure Monitor alerts on every log line", correct: false,
      explanation: "Per-line alerting is noise generation, not filtering." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 4", source: "flashcard", type: "single",
  question: "What is the recommended approach to logging for AI services to balance debuggability and privacy?",
  code: null,
  options: [
    { text: "Log identifiers and metadata rather than raw documents or prompts — enough detail to debug safely without logging sensitive content", correct: true,
      explanation: "Correlation IDs and model versions beat payload dumps." },
    { text: "Log full prompts but hash the user identifiers", correct: false,
      explanation: "Prompts themselves are the sensitive content — hashing user IDs doesn't fix that." },
    { text: "Log nothing in production; enable logs only during incidents", correct: false,
      explanation: "You'd have zero context for the incident that just happened." },
    { text: "Encrypt log entries so only admins can read prompt content", correct: false,
      explanation: "Storing sensitive payloads encrypted still stores them — avoidance is the guidance." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 4", source: "flashcard", type: "multi",
  question: "What are the four recommended fields to include in application logs for AI services?",
  code: null,
  options: [
    { text: "Request identifier — a correlation ID propagated across services", correct: true, explanation: "Traces one request through the system." },
    { text: "Revision or build identifier matching the image tag/digest", correct: true, explanation: "Ties behavior to the deployed artifact." },
    { text: "Model version — the model deployment name or version used", correct: true, explanation: "AI behavior changes with the model — log which one answered." },
    { text: "Latency breakdown — total time and key dependency timings", correct: true, explanation: "Pinpoints where time went when latency spikes." },
    { text: "The full request payload for replay purposes", correct: false, explanation: "Raw payloads violate the identifiers-and-metadata principle." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 4", source: "flashcard", type: "single",
  question: "Why is troubleshooting harder for AI services if logs lack context?",
  code: null,
  options: [
    { text: "AI services often behave differently for different inputs — without context you can't correlate a failure with a specific request, model version, or revision", correct: true,
      explanation: "Input-dependent behavior makes anonymous log lines nearly useless." },
    { text: "AI frameworks write logs in binary formats requiring special parsers", correct: false,
      explanation: "Framework log formats aren't the issue — missing correlation is." },
    { text: "Container Apps truncates AI service logs at 1 KB per line", correct: false,
      explanation: "Invented limit." },
    { text: "Model inference happens outside the container, invisible to logs", correct: false,
      explanation: "Even with external model providers, *your* calls and their outcomes are fully loggable." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 4", source: "flashcard", type: "multi",
  question: "What are the four main categories of revision failures in Azure Container Apps?",
  code: null,
  options: [
    { text: "Startup failures — e.g., the app exits immediately due to a missing environment variable", correct: true, explanation: "Dies before serving anything." },
    { text: "Probe failures — the app starts but fails readiness due to a wrong path", correct: true, explanation: "Running but never deemed ready." },
    { text: "Configuration errors — missing or incorrect secrets/env vars", correct: true, explanation: "Wrong wiring, right code." },
    { text: "Runtime exceptions — errors after successful startup, under load or specific inputs", correct: true, explanation: "The subtle ones that only reproduce in traffic." },
    { text: "Quota failures — the environment ran out of revision slots", correct: false, explanation: "Invented category — revision retention is about cleanup, not startup failures." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 4", source: "flashcard", type: "single",
  question: "What is the recommended 4-step workflow to troubleshoot a failing revision during an incident?",
  code: null,
  options: [
    { text: "Confirm which revision is active/failing → stream logs while reproducing → compare configuration with a working revision → apply a targeted fix and validate the next revision", correct: true,
      explanation: "Identify, observe, diff, fix — in that order." },
    { text: "Restart the app → clear secrets → redeploy the image → escalate to support", correct: false,
      explanation: "Action-first sequences destroy evidence and skip diagnosis." },
    { text: "Deactivate all revisions → start fresh with a new deployment → replay traffic", correct: false,
      explanation: "Scorched earth loses both service continuity and the failure context." },
    { text: "Scale to zero → inspect the environment → recreate the app in a new environment", correct: false,
      explanation: "Environment recreation is a last resort, not a workflow." }
  ]
},

/* ================= CA2 · Unit 5 — Health probes ================= */
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "What is the purpose of a readiness probe in Azure Container Apps?",
  code: null,
  options: [
    { text: "It answers \"Can this replica receive traffic right now?\" — failing readiness stops request routing to that replica", correct: true,
      explanation: "For AI apps it guards model loading and dependency readiness." },
    { text: "It answers \"Is this process healthy enough to keep running?\" and restarts the replica on failure", correct: false,
      explanation: "That's the *liveness* probe — readiness controls traffic, not restarts." },
    { text: "It runs once at startup to validate the container image", correct: false,
      explanation: "Probes run periodically — image validation happens at pull." },
    { text: "It measures response latency to inform scaling decisions", correct: false,
      explanation: "Scaling uses scale rules, not probes." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "What is the purpose of a liveness probe in Azure Container Apps?",
  code: null,
  options: [
    { text: "It answers \"Is this process healthy enough to keep running?\" — failing liveness restarts the replica", correct: true,
      explanation: "A safety valve for deadlocks and runaway memory in AI solutions." },
    { text: "It answers \"Can this replica receive traffic?\" — failing liveness removes it from routing", correct: false,
      explanation: "Inverted — traffic gating is readiness; liveness triggers restarts." },
    { text: "It verifies the replica can reach its external model provider", correct: false,
      explanation: "Probe endpoints should reflect LOCAL health, not upstream availability." },
    { text: "It reports memory usage to the autoscaler", correct: false,
      explanation: "Probes are health checks, not metric feeds." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "Why are health probes especially important for AI APIs?",
  code: null,
  options: [
    { text: "Startup involves loading models, warming caches, and connecting dependencies — readiness prevents premature traffic, while overly aggressive liveness causes needless restarts and cold starts", correct: true,
      explanation: "Probe tuning is where AI startup characteristics meet platform behavior." },
    { text: "AI APIs must prove GPU availability before the platform bills them", correct: false,
      explanation: "Billing doesn't flow through probes." },
    { text: "Model outputs are validated by the probe on each request", correct: false,
      explanation: "Probes hit health endpoints — they never inspect inference results." },
    { text: "Without probes, Container Apps refuses to scale AI workloads", correct: false,
      explanation: "Scaling works without probes — they're about health, not eligibility." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "multi",
  question: "What are the four most common causes of probe failures in Azure Container Apps?",
  code: null,
  options: [
    { text: "The probe targets the wrong port", correct: true, explanation: "Port mismatch = instant failure." },
    { text: "The probe targets the wrong path", correct: true, explanation: "A 404 on `/health` counts as failure." },
    { text: "Timeouts too short for model loading or warmup", correct: true, explanation: "AI startup often outlasts default timings." },
    { text: "A dependency call at startup that fails or is slow", correct: true, explanation: "Slow upstream dependencies stall readiness." },
    { text: "The health endpoint returning JSON instead of plain text", correct: false, explanation: "Response body format doesn't matter — the status code does." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "Are probe failures usually code issues or configuration issues?",
  code: null,
  options: [
    { text: "Mostly configuration issues — validate port, path, timeout, and dependencies before investigating application code", correct: true,
      explanation: "The four common causes are all config-side." },
    { text: "Mostly code issues — health endpoints are frequently buggy", correct: false,
      explanation: "Inverted — config mismatches dominate." },
    { text: "Equally split — always investigate both in parallel", correct: false,
      explanation: "Parallel investigation wastes effort when config explains most cases." },
    { text: "Neither — probe failures are usually platform outages", correct: false,
      explanation: "Platform-side probe failures are rare." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "Where does probe configuration live in an Azure Container App definition?",
  code: null,
  options: [
    { text: "Alongside the container definition, under `properties.template.containers[].probes`", correct: true,
      explanation: "Probes are declared per container in the template." },
    { text: "Under `properties.configuration.ingress.healthChecks`", correct: false,
      explanation: "Plausible location, but probes aren't ingress configuration." },
    { text: "At the environment level, shared by all apps", correct: false,
      explanation: "Probes are app/container-specific." },
    { text: "In a separate HealthPolicy resource linked to the app", correct: false,
      explanation: "No such resource type exists." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "In this probe configuration, what do `initialDelaySeconds: 20` and `failureThreshold: 3` mean?",
  code: "probes:\n- type: Readiness\n  httpGet:\n    path: /health/ready\n    port: 8080\n  initialDelaySeconds: 20\n  periodSeconds: 10\n  timeoutSeconds: 2\n  failureThreshold: 3",
  options: [
    { text: "Wait 20 seconds before the first probe; take action after 3 consecutive failures", correct: true,
      explanation: "With `periodSeconds: 10`, the replica gets 20s + 3×10s of grace before being marked unready." },
    { text: "Retry the probe 20 times with 3-second intervals", correct: false,
      explanation: "Numbers swapped into the wrong semantics." },
    { text: "Cache the probe result for 20 seconds after 3 successes", correct: false,
      explanation: "No result caching exists." },
    { text: "Fail the deployment if startup exceeds 20 seconds 3 times", correct: false,
      explanation: "Probes evaluate replicas, not deployments." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "How should you tune probes for an AI service that loads a model at startup?",
  code: null,
  options: [
    { text: "Increase `initialDelaySeconds` and `failureThreshold` so the process reaches readiness before probe results count against it", correct: true,
      explanation: "Give model loading the time it actually needs." },
    { text: "Decrease `periodSeconds` so readiness is detected faster", correct: false,
      explanation: "Probing more often doesn't make the model load faster — it burns failures quicker." },
    { text: "Remove the readiness probe and keep only liveness", correct: false,
      explanation: "That sends traffic to replicas still loading the model — the exact problem probes solve." },
    { text: "Point the probe at the model provider's status page", correct: false,
      explanation: "Probe endpoints must reflect local container health, not external systems." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "What does it likely indicate if liveness failures occur shortly after startup?",
  code: null,
  options: [
    { text: "Either liveness is configured too aggressively (delays/thresholds too tight), or the process fails fast due to misconfiguration", correct: true,
      explanation: "Combine revision status with logs to tell which — config error or probe tuning." },
    { text: "The image was pulled from the wrong registry", correct: false,
      explanation: "Pull problems prevent startup entirely — no liveness probes would even run." },
    { text: "The environment is out of capacity", correct: false,
      explanation: "Capacity issues manifest as scheduling problems, not early liveness failures." },
    { text: "Normal behavior — liveness always fails during the first minute", correct: false,
      explanation: "Properly configured probes don't fail routinely at startup." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 5", source: "flashcard", type: "single",
  question: "What should you verify about probe endpoints during an incident?",
  code: null,
  options: [
    { text: "That they don't depend on external systems — probes should reflect the local health of the container, not upstream availability", correct: true,
      explanation: "A dependency outage shouldn't cascade into mass replica restarts." },
    { text: "That they require authentication so attackers can't probe them", correct: false,
      explanation: "Platform probes must reach the endpoint — auth on probe paths breaks them." },
    { text: "That they return detailed dependency status in the body", correct: false,
      explanation: "Detail is fine for humans, but the incident concern is dependency *coupling*." },
    { text: "That they share the same path for readiness and liveness", correct: false,
      explanation: "Separate paths (`/health/ready`, `/health/live`) are the norm — different questions, different answers." }
  ]
},

/* ================= CA2 · Unit 6 — Optimize resources and scaling ================= */
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "How is total cost determined in Azure Container Apps?",
  code: null,
  options: [
    { text: "Total cost = per-replica cost × number of replicas — per-replica CPU/memory settings drive both capability and cost", correct: true,
      explanation: "Sizing and scaling multiply together in your bill." },
    { text: "A flat monthly fee per container app plus bandwidth", correct: false,
      explanation: "Billing is consumption-based, not flat." },
    { text: "Per-request pricing regardless of replica sizing", correct: false,
      explanation: "Requests can trigger scaling, but the billed unit is replica resource consumption." },
    { text: "Per-environment pricing shared across all apps", correct: false,
      explanation: "Apps are billed by their own consumption." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "What should you monitor for AI APIs vs. background workers to choose the right resource profile?",
  code: null,
  options: [
    { text: "APIs: latency under concurrency and CPU throttling. Workers: throughput and memory pressure causing restarts", correct: true,
      explanation: "Different workload shapes, different bottleneck signals." },
    { text: "APIs: disk IOPS. Workers: network egress", correct: false,
      explanation: "Neither is the primary signal for these workload types." },
    { text: "Both: replica count only — resources follow automatically", correct: false,
      explanation: "Resources don't auto-adjust; you size them from observed signals." },
    { text: "APIs: memory pressure. Workers: response latency", correct: false,
      explanation: "Swapped — latency belongs to synchronous APIs, memory pressure kills workers." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "What CLI command updates the CPU and memory of a container app?",
  code: null,
  options: [
    { text: "az containerapp update --name <app> --resource-group <rg> --cpu <cores> --memory <size>", correct: true,
      explanation: "Then verify latency improves and the revision stays stable under load." },
    { text: "az containerapp resize --name <app> --cpu <cores> --memory <size>", correct: false,
      explanation: "`resize` doesn't exist — resources go through `update`." },
    { text: "az containerapp scale set --cpu <cores> --memory <size>", correct: false,
      explanation: "Invented subcommand — scale rules and resources are separate `update` flags." },
    { text: "az containerapp env update --default-resources <cores>/<size>", correct: false,
      explanation: "Resources are per app/container, not environment defaults." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "What scaling strategy is recommended for a synchronous API?",
  code: null,
  options: [
    { text: "Set a minimum replica count to reduce cold starts and ensure stable readiness and predictable latency", correct: true,
      explanation: "Trade a baseline cost for consistent user-facing latency." },
    { text: "Scale to zero to minimize cost, accepting occasional cold starts", correct: false,
      explanation: "That's the *background worker* pattern — synchronous users feel every cold start." },
    { text: "Fixed replica count with autoscaling disabled", correct: false,
      explanation: "You lose burst capacity — min replicas + scaling is the balance." },
    { text: "One replica per expected concurrent user", correct: false,
      explanation: "Wildly over-provisioned — concurrency per replica is much higher." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "When is scale-to-zero acceptable for a background worker?",
  code: null,
  options: [
    { text: "When the worker is event-driven and can drain work safely as replicas scale down", correct: true,
      explanation: "No pending events = no replicas = no cost." },
    { text: "Whenever the queue depth stays under 100 messages", correct: false,
      explanation: "Queue depth drives scale-up thresholds, not the acceptability of zero." },
    { text: "Only during scheduled maintenance windows", correct: false,
      explanation: "Scale-to-zero is a continuous configuration, not a maintenance action." },
    { text: "Never — workers must always keep one warm replica", correct: false,
      explanation: "Warm minimums are the API pattern; workers tolerate cold starts." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "Why should you align scaling configuration with probe configuration during rollouts?",
  code: null,
  options: [
    { text: "With slow warmup, new replicas stay unready longer after a rollout — alignment prevents rollouts from appearing to fail due to warmup time", correct: true,
      explanation: "Scaling brings replicas up; probes decide when they count as ready — the two must agree." },
    { text: "Probes and scale rules share the same YAML block and overwrite each other", correct: false,
      explanation: "They're separate configuration sections." },
    { text: "The autoscaler uses probe latency as its primary metric", correct: false,
      explanation: "Scale rules use HTTP concurrency, events, or custom metrics — not probe timings." },
    { text: "Misalignment doubles billing during rollouts", correct: false,
      explanation: "The risk is false rollout failure, not billing." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "When should you increase CPU vs. increase memory?",
  code: null,
  options: [
    { text: "Increase CPU when you see CPU throttling; increase memory when you see out-of-memory restarts", correct: true,
      explanation: "Match the resource to the observed symptom — and change one variable at a time." },
    { text: "Increase both together — they're allocated as a fixed ratio anyway", correct: false,
      explanation: "Tricky — ratios constrain *allowed combinations*, but you still target the bottleneck." },
    { text: "Increase memory for latency issues, CPU for crashes", correct: false,
      explanation: "Swapped — throttled CPU causes latency; exhausted memory causes crashes." },
    { text: "Prefer scaling out replicas instead of ever resizing", correct: false,
      explanation: "Scaling out multiplies an undersized replica's problems — and its costs." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "What is the trade-off of setting a minimum replica count?",
  code: null,
  options: [
    { text: "It reduces cold starts but increases baseline cost, since replicas run continuously even when idle", correct: true,
      explanation: "You pay for readiness." },
    { text: "It improves security by keeping replicas patched", correct: false,
      explanation: "Patching follows image updates, not replica uptime." },
    { text: "It prevents the app from ever scaling above the minimum", correct: false,
      explanation: "Minimum is a floor, not a ceiling." },
    { text: "It disables event-driven scale rules", correct: false,
      explanation: "Scale rules still operate between min and max." }
  ]
},
{
  group: "ca", module: "CA2 · Unit 6", source: "flashcard", type: "single",
  question: "Why should you reassess resource settings after a model change?",
  code: null,
  options: [
    { text: "Model versions can change startup time, memory usage, and request latency — previous sizing may no longer be valid", correct: true,
      explanation: "A bigger model can silently break yesterday's perfectly tuned limits." },
    { text: "Azure resets CPU/memory to defaults when the image changes", correct: false,
      explanation: "Settings persist across image updates." },
    { text: "New models require re-registering the resource provider", correct: false,
      explanation: "Provider registration is a one-time subscription step." },
    { text: "Model changes invalidate the scaling rules' metadata", correct: false,
      explanation: "Scale rules are untouched by image contents." }
  ]
},

/* ================= CA2 · Quiz (module assessment) ================= */
{
  group: "ca", module: "CA2 · Quiz", source: "quiz", type: "single",
  question: "You deploy a new image to a production container app. Which approach provides the best traceability and reduces the risk of deploying the wrong artifact?",
  code: null,
  options: [
    { text: "Reference the image by digest (e.g. `myregistry.azurecr.io/app@sha256:<digest>`) when you update the container app", correct: true,
      explanation: "The digest is immutable — you can prove exactly which artifact serves production." },
    { text: "Reference the image by the `latest` tag to ensure the platform always pulls the most recent build", correct: false,
      explanation: "`latest` is mutable and ambiguous — the opposite of traceability." },
    { text: "Rebuild the image locally on each environment to ensure the image matches the environment", correct: false,
      explanation: "Per-environment rebuilds guarantee *divergence*, not consistency." },
    { text: "Use a semantic version tag, which cannot be overwritten once pushed", correct: false,
      explanation: "Tricky — semver tags are a good practice but they CAN be overwritten; only digests are immutable." }
  ]
},
{
  group: "ca", module: "CA2 · Quiz", source: "quiz", type: "single",
  question: "A new revision starts but shouldn't receive traffic while you investigate. Which action removes the revision from traffic without deleting it?",
  code: null,
  options: [
    { text: "Run `az containerapp revision deactivate` for the revision", correct: true,
      explanation: "Deactivation stops traffic while preserving the revision for diagnosis and rollback." },
    { text: "Run `az containerapp revision delete` for the revision", correct: false,
      explanation: "Deletion is irreversible — you'd lose the evidence you're investigating." },
    { text: "Run `az containerapp stop` for the container app", correct: false,
      explanation: "Stop takes down the ENTIRE app — far too broad for a single bad revision." },
    { text: "Scale the revision's replicas to zero with `--min-replicas 0`", correct: false,
      explanation: "Scale settings don't remove a revision from traffic eligibility — deactivation does." }
  ]
},
{
  group: "ca", module: "CA2 · Quiz", source: "quiz", type: "single",
  question: "A revision fails readiness checks immediately after deployment. Which issue is the most common root cause you should validate first?",
  code: null,
  options: [
    { text: "The readiness probe targets the wrong port or path for the container's HTTP server", correct: true,
      explanation: "Probe failures are mostly configuration issues — port and path top the list." },
    { text: "The container image is too small to include all required libraries", correct: false,
      explanation: "Image size doesn't cause probe failures — missing libraries would crash the app, a different signature." },
    { text: "The container app environment can't route traffic to the public internet", correct: false,
      explanation: "Probes are local platform-to-container checks — internet routing is irrelevant." },
    { text: "The liveness probe restarted the replica before readiness could pass", correct: false,
      explanation: "Tricky but secondary — aggressive liveness is possible, yet wrong port/path remains the most common first check." }
  ]
},
{
  group: "ca", module: "CA2 · Quiz", source: "quiz", type: "single",
  question: "You suspect only one revision has a runtime exception after an update. What is the most effective first step to confirm the problem?",
  code: null,
  options: [
    { text: "Stream the container app logs and filter by revision while reproducing the request", correct: true,
      explanation: "Live logs + revision filtering pinpoint whether the new revision throws while the old one doesn't." },
    { text: "Delete older revisions to reduce noise in troubleshooting output", correct: false,
      explanation: "Deleting history removes your comparison baseline and rollback path." },
    { text: "Increase CPU and memory allocations before investigating", correct: false,
      explanation: "Resource changes before diagnosis just mutate the system and mask causes." },
    { text: "Restart the container app to see if the exception clears", correct: false,
      explanation: "A restart might hide the symptom without confirming which revision is at fault." }
  ]
},
{
  group: "ca", module: "CA2 · Quiz", source: "quiz", type: "single",
  question: "Your AI API experiences high latency and log messages indicate CPU throttling during peak traffic. Which change most directly addresses the throttling?",
  code: null,
  options: [
    { text: "Increase the per-replica CPU allocation, and then reassess scaling rules based on throughput", correct: true,
      explanation: "Throttling means the replica hit its CPU ceiling — raise it, then retune scaling." },
    { text: "Deactivate the newest revision to reduce load on the system", correct: false,
      explanation: "Deactivation manages bad rollouts — it doesn't add CPU capacity." },
    { text: "Switch the image reference from digest to tag", correct: false,
      explanation: "Reference style has zero effect on runtime performance." },
    { text: "Increase memory allocation, since CPU and memory scale together", correct: false,
      explanation: "Tricky — allocation ratios exist, but the direct fix for CPU throttling is CPU, not memory." }
  ]
}
);

