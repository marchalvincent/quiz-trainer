/* AI-200 Quiz Trainer — data: Azure Kubernetes Service (AKS) — Deploy Apps
   Sources: flashcards AKS Units 1-4 + Questions/AKS Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= AKS · Unit 1 — Introduction ================= */
{
  group: "aks", module: "AKS · Unit 1", source: "flashcard", type: "single",
  question: "What is Azure Kubernetes Service (AKS)?",
  code: null,
  options: [
    { text: "A managed Kubernetes cluster on Azure infrastructure — you deploy containerized apps without managing the control plane", correct: true,
      explanation: "Azure operates the control plane; you focus on workloads and manifests." },
    { text: "A managed control plane that requires you to bring and operate your own worker VMs", correct: false,
      explanation: "Worker nodes are provisioned and managed through AKS node pools — you don't bring raw VMs." },
    { text: "Azure's serverless container service that runs single containers without any cluster", correct: false,
      explanation: "That's closer to Azure Container Instances — AKS is a full Kubernetes cluster." },
    { text: "A Kubernetes distribution you install on Azure VMs via the AKS installer", correct: false,
      explanation: "AKS is a managed service, not a self-installed distribution." }
  ]
},
{
  group: "aks", module: "AKS · Unit 1", source: "flashcard", type: "single",
  question: "What problem does AKS solve compared to self-managed Kubernetes?",
  code: null,
  options: [
    { text: "You define simple YAML manifests and deploy to a fully managed cluster — automatic scaling, pod crash recovery, and external access via load balancer", correct: true,
      explanation: "Without AKS, you'd operate the Kubernetes infrastructure yourself." },
    { text: "It removes the need to write YAML manifests by generating them from the portal", correct: false,
      explanation: "Manifests remain the core interface — AKS removes infrastructure management, not YAML." },
    { text: "It replaces kubectl with the Azure CLI for all cluster operations", correct: false,
      explanation: "kubectl remains the standard tool; az manages the cluster resource itself." },
    { text: "It eliminates pod crashes by running containers in isolated VMs", correct: false,
      explanation: "Crashes still happen — Deployments restart pods; AKS doesn't change container runtime semantics." }
  ]
},
{
  group: "aks", module: "AKS · Unit 1", source: "flashcard", type: "single",
  question: "What is a Pod in Kubernetes?",
  code: null,
  options: [
    { text: "The smallest deployable unit — it wraps your containerized application and is typically managed by a Deployment rather than run directly", correct: true,
      explanation: "Pods host your container(s); Deployments create and supervise them." },
    { text: "A group of nodes sharing the same physical host", correct: false,
      explanation: "Nodes are the machines; Pods are workload units scheduled onto them." },
    { text: "The Kubernetes packaging format for container images", correct: false,
      explanation: "Images stay OCI/Docker format — Pods are runtime objects, not packages." },
    { text: "A network namespace shared by all containers on a node", correct: false,
      explanation: "Tricky — containers *within one Pod* share a network namespace, but a Pod isn't the node-wide namespace." }
  ]
},
{
  group: "aks", module: "AKS · Unit 1", source: "flashcard", type: "single",
  question: "What is a Deployment in Kubernetes?",
  code: null,
  options: [
    { text: "A declared desired state specifying how many replicas run, which image, resources and env vars — crashed Pods are automatically restarted", correct: true,
      explanation: "Deployments are the standard controller for stateless applications." },
    { text: "A one-shot operation that pushes an image onto every node in the cluster", correct: false,
      explanation: "Images are pulled on demand per node — Deployments declare state, they don't push images." },
    { text: "The rollout history record kept by the cluster after each `kubectl apply`", correct: false,
      explanation: "Rollout history is a *feature* of Deployments, not their definition." },
    { text: "A namespace-level quota defining how many Pods a team may run", correct: false,
      explanation: "That's a ResourceQuota — a different object entirely." }
  ]
},
{
  group: "aks", module: "AKS · Unit 1", source: "flashcard", type: "single",
  question: "What is a Service in Kubernetes?",
  code: null,
  options: [
    { text: "A stable, persistent endpoint for accessing Pods, routing traffic via label selectors", correct: true,
      explanation: "The type (ClusterIP, NodePort, LoadBalancer) determines the access scope." },
    { text: "A long-running background container performing cluster maintenance", correct: false,
      explanation: "That would be a DaemonSet workload — Services are networking objects." },
    { text: "The systemd unit that runs the kubelet on each node", correct: false,
      explanation: "OS-level services are unrelated to Kubernetes Service objects." },
    { text: "A managed Azure resource exposing the cluster API server", correct: false,
      explanation: "The API server endpoint is part of the managed control plane, not a Service object you create." }
  ]
},
{
  group: "aks", module: "AKS · Unit 1", source: "flashcard", type: "single",
  question: "What is kubectl?",
  code: null,
  options: [
    { text: "The command-line tool for interacting with Kubernetes — applying manifests, checking pod status, viewing logs, troubleshooting", correct: true,
      explanation: "kubectl talks to the cluster API server and is the daily driver for AKS workloads." },
    { text: "The node agent that starts and stops containers on each machine", correct: false,
      explanation: "That's the kubelet — similar name, different role." },
    { text: "Azure's CLI extension for creating AKS clusters", correct: false,
      explanation: "Cluster lifecycle uses `az aks`; kubectl operates *inside* the cluster." },
    { text: "The YAML linter bundled with Kubernetes distributions", correct: false,
      explanation: "kubectl validates manifests incidentally, but it's the full cluster CLI, not a linter." }
  ]
},
{
  group: "aks", module: "AKS · Unit 1", source: "flashcard", type: "multi",
  question: "What are the four core concepts needed to deploy and expose applications on AKS?",
  code: null,
  options: [
    { text: "Pods", correct: true, explanation: "The smallest deployable unit wrapping your containers." },
    { text: "Deployments", correct: true, explanation: "Declare replicas and keep them running." },
    { text: "Services", correct: true, explanation: "Provide stable endpoints and route traffic to Pods." },
    { text: "kubectl", correct: true, explanation: "The CLI to apply manifests and verify state." },
    { text: "Helm charts", correct: false, explanation: "Helm is a packaging layer on top — useful, but not one of the four core concepts of this module." }
  ]
},

/* ================= AKS · Unit 2 — Creating Deployment Manifests ================= */
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What is a Kubernetes Deployment manifest?",
  code: null,
  options: [
    { text: "A YAML file describing the desired state — image, replica count, resources, env vars — which Kubernetes then makes reality", correct: true,
      explanation: "Declarative configuration: you describe *what*, the cluster works out *how*." },
    { text: "A shell script of kubectl commands executed in order by the cluster", correct: false,
      explanation: "Manifests are declarative YAML, not imperative scripts." },
    { text: "The JSON audit record produced after a successful deployment", correct: false,
      explanation: "Manifests are the *input* to a deployment, not its output." },
    { text: "A Dockerfile section that declares Kubernetes-specific metadata", correct: false,
      explanation: "Dockerfiles build images; manifests deploy them — separate artifacts." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "multi",
  question: "Which of the following are top-level or key sections of a Deployment manifest?",
  code: null,
  options: [
    { text: "`apiVersion: apps/v1` and `kind: Deployment`", correct: true, explanation: "They identify the resource type." },
    { text: "`spec.replicas` — the number of Pods", correct: true, explanation: "Declares how many copies to maintain." },
    { text: "`spec.template` — the Pod template with labels and containers", correct: true, explanation: "Defines what each replica looks like." },
    { text: "`spec.ingress` — the routing rules for external traffic", correct: false, explanation: "Ingress is a separate resource kind, never a Deployment field." },
    { text: "`spec.registryCredentials` — the ACR password used to pull", correct: false, explanation: "Invented field — pull auth uses imagePullSecrets or AKS-ACR integration, not this key." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "Why must the label in `spec.selector.matchLabels` match the label in `spec.template.metadata.labels`?",
  code: null,
  options: [
    { text: "The Deployment controller uses the selector to identify and manage its Pods — a mismatch means it can't track or restart them", correct: true,
      explanation: "Selector and template labels are the glue between the Deployment and its Pods." },
    { text: "Kubernetes uses the match to bind the Deployment to the correct namespace", correct: false,
      explanation: "Namespaces come from `metadata.namespace`, not from label matching." },
    { text: "It lets the scheduler place Pods on nodes carrying the same label", correct: false,
      explanation: "Node placement uses nodeSelector/affinity — a different mechanism." },
    { text: "The label pair encrypts communication between the controller and its Pods", correct: false,
      explanation: "Labels are plain metadata — nothing cryptographic about them." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What does this manifest tell Kubernetes?",
  code: "spec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: inference-api\n  template:\n    metadata:\n      labels:\n        app: inference-api\n    spec:\n      containers:\n      - name: api\n        image: myregistry.azurecr.io/inference-api:v1.0",
  options: [
    { text: "Maintain 2 running Pods of the `inference-api:v1.0` image, managed via the label `app: inference-api`", correct: true,
      explanation: "Replicas + selector + template = desired state the controller continuously enforces." },
    { text: "Run the image once on each of 2 dedicated nodes labelled `app: inference-api`", correct: false,
      explanation: "Replicas count Pods, not nodes — both Pods could land on the same node." },
    { text: "Create 2 containers inside a single Pod for redundancy", correct: false,
      explanation: "`replicas: 2` means two Pods; multiple containers per Pod would be listed under `containers`." },
    { text: "Scale between 1 and 2 Pods depending on load", correct: false,
      explanation: "Autoscaling requires an HPA — a bare Deployment keeps a fixed count." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What is the format of a container image path in an AKS Deployment manifest?",
  code: null,
  options: [
    { text: "registryname.azurecr.io/imagename:tag", correct: true,
      explanation: "Registry hostname, image name, then version tag — e.g. `myregistry.azurecr.io/inference-api:v1.0`." },
    { text: "azurecr.io/registryname/imagename:tag", correct: false,
      explanation: "The registry name is a subdomain, not a path segment." },
    { text: "registryname.azurecr.io/imagename/tag", correct: false,
      explanation: "The tag is separated by a colon, not a slash." },
    { text: "acr://registryname/imagename@tag", correct: false,
      explanation: "No custom scheme exists, and `@` introduces digests, not tags." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "multi",
  question: "What three conditions must be true for a container image to work in a Deployment?",
  code: null,
  options: [
    { text: "It is already built and pushed to the registry", correct: true, explanation: "The cluster pulls images — it never builds them." },
    { text: "It is accessible from the AKS cluster", correct: true, explanation: "Network reachability and pull credentials must be in place." },
    { text: "It includes the application code and all dependencies", correct: true, explanation: "The image must be self-contained to run." },
    { text: "It is signed with Docker Content Trust", correct: false, explanation: "Signing is optional supply-chain hardening, not a prerequisite to run." },
    { text: "It is smaller than the 2 GiB kubelet image cap", correct: false, explanation: "Invented cap — large images pull slowly, but no such limit blocks deployments." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What does the `replicas` field control, and why does it matter for availability?",
  code: null,
  options: [
    { text: "The number of simultaneous Pod copies — with 2+, remaining Pods keep serving while a crashed one restarts", correct: true,
      explanation: "A single replica means downtime during every crash-restart cycle." },
    { text: "The number of container restarts allowed before the Pod is marked failed", correct: false,
      explanation: "Restart behavior is governed by the restart policy and backoff, not `replicas`." },
    { text: "The number of nodes reserved for the application", correct: false,
      explanation: "Replicas are Pods, and several can share a node." },
    { text: "The number of image versions kept for rollback", correct: false,
      explanation: "Rollback history is `revisionHistoryLimit`, a different field." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What is the recommended replica count for a production AI inference API serving external users?",
  code: null,
  options: [
    { text: "3 replicas", correct: true,
      explanation: "3 is the production recommendation; 2 gives basic resilience for dev, 4+ only when traffic requires it." },
    { text: "1 replica with aggressive liveness probes", correct: false,
      explanation: "One replica means downtime on every crash, however fast the probes." },
    { text: "2 replicas", correct: false,
      explanation: "2 is the dev / non-critical baseline — production guidance says 3." },
    { text: "6+ replicas by default for any production API", correct: false,
      explanation: "Over-provisioning wastes resources — each replica costs CPU/memory." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What is the difference between resource `requests` and `limits` in Kubernetes?",
  code: null,
  options: [
    { text: "Requests = minimum used by the scheduler for placement; limits = maximum consumable, with memory overage causing OOMKill", correct: true,
      explanation: "A Pod stays Pending when no node can satisfy its requests; exceeding the memory limit terminates the container." },
    { text: "Requests = maximum allowed; limits = minimum guaranteed", correct: false,
      explanation: "Inverted — requests are the floor for scheduling, limits are the ceiling." },
    { text: "Requests apply to CPU only, limits to memory only", correct: false,
      explanation: "Both requests and limits exist for both CPU and memory." },
    { text: "Requests are billed, limits are free capacity", correct: false,
      explanation: "AKS bills nodes, not pod-level requests or limits." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What happens if a Pod's memory request is set too low for its real usage?",
  code: null,
  options: [
    { text: "The Pod risks an OOMKill when it needs more memory than allocated", correct: true,
      explanation: "Under-sizing leads to termination and restart; over-sizing wastes cluster resources and cost." },
    { text: "The scheduler refuses to place the Pod until the request is raised", correct: false,
      explanation: "Inverted — LOW requests schedule easily; it's at runtime that the shortage bites." },
    { text: "Kubernetes automatically raises the request based on observed usage", correct: false,
      explanation: "No automatic adjustment happens without a VPA — defaults stay as declared." },
    { text: "The node swaps the excess memory to disk, slowing the app", correct: false,
      explanation: "Kubernetes nodes typically run without swap — overage means OOMKill, not swapping." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What is a practical guideline for sizing memory requests for an AI inference Pod?",
  code: null,
  options: [
    { text: "Start with the model's documented memory requirement plus ~20% overhead, then refine from observed usage", correct: true,
      explanation: "The model footprint dominates; the margin absorbs runtime overhead." },
    { text: "Set requests equal to the node's total memory divided by the number of Pods", correct: false,
      explanation: "That couples sizing to cluster topology instead of actual workload needs." },
    { text: "Start with 512 Mi for any model and double on each OOMKill", correct: false,
      explanation: "Crash-driven sizing causes production incidents — start from the model's documented needs." },
    { text: "Leave requests unset so the Pod can use whatever is free", correct: false,
      explanation: "Unset requests make scheduling blind and the Pod first in line for eviction." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "What does `1000m` CPU mean in a Kubernetes resource spec?",
  code: null,
  options: [
    { text: "1 CPU core — CPU is measured in millicores, so 500m = 0.5 core", correct: true,
      explanation: "`m` = millicores; 1000 of them make one core." },
    { text: "1000 MHz of guaranteed clock speed", correct: false,
      explanation: "Kubernetes abstracts cores, not clock frequencies." },
    { text: "1000 minutes of CPU time per billing cycle", correct: false,
      explanation: "No time-quota semantics exist in resource specs." },
    { text: "1 GiB of memory reserved alongside the CPU", correct: false,
      explanation: "Memory is declared separately in Mi/Gi units." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "How do you pass non-sensitive configuration to a container in a Deployment manifest?",
  code: null,
  options: [
    { text: "Using `env` with a plain `value`, e.g. `- name: MODEL_NAME` / `value: \"gpt-4\"`", correct: true,
      explanation: "Plain env values are appropriate for non-sensitive settings." },
    { text: "Using `env` with `valueFrom.secretKeyRef`", correct: false,
      explanation: "That's the pattern for *sensitive* data referencing a Secret." },
    { text: "Using `spec.parameters` at the Deployment level", correct: false,
      explanation: "Invented field — configuration flows through env, ConfigMaps, or Secrets." },
    { text: "Appending `--env MODEL_NAME=gpt-4` to the image path", correct: false,
      explanation: "Docker-CLI syntax doesn't belong in manifests." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "How do you reference a Kubernetes Secret as an environment variable?",
  code: null,
  options: [
    { text: "env:\n- name: API_KEY\n  valueFrom:\n    secretKeyRef:\n      name: api-secrets\n      key: api-key", correct: true,
      explanation: "`secretKeyRef` names the Secret object and the key within it." },
    { text: "env:\n- name: API_KEY\n  valueFrom:\n    secretRef:\n      secret: api-secrets/api-key", correct: false,
      explanation: "`secretRef` (without Key) belongs to `envFrom` for bulk import — per-key references use `secretKeyRef` with separate name/key fields." },
    { text: "env:\n- name: API_KEY\n  secret: api-secrets.api-key", correct: false,
      explanation: "No shorthand `secret:` field exists on env entries." },
    { text: "envFrom:\n- secretKeyRef:\n    name: api-secrets\n    key: api-key", correct: false,
      explanation: "Tricky mix — `envFrom` imports whole Secrets via `secretRef` and takes no `key`." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "How do you create a Kubernetes Secret from a literal value using kubectl?",
  code: null,
  options: [
    { text: "kubectl create secret generic api-secrets --from-literal=api-key=your-secret-key", correct: true,
      explanation: "`generic` is the type for opaque key-value secrets; `--from-literal` supplies the pair inline." },
    { text: "kubectl create secret opaque api-secrets --literal api-key=your-secret-key", correct: false,
      explanation: "Tricky — the *stored* type is Opaque, but the kubectl subcommand is `generic`, and the flag is `--from-literal=`." },
    { text: "kubectl apply secret api-secrets --set api-key=your-secret-key", correct: false,
      explanation: "`kubectl apply` takes manifests with `-f`; it has no secret/--set form." },
    { text: "kubectl create secret generic api-secrets --value api-key:your-secret-key", correct: false,
      explanation: "`--value` doesn't exist on this command." }
  ]
},
{
  group: "aks", module: "AKS · Unit 2", source: "flashcard", type: "single",
  question: "Why should you never hardcode secrets directly in a Deployment manifest?",
  code: null,
  options: [
    { text: "Manifests are typically stored in source control — hardcoded secrets would be exposed in version history", correct: true,
      explanation: "Secret objects keep sensitive data out of the codebase." },
    { text: "The API server rejects manifests containing strings that look like credentials", correct: false,
      explanation: "No such validation exists — the cluster would happily accept them, which is the danger." },
    { text: "Env values in manifests are size-limited to 253 characters, truncating keys", correct: false,
      explanation: "Invented limit — length isn't the issue, exposure is." },
    { text: "Hardcoded values prevent the Deployment from being scaled beyond one replica", correct: false,
      explanation: "Scaling is unaffected by env contents." }
  ]
},

/* ================= AKS · Unit 3 — Expose Applications ================= */
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "Why is a Kubernetes Service needed to access Pods?",
  code: null,
  options: [
    { text: "Pod IPs change on every restart — a Service provides a stable IP/DNS name and routes to the right Pods via label selectors", correct: true,
      explanation: "Clients target the Service; Kubernetes keeps the endpoint list current as Pods come and go." },
    { text: "Pods have no network stack of their own — the Service provides it", correct: false,
      explanation: "Every Pod gets its own IP; the problem is stability, not existence." },
    { text: "The container runtime blocks direct connections for security reasons", correct: false,
      explanation: "Pod-to-Pod traffic is allowed by default — Services solve discovery, not firewalling." },
    { text: "Azure requires all cluster traffic to flow through a Load Balancer resource", correct: false,
      explanation: "Only LoadBalancer-type Services create Azure LBs; internal traffic never leaves the cluster." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "multi",
  question: "Which of the following are actual Kubernetes Service types?",
  code: null,
  options: [
    { text: "ClusterIP", correct: true, explanation: "Internal-only access — the default type." },
    { text: "NodePort", correct: true, explanation: "External access via `node-ip:nodeport`, handy for dev/testing." },
    { text: "LoadBalancer", correct: true, explanation: "Public access through an Azure Load Balancer with public IP." },
    { text: "ExternalName", correct: true, explanation: "Maps the service to an external DNS name for out-of-cluster dependencies." },
    { text: "IngressIP", correct: false, explanation: "Invented — Ingress is a separate resource kind, not a Service type." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "Which Service type should you use for a production AI inference API accessible from the internet?",
  code: null,
  options: [
    { text: "LoadBalancer", correct: true,
      explanation: "It provisions an Azure Load Balancer with a public IP routing to the Service and its Pods." },
    { text: "NodePort", correct: false,
      explanation: "Workable for dev/testing, but exposes high ports on node IPs without a managed LB — not production-grade." },
    { text: "ClusterIP", correct: false,
      explanation: "Internal only — unreachable from the internet." },
    { text: "ExternalName", correct: false,
      explanation: "It points cluster workloads *outward* to an external DNS name — the opposite direction." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "Which Service type is appropriate for a vector search service accessed only by other Pods in the cluster?",
  code: null,
  options: [
    { text: "ClusterIP — the default, exposing the service on an internal cluster IP only", correct: true,
      explanation: "Internal backends should not be reachable from outside." },
    { text: "LoadBalancer with a restrictive NSG", correct: false,
      explanation: "Creating a public IP and then firewalling it is wasteful and riskier than staying internal." },
    { text: "NodePort bound to 127.0.0.1", correct: false,
      explanation: "NodePort binds node interfaces — loopback-only binding isn't how it works." },
    { text: "Headless Service with `clusterIP: None`", correct: false,
      explanation: "Tricky — headless services exist (for direct Pod DNS), but the standard answer for internal access is plain ClusterIP." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "What does this Service manifest do?",
  code: "apiVersion: v1\nkind: Service\nmetadata:\n  name: inference-api-service\nspec:\n  type: LoadBalancer\n  selector:\n    app: inference-api\n  ports:\n  - protocol: TCP\n    port: 80\n    targetPort: 8080",
  options: [
    { text: "Creates an Azure Load Balancer exposing port 80 publicly, routing to port 8080 of all Pods labelled `app: inference-api`", correct: true,
      explanation: "`port` is what clients hit; `targetPort` is where the app listens inside the container." },
    { text: "Exposes port 8080 publicly and forwards to port 80 in the containers", correct: false,
      explanation: "Inverted — clients connect to `port` (80); `targetPort` (8080) is the container side." },
    { text: "Creates an internal service reachable at `inference-api-service:8080` only", correct: false,
      explanation: "`type: LoadBalancer` makes it public — internal-only would be ClusterIP." },
    { text: "Renames the Deployment `inference-api` to `inference-api-service`", correct: false,
      explanation: "Services never modify Deployments — they route to Pods by label." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "What is the difference between `port` and `targetPort` in a Service manifest?",
  code: null,
  options: [
    { text: "`port` is what clients connect to on the Service; `targetPort` is the port the app listens on inside the container", correct: true,
      explanation: "The Service forwards `port` → `targetPort` on each matching Pod." },
    { text: "`port` is the container port; `targetPort` is the public port", correct: false,
      explanation: "Inverted — remember: target = where traffic ends up, inside the container." },
    { text: "`port` is TCP, `targetPort` is the UDP equivalent", correct: false,
      explanation: "Protocol is a separate field; both ports belong to one forwarding rule." },
    { text: "`port` applies to ClusterIP services, `targetPort` to LoadBalancer only", correct: false,
      explanation: "Every Service type uses both fields." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "What is the full DNS name to reach a ClusterIP service from within the cluster?",
  code: null,
  options: [
    { text: "http://servicename.namespace.svc.cluster.local:port", correct: true,
      explanation: "e.g. `http://inference-api-service.default.svc.cluster.local:8080` — short forms also work within the same namespace." },
    { text: "http://servicename.cluster.svc.namespace.local:port", correct: false,
      explanation: "Segment order matters: service, namespace, `svc`, `cluster.local`." },
    { text: "http://namespace.servicename.svc.cluster.local:port", correct: false,
      explanation: "The service name comes first, then the namespace." },
    { text: "http://servicename.aks.azure.internal:port", correct: false,
      explanation: "Invented suffix — cluster DNS uses `cluster.local`, not an Azure domain." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "How do you get the public IP of a LoadBalancer Service?",
  code: null,
  options: [
    { text: "kubectl get svc inference-api-service — read the EXTERNAL-IP column", correct: true,
      explanation: "The EXTERNAL-IP column shows the public IP Azure assigned to the load balancer." },
    { text: "kubectl describe deployment inference-api — read the PublicIP field", correct: false,
      explanation: "Deployments know nothing about networking — IPs live on Services." },
    { text: "az aks show --query loadBalancerIp", correct: false,
      explanation: "The cluster resource doesn't expose per-service IPs — query the Service via kubectl." },
    { text: "kubectl get endpoints inference-api-service", correct: false,
      explanation: "Tricky — endpoints list *Pod* IPs behind the service, not the public IP." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "In `kubectl get svc` output, what is the difference between CLUSTER-IP and EXTERNAL-IP?",
  code: null,
  options: [
    { text: "CLUSTER-IP is internal, only reachable within the cluster; EXTERNAL-IP is the public (LoadBalancer) or node (NodePort) address for outside access", correct: true,
      explanation: "Every Service gets a cluster IP; only externally-exposed types populate EXTERNAL-IP." },
    { text: "CLUSTER-IP is IPv4 and EXTERNAL-IP is the IPv6 equivalent", correct: false,
      explanation: "The distinction is scope (internal/external), not IP family." },
    { text: "CLUSTER-IP is the node hosting the Service; EXTERNAL-IP is the Azure Load Balancer's backend", correct: false,
      explanation: "Services aren't hosted on a single node — the cluster IP is virtual." },
    { text: "They're identical unless the Service uses a static IP", correct: false,
      explanation: "They always differ — one is private and virtual, the other public." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "How does a Service know which Pods to route traffic to?",
  code: null,
  options: [
    { text: "Via label selectors — `spec.selector` matches Pods whose labels contain the same key-value pairs, with endpoints updated continuously", correct: true,
      explanation: "Kubernetes maintains the endpoint list as matching Pods start and stop." },
    { text: "Via the Deployment name declared in `spec.deploymentRef`", correct: false,
      explanation: "Invented field — Services bind to Pods by labels, never to Deployments directly." },
    { text: "Via the container image name shared by Service and Pods", correct: false,
      explanation: "Images are irrelevant to routing." },
    { text: "Via the namespace: all Pods in the Service's namespace receive traffic", correct: false,
      explanation: "Namespace scoping alone would route to every Pod indiscriminately — selectors do the filtering." }
  ]
},
{
  group: "aks", module: "AKS · Unit 3", source: "flashcard", type: "single",
  question: "What happens if the Service selector doesn't match any Pod labels?",
  code: null,
  options: [
    { text: "The Service has no endpoints — traffic arrives but has nowhere to go", correct: true,
      explanation: "A classic misconfiguration to check when a service is unreachable: `kubectl describe svc` shows `Endpoints: <none>`." },
    { text: "Kubernetes rejects the Service manifest at apply time", correct: false,
      explanation: "The API server can't know your future Pods — the Service is created and waits, empty." },
    { text: "The Service falls back to routing to all Pods in the namespace", correct: false,
      explanation: "No fallback exists — no match means no traffic." },
    { text: "The Service auto-creates a Pod from the last known template", correct: false,
      explanation: "Services never create Pods — that's the Deployment's job." }
  ]
},

/* ================= AKS · Unit 4 — Deploy and Verify ================= */
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "What does `kubectl apply -f` do?",
  code: null,
  options: [
    { text: "Reads YAML manifests and tells the cluster to create or update the described resources — returning immediately, as deployment is asynchronous", correct: true,
      explanation: "The cluster then pulls images, schedules Pods, and wires networking in the background." },
    { text: "Validates manifests locally and uploads them to a staging area for review", correct: false,
      explanation: "There is no staging area — apply submits directly to the API server." },
    { text: "Creates resources only, failing with a conflict if they already exist", correct: false,
      explanation: "Tricky — that's `kubectl create`; apply is create-or-update." },
    { text: "Blocks until every Pod reports Running", correct: false,
      explanation: "Apply returns immediately — waiting requires `kubectl rollout status` or polling." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "multi",
  question: "What are the three ways to apply manifests with `kubectl apply`?",
  code: null,
  options: [
    { text: "A single file: `kubectl apply -f deployment.yaml`", correct: true, explanation: "The basic form." },
    { text: "Multiple files in one command: `kubectl apply -f deployment.yaml -f service.yaml`", correct: true, explanation: "Repeat the `-f` flag per file." },
    { text: "All YAML files in the current directory: `kubectl apply -f .`", correct: true, explanation: "Directory contexts apply every manifest inside." },
    { text: "Inline YAML: `kubectl apply --yaml \"kind: Deployment…\"`", correct: false, explanation: "No `--yaml` flag exists — inline input uses `-f -` with stdin." },
    { text: "By image: `kubectl apply --image nginx --replicas 2`", correct: false, explanation: "Tricky — imperative creation by image is `kubectl create deployment`, not apply." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "multi",
  question: "Which kubectl commands verify a deployment is running correctly?",
  code: null,
  options: [
    { text: "kubectl get pods — check Pod status", correct: true, explanation: "First stop: are the Pods Running?" },
    { text: "kubectl get deployment — check replicas ready/available", correct: true, explanation: "`READY 2/2` means all desired replicas are healthy." },
    { text: "kubectl get svc — check Service status and external IP", correct: true, explanation: "Confirms exposure and the assigned EXTERNAL-IP." },
    { text: "kubectl get manifests — list the applied YAML files", correct: false, explanation: "Invented — the cluster stores resources, not your files." },
    { text: "kubectl verify deployment — run the built-in health suite", correct: false, explanation: "No `verify` subcommand exists." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "A Pod shows status `Pending`. What does that mean?",
  code: null,
  options: [
    { text: "The Pod is starting — pulling its image or waiting for sufficient resources on a node", correct: true,
      explanation: "Persistent Pending usually means no node can satisfy the resource requests." },
    { text: "The app inside keeps crashing on startup", correct: false,
      explanation: "That's CrashLoopBackOff." },
    { text: "The image couldn't be pulled from the registry", correct: false,
      explanation: "That surfaces as ImagePullBackOff / ErrImagePull." },
    { text: "The Pod is healthy but not yet receiving traffic", correct: false,
      explanation: "A healthy Pod shows Running; traffic readiness is a separate condition." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "What does `READY: 2/2` mean in `kubectl get deployment` output?",
  code: null,
  options: [
    { text: "Both replicas are running and healthy — 2 ready out of 2 desired", correct: true,
      explanation: "Format: ready count / desired count." },
    { text: "2 containers out of 2 are ready inside a single Pod", correct: false,
      explanation: "Tricky — that reading applies to `kubectl get pods`; at Deployment level it counts replicas." },
    { text: "The Deployment survived 2 of its last 2 health checks", correct: false,
      explanation: "Health check history isn't part of this output." },
    { text: "2 of 2 nodes host at least one replica", correct: false,
      explanation: "Node spread isn't shown here." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "multi",
  question: "Which commands view logs from Pods of a Deployment?",
  code: null,
  options: [
    { text: "kubectl logs <pod-name> — logs from a specific Pod", correct: true, explanation: "The basic form for one Pod." },
    { text: "kubectl logs <pod-name> --since=10m — recent logs only", correct: true, explanation: "`--since` bounds the time window." },
    { text: "kubectl logs -l app=inference-api — logs from all Pods matching a label", correct: true, explanation: "Label selectors aggregate logs across replicas." },
    { text: "kubectl logs deployment.yaml — logs from every Pod in the manifest", correct: false, explanation: "`logs` targets live resources, not files." },
    { text: "kubectl get logs <pod-name> --tail", correct: false, explanation: "`logs` is a top-level verb — `kubectl get logs` doesn't exist." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "What does it mean when EXTERNAL-IP shows `<pending>` for a LoadBalancer Service?",
  code: null,
  options: [
    { text: "The Azure Load Balancer is still being provisioned — wait and re-run `kubectl get svc`", correct: true,
      explanation: "Public IP allocation takes a moment after Service creation." },
    { text: "The Service selector matches no Pods, so no IP is assigned", correct: false,
      explanation: "Empty endpoints don't block IP assignment — the LB would exist with nowhere to route." },
    { text: "The subscription has no available public IP quota", correct: false,
      explanation: "Quota exhaustion produces provisioning *errors* in events, not a routine pending state." },
    { text: "The Service type defaulted to ClusterIP", correct: false,
      explanation: "ClusterIP services show `<none>` for EXTERNAL-IP, not `<pending>`." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "How do you test a ClusterIP (internal-only) service?",
  code: null,
  options: [
    { text: "Run a temporary debug Pod — `kubectl run -it --rm debug --image=alpine:latest --restart=Never -- sh` — and call the service DNS name from inside", correct: true,
      explanation: "e.g. `wget http://inference-api-service:80` from within the cluster." },
    { text: "curl the CLUSTER-IP from your workstation", correct: false,
      explanation: "Cluster IPs are virtual and unreachable from outside the cluster network." },
    { text: "Temporarily switch the service to LoadBalancer, test, then switch back", correct: false,
      explanation: "Exposing an internal service publicly to test it is slow and risky — a debug Pod is the idiom." },
    { text: "kubectl port-forward is the only supported way", correct: false,
      explanation: "Tricky — port-forward *does* work, but it's not the only way, and the module teaches the debug-Pod approach." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "What is the cause of `ImagePullBackOff` and the first diagnostic step?",
  code: null,
  options: [
    { text: "Kubernetes can't pull the image from the registry — run `kubectl describe pod <pod-name>` and read the Events section", correct: true,
      explanation: "Then verify image path/tag, confirm the push (`az acr repository list`), and check AKS-to-ACR credentials." },
    { text: "The image entrypoint crashed — read `kubectl logs` immediately", correct: false,
      explanation: "Crashes after start are CrashLoopBackOff; ImagePull failures happen *before* any logs exist." },
    { text: "The registry is rate-limiting the cluster — wait for the backoff to expire", correct: false,
      explanation: "Rate limiting is one possible cause, but assuming it without checking Events skips the diagnosis." },
    { text: "The node disk is full — clean up unused images with `crictl rmi`", correct: false,
      explanation: "Disk pressure has its own symptoms (evictions) — start with describe/Events." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "A Pod is in `CrashLoopBackOff`. Which command shows the logs of the previous, crashed container instance?",
  code: null,
  options: [
    { text: "kubectl logs <pod-name> --previous", correct: true,
      explanation: "`--previous` reads the terminated container's logs — essential when the current one hasn't failed yet." },
    { text: "kubectl logs <pod-name> --crashed", correct: false,
      explanation: "`--crashed` doesn't exist — the flag is `--previous`." },
    { text: "kubectl describe pod <pod-name> --logs", correct: false,
      explanation: "describe shows events and state, and has no `--logs` flag." },
    { text: "kubectl logs <pod-name> --since=restart", correct: false,
      explanation: "`--since` takes a duration like `10m`, not the keyword `restart`." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "Pods are stuck in `Pending` with 'Insufficient memory' in Events. What are the two standard fixes?",
  code: null,
  options: [
    { text: "Lower the resource requests in the manifest, or scale out the cluster with `az aks scale --node-count 3`", correct: true,
      explanation: "Either shrink the demand or grow the supply." },
    { text: "Raise the resource limits so the scheduler has more headroom", correct: false,
      explanation: "Scheduling uses *requests*, not limits — raising limits changes nothing here." },
    { text: "Delete and re-apply the Deployment to reset the scheduler cache", correct: false,
      explanation: "The scheduler retries continuously — recreating resources doesn't add capacity." },
    { text: "Enable swap on the nodes to absorb the memory pressure", correct: false,
      explanation: "Kubernetes nodes don't rely on swap; capacity must genuinely exist." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "A Service shows `Endpoints: <none>`. What is the cause and fix?",
  code: null,
  options: [
    { text: "No Pods match the Service selector — make the Deployment's Pod template labels exactly match `spec.selector`", correct: true,
      explanation: "Diagnose with `kubectl get pods --show-labels` and `kubectl describe svc <name>`." },
    { text: "The Service has no targetPort configured — add one matching the container", correct: false,
      explanation: "A missing targetPort defaults to `port` — it wouldn't empty the endpoint list." },
    { text: "The Azure Load Balancer hasn't finished provisioning — wait for the IP", correct: false,
      explanation: "LB provisioning affects EXTERNAL-IP, not endpoints." },
    { text: "kube-proxy is down on the nodes — restart it via the portal", correct: false,
      explanation: "kube-proxy failures break traffic *forwarding*, but endpoints would still be listed." }
  ]
},
{
  group: "aks", module: "AKS · Unit 4", source: "flashcard", type: "single",
  question: "What is the systematic troubleshooting order when a deployment doesn't work?",
  code: null,
  options: [
    { text: "kubectl get pods → kubectl describe pod → kubectl logs → kubectl get/describe svc", correct: true,
      explanation: "Status first, then events (scheduling/image), then app logs, then service endpoints and IP." },
    { text: "kubectl logs → kubectl get svc → kubectl get pods → kubectl describe pod", correct: false,
      explanation: "Logs-first fails when Pods never started — no container, no logs. Start with status." },
    { text: "az aks show → kubectl get nodes → kubectl get pods → kubectl logs", correct: false,
      explanation: "Cluster-level checks come into play for capacity issues, but the workflow starts at Pod status." },
    { text: "kubectl describe svc → kubectl get endpoints → kubectl logs → kubectl get pods", correct: false,
      explanation: "Service inspection is the *last* step — most failures surface at the Pod level first." }
  ]
},

/* ================= AKS · Quiz (module assessment) ================= */
{
  group: "aks", module: "AKS · Quiz", source: "quiz", type: "single",
  question: "Which Service type should you use when you need to expose an application to the internet with an Azure-managed load balancer?",
  code: null,
  options: [
    { text: "LoadBalancer", correct: true,
      explanation: "It provisions an Azure Load Balancer with a public IP routing into the Service." },
    { text: "ClusterIP", correct: false,
      explanation: "Internal-only — no external reachability at all." },
    { text: "NodePort", correct: false,
      explanation: "Externally reachable via node IPs and high ports, but without any managed load balancer." },
    { text: "ExternalName", correct: false,
      explanation: "Maps cluster DNS to an *external* name — it exposes nothing." },
    { text: "Ingress", correct: false,
      explanation: "Tricky — Ingress manages HTTP routing but is not a Service type, and it still needs a Service behind it." }
  ]
},
{
  group: "aks", module: "AKS · Quiz", source: "quiz", type: "single",
  question: "What happens if a Pod's resource requests exceed the available capacity on all cluster nodes?",
  code: null,
  options: [
    { text: "The Pod stays in Pending status until sufficient resources become available", correct: true,
      explanation: "The scheduler can't place it anywhere — it waits, and Events show 'Insufficient cpu/memory'." },
    { text: "Kubernetes automatically scales the cluster to add more nodes", correct: false,
      explanation: "Only if the cluster autoscaler is explicitly enabled — it's not default behavior." },
    { text: "The Pod starts but with reduced resource allocation", correct: false,
      explanation: "Requests are guarantees, never silently trimmed." },
    { text: "The Pod is scheduled onto the least-loaded node and throttled", correct: false,
      explanation: "Throttling applies to CPU *limits* at runtime — placement still requires the full request." }
  ]
},
{
  group: "aks", module: "AKS · Quiz", source: "quiz", type: "single",
  question: "What must match between a Deployment and a Service for traffic to route correctly?",
  code: null,
  options: [
    { text: "The Pod labels in the Deployment template must match the Service selector", correct: true,
      explanation: "Label matching is how the Service builds its endpoint list." },
    { text: "The container port in the Deployment must match the Service port", correct: false,
      explanation: "Tricky — the container port should match the Service's *targetPort*, not its `port`; and even that mismatch breaks connectivity, not endpoint selection." },
    { text: "The Deployment name must match the Service name", correct: false,
      explanation: "Names are independent — only labels bind them." },
    { text: "The namespace label must match on both resources", correct: false,
      explanation: "They must live in the same namespace, but there is no 'namespace label' matching involved." }
  ]
},
{
  group: "aks", module: "AKS · Quiz", source: "quiz", type: "single",
  question: "Which kubectl command should you use to view logs from a Pod that crashed and restarted?",
  code: null,
  options: [
    { text: "kubectl logs <pod-name> --previous", correct: true,
      explanation: "`--previous` retrieves the logs of the terminated container instance — where the crash evidence lives." },
    { text: "kubectl logs <pod-name>", correct: false,
      explanation: "That shows the *current* container, which may have just started and logged nothing yet." },
    { text: "kubectl describe pod <pod-name>", correct: false,
      explanation: "Useful for events and restart counts, but it doesn't display application logs." },
    { text: "kubectl logs <pod-name> --since=1h", correct: false,
      explanation: "Time-bounded but still scoped to the current container instance." }
  ]
},
{
  group: "aks", module: "AKS · Quiz", source: "quiz", type: "single",
  question: "What does the `replicas` field in a Deployment manifest control?",
  code: null,
  options: [
    { text: "The number of Pod copies that should run simultaneously", correct: true,
      explanation: "The Deployment controller continuously reconciles actual Pod count to this value." },
    { text: "The number of containers in each Pod", correct: false,
      explanation: "Containers per Pod are defined by the `containers` list in the template." },
    { text: "The number of Services that can connect to the Deployment", correct: false,
      explanation: "Any number of Services can select the same Pods — nothing limits that." },
    { text: "The number of nodes the application is spread across", correct: false,
      explanation: "Node distribution is the scheduler's business — replicas may co-locate." }
  ]
}
);

