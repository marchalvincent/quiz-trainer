/* AI-200 Quiz Trainer — data: Azure Container Apps (CA) — Deploy Containers
   Sources: flashcards CA Units 2-6 + Questions/CA Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= CA · Unit 2 — Container Apps environments ================= */
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "What is a Container Apps environment?",
  code: null,
  options: [
    { text: "A logical boundary where one or more container apps run, scoping shared networking, logging integration, and governance patterns", correct: true,
      explanation: "Apps in the same environment share network and observability plumbing." },
    { text: "The set of environment variables injected into a container app", correct: false,
      explanation: "Name collision trap — env *vars* configure the app; the environment is an infrastructure boundary." },
    { text: "The Kubernetes namespace automatically created for each container app", correct: false,
      explanation: "Container Apps abstracts Kubernetes away — you never manage namespaces." },
    { text: "A pricing tier grouping apps that share billing", correct: false,
      explanation: "Billing follows resource consumption, not environment membership." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "Why group related services (e.g., an AI API and a background processor) in the same Container Apps environment?",
  code: null,
  options: [
    { text: "So they share networking and logging integration, simplifying communication and observability", correct: true,
      explanation: "Same-environment apps talk over internal networking and log to the same backend." },
    { text: "Because apps in different environments cannot use the same container registry", correct: false,
      explanation: "Registry configuration is per-app — environments don't constrain it." },
    { text: "To let them share a single replica pool and reduce cost", correct: false,
      explanation: "Each app scales its own replicas — there is no shared pool." },
    { text: "Because secrets can only be shared within one environment", correct: false,
      explanation: "Secrets are scoped per app, not per environment." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "What is a common use of multiple Container Apps environments?",
  code: null,
  options: [
    { text: "Separating development, test, and production deployments to reduce blast radius", correct: true,
      explanation: "Lifecycle separation is the primary multi-environment pattern." },
    { text: "Load-balancing one app's traffic across environments in different regions", correct: false,
      explanation: "Cross-environment load balancing isn't a Container Apps feature — that's Front Door/Traffic Manager territory." },
    { text: "Splitting HTTP and TCP workloads, which cannot coexist", correct: false,
      explanation: "Both ingress transports coexist happily in one environment." },
    { text: "Isolating each revision of an app into its own environment", correct: false,
      explanation: "Revisions live *inside* an app — never across environments." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "What CLI command creates a Container Apps environment?",
  code: null,
  options: [
    { text: "az containerapp env create --name <env-name> --resource-group <rg-name> --location <location>", correct: true,
      explanation: "Explicit creation gives control over naming and lifecycle when several apps share the environment." },
    { text: "az containerapp environment new --name <env-name> --resource-group <rg-name>", correct: false,
      explanation: "The group is `env` and the verb is `create`." },
    { text: "az aca env create --name <env-name> --location <location>", correct: false,
      explanation: "There is no `az aca` command group — it's `az containerapp`." },
    { text: "az containerapp create --type environment --name <env-name>", correct: false,
      explanation: "`az containerapp create` creates apps; environments have their own subgroup." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "What is the benefit of creating an environment explicitly rather than letting `az containerapp up` create one?",
  code: null,
  options: [
    { text: "More control over naming and lifecycle — useful when multiple apps share the same environment", correct: true,
      explanation: "Auto-created environments get generated names and implicit lifecycle coupling." },
    { text: "Explicit environments get a higher replica quota", correct: false,
      explanation: "Quotas don't depend on how the environment was created." },
    { text: "`az containerapp up` environments cannot enable external ingress", correct: false,
      explanation: "Ingress works identically either way." },
    { text: "Only explicit environments support Log Analytics integration", correct: false,
      explanation: "Observability integration is available regardless of creation path." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "Which command inspects an existing Container Apps environment, and when is it useful?",
  code: null,
  options: [
    { text: "az containerapp env show --name <env-name> --resource-group <rg-name> — to confirm which environment an app uses or troubleshoot region/config issues", correct: true,
      explanation: "`env show` returns the environment's full configuration." },
    { text: "az containerapp env inspect --name <env-name> — to run automated health diagnostics", correct: false,
      explanation: "`inspect` doesn't exist as a subcommand." },
    { text: "az containerapp show --environment <env-name> — to list all apps inside", correct: false,
      explanation: "`az containerapp show` targets a single app by name; it doesn't enumerate environments." },
    { text: "az containerapp env status --name <env-name> — to view live replica counts", correct: false,
      explanation: "Invented subcommand — replicas are listed per app with `replica list`." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "How do you install or upgrade the Container Apps Azure CLI extension?",
  code: null,
  options: [
    { text: "az extension add --name containerapp --upgrade", correct: true,
      explanation: "Add `--allow-preview true` when you need preview features." },
    { text: "az extension install containerapp --latest", correct: false,
      explanation: "The verb is `add`, and the flag for updating is `--upgrade`." },
    { text: "az upgrade --extension containerapp", correct: false,
      explanation: "`az upgrade` updates the CLI core; extensions use `az extension`." },
    { text: "pip install az-containerapp", correct: false,
      explanation: "Azure CLI extensions aren't distributed via pip." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "What are the two ingress types available in Container Apps?",
  code: null,
  options: [
    { text: "External (public-facing, reachable from outside) and internal (reachable only within the environment)", correct: true,
      explanation: "`--ingress external` for public APIs, `--ingress internal` for service-to-service backends." },
    { text: "Public and private-link", correct: false,
      explanation: "Private Link is a networking feature elsewhere in Azure — the ingress types here are external/internal." },
    { text: "HTTP and TCP", correct: false,
      explanation: "Tricky — those are ingress *transport protocols*, not the exposure types." },
    { text: "LoadBalancer and ClusterIP", correct: false,
      explanation: "Kubernetes Service types — Container Apps abstracts these away." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "What does the ingress type choice (external vs internal) impact?",
  code: null,
  options: [
    { text: "Security posture and how you design authentication and rate limiting", correct: true,
      explanation: "Public exposure demands different auth and throttling strategies than internal-only." },
    { text: "The billing rate applied to inbound requests", correct: false,
      explanation: "Ingress type doesn't change pricing." },
    { text: "Which regions the app can be deployed to", correct: false,
      explanation: "Region availability is independent of ingress." },
    { text: "The maximum replica count of the app", correct: false,
      explanation: "Scaling limits aren't tied to ingress type." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "single",
  question: "Why is high-quality logging especially important for AI applications, and when should you plan log collection?",
  code: null,
  options: [
    { text: "Many AI failures are data-dependent — logs diagnose startup, config, and dependency errors; plan collection early, when designing the environment", correct: true,
      explanation: "Not after the first failure — observability is an environment design decision." },
    { text: "AI apps must log every prediction for legal compliance; enable logging at first incident", correct: false,
      explanation: "Prediction-level logging isn't a blanket requirement, and incident-driven planning is exactly what to avoid." },
    { text: "Logs are the only way to bill token usage; configure them after go-live", correct: false,
      explanation: "Billing doesn't flow through your app logs." },
    { text: "Azure disables logging by default on AI workloads unless declared at creation", correct: false,
      explanation: "There's no AI-specific logging switch — environments integrate Azure Monitor generally." }
  ]
},
{
  group: "ca", module: "CA · Unit 2", source: "flashcard", type: "multi",
  question: "What are the four best practices for Container Apps environment design?",
  code: null,
  options: [
    { text: "Separate environments by lifecycle — dev, test, prod", correct: true, explanation: "Reduces blast radius when validating new revisions." },
    { text: "Align environments to networking boundaries — private services together with internal ingress", correct: true, explanation: "Private communication stays inside the environment." },
    { text: "Standardize naming conventions for resource groups, environments, and apps", correct: true, explanation: "Operational tooling can then discover resources easily." },
    { text: "Plan for observability — decide log destinations and query strategies before production traffic", correct: true, explanation: "Observability is designed up front, not bolted on." },
    { text: "Consolidate all lifecycle stages into one environment to simplify networking", correct: false, explanation: "The opposite of lifecycle separation — a config mistake in dev could hit prod." }
  ]
},

/* ================= CA · Unit 3 — Deploy with CLI and YAML ================= */
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "multi",
  question: "Which resource providers must be registered before deploying Container Apps?",
  code: null,
  options: [
    { text: "Microsoft.App", correct: true, explanation: "Enables creation of Container Apps resources." },
    { text: "Microsoft.OperationalInsights", correct: true, explanation: "Enables the associated logging/observability resources (Log Analytics)." },
    { text: "Microsoft.ContainerService", correct: false, explanation: "Tricky — that's the AKS provider, not needed for Container Apps." },
    { text: "Microsoft.ContainerRegistry", correct: false, explanation: "Only needed to create ACR resources — not a Container Apps prerequisite." },
    { text: "Microsoft.Web", correct: false, explanation: "Microsoft.Web backs App Service — Container Apps uses Microsoft.App." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "What does `az containerapp up` do, and when is it most appropriate?",
  code: null,
  options: [
    { text: "The fastest way to deploy an initial version — it can auto-create the environment and supporting resources; best for prototypes and first deployments", correct: true,
      explanation: "It minimizes up-front decisions while you explore the service." },
    { text: "It starts a stopped container app; used after `az containerapp stop`", correct: false,
      explanation: "Tricky — starting a stopped app is `az containerapp start`; `up` is a deployment command." },
    { text: "It promotes the latest revision to receive 100% of traffic", correct: false,
      explanation: "Traffic management uses `az containerapp ingress traffic`, not `up`." },
    { text: "It uploads local source code to be built by the platform, like `git push` deployments", correct: false,
      explanation: "Partially misleading — `up` can build from source too, but its definition here is fast initial deployment with auto-created resources." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "What does this command deploy, and what does it return?",
  code: "az containerapp up \\\n    --name my-container-app \\\n    --resource-group rg-aca-demo \\\n    --location centralus \\\n    --environment aca-env-demo \\\n    --image mcr.microsoft.com/k8se/quickstart:latest \\\n    --target-port 80 \\\n    --ingress external \\\n    --query properties.configuration.ingress.fqdn",
  options: [
    { text: "A public container image as an externally reachable app — returning the FQDN of the deployed app", correct: true,
      explanation: "The `--query` extracts the ingress FQDN for immediate testing." },
    { text: "A private image pulled with managed identity — returning the revision name", correct: false,
      explanation: "The image is public (MCR) and the query path targets the FQDN, not revisions." },
    { text: "An internal-only app — returning its internal DNS name", correct: false,
      explanation: "`--ingress external` makes it public." },
    { text: "A YAML-defined app — returning the validation result", correct: false,
      explanation: "No `--yaml` here; flags define the deployment." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "What naming constraint applies to container image references in Container Apps?",
  code: null,
  options: [
    { text: "The image path must be lowercase — mixed case can cause pull failures that look like authentication errors", correct: true,
      explanation: "A deceptive failure mode: the error suggests auth, the cause is casing." },
    { text: "Image names are limited to 32 characters including the registry host", correct: false,
      explanation: "Invented limit." },
    { text: "Tags must follow semantic versioning (MAJOR.MINOR.PATCH)", correct: false,
      explanation: "Any valid OCI tag works — semver is a best practice, not a platform rule." },
    { text: "The registry host must end in `.azurecr.io`", correct: false,
      explanation: "Any reachable registry works — MCR, Docker Hub, GHCR…" }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "What is the difference between `az containerapp up` and `az containerapp create`?",
  code: null,
  options: [
    { text: "`up` auto-creates the environment and resources (quick, less control); `create` is explicit — you create the environment first and align the app to it", correct: true,
      explanation: "`create` is preferred for existing environments and consistent defaults across environments." },
    { text: "`up` deploys to production, `create` to a staging slot", correct: false,
      explanation: "No slot semantics exist in Container Apps — revisions play that role." },
    { text: "`create` is deprecated in favor of `up`", correct: false,
      explanation: "Both are current — they serve different levels of control." },
    { text: "`up` requires a YAML file while `create` uses flags", correct: false,
      explanation: "Inverted-ish — YAML is optional and works with `create`/`update`, not required by `up`." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "What is a minimal `az containerapp create` command for a public API?",
  code: null,
  options: [
    { text: "az containerapp create --name ai-api --resource-group rg-aca-demo --environment aca-env-demo --image mcr.microsoft.com/k8se/quickstart:latest --ingress external --target-port 80", correct: true,
      explanation: "Name, resource group, existing environment, image, ingress, and target port." },
    { text: "The same but without --environment, which is inferred from the resource group", correct: false,
      explanation: "`create` doesn't infer environments — that's `up` behavior." },
    { text: "The same but with --port instead of --target-port", correct: false,
      explanation: "The parameter is `--target-port` (the container's listening port)." },
    { text: "az containerapp create --name ai-api --image … --expose 80", correct: false,
      explanation: "`--expose` doesn't exist — ingress + target-port do the exposure." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "How does Container Apps handle configuration changes, and why does it matter for AI services?",
  code: null,
  options: [
    { text: "Through revisions — each update creates a new revision, letting you validate it before shifting all traffic", correct: true,
      explanation: "The revision model enables safe rollouts of new images or settings." },
    { text: "Through in-place mutation — the running containers are updated live", correct: false,
      explanation: "Containers are immutable at runtime; changes always produce a new revision." },
    { text: "Through deployment slots swapped after validation", correct: false,
      explanation: "Slots are an App Service concept — Container Apps uses revisions." },
    { text: "Through git-tracked config maps applied on push", correct: false,
      explanation: "GitOps can be layered on top, but the platform mechanism is revisions." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "What CLI command updates the image of an existing Container App?",
  code: null,
  options: [
    { text: "az containerapp update --name ai-api --resource-group rg-aca-demo --image myregistry.azurecr.io/ai-api:v2", correct: true,
      explanation: "The update creates a new revision carrying the new image." },
    { text: "az containerapp set-image --name ai-api --image myregistry.azurecr.io/ai-api:v2", correct: false,
      explanation: "`set-image` doesn't exist — image changes go through `update`." },
    { text: "az containerapp revision create --name ai-api --image …:v2", correct: false,
      explanation: "You don't create revisions directly — updates generate them." },
    { text: "az containerapp up --name ai-api --refresh-image", correct: false,
      explanation: "`--refresh-image` is invented." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "What is the behavior of `--yaml` when used with `az containerapp create` or `update`?",
  code: null,
  options: [
    { text: "Other CLI flags are ignored — the YAML file becomes the sole source of truth", correct: true,
      explanation: "Mixing `--yaml` with other flags silently drops the flags — a classic gotcha." },
    { text: "The YAML provides defaults that explicit CLI flags override", correct: false,
      explanation: "Inverted — the YAML wins entirely; flags are ignored." },
    { text: "The YAML is validated against the running app and only diffs are applied", correct: false,
      explanation: "The file is applied as the full desired configuration." },
    { text: "The command fails if any other flag is passed alongside --yaml", correct: false,
      explanation: "It doesn't fail — it ignores them, which is arguably worse." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "single",
  question: "What are the benefits of YAML-based Container Apps deployments?",
  code: null,
  options: [
    { text: "Repeatable, reviewable deployments — YAML in source control goes through code review and reduces configuration drift across environments", correct: true,
      explanation: "Especially valuable when the AI service has many settings (feature flags, endpoints, scaling config)." },
    { text: "YAML deployments bypass revision creation, applying instantly", correct: false,
      explanation: "Revisions are still created — YAML changes *what*, not *how*." },
    { text: "YAML enables features unavailable via flags, like custom domains", correct: false,
      explanation: "Feature parity isn't the argument — governance and reviewability are." },
    { text: "YAML files are encrypted at rest by the CLI", correct: false,
      explanation: "Invented — files are plain text, which is why secret *values* must stay out of them." }
  ]
},
{
  group: "ca", module: "CA · Unit 3", source: "flashcard", type: "multi",
  question: "Beyond the CLI, which deployment approaches does Container Apps support?",
  code: null,
  options: [
    { text: "Bicep — infrastructure as code", correct: true, explanation: "Declarative ARM-based provisioning." },
    { text: "GitHub Actions — continuous deployment", correct: true, explanation: "Pipeline-driven image build and deploy." },
    { text: "Azure portal — unplanned/manual changes", correct: true, explanation: "Portal edits work but bypass code review." },
    { text: "kubectl apply against the environment's API server", correct: false, explanation: "The underlying Kubernetes is not exposed — no kubectl access." },
    { text: "FTP deployment to the container filesystem", correct: false, explanation: "FTP is a legacy App Service mechanism, absent here." }
  ]
},

/* ================= CA · Unit 4 — Environment variables and secrets ================= */
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "What types of settings are appropriate for environment variables in Container Apps?",
  code: null,
  options: [
    { text: "Non-sensitive configuration: log levels, feature flags, dependency URLs, request timeouts, batch sizes", correct: true,
      explanation: "Same image, different env values per environment — no rebuilds." },
    { text: "API keys and credentials, as env vars are process-isolated", correct: false,
      explanation: "Sensitive values belong in secrets, referenced *from* env vars via secretref." },
    { text: "Only values under 4 KB; larger settings require volumes", correct: false,
      explanation: "Invented size rule — the criterion is sensitivity, not size." },
    { text: "Runtime resource limits like CPU and memory", correct: false,
      explanation: "Resources are template properties (`--cpu`, `--memory`), not env vars." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "How do you set environment variables at creation time?",
  code: null,
  options: [
    { text: "az containerapp create … --env-vars LOG_LEVEL=info FEATURE_EMBEDDINGS=true", correct: true,
      explanation: "`--env-vars` at create sets the initial variable set." },
    { text: "az containerapp create … --settings LOG_LEVEL=info", correct: false,
      explanation: "`--settings` is App Service vocabulary — here it's `--env-vars`." },
    { text: "az containerapp env set … --vars LOG_LEVEL=info", correct: false,
      explanation: "`az containerapp env` manages *environments* (the infrastructure), not variables." },
    { text: "az containerapp create … --set-env-vars LOG_LEVEL=info", correct: false,
      explanation: "Tricky — `--set-env-vars` is the *update* flag; at create you use `--env-vars`." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "What is the difference between `--env-vars` and `--set-env-vars`?",
  code: null,
  options: [
    { text: "`--env-vars` (at create) sets all variables; `--set-env-vars` (at update) adds or updates variables without removing existing ones", correct: true,
      explanation: "e.g. `az containerapp update --set-env-vars LOG_LEVEL=debug` touches only LOG_LEVEL." },
    { text: "`--env-vars` is for plain values, `--set-env-vars` for secret references", correct: false,
      explanation: "Both accept plain values and `secretref:` — the difference is create vs merge-update." },
    { text: "They are aliases; `--set-env-vars` is the newer name", correct: false,
      explanation: "They differ in semantics: full set vs incremental merge." },
    { text: "`--set-env-vars` replaces the whole variable set, `--env-vars` merges", correct: false,
      explanation: "Exactly inverted." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "Why should sensitive values (API keys, credentials) be stored as Container Apps secrets?",
  code: null,
  options: [
    { text: "To keep them out of container images and source control, and allow rotation without rebuilding or redeploying the image", correct: true,
      explanation: "Secrets decouple credential lifecycle from image lifecycle." },
    { text: "Because env vars are visible in the portal while secrets are hidden from all users", correct: false,
      explanation: "Access is governed by RBAC — 'hidden from all' overstates it, and visibility isn't the core argument." },
    { text: "Because secrets are automatically rotated monthly by the platform", correct: false,
      explanation: "No automatic rotation exists — you rotate intentionally." },
    { text: "Because secrets are free while env vars count against quota", correct: false,
      explanation: "Invented billing distinction." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "What CLI command creates or updates a secret in Container Apps?",
  code: null,
  options: [
    { text: "az containerapp secret set -n ai-api -g rg-aca-demo --secrets embeddings-api-key=\"VALUE\"", correct: true,
      explanation: "`secret set` writes one or more name=value pairs." },
    { text: "az containerapp secret add -n ai-api --name embeddings-api-key --value VALUE", correct: false,
      explanation: "The verb is `set` with a `--secrets` list — `add` doesn't exist." },
    { text: "az keyvault secret set --vault-name ai-api --name embeddings-api-key --value VALUE", correct: false,
      explanation: "That writes to Key Vault — a different service (though referenceable from Container Apps)." },
    { text: "az containerapp update --secrets embeddings-api-key=VALUE", correct: false,
      explanation: "Secrets have their own subgroup — update handles template/config changes." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "What alternative secret storage does Container Apps support beyond inline values?",
  code: null,
  options: [
    { text: "Azure Key Vault references — the app fetches the secret from Key Vault at runtime, making Key Vault the system of record", correct: true,
      explanation: "Centralized vault storage with audit trails, referenced by the container app." },
    { text: "Encrypted .env files mounted from Azure Files", correct: false,
      explanation: "File mounts exist but aren't the secret-management integration taught here." },
    { text: "GitHub encrypted secrets synced at deploy time", correct: false,
      explanation: "GitHub secrets serve pipelines — they don't back Container Apps secrets at runtime." },
    { text: "Hardware security modules attached to the environment", correct: false,
      explanation: "No direct HSM attachment — Key Vault (optionally HSM-backed) is the path." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "What is the CLI syntax to reference a secret in an environment variable?",
  code: null,
  options: [
    { text: "--set-env-vars EMBEDDINGS_API_KEY=secretref:embeddings-api-key", correct: true,
      explanation: "`secretref:<secret-name>` maps the secret to the env var without exposing the value." },
    { text: "--set-env-vars EMBEDDINGS_API_KEY=@secret(embeddings-api-key)", correct: false,
      explanation: "Function-style syntax is Key Vault reference style in App Service — here it's `secretref:`." },
    { text: "--set-env-vars EMBEDDINGS_API_KEY=$SECRET_embeddings-api-key", correct: false,
      explanation: "Shell-variable style has no meaning to the platform." },
    { text: "--secret-env EMBEDDINGS_API_KEY=embeddings-api-key", correct: false,
      explanation: "`--secret-env` doesn't exist." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "What is the YAML syntax to reference a secret in an environment variable?",
  code: null,
  options: [
    { text: "env:\n- name: EMBEDDINGS_API_KEY\n  secretRef: embeddings-api-key", correct: true,
      explanation: "`secretRef` (not `value`) points at the secret by name." },
    { text: "env:\n- name: EMBEDDINGS_API_KEY\n  valueFrom:\n    secretKeyRef:\n      name: embeddings-api-key", correct: false,
      explanation: "Tricky — that's *Kubernetes* Deployment syntax; Container Apps YAML uses the flat `secretRef` field." },
    { text: "env:\n- name: EMBEDDINGS_API_KEY\n  value: secretref:embeddings-api-key", correct: false,
      explanation: "The `secretref:` prefix is CLI syntax — in YAML the dedicated field is `secretRef`." },
    { text: "secrets:\n- env: EMBEDDINGS_API_KEY\n  name: embeddings-api-key", correct: false,
      explanation: "The `secrets` block declares secrets; the mapping to env happens in the container's `env` list." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "single",
  question: "What should you avoid putting in YAML files regarding secrets?",
  code: null,
  options: [
    { text: "Secret values — only store secret names (via `secretRef`) in YAML kept in source control", correct: true,
      explanation: "Values live in the platform's secret store or Key Vault; YAML carries references." },
    { text: "Secret names — they reveal the app's integration surface", correct: false,
      explanation: "Names are safe by design; hiding them would make YAML useless." },
    { text: "Any env block — environment configuration belongs in the CLI", correct: false,
      explanation: "Env configuration in YAML is exactly the recommended reviewable pattern." },
    { text: "The registry server hostname", correct: false,
      explanation: "Registry hostnames aren't sensitive." }
  ]
},
{
  group: "ca", module: "CA · Unit 4", source: "flashcard", type: "multi",
  question: "What are the four best practices for runtime configuration in Container Apps?",
  code: null,
  options: [
    { text: "Separate config from images — same image across all environments via env vars and secrets", correct: true, explanation: "Build once, configure everywhere." },
    { text: "Prefer secret references (`secretref:` / `secretRef`) so values never appear in YAML or shell history", correct: true, explanation: "References keep the values in the secret store." },
    { text: "Rotate secrets intentionally, independently of images", correct: true, explanation: "Fast credential rotation without redeploying code." },
    { text: "Use YAML in source control for consistency and reviewable changes", correct: true, explanation: "Reduces drift and adds code review to config changes." },
    { text: "Inline secret values in YAML for dev environments only", correct: false, explanation: "Dev repos leak too — values stay out of YAML everywhere." }
  ]
},

/* ================= CA · Unit 5 — Registry authentication ================= */
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "single",
  question: "What are the two authentication options for pulling images from a private registry in Container Apps?",
  code: null,
  options: [
    { text: "Username/password, and managed identity (for Azure Container Registry)", correct: true,
      explanation: "Username/password works broadly; managed identity is ACR-only but credential-free." },
    { text: "SAS tokens and OAuth device flow", correct: false,
      explanation: "Neither is a Container Apps registry auth mechanism." },
    { text: "Managed identity and service principal certificates", correct: false,
      explanation: "Service principals with certs aren't the second taught option — username/password is." },
    { text: "Anonymous pull and repository-scoped tokens", correct: false,
      explanation: "ACR features exist along these lines, but they're not the two Container Apps options." }
  ]
},
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "single",
  question: "What are the trade-offs between username/password and managed identity for registry auth?",
  code: null,
  options: [
    { text: "Username/password: broad compatibility, simple setup, but rotation overhead. Managed identity: ACR-only, needs role assignments, but no long-lived credentials", correct: true,
      explanation: "Production ACR workloads should prefer managed identity." },
    { text: "Managed identity works with any registry; username/password is ACR-only", correct: false,
      explanation: "Inverted — managed identity is the ACR-specific option." },
    { text: "Username/password performs faster pulls since no token exchange occurs", correct: false,
      explanation: "Pull performance is identical — the difference is credential lifecycle." },
    { text: "Managed identity requires Premium ACR; username/password works on all tiers", correct: false,
      explanation: "Managed identity auth works on all ACR tiers." }
  ]
},
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "single",
  question: "Why do production AI services run images from private registries?",
  code: null,
  options: [
    { text: "To control supply chain risk, apply vulnerability scanning, and manage who can pull images", correct: true,
      explanation: "Private registries are a security and governance control point." },
    { text: "Because public registries throttle Azure IP ranges", correct: false,
      explanation: "Rate limits exist on some public registries but aren't the taught rationale." },
    { text: "Because Container Apps cannot pull from public registries in production mode", correct: false,
      explanation: "There is no 'production mode' — public images work fine technically." },
    { text: "Because private pulls are cached at the environment level, reducing cost", correct: false,
      explanation: "Invented caching behavior." }
  ]
},
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "single",
  question: "An app fails to start after a registry configuration change. What is an important distinction to remember?",
  code: null,
  options: [
    { text: "Registry configuration and app configuration are separate — container logs will show image pull failures that look like authentication or permission errors", correct: true,
      explanation: "Knowing where the failure class lives speeds up diagnosis." },
    { text: "Registry changes always restart the environment, affecting other apps", correct: false,
      explanation: "Registry config is per-app — the environment isn't restarted." },
    { text: "App configuration inherits registry credentials automatically", correct: false,
      explanation: "There's no inheritance — the settings are managed independently." },
    { text: "Registry errors appear only in system logs, never in the console", correct: false,
      explanation: "Close but overstated — pull failures surface in logs that *resemble* auth errors; the lesson is the separation of concerns." }
  ]
},
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "single",
  question: "What CLI command associates username/password registry credentials with a Container App?",
  code: null,
  options: [
    { text: "az containerapp registry set -n ai-api -g rg-aca-demo --server myregistry.azurecr.io --username MyUser --password MyPassword", correct: true,
      explanation: "`registry set` binds the credentials to the app for pulls from that server." },
    { text: "az containerapp registry add -n ai-api --server myregistry.azurecr.io --credentials MyUser:MyPassword", correct: false,
      explanation: "The verb is `set`, and credentials are separate flags." },
    { text: "az acr credential assign --app ai-api --registry myregistry", correct: false,
      explanation: "`az acr credential` shows/renews ACR admin credentials — it doesn't configure apps." },
    { text: "az containerapp secret set -n ai-api --secrets registry=MyUser:MyPassword", correct: false,
      explanation: "Registry auth has its own subgroup — it's not a generic secret." }
  ]
},
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "single",
  question: "Why is managed identity preferred over username/password for production ACR authentication?",
  code: null,
  options: [
    { text: "It avoids storing long-lived credentials in deployment scripts and removes the need to rotate registry credentials across services", correct: true,
      explanation: "No credentials to leak, no rotation debt." },
    { text: "It grants broader permissions, simplifying multi-registry setups", correct: false,
      explanation: "Broad permissions would be a *drawback* — least privilege (AcrPull) is the goal." },
    { text: "It enables pulls from geo-replicated registries, unlike passwords", correct: false,
      explanation: "Geo-replication works with both auth methods." },
    { text: "It is required for images over 1 GB", correct: false,
      explanation: "Invented size rule." }
  ]
},
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "single",
  question: "Which Azure role must the managed identity hold for image pulls, and what command configures system-assigned identity auth?",
  code: null,
  options: [
    { text: "`AcrPull` on the registry; then `az containerapp registry set -n ai-api -g rg-aca-demo --server myregistry.azurecr.io --identity system`", correct: true,
      explanation: "`--identity system` switches the registry binding to the app's system-assigned identity." },
    { text: "`AcrPush`; then `az containerapp registry set … --identity system-assigned`", correct: false,
      explanation: "Pulling needs AcrPull, and the identity value is `system`." },
    { text: "`Reader` on the registry; then `az containerapp identity bind --registry myregistry`", correct: false,
      explanation: "Reader lacks data-plane pull rights, and `identity bind` doesn't exist." },
    { text: "`AcrPull`; then `az containerapp update --registry-identity default`", correct: false,
      explanation: "Right role, wrong command — registry config uses `registry set --identity`." }
  ]
},
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "single",
  question: "Which CLI commands verify registry configuration on a Container App?",
  code: null,
  options: [
    { text: "az containerapp registry list (all registries) and az containerapp registry show --server <host> (specific one)", correct: true,
      explanation: "Useful when debugging pull failures or detecting drift across environments." },
    { text: "az containerapp show --registries and az containerapp registry get", correct: false,
      explanation: "`--registries` and `registry get` don't exist." },
    { text: "az acr list --attached-apps and az acr show --app ai-api", correct: false,
      explanation: "ACR commands don't know about app attachments." },
    { text: "az containerapp registry verify --server <host>", correct: false,
      explanation: "No `verify` subcommand — verification is inspection via list/show." }
  ]
},
{
  group: "ca", module: "CA · Unit 5", source: "flashcard", type: "multi",
  question: "What are the four best practices for registry authentication in Container Apps?",
  code: null,
  options: [
    { text: "Prefer managed identity for ACR (`--identity`) to avoid long-lived credentials", correct: true, explanation: "The production default." },
    { text: "Grant least privilege — only `AcrPull` to identities that pull images", correct: true, explanation: "No push rights for consumers." },
    { text: "Keep image references fully qualified, including the registry hostname", correct: true, explanation: "Avoids ambiguity about which registry serves the image." },
    { text: "Validate auth during rollout — deploy a new revision and verify it starts", correct: true, explanation: "Don't assume the registry change worked until a revision starts." },
    { text: "Share one username/password pair across all apps to simplify rotation", correct: false, explanation: "Shared credentials multiply blast radius and complicate rotation — the opposite of best practice." }
  ]
},

/* ================= CA · Unit 6 — Verify deployments ================= */
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "single",
  question: "What CLI command inspects a Container App's configuration and ingress settings, and why check ingress before logs?",
  code: null,
  options: [
    { text: "az containerapp show -n ai-api -g rg-aca-demo — to catch obvious issues like internal ingress where external was expected, and to grab the FQDN for health checks", correct: true,
      explanation: "A config-level check often explains 'unreachable' faster than log spelunking." },
    { text: "az containerapp ingress show — the only command exposing ingress state", correct: false,
      explanation: "Tricky — `ingress show` exists, but the taught command for full config inspection is `az containerapp show`." },
    { text: "az containerapp env show — ingress is an environment property", correct: false,
      explanation: "Ingress is configured per app, not on the environment." },
    { text: "az containerapp status -n ai-api", correct: false,
      explanation: "`status` isn't a subcommand." }
  ]
},
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "single",
  question: "What are the two types of logs in Container Apps, and what does each answer?",
  code: null,
  options: [
    { text: "Console logs (from your container: app errors, missing env vars, binding issues) and system logs (from the platform: image pulls, scheduling)", correct: true,
      explanation: "App-level vs platform-level — knowing which to read halves the search space." },
    { text: "Access logs and error logs, like a web server", correct: false,
      explanation: "Web-server categories don't map to Container Apps' console/system split." },
    { text: "Live logs and archived logs", correct: false,
      explanation: "Freshness isn't the taxonomy — origin (container vs platform) is." },
    { text: "Stdout logs and stderr logs, queried separately", correct: false,
      explanation: "Both streams land in console logs together." }
  ]
},
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "single",
  question: "How do you tail Container Apps logs in real time with an increased line count?",
  code: null,
  options: [
    { text: "az containerapp logs show -n ai-api -g rg-aca-demo --follow --tail 30", correct: true,
      explanation: "`--follow` streams; `--tail 30` widens the initial backlog." },
    { text: "az containerapp logs tail -n ai-api --lines 30", correct: false,
      explanation: "The subcommand is `logs show` — tail is a flag, not a verb." },
    { text: "az containerapp logs show -n ai-api --watch --last 30", correct: false,
      explanation: "`--watch` and `--last` don't exist here." },
    { text: "az monitor logs stream --app ai-api --tail 30", correct: false,
      explanation: "Invented command group." }
  ]
},
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "single",
  question: "How do you view system (platform-level) logs instead of container logs?",
  code: null,
  options: [
    { text: "az containerapp logs show -n ai-api -g rg-aca-demo --type system", correct: true,
      explanation: "`--type system` switches from console to platform logs — where pull and scheduling failures live." },
    { text: "az containerapp logs show -n ai-api --source platform", correct: false,
      explanation: "The flag is `--type`, value `system`." },
    { text: "az containerapp system-logs -n ai-api", correct: false,
      explanation: "No such subcommand." },
    { text: "az containerapp logs show -n ai-api --level system", correct: false,
      explanation: "`--level` isn't the selector — `--type` is." }
  ]
},
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "multi",
  question: "What errors do container (console) logs commonly reveal for AI APIs?",
  code: null,
  options: [
    { text: "Missing environment variables and application crashes", correct: true, explanation: "Startup config failures are the classic first find." },
    { text: "HTTP binding issues and dependency endpoint failures", correct: true, explanation: "Wrong ports or unreachable dependencies surface at app level." },
    { text: "Authentication failures when calling model providers", correct: true, explanation: "Invalid provider keys log as auth errors from the app." },
    { text: "Image pull failures from the registry", correct: false, explanation: "Tricky — pull failures are *system* log territory: the container never started." },
    { text: "Azure subscription quota exhaustion", correct: false, explanation: "Quota issues appear at deployment/platform level, not in app console output." }
  ]
},
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "single",
  question: "Which command lists revisions, and how do you include inactive ones?",
  code: null,
  options: [
    { text: "az containerapp revision list -n ai-api -g rg-aca-demo — add --all for inactive revisions", correct: true,
      explanation: "After an update, this confirms a new revision exists and reached a healthy/active state." },
    { text: "az containerapp revision list --include-inactive", correct: false,
      explanation: "The flag is `--all`." },
    { text: "az containerapp revision history -n ai-api", correct: false,
      explanation: "`history` isn't a revision subcommand." },
    { text: "az containerapp show --revisions all", correct: false,
      explanation: "`show` returns app config — revisions have their own `list`." }
  ]
},
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "single",
  question: "What are replicas in Container Apps, and why do they matter for AI workloads?",
  code: null,
  options: [
    { text: "The running instances of a revision — they affect latency and throughput due to cold starts and scale-out events", correct: true,
      explanation: "Replica inspection detects scale-to-zero, crash loops, or missing traffic." },
    { text: "Copies of the container image cached on each node", correct: false,
      explanation: "Image caching is invisible infrastructure — replicas are running instances." },
    { text: "Read-only standby instances used for failover", correct: false,
      explanation: "All replicas serve traffic — there's no standby tier." },
    { text: "Snapshots of the app configuration for rollback", correct: false,
      explanation: "That role belongs to revisions, not replicas." }
  ]
},
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "single",
  question: "How do you list the replicas of a specific revision?",
  code: null,
  options: [
    { text: "az containerapp replica list -n ai-api -g rg-aca-demo --revision MyRevision", correct: true,
      explanation: "Without `--revision`, the command lists replicas of the latest revision." },
    { text: "az containerapp revision show --replicas -n ai-api", correct: false,
      explanation: "`revision show` has no `--replicas` flag." },
    { text: "az containerapp replica list -n ai-api --all-revisions", correct: false,
      explanation: "`--all-revisions` doesn't exist — you target one revision at a time." },
    { text: "az containerapp scale status -n ai-api", correct: false,
      explanation: "Invented subcommand." }
  ]
},
{
  group: "ca", module: "CA · Unit 6", source: "flashcard", type: "multi",
  question: "What are the four best practices for verifying Container Apps deployments?",
  code: null,
  options: [
    { text: "Start with logs (`az containerapp logs show`) to capture startup and runtime errors", correct: true, explanation: "Fastest feedback on what's failing." },
    { text: "Use revisions for rollout validation — confirm a new revision exists and becomes active", correct: true, explanation: "`revision list` after each update." },
    { text: "Inspect replicas during incidents to detect scale-to-zero, crash loops, or missing traffic", correct: true, explanation: "`replica list` shows what's actually running." },
    { text: "Prefer automation-friendly outputs with `--query` for fields like ingress FQDN or revision status", correct: true, explanation: "Scriptable checks beat eyeballing JSON." },
    { text: "Delete failed revisions immediately to keep the list clean", correct: false, explanation: "Failed revisions are diagnostic evidence — and deletion isn't part of the verification workflow." }
  ]
},

/* ================= CA · Quiz (module assessment) ================= */
{
  group: "ca", module: "CA · Quiz", source: "quiz", type: "single",
  question: "You're deploying an AI document-processing API that must access a private endpoint and share logs and networking settings across multiple container apps. Which Azure Container Apps resource provides that shared boundary?",
  code: null,
  options: [
    { text: "A Container Apps environment", correct: true,
      explanation: "The environment scopes shared networking, logging integration, and governance for the apps inside it." },
    { text: "A Container Apps revision", correct: false,
      explanation: "Revisions version one app's configuration — they share nothing across apps." },
    { text: "A replica", correct: false,
      explanation: "Replicas are running instances of a revision — the smallest unit, not a boundary." },
    { text: "A resource group", correct: false,
      explanation: "Tricky — resource groups organize ARM resources but provide no shared networking or logging plumbing." },
    { text: "A virtual network peering", correct: false,
      explanation: "Peering connects VNets — it isn't the Container Apps boundary concept." }
  ]
},
{
  group: "ca", module: "CA · Quiz", source: "quiz", type: "single",
  question: "You want a consistent, source-controlled deployment for a container app so that configuration is reviewed like code. Which approach best supports that goal?",
  code: null,
  options: [
    { text: "Use `az containerapp create --yaml` and `az containerapp update --yaml` with a YAML file stored in source control", correct: true,
      explanation: "The YAML becomes the reviewable, versioned source of truth — remember other flags are ignored with --yaml." },
    { text: "Use `az containerapp update --set-env-vars` for all changes without maintaining a configuration file", correct: false,
      explanation: "Imperative flag-by-flag changes leave no reviewable artifact and drift across environments." },
    { text: "Rely on image tags and redeploy with `az containerapp update --image` to apply environment-specific configuration", correct: false,
      explanation: "Baking config into images couples configuration to builds — the anti-pattern YAML avoids." },
    { text: "Make changes in the Azure portal and export the ARM template afterwards", correct: false,
      explanation: "Post-hoc exports document what happened but bypass review before the change." }
  ]
},
{
  group: "ca", module: "CA · Quiz", source: "quiz", type: "single",
  question: "Your container app needs an API key for an embeddings provider. You don't want to store the value in a YAML file. Which pattern should you use?",
  code: null,
  options: [
    { text: "Store the secret in Container Apps secrets and reference it from an environment variable", correct: true,
      explanation: "The YAML/CLI carries only `secretRef` names — values live in the secret store." },
    { text: "Add the API key as plain text in the YAML file under `env:`", correct: false,
      explanation: "Exactly what to avoid — the value would land in source control." },
    { text: "Bake the API key into the container image", correct: false,
      explanation: "Worst option: rotation requires a rebuild, and anyone with image access reads the key." },
    { text: "Encrypt the key with base64 before putting it in the YAML", correct: false,
      explanation: "base64 is trivially reversible encoding, not encryption." }
  ]
},
{
  group: "ca", module: "CA · Quiz", source: "quiz", type: "single",
  question: "You updated a container app and want to confirm the new configuration is running in production. Which command helps you see the versioned change that Container Apps created?",
  code: null,
  options: [
    { text: "Run `az containerapp revision list`", correct: true,
      explanation: "Every update creates a revision — the list confirms it exists and is active." },
    { text: "Run `az containerapp registry list`", correct: false,
      explanation: "That shows configured registries, not configuration versions." },
    { text: "Run `az containerapp secret list`", correct: false,
      explanation: "Secrets aren't the versioned deployment record." },
    { text: "Run `az containerapp replica list`", correct: false,
      explanation: "Tricky — replicas show running instances, but the *versioned change* is the revision." }
  ]
},
{
  group: "ca", module: "CA · Quiz", source: "quiz", type: "single",
  question: "A container app fails to start after you update the image. You need fast feedback to diagnose the issue. Which command is the best first step?",
  code: null,
  options: [
    { text: "Run `az containerapp logs show`", correct: true,
      explanation: "Logs capture startup errors immediately — add `--type system` if the image never pulled." },
    { text: "Run `az containerapp revision list`", correct: false,
      explanation: "It tells you a revision failed, but not *why* — logs do." },
    { text: "Run `az containerapp replica list`", correct: false,
      explanation: "Replica state confirms the symptom, not the cause." },
    { text: "Redeploy the previous image and diff the YAML files", correct: false,
      explanation: "Rollback may come later — first capture the failure evidence from logs." }
  ]
}
);

