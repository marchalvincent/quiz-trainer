/* AI-200 Quiz Trainer — data: AKS — Configure Apps (AKS2)
   Sources: flashcards AKS2 Units 2-4 + Questions/AKS2 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= AKS2 · Unit 2 — ConfigMaps ================= */
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "What is a ConfigMap in Kubernetes?",
  code: null,
  options: [
    { text: "A resource storing non-sensitive configuration as key-value pairs, keeping configuration out of container images and source code", correct: true,
      explanation: "ConfigMaps decouple settings from images so the same image runs everywhere." },
    { text: "A base64-encoded store for credentials and API keys", correct: false,
      explanation: "Sensitive values belong in Secrets — ConfigMaps are for non-sensitive data." },
    { text: "A per-node cache of the cluster's kubeconfig files", correct: false,
      explanation: "kubeconfig is a client-side authentication file, unrelated to ConfigMaps." },
    { text: "A versioned snapshot of a Deployment's environment variables", correct: false,
      explanation: "ConfigMaps are standalone resources — they don't snapshot Deployments." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "What is the maximum size of a ConfigMap?",
  code: null,
  options: [
    { text: "1 MiB", correct: true,
      explanation: "The 1 MiB cap keeps node sync fast and etcd storage efficient — use volumes or external config services for larger data." },
    { text: "8 KiB", correct: false, explanation: "Far too small — that's closer to typical annotation limits." },
    { text: "16 MiB", correct: false, explanation: "Plausible but wrong — the limit is 1 MiB." },
    { text: "No limit — etcd shards large ConfigMaps automatically", correct: false, explanation: "etcd doesn't shard objects; the 1 MiB cap exists precisely to protect it." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "Which characters are allowed in ConfigMap keys?",
  code: null,
  options: [
    { text: "Alphanumeric characters, dashes, underscores, and dots", correct: true,
      explanation: "e.g. `app.config`, `FEATURE_X_ENABLED`, `log-level` are all valid keys." },
    { text: "Any UTF-8 character, since keys are just strings", correct: false,
      explanation: "Keys are constrained — arbitrary characters are rejected at apply time." },
    { text: "Alphanumerics and colons for hierarchical keys", correct: false,
      explanation: "Colons are not allowed — hierarchy is a convention using dots or underscores." },
    { text: "Lowercase letters and dashes only (DNS-1123)", correct: false,
      explanation: "Tricky — DNS-1123 applies to resource *names*; keys also allow uppercase, underscores, and dots." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "What does this ConfigMap declare?",
  code: "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-settings\ndata:\n  FEATURE_X_ENABLED: \"true\"\n  SERVICE_ENDPOINT: \"https://api.example.com\"\n  app.config: |\n    log_level=info\n    timeout_seconds=30",
  options: [
    { text: "Two simple key-value pairs plus one file-like multi-line value (`app.config`) containing structured settings", correct: true,
      explanation: "The `|` block scalar makes `app.config` a multi-line value, ideal for mounting as a file." },
    { text: "Three environment variables injected automatically into every Pod of the namespace", correct: false,
      explanation: "ConfigMaps inject nothing by themselves — Pods must reference them explicitly." },
    { text: "Two string values and one binary value stored under `binaryData`", correct: false,
      explanation: "Everything here sits under `data` — `binaryData` is a separate, base64-encoded section." },
    { text: "A ConfigMap template rendered per environment by the kubelet", correct: false,
      explanation: "No templating exists in ConfigMaps — values are literal." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "What are the two ways to inject ConfigMap values into a Pod as environment variables?",
  code: null,
  options: [
    { text: "`valueFrom` + `configMapKeyRef` for a single key, or `envFrom` + `configMapRef` to load all keys at once", correct: true,
      explanation: "Per-key references give control; bulk loading avoids repetitive YAML." },
    { text: "`env` + `configMapMount` or `volumes` + `envRef`", correct: false,
      explanation: "Both field names are invented." },
    { text: "`valueFrom` + `configMapRef` for one key, or `envFrom` + `configMapKeyRef` for all keys", correct: false,
      explanation: "Tricky swap — `configMapKeyRef` is the per-key form (valueFrom); `configMapRef` is the bulk form (envFrom)." },
    { text: "Only via volume mounts — env vars require Secrets", correct: false,
      explanation: "ConfigMaps support both env vars and volume mounts." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "When is `envFrom` with `configMapRef` preferred over individual `valueFrom` references?",
  code: null,
  options: [
    { text: "When there are many configuration values and you want to avoid repetitive YAML — it bulk-loads all keys as env vars", correct: true,
      explanation: "One declaration replaces dozens of per-key entries." },
    { text: "When the values are sensitive and must bypass the Pod spec", correct: false,
      explanation: "Sensitive values call for Secrets — and everything in the Pod spec stays visible either way." },
    { text: "When keys must be renamed as they are injected", correct: false,
      explanation: "Inverted — renaming requires per-key `valueFrom`; `envFrom` imports keys as-is (optionally prefixed)." },
    { text: "When the ConfigMap exceeds 1 MiB", correct: false,
      explanation: "Nothing can exceed 1 MiB — the limit applies regardless of injection style." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you validate that a Pod received the expected ConfigMap values?",
  code: null,
  options: [
    { text: "Inspect the Pod spec with `kubectl describe pod`, check app logs, and run `kubectl exec <pod-name> -- printenv | grep <KEY>`", correct: true,
      explanation: "`printenv` inside the container shows the actual injected environment." },
    { text: "Run `kubectl get configmap --validate-pods`", correct: false,
      explanation: "`--validate-pods` doesn't exist." },
    { text: "Check the ConfigMap's `status.consumers` field for the Pod's name", correct: false,
      explanation: "ConfigMaps don't track consumers — no such status field exists." },
    { text: "Compare the Pod's annotation `kubernetes.io/config-hash` with the ConfigMap digest", correct: false,
      explanation: "Invented annotation — verification is done via env inspection." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "When should you mount a ConfigMap as files instead of environment variables?",
  code: null,
  options: [
    { text: "When the application expects configuration files on disk rather than reading the process environment", correct: true,
      explanation: "Each ConfigMap key becomes a file in the mounted directory." },
    { text: "When the values change often, since env vars can't be defined after Pod start", correct: false,
      explanation: "Partially true about env vars, but the primary criterion taught is the app's expectation of files vs environment." },
    { text: "When values contain the `=` character, which env vars forbid", correct: false,
      explanation: "Env var *values* can contain `=` — only names are restricted." },
    { text: "When the ConfigMap is marked immutable", correct: false,
      explanation: "Immutability is orthogonal to the consumption method." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "How does mounting a ConfigMap as a volume work?",
  code: "volumes:\n- name: config-volume\n  configMap:\n    name: app-settings\ncontainers:\n- name: api\n  volumeMounts:\n  - name: config-volume\n    mountPath: /app/config\n    readOnly: true",
  options: [
    { text: "A ConfigMap-backed volume is declared in the Pod spec and mapped via volumeMount — each key becomes a file under `/app/config`", correct: true,
      explanation: "Here all keys of `app-settings` appear as read-only files in the container." },
    { text: "The kubelet copies the ConfigMap into the image layer at pull time", correct: false,
      explanation: "Images are never modified — the volume is projected at runtime." },
    { text: "The ConfigMap is exposed as a single JSON file named after the ConfigMap", correct: false,
      explanation: "Keys map to individual files, not to one aggregated JSON document." },
    { text: "A sidecar container serves the values over a local HTTP endpoint", correct: false,
      explanation: "No sidecar is involved in native ConfigMap mounting." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "What is the automatic update behavior difference between volume-mounted and env-var ConfigMaps?",
  code: null,
  options: [
    { text: "Volume mounts are updated automatically on kubelet sync when the ConfigMap changes; env vars require a Pod restart — and `subPath` mounts never auto-update", correct: true,
      explanation: "The subPath exception is a classic exam trap." },
    { text: "Both update automatically within one sync period", correct: false,
      explanation: "Env vars are frozen at container start — no live updates." },
    { text: "Neither updates — all ConfigMap changes require redeployment", correct: false,
      explanation: "Volume-mounted (non-subPath) files do refresh automatically." },
    { text: "Env vars update instantly; volume files refresh only on restart", correct: false,
      explanation: "Exactly inverted." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the benefits of an immutable ConfigMap (`immutable: true`)?",
  code: null,
  options: [
    { text: "Protects against accidental changes that could disrupt running applications", correct: true,
      explanation: "The data can't be modified after creation." },
    { text: "Reduces API server load in large clusters, since Kubernetes closes watches on immutable resources", correct: true,
      explanation: "No change notifications to track means fewer open watches." },
    { text: "Automatically versions the ConfigMap on each apply", correct: false,
      explanation: "There is no versioning — changes require delete-and-recreate." },
    { text: "Encrypts the data at rest in etcd", correct: false,
      explanation: "Encryption at rest is a separate cluster-level configuration." },
    { text: "Makes the ConfigMap visible across all namespaces", correct: false,
      explanation: "ConfigMaps stay namespace-scoped regardless of immutability." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you change the data of an immutable ConfigMap?",
  code: null,
  options: [
    { text: "You can't modify it — delete and recreate it; existing Pods keep their mount points until they restart", correct: true,
      explanation: "Neither the data nor the `immutable` flag can be reverted in place." },
    { text: "Set `immutable: false` first, edit, then flip it back", correct: false,
      explanation: "The immutable flag itself cannot be reverted once set." },
    { text: "Use `kubectl edit configmap --force` to bypass immutability", correct: false,
      explanation: "`--force` doesn't exist on edit, and nothing bypasses immutability." },
    { text: "Patch it through the API server with admin credentials", correct: false,
      explanation: "Immutability is enforced server-side for every identity, admins included." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "When is the immutable ConfigMap pattern most appropriate?",
  code: null,
  options: [
    { text: "For configuration tied to a specific application version, where any change requires a full redeployment", correct: true,
      explanation: "Version-pinned config benefits from being frozen alongside the release." },
    { text: "For feature flags that toggle several times a day", correct: false,
      explanation: "Frequently changing values are the worst case for delete-and-recreate semantics." },
    { text: "For configuration shared by multiple namespaces", correct: false,
      explanation: "ConfigMaps are namespace-scoped — immutability doesn't change that." },
    { text: "For secrets that must never rotate", correct: false,
      explanation: "Secrets have their own resource type, and never-rotating credentials is an anti-pattern anyway." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "What is the Azure App Configuration Kubernetes Provider?",
  code: null,
  options: [
    { text: "A component running inside the AKS cluster that generates native ConfigMaps from Azure App Configuration data and syncs changes automatically", correct: true,
      explanation: "Apps keep consuming standard ConfigMaps via env vars or mounts — the provider handles synchronization." },
    { text: "An admission webhook that validates ConfigMaps against App Configuration schemas", correct: false,
      explanation: "It generates ConfigMaps; it doesn't validate them." },
    { text: "An Azure portal extension for editing in-cluster ConfigMaps remotely", correct: false,
      explanation: "The data flows from App Configuration into the cluster, not portal-to-ConfigMap editing." },
    { text: "A CSI driver that mounts App Configuration keys as files", correct: false,
      explanation: "Tricky — the CSI-driver pattern belongs to Key Vault secrets; App Configuration uses the Kubernetes Provider generating ConfigMaps." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "multi",
  question: "What types of data can Azure App Configuration manage and surface as ConfigMaps?",
  code: null,
  options: [
    { text: "Feature flags", correct: true, explanation: "First-class App Configuration citizens." },
    { text: "Configuration values", correct: true, explanation: "Plain key-values are the base case." },
    { text: "Key Vault references", correct: true, explanation: "References resolve to secrets kept in Key Vault." },
    { text: "Container image manifests", correct: false, explanation: "Image manifests live in registries like ACR." },
    { text: "TLS private keys generated on the fly", correct: false, explanation: "Certificate management is Key Vault's job, not App Configuration's." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 2", source: "flashcard", type: "single",
  question: "What is the main advantage of Azure App Configuration over native ConfigMaps?",
  code: null,
  options: [
    { text: "It separates configuration management from cluster operations and centralizes settings across multiple AKS clusters", correct: true,
      explanation: "One central store feeds many clusters and applications." },
    { text: "It removes the 1 MiB size limit on configuration data", correct: false,
      explanation: "Generated ConfigMaps still obey Kubernetes limits." },
    { text: "It's faster because Pods read directly from Azure instead of etcd", correct: false,
      explanation: "Pods still read native ConfigMaps — the provider syncs into the cluster." },
    { text: "It encrypts non-sensitive settings that ConfigMaps store in plain text", correct: false,
      explanation: "Encryption isn't the differentiator — centralized management is." }
  ]
},

/* ================= AKS2 · Unit 3 — Secrets ================= */
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "multi",
  question: "What are the three Secret types natively supported by Kubernetes?",
  code: null,
  options: [
    { text: "`opaque` (generic) — for most string values like API keys and passwords", correct: true,
      explanation: "The default, general-purpose type." },
    { text: "`kubernetes.io/dockerconfigjson` — for container registry credentials", correct: true,
      explanation: "Used as imagePullSecrets for private registries." },
    { text: "`kubernetes.io/tls` — for TLS certificates and keys", correct: true,
      explanation: "Holds `tls.crt` and `tls.key` pairs." },
    { text: "`kubernetes.io/keyvault` — for Azure Key Vault references", correct: false,
      explanation: "Invented type — Key Vault integration goes through the CSI driver or App Configuration provider." },
    { text: "`kubernetes.io/sshauth-rsa` — for SSH deploy keys", correct: false,
      explanation: "Close to the real `kubernetes.io/ssh-auth`, but misspelled — and not one of the three types taught here." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "What command creates an opaque Secret with two literal values?",
  code: null,
  options: [
    { text: "kubectl create secret generic app-secrets --from-literal=DB_CONNECTION=\"Host=db;User=app;Password=secure\" --from-literal=API_KEY=\"your-api-key\"", correct: true,
      explanation: "`generic` creates opaque secrets; repeat `--from-literal` per key." },
    { text: "kubectl create secret opaque app-secrets --set DB_CONNECTION=… --set API_KEY=…", correct: false,
      explanation: "The subcommand is `generic` (producing type Opaque), and the flag is `--from-literal`, not `--set`." },
    { text: "kubectl apply secret app-secrets --data DB_CONNECTION=…,API_KEY=…", correct: false,
      explanation: "`kubectl apply` consumes manifests via `-f` — it has no secret creation form." },
    { text: "kubectl create secret tls app-secrets --from-literal=API_KEY=…", correct: false,
      explanation: "`tls` secrets require cert/key files — wrong type for API keys." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "When should you create a Secret from a YAML manifest instead of `kubectl create`?",
  code: null,
  options: [
    { text: "When managing resources through a GitOps workflow — but manifests with literal values must never be committed to source control", correct: true,
      explanation: "Infrastructure-as-code needs manifests; the caveat is keeping real values out of the repo." },
    { text: "Always — kubectl create is deprecated for Secrets", correct: false,
      explanation: "`kubectl create secret` is fully supported and often preferable for keeping values off disk." },
    { text: "When the Secret exceeds four keys, which the CLI cannot handle", correct: false,
      explanation: "Invented limit — `--from-literal` can repeat indefinitely." },
    { text: "When the values are base64-encoded already", correct: false,
      explanation: "Encoding isn't the criterion — workflow (GitOps) is." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "How do you inject a specific Secret key as an environment variable in a Pod?",
  code: null,
  options: [
    { text: "env:\n- name: DB_CONNECTION\n  valueFrom:\n    secretKeyRef:\n      name: app-secrets\n      key: DB_CONNECTION", correct: true,
      explanation: "`secretKeyRef` specifies the Secret name and the key to pull." },
    { text: "env:\n- name: DB_CONNECTION\n  valueFrom:\n    configMapKeyRef:\n      name: app-secrets\n      key: DB_CONNECTION", correct: false,
      explanation: "`configMapKeyRef` reads ConfigMaps — it can't reference a Secret." },
    { text: "env:\n- name: DB_CONNECTION\n  secretRef: app-secrets/DB_CONNECTION", correct: false,
      explanation: "No path-style shorthand exists on env entries." },
    { text: "envFrom:\n- secretKeyRef:\n    name: app-secrets", correct: false,
      explanation: "Bulk import uses `envFrom` + `secretRef` (no key); `secretKeyRef` belongs under `valueFrom`." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "Where are Secret values stored once injected into a running Pod?",
  code: null,
  options: [
    { text: "In memory only — they are not written to disk by default", correct: true,
      explanation: "Env-var secrets live in process memory; even volume-mounted secrets use tmpfs." },
    { text: "In an encrypted file under `/var/run/secrets`", correct: false,
      explanation: "Tricky — service account tokens mount there, but injected env values aren't written to disk." },
    { text: "In the node's Docker layer cache, encrypted with the kubelet key", correct: false,
      explanation: "Image layers never contain injected runtime values." },
    { text: "In etcd on the worker node", correct: false,
      explanation: "etcd runs with the control plane, not on workers — and that's the at-rest store, not the in-Pod location." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "Beyond checking app logs, what should you verify after deploying a Pod that uses Secrets?",
  code: null,
  options: [
    { text: "That RBAC policies restrict who can view the Secret — only authorized service accounts and users", correct: true,
      explanation: "A working app with a world-readable Secret is still a security failure." },
    { text: "That the Secret is replicated to every namespace that may need it", correct: false,
      explanation: "Broad replication *increases* exposure — the opposite of the guidance." },
    { text: "That the Secret's values are visible in `kubectl describe secret`", correct: false,
      explanation: "Values are intentionally masked in describe output." },
    { text: "That etcd compaction has removed older Secret revisions", correct: false,
      explanation: "etcd internals aren't a deployment verification step." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "What is the difference between `kubectl get secrets` and `kubectl describe secret <name>`?",
  code: null,
  options: [
    { text: "`get` lists Secrets (name, type, key count, age) with no values; `describe` shows metadata and key names but masks the sensitive values", correct: true,
      explanation: "Neither command prints secret values — extraction requires explicit output decoding." },
    { text: "`get` masks values; `describe` decodes and displays them", correct: false,
      explanation: "describe also masks values — nothing displays them by default." },
    { text: "They are identical except describe adds timestamps", correct: false,
      explanation: "describe adds full metadata and key names, not just timestamps." },
    { text: "`get` requires cluster-admin; `describe` works for any authenticated user", correct: false,
      explanation: "Both obey the same RBAC rules on the secrets resource." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "How do you confirm a Deployment is correctly wired to a Secret?",
  code: null,
  options: [
    { text: "Run `kubectl describe deployment <name>` and look for `secretKeyRef` entries in the environment section", correct: true,
      explanation: "The env wiring appears in the Deployment description." },
    { text: "Run `kubectl get secret <name> --show-consumers`", correct: false,
      explanation: "`--show-consumers` doesn't exist — Secrets don't track their consumers." },
    { text: "Check the Deployment's `status.secretsBound` condition", correct: false,
      explanation: "Invented status field." },
    { text: "Delete the Secret and watch whether the Deployment goes CrashLoopBackOff", correct: false,
      explanation: "Chaos-testing production wiring is not a verification method." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "Which Azure-native option keeps secrets exclusively in Key Vault, mounted as files in Pod filesystems, with fine-grained audit trails?",
  code: null,
  options: [
    { text: "Azure Key Vault with the Secrets Store CSI Driver", correct: true,
      explanation: "Secrets never become cluster resources — they're mounted directly from the vault, with vault-side auditing." },
    { text: "Azure App Configuration with Key Vault references", correct: false,
      explanation: "Tricky — that option *generates native Kubernetes Secrets* from references; values then exist in the cluster." },
    { text: "Azure Managed HSM with the AKS addon", correct: false,
      explanation: "Managed HSM handles cryptographic keys, and no such AKS mounting addon is part of this scenario." },
    { text: "etcd encryption at rest with customer-managed keys", correct: false,
      explanation: "That protects cluster-stored data — it doesn't keep secrets *out* of the cluster." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "How does the Secrets Store CSI Driver handle secret rotation?",
  code: null,
  options: [
    { text: "It polls Key Vault for changes and updates the mounted secret files automatically — no Pod restart required", correct: true,
      explanation: "Applications re-reading the files pick up rotated values transparently." },
    { text: "It watches Key Vault via Event Grid and restarts affected Pods", correct: false,
      explanation: "The mechanism is polling with in-place file updates, not event-driven restarts." },
    { text: "It re-mounts the volume every 24 hours regardless of changes", correct: false,
      explanation: "Updates follow detected changes, not a fixed daily remount." },
    { text: "It doesn't — rotation requires deleting the SecretProviderClass", correct: false,
      explanation: "Automatic rotation is one of the driver's headline features." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "single",
  question: "How does the App Configuration Kubernetes Provider work with Key Vault references?",
  code: null,
  options: [
    { text: "It reads the references from App Configuration, fetches the actual values from Key Vault, and generates native Kubernetes Secret resources", correct: true,
      explanation: "Applications consume standard Secrets without authenticating to Key Vault or App Configuration themselves." },
    { text: "It injects a Key Vault SDK sidecar into each Pod that resolves references at runtime", correct: false,
      explanation: "No sidecars — resolution happens in the provider, producing normal Secrets." },
    { text: "It rewrites the references into CSI volume mounts on the fly", correct: false,
      explanation: "The CSI driver is the *other* integration path — the provider generates Secret resources." },
    { text: "It grants Pods direct Key Vault access through workload identity annotations", correct: false,
      explanation: "The point is that Pods DON'T need vault access — the provider fetches for them." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 3", source: "flashcard", type: "multi",
  question: "Which of the following are Secret-handling best practices in AKS?",
  code: null,
  options: [
    { text: "Restrict Secret access with RBAC to only the service accounts and users that need it", correct: true,
      explanation: "Least privilege on the secrets resource is the baseline." },
    { text: "Rotate credentials regularly and trigger Deployment rollouts so Pods receive new values", correct: true,
      explanation: "Env-var secrets only refresh on restart — rollouts propagate rotations." },
    { text: "Enable etcd encryption at rest and integrate Key Vault for production", correct: true,
      explanation: "Defense in depth: encrypted cluster store plus dedicated vault with audit trails." },
    { text: "Commit Secret manifests to a private repository — privacy makes it safe", correct: false,
      explanation: "Private repos leak (forks, laptops, CI logs) — never commit literal secret values." },
    { text: "Base64-encode values twice for additional protection", correct: false,
      explanation: "Base64 is encoding, not encryption — doubling it adds zero security." }
  ]
},

/* ================= AKS2 · Unit 4 — Persistent Storage ================= */
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "Why is persistent storage needed in Kubernetes?",
  code: null,
  options: [
    { text: "Container filesystems are ephemeral — data is lost when a Pod restarts or moves; PVs and PVCs provide storage that survives", correct: true,
      explanation: "PersistentVolumes decouple data lifecycle from Pod lifecycle." },
    { text: "Nodes cannot cache container images without a PersistentVolume", correct: false,
      explanation: "Image caching is node-local kubelet behavior, unrelated to PVs." },
    { text: "etcd requires a PVC in every namespace for state storage", correct: false,
      explanation: "etcd is control-plane storage — namespaces don't provision it." },
    { text: "Ephemeral storage is billed per write, making PVs cheaper", correct: false,
      explanation: "Invented billing model." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "What are the two AKS approaches for persistent storage, and when should you choose each?",
  code: null,
  options: [
    { text: "CSI drivers (Azure Disk/Files/Blob via StorageClasses) for general-purpose scenarios; Azure Container Storage (NVMe-oF block storage) for I/O-intensive or rapidly scaling stateful workloads", correct: true,
      explanation: "Container Storage adds faster pod failover and kubectl-native management." },
    { text: "hostPath volumes for production and emptyDir for development", correct: false,
      explanation: "hostPath ties data to one node and is discouraged in production; emptyDir is ephemeral." },
    { text: "Azure NetApp Files for everything under 1 TiB, CSI drivers above", correct: false,
      explanation: "Invented size-based rule — NetApp Files is a specialized option, not the default fork." },
    { text: "In-cluster Ceph for Linux nodes, SMB CSI for Windows nodes", correct: false,
      explanation: "Self-managed Ceph contradicts the managed-service approach taught for AKS." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "multi",
  question: "Which three Azure storage services do CSI drivers support in AKS?",
  code: null,
  options: [
    { text: "Azure Disk — single-node block storage (ReadWriteOnce)", correct: true, explanation: "Block volumes attach to one node at a time." },
    { text: "Azure Files — shared file access across multiple Pods (ReadWriteMany)", correct: true, explanation: "SMB shares mount on several nodes simultaneously." },
    { text: "Azure Blob — large unstructured datasets", correct: true, explanation: "BlobFuse/NFS access to blob containers." },
    { text: "Azure Table Storage — NoSQL key-value volumes", correct: false, explanation: "Table Storage is a database API, not a mountable filesystem." },
    { text: "Azure Queue Storage — message-backed volumes", correct: false, explanation: "Queues transport messages; they can't back a volume." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "What is a PersistentVolumeClaim (PVC)?",
  code: null,
  options: [
    { text: "A request for storage specifying capacity, access mode, and StorageClass — Kubernetes binds it to a matching PersistentVolume", correct: true,
      explanation: "The claim/volume split separates what apps need from how storage is provisioned." },
    { text: "The Azure resource lock protecting a managed disk from deletion", correct: false,
      explanation: "ARM locks are unrelated to Kubernetes storage objects." },
    { text: "A reservation of node-local SSD capacity for a namespace", correct: false,
      explanation: "PVCs target PersistentVolumes, usually network-backed — not node-local quotas." },
    { text: "The mount command executed by the kubelet at Pod start", correct: false,
      explanation: "Mounting is an implementation detail — the PVC is a declarative API object." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "Which default AKS StorageClass provides shared access across multiple Pods (ReadWriteMany) on standard storage?",
  code: null,
  options: [
    { text: "azurefile-csi", correct: true,
      explanation: "Azure Files mounts as SMB across nodes — RWX on standard HDD/SSD; `azurefile-csi-premium` is the SSD variant." },
    { text: "managed-csi", correct: false,
      explanation: "The default class is Azure Disk — single node, ReadWriteOnce." },
    { text: "managed-csi-premium", correct: false,
      explanation: "Premium SSD, but still disk-based and ReadWriteOnce." },
    { text: "azureblob-csi-shared", correct: false,
      explanation: "Invented class name — blob support exists but not under this default name." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "Why do Azure Disk StorageClasses use ReadWriteOnce while Azure Files classes use ReadWriteMany?",
  code: null,
  options: [
    { text: "A disk attaches to a single node — only Pods on that node access it; Azure Files mounts as an SMB share across multiple nodes simultaneously", correct: true,
      explanation: "The access mode reflects the underlying attachment model." },
    { text: "Disks use ext4 which forbids concurrent mounts; Files uses NTFS which allows them", correct: false,
      explanation: "Filesystem choice isn't the constraint — block device attachment is." },
    { text: "It's a billing distinction: RWX volumes cost more", correct: false,
      explanation: "Access modes describe capability, not pricing tiers." },
    { text: "Azure Disks are zonal while Azure Files is always geo-replicated", correct: false,
      explanation: "Replication topology doesn't determine access modes." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "When should you choose disk-based vs file-based storage in AKS?",
  code: null,
  options: [
    { text: "Disk-based (`managed-csi`) for single-Pod stateful apps like databases; file-based (`azurefile-csi`) when multiple Pods need concurrent access to shared data", correct: true,
      explanation: "Databases want dedicated block storage; shared config/logs/content want RWX file shares." },
    { text: "File-based for databases (better locking); disk-based for shared logs", correct: false,
      explanation: "Inverted — databases perform best on dedicated block devices." },
    { text: "Disk-based on Linux node pools, file-based on Windows node pools", correct: false,
      explanation: "Both work on both OS types — the criterion is the access pattern." },
    { text: "Always premium file storage — it covers both cases", correct: false,
      explanation: "Premium Files costs more and still isn't ideal for single-writer database workloads." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "What does this PVC declare?",
  code: "apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: data-pvc\nspec:\n  accessModes:\n  - ReadWriteOnce\n  resources:\n    requests:\n      storage: 10Gi\n  storageClassName: default",
  options: [
    { text: "A 10 GiB volume with single-node access using the default StorageClass (Azure Disk)", correct: true,
      explanation: "ReadWriteOnce + default class = a dynamically provisioned managed disk." },
    { text: "A 10 GiB Azure Files share accessible from all nodes", correct: false,
      explanation: "RWX file shares would use `azurefile-csi` and ReadWriteMany." },
    { text: "A pre-existing disk named `data-pvc` imported into the cluster", correct: false,
      explanation: "This claim triggers dynamic provisioning — nothing pre-existing is referenced." },
    { text: "10 GiB of node-local scratch space reserved on one node", correct: false,
      explanation: "StorageClass-backed claims provision network storage, not node-local scratch." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you mount a PVC into a Deployment?",
  code: null,
  options: [
    { text: "Add a `volumes` entry referencing the PVC by `claimName`, then a `volumeMounts` entry in the container spec with the desired `mountPath`", correct: true,
      explanation: "Volume declaration at Pod level + mount at container level — the two halves of every mount." },
    { text: "Set `spec.storage.claim: data-pvc` on the Deployment", correct: false,
      explanation: "Invented field — storage wiring goes through volumes/volumeMounts." },
    { text: "Annotate the Deployment with `pvc.kubernetes.io/attach: data-pvc`", correct: false,
      explanation: "No such annotation exists." },
    { text: "Reference the PVC in `envFrom` so the path is injected automatically", correct: false,
      explanation: "envFrom handles configuration, not storage." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "What must you verify before deploying a container that uses a PVC mount?",
  code: null,
  options: [
    { text: "That the container has correct file ownership and permissions to read/write the mountPath", correct: true,
      explanation: "Runtime access errors on mounted volumes are very often permission-related." },
    { text: "That the PVC and the Deployment share the same labels", correct: false,
      explanation: "PVC binding uses `claimName`, not label selectors." },
    { text: "That the node pool has local SSDs of at least the claim size", correct: false,
      explanation: "Claims provision network storage — node-local capacity is irrelevant." },
    { text: "That the image declares a VOLUME instruction for the path", correct: false,
      explanation: "Dockerfile VOLUME declarations are not required for Kubernetes mounts." }
  ]
},
{
  group: "aks", module: "AKS2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you test that data actually persists across Pod restarts?",
  code: null,
  options: [
    { text: "Write a file to the mountPath in a running Pod, delete the Pod, then check the file still exists in the replacement Pod", correct: true,
      explanation: "Deleting the Pod forces rescheduling — surviving data proves the volume works." },
    { text: "Run `kubectl describe pvc` and confirm the status shows Persistent", correct: false,
      explanation: "The bound status (`Bound`) proves provisioning, not end-to-end data survival." },
    { text: "Restart the node and compare disk checksums in the Azure portal", correct: false,
      explanation: "Overkill and imprecise — the Pod-deletion test is the standard check." },
    { text: "Scale the Deployment to zero and back, then check the Pod events", correct: false,
      explanation: "Events don't show data contents — you must actually verify the file." }
  ]
},

/* ================= AKS2 · Quiz (module assessment) ================= */
{
  group: "aks", module: "AKS2 · Quiz", source: "quiz", type: "single",
  question: "You need to store a database connection string for your application running on AKS. The connection string contains a password and shouldn't be visible in your source code repository. Which Kubernetes resource should you use?",
  code: null,
  options: [
    { text: "Secret, because it stores sensitive values and keeps credentials out of source control", correct: true,
      explanation: "Secrets are the dedicated resource for credentials — combine with RBAC and Key Vault for production." },
    { text: "ConfigMap, because it stores configuration data", correct: false,
      explanation: "ConfigMaps are for NON-sensitive data — a password-bearing string doesn't belong there." },
    { text: "PersistentVolumeClaim, because it provides storage for application data", correct: false,
      explanation: "PVCs provision disk space — they have nothing to do with configuration values." },
    { text: "An immutable ConfigMap, since immutability protects the password", correct: false,
      explanation: "Tricky — immutability prevents *changes*, not *reads*; the data remains non-secret." }
  ]
},
{
  group: "aks", module: "AKS2 · Quiz", source: "quiz", type: "single",
  question: "Your AI application reads feature flags and service endpoints from environment variables. You want to update these settings without rebuilding your container image. How should you inject these nonsensitive values into your Pods?",
  code: null,
  options: [
    { text: "Create a ConfigMap with the settings and reference the keys using `configMapKeyRef` in the Deployment", correct: true,
      explanation: "ConfigMaps decouple configuration from the image — update the map and restart Pods, no rebuild." },
    { text: "Store the values in a Secret and mount it as a volume", correct: false,
      explanation: "Workable but wrong tool — Secrets are for sensitive data, and the app expects env vars, not files." },
    { text: "Hardcode the values in the Deployment manifest and update the manifest when settings change", correct: false,
      explanation: "Plain `value:` entries work but couple config to the manifest — the module teaches ConfigMaps for this." },
    { text: "Pass the values as image build args in the CI pipeline", correct: false,
      explanation: "Build args bake values into the image — exactly the rebuild dependency to avoid." }
  ]
},
{
  group: "aks", module: "AKS2 · Quiz", source: "quiz", type: "single",
  question: "You create a PersistentVolumeClaim in your AKS cluster. What happens when you apply the PVC manifest?",
  code: null,
  options: [
    { text: "AKS uses the specified StorageClass to automatically provision Azure storage that backs the PVC", correct: true,
      explanation: "Dynamic provisioning creates the disk/share on demand and binds the claim." },
    { text: "You must manually create an Azure Disk in the Azure portal before the PVC can bind", correct: false,
      explanation: "Manual pre-provisioning is the static pattern — AKS StorageClasses provision dynamically." },
    { text: "The PVC remains unbound until you create a matching PersistentVolume manifest", correct: false,
      explanation: "Tricky — true only without a StorageClass; AKS default classes handle PV creation for you." },
    { text: "The claim is queued until a cluster administrator approves it", correct: false,
      explanation: "No approval workflow exists for PVCs." }
  ]
},
{
  group: "aks", module: "AKS2 · Quiz", source: "quiz", type: "single",
  question: "Your application needs to access API keys stored in a Kubernetes Secret. You want to make the keys available as environment variables in the container. Which field should you use in the Deployment manifest?",
  code: null,
  options: [
    { text: "`valueFrom` with `secretKeyRef`", correct: true,
      explanation: "The per-key Secret reference for env vars: Secret `name` + `key`." },
    { text: "Volumes with secret type", correct: false,
      explanation: "That mounts keys as *files* — the requirement is environment variables." },
    { text: "`configMapKeyRef` pointing to the Secret name", correct: false,
      explanation: "configMapKeyRef only resolves ConfigMaps — it can't read Secrets." },
    { text: "`envFrom` with `configMapRef`", correct: false,
      explanation: "Wrong resource type — bulk-importing a Secret would use `envFrom` + `secretRef`." }
  ]
},
{
  group: "aks", module: "AKS2 · Quiz", source: "quiz", type: "single",
  question: "You need to decide between mounting a ConfigMap as environment variables or as files. Your application reads a JSON configuration file at startup. Which approach should you choose?",
  code: null,
  options: [
    { text: "Mount the ConfigMap as files using a volume so the JSON file appears on disk where the application expects it", correct: true,
      explanation: "File-expecting apps get files — each ConfigMap key becomes a file in the mount directory." },
    { text: "Mount the ConfigMap as environment variables because all applications can read environment variables", correct: false,
      explanation: "The app reads a *file* at startup — stuffing JSON into an env var means changing the app." },
    { text: "Store the JSON content in a Secret and use `secretKeyRef` to inject it as an environment variable", correct: false,
      explanation: "Twice wrong: non-sensitive config doesn't belong in a Secret, and the app still wants a file." },
    { text: "Use a subPath mount so the JSON file auto-updates when the ConfigMap changes", correct: false,
      explanation: "Tricky inversion — subPath mounts are precisely the ones that DON'T auto-update." }
  ]
}
);

