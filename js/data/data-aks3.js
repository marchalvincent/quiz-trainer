/* AI-200 Quiz Trainer — data: AKS — Monitor Apps (AKS3)
   Sources: flashcards AKS3 Units 2-4 + Questions/AKS3 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= AKS3 · Unit 2 — Monitor Logs and Metrics ================= */
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the key monitoring signals for AI workloads running on AKS?",
  code: null,
  options: [
    { text: "Response latency and throughput for AI endpoints", correct: true, explanation: "Latency/throughput reflect the user-facing experience of inference APIs." },
    { text: "Error rates (HTTP 5xx, timeouts)", correct: true, explanation: "Rising 5xx or timeout counts flag degradation early." },
    { text: "Pod restart counts and container exit codes", correct: true, explanation: "Restart loops and exit codes reveal stability problems." },
    { text: "CPU and memory utilization vs. configured requests and limits", correct: true, explanation: "Utilization against limits shows throttling and OOM risk." },
    { text: "The number of ConfigMaps referenced by each Deployment", correct: false, explanation: "Configuration object counts say nothing about runtime health." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "How do you access container logs visually in the Azure portal?",
  code: null,
  options: [
    { text: "AKS cluster → Kubernetes resources → Workloads → select a pod → Live Logs", correct: true,
      explanation: "Live Logs streams stdout/stderr in real time from the portal." },
    { text: "AKS cluster → Diagnostics → Container stdout viewer", correct: false,
      explanation: "Invented path — the streaming view is Live Logs under Workloads." },
    { text: "Azure Monitor → Alerts → Log stream", correct: false,
      explanation: "Alerts fire on conditions; they don't stream container logs." },
    { text: "AKS cluster → Node pools → select node → Console output", correct: false,
      explanation: "Node views show infrastructure, not per-container application logs." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "What does the Container insights section provide beyond Live Logs?",
  code: null,
  options: [
    { text: "A unified view of logs across the cluster with filtering by namespace, pod, and container — for correlating logs across multiple pods", correct: true,
      explanation: "Cross-pod pattern searching is where insights outshine single-pod streaming." },
    { text: "SSH access to the underlying nodes for kernel log capture", correct: false,
      explanation: "Container insights is telemetry, not node shell access." },
    { text: "Automatic anomaly remediation based on log patterns", correct: false,
      explanation: "It surfaces data; remediation stays with the operator." },
    { text: "A cost breakdown of log ingestion per namespace", correct: false,
      explanation: "Cost analysis lives in Cost Management, not Container insights." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "Which kubectl command streams (follows) logs from a pod in the `ai-workloads` namespace?",
  code: null,
  options: [
    { text: "kubectl logs -f <pod-name> -n ai-workloads", correct: true,
      explanation: "`-f` follows the stream; `-n` scopes to the namespace." },
    { text: "kubectl logs --stream <pod-name> -n ai-workloads", correct: false,
      explanation: "The follow flag is `-f`, not `--stream`." },
    { text: "kubectl tail <pod-name> -n ai-workloads", correct: false,
      explanation: "`kubectl tail` doesn't exist — tailing is `logs -f`." },
    { text: "kubectl attach <pod-name> -n ai-workloads --logs", correct: false,
      explanation: "attach connects to the process's streams interactively and has no `--logs` flag." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "How do you view logs from a specific container in a multi-container pod?",
  code: null,
  options: [
    { text: "kubectl logs <pod-name> -c inference-api -n ai-workloads", correct: true,
      explanation: "`-c` selects the container within the pod." },
    { text: "kubectl logs <pod-name>/inference-api -n ai-workloads", correct: false,
      explanation: "Slash addressing isn't valid here — use the `-c` flag." },
    { text: "kubectl logs <pod-name> --container-index 0 -n ai-workloads", correct: false,
      explanation: "Containers are addressed by name, not index." },
    { text: "kubectl logs deployment/inference-api --all-containers=pod", correct: false,
      explanation: "`--all-containers` takes a boolean and targets everything — not a specific container." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "What is the relationship between namespaces and labels in Kubernetes?",
  code: null,
  options: [
    { text: "Namespaces separate environments and control access/quotas; labels select specific pods within them — they complement each other", correct: true,
      explanation: "Namespace = coarse isolation boundary; labels = fine-grained selection for scaling, rollouts, log filtering." },
    { text: "Labels are the deprecated predecessor of namespaces", correct: false,
      explanation: "Both are current, first-class concepts with different purposes." },
    { text: "A namespace is implemented as a reserved label on every object", correct: false,
      explanation: "Namespace is a metadata field of its own, not a label." },
    { text: "Namespaces group nodes while labels group pods", correct: false,
      explanation: "Namespaces group API objects (pods, services…) — nodes are cluster-scoped." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "Where can you view CPU and memory usage per pod and node visually in the Azure portal?",
  code: null,
  options: [
    { text: "The cluster's Monitoring tab for overview graphs, or Monitoring → Insights → Nodes / Controllers / Containers tabs (plus Live Metrics per pod)", correct: true,
      explanation: "Insights breaks usage down by node, controller, and container." },
    { text: "Kubernetes resources → Quotas → Utilization", correct: false,
      explanation: "Invented path — quotas aren't a utilization dashboard." },
    { text: "Azure Advisor → Performance recommendations", correct: false,
      explanation: "Advisor gives periodic recommendations, not live per-pod metrics." },
    { text: "The Activity log filtered on metric events", correct: false,
      explanation: "The Activity log records management operations, not resource metrics." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "Which kubectl commands show current CPU and memory usage per node and pod, and what do they require?",
  code: null,
  options: [
    { text: "`kubectl top nodes` and `kubectl top pods -n ai-workloads` — requiring the metrics server on the cluster", correct: true,
      explanation: "Without the metrics server, `kubectl top` returns an error." },
    { text: "`kubectl stats nodes` and `kubectl stats pods` — requiring Container insights", correct: false,
      explanation: "`kubectl stats` doesn't exist." },
    { text: "`kubectl top nodes` and `kubectl top pods` — requiring Prometheus", correct: false,
      explanation: "Tricky — the dependency is the metrics server, not Prometheus." },
    { text: "`kubectl describe usage` — requiring nothing extra", correct: false,
      explanation: "Invented subcommand." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "What does sustained high CPU utilization in an inference pod indicate?",
  code: null,
  options: [
    { text: "The pod may be CPU-throttled, increasing inference latency — increase CPU limits or scale out replicas", correct: true,
      explanation: "Throttling at the limit directly degrades response times." },
    { text: "The pod will be OOMKilled shortly", correct: false,
      explanation: "OOMKill is a *memory* limit event — CPU overage throttles instead of killing." },
    { text: "The node is about to cordon itself automatically", correct: false,
      explanation: "Nodes don't self-cordon on pod CPU pressure." },
    { text: "Nothing — CPU at limit is optimal resource efficiency", correct: false,
      explanation: "Sustained saturation means requests are queuing — latency suffers even if 'efficiency' looks high." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "single",
  question: "In the recommended combined monitoring workflow, what is each tool's role?",
  code: null,
  options: [
    { text: "Portal Monitoring tab = quick health overview; Live Logs = streaming during incidents; kubectl logs = filtering/piping; kubectl top = usage snapshot; Container insights = historical trends", correct: true,
      explanation: "Portal for visibility and history, kubectl for scriptable precision." },
    { text: "kubectl replaces the portal entirely once the metrics server is installed", correct: false,
      explanation: "kubectl lacks the historical dashboards and cross-pod correlation of Container insights." },
    { text: "The portal is for production clusters, kubectl for development only", correct: false,
      explanation: "Both tools apply to all environments — they differ by task, not by environment." },
    { text: "Live Logs for history, Container insights for real-time streams", correct: false,
      explanation: "Inverted — Live Logs is the real-time stream; insights holds history." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 2", source: "flashcard", type: "multi",
  question: "Which logging practices improve observability for AI workloads?",
  code: null,
  options: [
    { text: "Use structured logging formats, easier to query and filter", correct: true, explanation: "Structured entries (e.g. JSON) unlock precise queries." },
    { text: "Include correlation data — request IDs, model names, versions — in log entries", correct: true, explanation: "Correlation turns scattered lines into traceable requests." },
    { text: "Define latency/error budget targets to set meaningful alert thresholds", correct: true, explanation: "Alerts anchored to budgets avoid noise and blind spots." },
    { text: "Log every inference request's full payload for auditability", correct: false, explanation: "Full payloads explode costs and risk leaking sensitive data." },
    { text: "Disable stdout logging in production to save I/O", correct: false, explanation: "stdout/stderr are the pipeline Kubernetes log collection relies on." }
  ]
},

/* ================= AKS3 · Unit 3 — Troubleshoot Pods and Services ================= */
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "multi",
  question: "Which pod states indicate a problem?",
  code: null,
  options: [
    { text: "ImagePullBackOff — incorrect image reference or missing registry credentials", correct: true, explanation: "The image can't be fetched at all." },
    { text: "CrashLoopBackOff — container repeatedly starts and exits with an error", correct: true, explanation: "The app crashes on startup, over and over." },
    { text: "Pending — the pod can't be scheduled due to resource constraints", correct: true, explanation: "No node can satisfy the requests." },
    { text: "Frequent restarts — possible memory leaks or unhandled exceptions", correct: true, explanation: "A rising restart count is a red flag even with status Running." },
    { text: "Completed — the container finished with exit code 0", correct: false, explanation: "Completed is the *normal* end state for run-to-completion workloads like Jobs." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "single",
  question: "What does the \"Diagnose and solve problems\" tool in the Azure portal do?",
  code: null,
  options: [
    { text: "Runs automated diagnostics for common issues (connectivity, node health, cluster config) and suggests remediation steps", correct: true,
      explanation: "A zero-setup starting point before manual investigation." },
    { text: "Applies fixes automatically to unhealthy Deployments after a confirmation prompt", correct: false,
      explanation: "It suggests remediations — applying them stays your decision." },
    { text: "Opens a support ticket with Microsoft pre-filled with cluster state", correct: false,
      explanation: "Support tickets are a separate flow." },
    { text: "Executes `kubectl describe` on every resource and emails a report", correct: false,
      explanation: "Its diagnostics are platform-side checks, not a kubectl sweep." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "multi",
  question: "Which kubectl commands are the standard trio for investigating an unhealthy pod?",
  code: null,
  options: [
    { text: "kubectl get pods -n ai-workloads", correct: true, explanation: "Identify status and restart counts." },
    { text: "kubectl describe pod <pod-name> -n ai-workloads", correct: true, explanation: "Read probe status, mounts, and the Events section." },
    { text: "kubectl get events -n ai-workloads", correct: true, explanation: "Namespace-wide events catch scheduling and image errors." },
    { text: "kubectl debug node/<node-name> --image=busybox", correct: false, explanation: "Node debugging is a heavier, later step — not part of the standard pod triage trio." },
    { text: "kubectl rollout undo deployment/<name>", correct: false, explanation: "That's a *remediation*, not an investigation step." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "multi",
  question: "Which sections of `kubectl describe pod` output are most useful for AI workload troubleshooting?",
  code: null,
  options: [
    { text: "Readiness and liveness probe status", correct: true, explanation: "Probe failures explain traffic removal and restarts." },
    { text: "Environment variables and mounted Secrets (model config)", correct: true, explanation: "Misconfigured model endpoints/keys surface here." },
    { text: "Volume mounts (model files, config)", correct: true, explanation: "Missing model volumes are a classic inference failure." },
    { text: "The Events section (image pulls, scheduling, probe failures)", correct: true, explanation: "Events narrate what the cluster tried and why it failed." },
    { text: "The pod's TLS cipher suites", correct: false, explanation: "Not part of describe output — TLS policy lives elsewhere." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you open a shell to a running container via the Azure portal?",
  code: null,
  options: [
    { text: "AKS cluster → Workloads → select a pod → Console tab → choose container and shell type", correct: true,
      explanation: "Handy when you don't have local kubectl access." },
    { text: "AKS cluster → Node pools → select node → SSH", correct: false,
      explanation: "That would target the node OS, not a container — and isn't the portal flow taught." },
    { text: "Azure Cloud Shell → automatic attach to the selected pod", correct: false,
      explanation: "Cloud Shell gives you a CLI; it doesn't auto-attach to pods." },
    { text: "AKS cluster → Diagnose and solve problems → Interactive shell", correct: false,
      explanation: "Diagnostics doesn't embed a container console." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "single",
  question: "What kubectl command opens an interactive shell inside a running container?",
  code: null,
  options: [
    { text: "kubectl exec -it <pod-name> -n ai-workloads -- /bin/sh", correct: true,
      explanation: "`-it` allocates an interactive TTY; everything after `--` runs inside the container." },
    { text: "kubectl attach -it <pod-name> -- /bin/sh", correct: false,
      explanation: "attach connects to the existing process's streams — it doesn't start a new shell." },
    { text: "kubectl ssh <pod-name> -n ai-workloads", correct: false,
      explanation: "`kubectl ssh` doesn't exist." },
    { text: "kubectl exec <pod-name> --shell sh", correct: false,
      explanation: "No `--shell` flag — the command follows the `--` separator." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "multi",
  question: "Which checks can you perform from inside a running container?",
  code: null,
  options: [
    { text: "List model files or config directories", correct: true, explanation: "Verify the artifacts the app expects are actually present." },
    { text: "Inspect environment variables controlling model endpoints or keys", correct: true, explanation: "`printenv` confirms the injected configuration." },
    { text: "Run `curl http://localhost:8080/health` to test local endpoints", correct: true, explanation: "Local probes isolate app health from network routing." },
    { text: "Edit the Deployment manifest to fix issues on the spot", correct: false, explanation: "Manifests live in the API server / your repo — not inside containers." },
    { text: "Restart the kubelet to refresh mounts", correct: false, explanation: "The kubelet runs on the node, out of reach (rightly) from app containers." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "single",
  question: "Which command lists the EndpointSlices backing a Service?",
  code: null,
  options: [
    { text: "kubectl get endpointslices -l kubernetes.io/service-name=<service-name> -n ai-workloads", correct: true,
      explanation: "EndpointSlices carry the pod IPs the Service routes to, selected via this well-known label." },
    { text: "kubectl get endpointslices --service <service-name> -n ai-workloads", correct: false,
      explanation: "No `--service` flag — filtering uses the label selector." },
    { text: "kubectl describe service <service-name> --slices", correct: false,
      explanation: "`--slices` doesn't exist; describe shows endpoints inline but this asks for the slice listing." },
    { text: "kubectl get svc <service-name> -o endpoints", correct: false,
      explanation: "`-o endpoints` isn't a valid output format." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "single",
  question: "What does an empty EndpointSlices list indicate, and how do you fix it?",
  code: null,
  options: [
    { text: "No pods back the Service — align the Service selector with pod labels, or fix port/targetPort mismatches", correct: true,
      explanation: "The Service can't route traffic until endpoints appear." },
    { text: "The Service was created before its Deployment — recreate the Service", correct: false,
      explanation: "Creation order is irrelevant; endpoints populate whenever labels match." },
    { text: "The EndpointSlice controller is down — restart the control plane", correct: false,
      explanation: "In AKS the control plane is managed — and the common cause is selector mismatch, not controller failure." },
    { text: "DNS caching is stale — flush CoreDNS", correct: false,
      explanation: "DNS resolves the service IP; it has nothing to do with slice contents." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "single",
  question: "What is the recommended troubleshooting workflow combining portal and kubectl?",
  code: null,
  options: [
    { text: "Portal Workloads view for status overview → Diagnose and solve problems for automated checks → kubectl describe + events for detail → kubectl exec / portal Console for in-container investigation", correct: true,
      explanation: "Broad to narrow: overview, automation, detail, then inside the container." },
    { text: "kubectl exec first to check the app, then work outward to the portal", correct: false,
      explanation: "Inside-out wastes time — most issues are visible at status/event level before any shell is needed." },
    { text: "Restart everything first, investigate only if the problem returns", correct: false,
      explanation: "Restart-first destroys the evidence and hides recurring causes." },
    { text: "Portal only — kubectl is deprecated for troubleshooting on AKS", correct: false,
      explanation: "kubectl remains essential; portal and CLI complement each other." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 3", source: "flashcard", type: "single",
  question: "Why should you avoid making ad hoc fixes directly inside containers?",
  code: null,
  options: [
    { text: "Changes inside containers are lost on restart — fixes must go through manifests and source code to stay reproducible and auditable", correct: true,
      explanation: "The container filesystem is disposable; the manifest is the source of truth." },
    { text: "Kubernetes blocks all write operations inside running containers", correct: false,
      explanation: "Writes usually succeed (unless the filesystem is read-only) — that's exactly why the temptation exists." },
    { text: "In-container changes invalidate the image's digest, breaking pulls", correct: false,
      explanation: "Runtime changes never affect the registry image or its digest." },
    { text: "kubectl exec sessions are billed per minute on AKS", correct: false,
      explanation: "Invented — there is no such billing." }
  ]
},

/* ================= AKS3 · Unit 4 — Verify Service Connectivity ================= */
{
  group: "aks", module: "AKS3 · Unit 4", source: "flashcard", type: "single",
  question: "Which Service type is typically used for AI APIs reachable from external clients, and which for internal model backends?",
  code: null,
  options: [
    { text: "LoadBalancer (or an ingress controller) externally; ClusterIP for internal-only backends", correct: true,
      explanation: "Public APIs need external exposure; model backends stay internal." },
    { text: "NodePort externally; LoadBalancer internally", correct: false,
      explanation: "LoadBalancer is the external door — using it internally while NodePort faces users is backwards." },
    { text: "ClusterIP externally with an NSG exception; NodePort internally", correct: false,
      explanation: "ClusterIP is unreachable from outside regardless of NSGs." },
    { text: "ExternalName for both, pointed at different DNS zones", correct: false,
      explanation: "ExternalName maps outbound to external names — it exposes nothing." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 4", source: "flashcard", type: "single",
  question: "Where in the Azure portal do you inspect a Service's configuration and endpoints?",
  code: null,
  options: [
    { text: "AKS cluster → Kubernetes resources → Services and ingresses → select the Service", correct: true,
      explanation: "Shows type, cluster IP, external IP, port mappings, selector labels, and the Endpoints section." },
    { text: "AKS cluster → Networking → Load balancer rules", correct: false,
      explanation: "That shows Azure LB plumbing, not the Kubernetes Service object." },
    { text: "Azure Monitor → Insights → Services", correct: false,
      explanation: "Insights covers metrics; Service config lives under Kubernetes resources." },
    { text: "AKS cluster → Properties → Exposed endpoints", correct: false,
      explanation: "Invented section." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 4", source: "flashcard", type: "single",
  question: "Where do you verify ingress resources in the Azure portal?",
  code: null,
  options: [
    { text: "The same Services and ingresses section — showing host rules, paths, backend Services, and the assigned external address", correct: true,
      explanation: "Ingresses share the blade with Services." },
    { text: "A dedicated Ingress controllers blade under Settings", correct: false,
      explanation: "No such dedicated blade — ingresses appear with services." },
    { text: "Application Gateway → Routing rules", correct: false,
      explanation: "Only relevant when AGIC is your controller — and it's not where the module points." },
    { text: "DNS zones → cluster records", correct: false,
      explanation: "DNS is where names resolve, not where ingress config is inspected." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 4", source: "flashcard", type: "multi",
  question: "What three things do you verify in the Service output to confirm correct routing?",
  code: null,
  options: [
    { text: "The selector matches pod labels", correct: true, explanation: "Without a match there are no endpoints at all." },
    { text: "Ports and targetPorts align with container ports", correct: true, explanation: "A wrong targetPort sends traffic into the void." },
    { text: "The EndpointSlices list contains pod IP addresses", correct: true, explanation: "Populated slices prove pods are selected and ready." },
    { text: "The Service and pods share the same resource version", correct: false, explanation: "resourceVersion is internal bookkeeping, not a routing criterion." },
    { text: "The cluster IP falls within the pod CIDR range", correct: false, explanation: "Cluster IPs come from the *service* CIDR — a different range by design." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 4", source: "flashcard", type: "single",
  question: "What does `kubectl port-forward` allow you to do, and when is it useful?",
  code: null,
  options: [
    { text: "Forward traffic from your local machine to a Service or pod inside the cluster — ideal for debugging a new model endpoint before ingress is configured", correct: true,
      explanation: "You test without any external exposure." },
    { text: "Open the container port on every node's public IP temporarily", correct: false,
      explanation: "That resembles NodePort — port-forward stays private to your machine." },
    { text: "Redirect production traffic to your laptop for live debugging", correct: false,
      explanation: "Traffic flows FROM your machine INTO the cluster, never the reverse." },
    { text: "Permanently map a local port to a Service across reboots", correct: false,
      explanation: "The tunnel lives only as long as the command runs." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 4", source: "flashcard", type: "single",
  question: "What is the command to forward local port 8080 to port 80 of the `inference-api` Service?",
  code: null,
  options: [
    { text: "kubectl port-forward service/inference-api 8080:80 -n ai-workloads", correct: true,
      explanation: "Format is `local:remote` — then `curl http://localhost:8080/api/inference` in another terminal." },
    { text: "kubectl port-forward service/inference-api 80:8080 -n ai-workloads", correct: false,
      explanation: "Reversed — the local port comes first." },
    { text: "kubectl forward svc/inference-api --local 8080 --remote 80", correct: false,
      explanation: "The verb is `port-forward` and it takes colon syntax, not flags." },
    { text: "kubectl proxy service/inference-api 8080:80", correct: false,
      explanation: "`kubectl proxy` exposes the API server, not arbitrary Services." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 4", source: "flashcard", type: "single",
  question: "How do you find the external address assigned to an ingress resource via kubectl?",
  code: null,
  options: [
    { text: "kubectl get ingress -n ai-workloads — read the ADDRESS column", correct: true,
      explanation: "Portal equivalent: Services and ingresses → Address column." },
    { text: "kubectl get svc -n ai-workloads — ingresses appear as LoadBalancer rows", correct: false,
      explanation: "The ingress *controller's* Service shows there, but the ingress resource's address comes from `get ingress`." },
    { text: "kubectl describe ingressclass — the default address is listed", correct: false,
      explanation: "IngressClass describes the controller binding, not per-resource addresses." },
    { text: "az aks show --query ingressProfile.address", correct: false,
      explanation: "Invented property path." }
  ]
},
{
  group: "aks", module: "AKS3 · Unit 4", source: "flashcard", type: "multi",
  question: "Which are best practices for verifying Service connectivity?",
  code: null,
  options: [
    { text: "Use the portal Services and ingresses view for a quick check of external IPs and endpoints", correct: true,
      explanation: "Fast visual confirmation before diving into CLI." },
    { text: "Standardize pod labels so Services and ingresses reliably select the correct pods", correct: true,
      explanation: "Consistent labeling prevents the empty-endpoints class of bugs." },
    { text: "Test with port-forwarding internally before exposing endpoints externally", correct: true,
      explanation: "Validate behavior privately, then open up." },
    { text: "Combine connectivity checks with logs and metrics to see the impact of changes", correct: true,
      explanation: "Connectivity plus telemetry gives the full picture." },
    { text: "Expose new endpoints as NodePort first, since it skips the LB provisioning delay", correct: false,
      explanation: "Skipping straight to node-level exposure trades a short wait for an unmanaged, less secure path." }
  ]
},

/* ================= AKS3 · Quiz (module assessment) ================= */
{
  group: "aks", module: "AKS3 · Quiz", source: "quiz", type: "single",
  question: "You receive reports that an AI inference API on AKS occasionally returns HTTP 500 errors and higher latency. You want to inspect recent error messages for a specific pod while reproducing the issue. Which approach is most appropriate?",
  code: null,
  options: [
    { text: "Use `kubectl logs -f <pod-name> -n <namespace>` while you send test requests to the API", correct: true,
      explanation: "Following the log stream during reproduction correlates errors with your test traffic in real time." },
    { text: "Open Azure Monitor and review only node CPU metrics for the last week", correct: false,
      explanation: "Node CPU history won't show application error messages for a specific pod." },
    { text: "Run `kubectl describe node` on all nodes to look for scheduling events", correct: false,
      explanation: "Scheduling events don't explain HTTP 500s from a running app." },
    { text: "Restart the pod and check whether the errors disappear", correct: false,
      explanation: "Restarting destroys the evidence without explaining anything." },
    { text: "Enable debug logging and redeploy, then review logs next week", correct: false,
      explanation: "Tricky — more logging can help later, but the immediate need is streaming current errors while reproducing." }
  ]
},
{
  group: "aks", module: "AKS3 · Quiz", source: "quiz", type: "single",
  question: "A pod that runs a model-serving container is stuck in CrashLoopBackOff. You want to understand why the container exits. What should you do first?",
  code: null,
  options: [
    { text: "Run `kubectl describe pod <pod-name> -n <namespace>` and inspect events and container status", correct: true,
      explanation: "Events, exit codes, and probe status point at the failure cause — then follow with logs `--previous`." },
    { text: "Immediately delete the pod so Kubernetes recreates it", correct: false,
      explanation: "The Deployment already recreates it — deletion just erases evidence." },
    { text: "Scale the Deployment to zero replicas and then scale it back up", correct: false,
      explanation: "A dressed-up restart with the same downsides." },
    { text: "SSH into the node and inspect the container runtime logs", correct: false,
      explanation: "Node-level inspection is a last resort — describe/events answer most crash loops." }
  ]
},
{
  group: "aks", module: "AKS3 · Quiz", source: "quiz", type: "single",
  question: "A Service that fronts your AI API shows no endpoints, even though the pods appear healthy and ready. Which command helps you confirm whether the Service selectors match pod labels?",
  code: null,
  options: [
    { text: "kubectl describe service <service-name> -n <namespace>", correct: true,
      explanation: "It displays the Selector and current Endpoints — compare with `kubectl get pods --show-labels`." },
    { text: "kubectl top nodes", correct: false,
      explanation: "Resource usage has nothing to do with label matching." },
    { text: "kubectl logs <pod-name> -n <namespace>", correct: false,
      explanation: "App logs won't reveal Service selector configuration." },
    { text: "kubectl get ingress -n <namespace>", correct: false,
      explanation: "Ingress routing sits above the Service — the mismatch is at Service-selector level." }
  ]
},
{
  group: "aks", module: "AKS3 · Quiz", source: "quiz", type: "single",
  question: "You need to debug a new AI endpoint inside the cluster before exposing it externally. You want to send HTTP requests from your development machine directly to the Service. Which command should you use?",
  code: null,
  options: [
    { text: "kubectl port-forward service/<service-name> 8080:80 -n <namespace>", correct: true,
      explanation: "The tunnel lets you `curl http://localhost:8080/...` without any external exposure." },
    { text: "kubectl get endpoints <service-name> -n <namespace>", correct: false,
      explanation: "That lists backing pod IPs — it doesn't create a connection path from your machine." },
    { text: "kubectl describe node on the node that hosts the pod", correct: false,
      explanation: "Node details don't route your HTTP requests anywhere." },
    { text: "kubectl expose service <service-name> --type=LoadBalancer", correct: false,
      explanation: "Tricky — that's exactly the external exposure you're trying to avoid before validation." }
  ]
},
{
  group: "aks", module: "AKS3 · Quiz", source: "quiz", type: "single",
  question: "Metrics for a model-serving pod show sustained CPU usage at its configured limit, and users report increased latency. What is the most appropriate next step?",
  code: null,
  options: [
    { text: "Adjust CPU requests and limits or scale out replicas so the pod has enough capacity", correct: true,
      explanation: "Saturation at the limit means throttling — give more headroom or distribute the load." },
    { text: "Ignore the metrics because the pod is still running", correct: false,
      explanation: "Running-but-throttled is exactly what's degrading user latency." },
    { text: "Delete the Service and recreate it with the same configuration", correct: false,
      explanation: "The Service isn't the bottleneck — compute capacity is." },
    { text: "Lower the CPU request so the scheduler packs pods more densely", correct: false,
      explanation: "Inverted — tighter packing worsens contention; the pod needs *more* capacity, not less." }
  ]
}
);

