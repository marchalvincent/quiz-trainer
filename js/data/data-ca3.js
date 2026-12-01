/* AI-200 Quiz Trainer — data: Azure Container Apps (CA3) — Scale Containers
   Sources: flashcards CA3 Units 2-6 + Questions/CA3 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= CA3 · Unit 2 — Configure scale rules ================= */
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the three components of a scale definition in Azure Container Apps?",
  code: null,
  options: [
    { text: "Limits — min/max number of replicas", correct: true, explanation: "The floor and ceiling of scaling." },
    { text: "Rules — triggers that determine when scaling occurs", correct: true, explanation: "HTTP, TCP, or event-driven triggers." },
    { text: "Behavior — how and when the platform makes scaling decisions over time", correct: true, explanation: "Polling intervals, cool-downs, stabilization windows." },
    { text: "Zones — the availability zones replicas spread across", correct: false, explanation: "Zone redundancy is an environment concern, not part of a scale definition." },
    { text: "Weights — the traffic share per replica", correct: false, explanation: "Traffic weights belong to revision traffic splitting, not scale definitions." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "What technology powers scaling in Azure Container Apps?",
  code: null,
  options: [
    { text: "KEDA — the platform translates your scale settings into KEDA specifications", correct: true,
      explanation: "Kubernetes Event-driven Autoscaling under the hood, abstracted by Container Apps." },
    { text: "The Kubernetes Horizontal Pod Autoscaler exposed directly", correct: false,
      explanation: "Tricky — KEDA builds on HPA internally, but the technology Container Apps integrates is KEDA." },
    { text: "Azure Autoscale, shared with VM scale sets", correct: false,
      explanation: "Azure Monitor autoscale drives VMSS/App Service — not Container Apps." },
    { text: "A proprietary scaler without external roots", correct: false,
      explanation: "It's explicitly KEDA-based, which is why KEDA scaler catalogs apply." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "What is the default scale behavior when ingress is enabled and no custom rules are defined?",
  code: null,
  options: [
    { text: "Up to 10 replicas with a minimum of zero", correct: true,
      explanation: "The implicit HTTP rule scales 0→10 by default." },
    { text: "A fixed single replica until rules are added", correct: false,
      explanation: "Scaling is on by default with ingress — not pinned to 1." },
    { text: "Up to 30 replicas with a minimum of one", correct: false,
      explanation: "Plausible numbers, wrong values — 10 max, 0 min." },
    { text: "Unlimited replicas bounded only by environment quota", correct: false,
      explanation: "The default ceiling is 10 — raising it is explicit." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "What happens if ingress is disabled and you don't set a minimum replica count or a custom scale rule?",
  code: null,
  options: [
    { text: "The app scales to zero and can't restart — there is no trigger to activate it", correct: true,
      explanation: "No ingress = no HTTP trigger; no rule = nothing to wake the app." },
    { text: "The app keeps one permanent replica as a safety measure", correct: false,
      explanation: "No such safety floor exists — it goes to zero." },
    { text: "Deployment fails validation, requiring at least one rule", correct: false,
      explanation: "The configuration deploys fine — the trap only appears at runtime." },
    { text: "The platform assigns a default CPU rule automatically", correct: false,
      explanation: "No implicit CPU rule is created." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "How does replica count affect billing in Container Apps?",
  code: null,
  options: [
    { text: "Zero replicas = no compute charges; running-but-idle replicas bill at a lower idle rate; a minimum of 1+ costs more but guarantees availability", correct: true,
      explanation: "Three billing states: zero, idle, active." },
    { text: "Billing is per request, so replica count is cost-neutral", correct: false,
      explanation: "Compute is billed by replica resource-seconds, not per request." },
    { text: "Idle replicas are free; only active processing is billed", correct: false,
      explanation: "Idle is cheaper but NOT free." },
    { text: "Cost is fixed per app regardless of replicas", correct: false,
      explanation: "Replicas are exactly what multiplies cost." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "How does HTTP scaling calculate concurrent requests, and what is the default threshold?",
  code: null,
  options: [
    { text: "Requests received in the past 15 seconds divided by 15; default threshold = 10 concurrent requests per replica", correct: true,
      explanation: "A 15-second averaging window smooths bursts." },
    { text: "Live open connections sampled every second; default threshold = 100", correct: false,
      explanation: "That's closer to TCP semantics with an invented threshold." },
    { text: "Requests per minute divided by 60; default threshold = 50", correct: false,
      explanation: "The window is 15 seconds and the default is 10." },
    { text: "P95 latency compared to a 200 ms target", correct: false,
      explanation: "Latency-based scaling isn't the HTTP rule's mechanism." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "Which CLI parameter sets the HTTP concurrency threshold?",
  code: null,
  options: [
    { text: "--scale-rule-http-concurrency (with --scale-rule-type http)", correct: true,
      explanation: "The dedicated flag for the HTTP rule's concurrent-request threshold." },
    { text: "--scale-rule-metadata concurrency=10", correct: false,
      explanation: "Tricky — metadata works for custom rules, but HTTP has its dedicated `-http-concurrency` flag." },
    { text: "--http-max-concurrent 10", correct: false,
      explanation: "Invented flag." },
    { text: "--scale-threshold 10 --type http", correct: false,
      explanation: "Neither flag exists in that form." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "When is TCP scaling preferable to HTTP scaling?",
  code: null,
  options: [
    { text: "For persistent, long-lived connections: WebSocket servers, gRPC services, apps using database connection pools", correct: true,
      explanation: "TCP counts active connections (same 15-second window) and supports scale-to-zero after cool-down." },
    { text: "For static websites served over HTTPS", correct: false,
      explanation: "Short-lived request/response traffic is exactly what HTTP scaling measures well." },
    { text: "For batch jobs triggered by queue messages", correct: false,
      explanation: "Queue-driven workloads want event-driven (KEDA) scalers." },
    { text: "Whenever TLS is terminated at the container", correct: false,
      explanation: "TLS handling doesn't determine the scale rule choice — connection longevity does." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "What is the critical limitation of CPU and memory scale rules?",
  code: null,
  options: [
    { text: "They can't scale to zero — at least one replica must run to measure utilization; combine with HTTP or event-driven rules for scale-to-zero", correct: true,
      explanation: "No replica = no utilization signal = nothing to scale from." },
    { text: "They only trigger scale-down, never scale-up", correct: false,
      explanation: "They scale both directions above/below the threshold." },
    { text: "They require a Dedicated workload profile", correct: false,
      explanation: "CPU/memory rules work on Consumption too." },
    { text: "They are limited to 3 replicas maximum", correct: false,
      explanation: "Invented cap." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "What are the polling interval for custom scalers and the default cool-down before scaling to zero?",
  code: null,
  options: [
    { text: "30-second polling; 300-second (5 min) cool-down", correct: true,
      explanation: "HTTP/TCP use a 15-second window; custom scalers poll every 30s; scale-to-zero waits 5 minutes." },
    { text: "15-second polling; 60-second cool-down", correct: false,
      explanation: "15 seconds is the HTTP/TCP window — custom scalers poll at 30s, and cool-down is 300s." },
    { text: "60-second polling; 600-second cool-down", correct: false,
      explanation: "Both doubled — wrong values." },
    { text: "5-second polling; no cool-down by default", correct: false,
      explanation: "A cool-down always applies to prevent scale flapping." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "How does scale-up progress in Container Apps?",
  code: null,
  options: [
    { text: "Immediately (zero-second stabilization), in doubling steps 1, 4, 8, 16, 32… until the maximum", correct: true,
      explanation: "Scale-up is aggressive; scale-down waits 300 seconds and removes all excess replicas at once." },
    { text: "One replica at a time, every polling interval", correct: false,
      explanation: "Stepwise single increments would be too slow for spikes — scaling doubles." },
    { text: "Directly to the maximum, then trimming down", correct: false,
      explanation: "Overshooting to max would waste resources — growth is stepped." },
    { text: "After a 300-second stabilization window", correct: false,
      explanation: "Inverted — 300 seconds is the scale-DOWN window; scale-up is immediate." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "What happens when multiple scale rules are defined on one app?",
  code: null,
  options: [
    { text: "The platform scales out when ANY rule's threshold is met", correct: true,
      explanation: "Rules combine with OR semantics — e.g. HTTP + CPU rules cover both traffic and compute pressure." },
    { text: "All rules must agree before scaling out (AND semantics)", correct: false,
      explanation: "Inverted — any single rule can trigger scale-out." },
    { text: "Only the first rule in the list is evaluated", correct: false,
      explanation: "All rules are evaluated continuously." },
    { text: "The rules are averaged into a composite score", correct: false,
      explanation: "No score blending — the highest demand wins." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 2", source: "flashcard", type: "single",
  question: "What minimum replica setting is recommended for production, and why account for the cool-down with bursty workloads?",
  code: null,
  options: [
    { text: "At least 1 replica to avoid cold starts; the 300-second cool-down means replicas keep billing during brief idle periods", correct: true,
      explanation: "Scale-to-zero suits dev or truly intermittent workloads — and idle gaps shorter than 5 minutes never reach zero anyway." },
    { text: "Zero replicas everywhere; the cool-down guarantees instant wake-ups", correct: false,
      explanation: "The cool-down delays scale-DOWN — it does nothing for cold-start latency." },
    { text: "At least 3 replicas for quorum; cool-down only affects TCP apps", correct: false,
      explanation: "No quorum requirement exists, and cool-down applies to all rules." },
    { text: "Match replicas to CPU cores; cool-down is configurable to zero", correct: false,
      explanation: "Neither is the guidance." }
  ]
},

/* ================= CA3 · Unit 3 — Event-driven scaling with KEDA ================= */
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "What is KEDA and how does Azure Container Apps integrate with it?",
  code: null,
  options: [
    { text: "Kubernetes Event-driven Autoscaling — Container Apps uses it to scale beyond HTTP/TCP triggers, monitoring external event sources like queue depth or partition lag", correct: true,
      explanation: "KEDA scaler configurations translate transparently into Container Apps scale rules." },
    { text: "An Azure-exclusive scaling agent installed as a sidecar in each replica", correct: false,
      explanation: "KEDA is open-source CNCF tech, and it runs platform-side, not as a sidecar." },
    { text: "The billing engine that meters replica-seconds", correct: false,
      explanation: "KEDA scales workloads; billing is separate." },
    { text: "A message broker that buffers events during scale-out", correct: false,
      explanation: "KEDA *watches* event sources — it never transports events." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "multi",
  question: "Which Azure-native scalers have first-party Microsoft support?",
  code: null,
  options: [
    { text: "Azure Service Bus and Azure Event Hubs", correct: true, explanation: "The two flagship messaging scalers." },
    { text: "Azure Storage Queue and Azure Blob Storage", correct: true, explanation: "Storage-based triggers are first-party too." },
    { text: "Azure Log Analytics and Azure Monitor", correct: true, explanation: "Metric/log-driven scaling with Microsoft support." },
    { text: "Apache Kafka and Redis", correct: false, explanation: "Fully supported via KEDA, but community-maintained — not Microsoft first-party." },
    { text: "Azure Cosmos DB change feed", correct: false, explanation: "Not in the first-party list taught for Container Apps." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "Why is event-driven scaling ideal for background processing workloads?",
  code: null,
  options: [
    { text: "It supports scale-to-zero — no pending messages means zero replicas, and new events trigger automatic scale-up", correct: true,
      explanation: "You pay only when there is actual work to process." },
    { text: "It processes events faster than HTTP-based apps", correct: false,
      explanation: "Scaling strategy doesn't change per-message processing speed." },
    { text: "It bypasses the 30-second polling interval for instant reaction", correct: false,
      explanation: "Event-driven rules still poll every 30 seconds." },
    { text: "It guarantees exactly-once message delivery", correct: false,
      explanation: "Delivery semantics belong to the messaging service, not the scaler." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "How does the Service Bus scaler calculate the desired replica count?",
  code: null,
  options: [
    { text: "Current message count divided by the `messageCount` threshold — e.g. 50 messages ÷ threshold 5 = 10 replicas", correct: true,
      explanation: "Key metadata: `queueName` (or `topicName`+`subscriptionName`), `namespace`, `messageCount`." },
    { text: "One replica per message until the maximum is reached", correct: false,
      explanation: "That's the degenerate case of threshold=1 — the formula divides by the configured threshold." },
    { text: "Message age percentiles compared to an SLA target", correct: false,
      explanation: "Age-based scaling isn't the Service Bus scaler's metric." },
    { text: "The number of active sessions on the queue", correct: false,
      explanation: "Session count isn't the scaling metric — message count is." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you monitor a topic subscription instead of a queue with Service Bus scaling?",
  code: null,
  options: [
    { text: "Replace `queueName` with `topicName` and add `subscriptionName` — each subscription keeps its own message count, so consumers scale independently", correct: true,
      explanation: "Per-subscription counts enable independent consumer scaling." },
    { text: "Add `mode=topic` to the metadata, keeping `queueName` as the topic name", correct: false,
      explanation: "There is no `mode` parameter — the key names change." },
    { text: "Topics aren't supported — mirror messages to a queue for scaling", correct: false,
      explanation: "Topics are natively supported via topicName/subscriptionName." },
    { text: "Point the scaler at the topic's dead-letter queue", correct: false,
      explanation: "DLQ monitoring is a diagnostic pattern, not the subscription-scaling mechanism." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "When should you prefer Storage Queue over Service Bus for scaling triggers, and which parameter sets its threshold?",
  code: null,
  options: [
    { text: "For simple queue processing without sessions, dead-lettering, or scheduled messages — cheaper but less capable; threshold parameter: `queueLength`", correct: true,
      explanation: "`queueLength` is the Storage Queue equivalent of Service Bus's `messageCount`." },
    { text: "For high-throughput scenarios needing strict FIFO; parameter: `messageCount`", correct: false,
      explanation: "Advanced capabilities argue FOR Service Bus, and the Storage Queue parameter is `queueLength`." },
    { text: "When messages exceed 1 MB; parameter: `maxQueueDepth`", correct: false,
      explanation: "Large messages aren't the criterion and `maxQueueDepth` is invented." },
    { text: "Always — Storage Queues are the recommended default; parameter: `queueLength`", correct: false,
      explanation: "Right parameter, wrong guidance — Service Bus wins when its features are needed." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "What metric does the Event Hubs scaler monitor?",
  code: null,
  options: [
    { text: "The lag between the latest event in each partition and the consumer group's checkpoint position (unprocessed events)", correct: true,
      explanation: "`checkpointStrategy: blobMetadata` is recommended when checkpointing via Azure Blob Storage." },
    { text: "Incoming events per second across the namespace", correct: false,
      explanation: "Ingress rate isn't the metric — consumer *lag* is." },
    { text: "The number of active AMQP connections", correct: false,
      explanation: "Connection counts don't reflect processing backlog." },
    { text: "Throughput unit utilization percentage", correct: false,
      explanation: "TU utilization is a namespace capacity metric, not a consumer backlog signal." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "Why does Event Hubs partition count limit effective scaling?",
  code: null,
  options: [
    { text: "Each partition can be read by only one consumer at a time within a consumer group — `maxReplicas` above the partition count adds nothing", correct: true,
      explanation: "8 partitions = at most 8 useful replicas per consumer group." },
    { text: "Each replica must own ALL partitions, so more replicas duplicate work", correct: false,
      explanation: "Partitions are distributed across consumers, not fully owned by each." },
    { text: "Partitions throttle at 1 MB/s regardless of consumers", correct: false,
      explanation: "Throughput limits exist but aren't why replica count caps at partitions." },
    { text: "KEDA counts partitions, not events, when calculating replicas", correct: false,
      explanation: "KEDA counts *lag*; the partition cap is a consumer-group constraint." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "What are the two authentication methods for KEDA scale rules, and which is preferred for production?",
  code: null,
  options: [
    { text: "Secrets-based (connection strings as Container Apps secrets) and managed identity — managed identity preferred: no rotation, less exposure, Azure RBAC alignment", correct: true,
      explanation: "e.g. the Azure Service Bus Data Receiver role for a Service Bus scaler." },
    { text: "API keys and OAuth client credentials — OAuth preferred", correct: false,
      explanation: "Neither is the KEDA scale rule auth model in Container Apps." },
    { text: "Certificates and SAS tokens — certificates preferred", correct: false,
      explanation: "Not the two options for scale rule auth." },
    { text: "Anonymous and secrets-based — anonymous preferred for simplicity", correct: false,
      explanation: "Anonymous access to messaging services is a non-starter in production." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 3", source: "flashcard", type: "single",
  question: "How should you set message thresholds based on processing time?",
  code: null,
  options: [
    { text: "Calculate required parallelism — if each message takes 10 s and you want 100 messages/minute, you need ~10 concurrent replicas; set `messageCount` accordingly", correct: true,
      explanation: "Then correlate queue depth with replica count in Azure Monitor: depth growing faster than replicas → lower the threshold; idle replicas → raise it." },
    { text: "Always use the default threshold and adjust maxReplicas instead", correct: false,
      explanation: "The threshold defines per-replica workload — maxReplicas is just the cap." },
    { text: "Set messageCount to 1 so every message gets its own replica", correct: false,
      explanation: "Maximum parallelism but massive over-provisioning for fast messages." },
    { text: "Derive the threshold from message size in KB", correct: false,
      explanation: "Processing *time*, not payload size, drives parallelism math." }
  ]
},

/* ================= CA3 · Unit 4 — KEDA scalers for custom workloads ================= */
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "multi",
  question: "Beyond Azure-native scalers, which event sources does Container Apps support via KEDA?",
  code: null,
  options: [
    { text: "Apache Kafka and Redis (Lists / Streams)", correct: true, explanation: "Popular community-maintained scalers." },
    { text: "Prometheus and Cron", correct: true, explanation: "Metric queries and time-window scaling." },
    { text: "PostgreSQL, MySQL, and MongoDB", correct: true, explanation: "Database-query-driven scaling." },
    { text: "Azure Front Door request counts", correct: false, explanation: "Not a KEDA scaler — Front Door metrics would go through Azure Monitor." },
    { text: "SMTP mailbox depth", correct: false, explanation: "Invented scaler." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "What are the three maintainer categories for KEDA scalers?",
  code: null,
  options: [
    { text: "Microsoft-maintained (Azure-native), community-maintained (open-source), and external scalers (separate components, extra deployment steps)", correct: true,
      explanation: "Support level and deployment complexity differ per category." },
    { text: "Stable, beta, and experimental", correct: false,
      explanation: "Maturity labels exist in many projects but aren't the maintainer taxonomy here." },
    { text: "Free, standard, and premium", correct: false,
      explanation: "Scalers aren't tiered by price." },
    { text: "Built-in, plugin, and custom-coded", correct: false,
      explanation: "Close in spirit but not the taught categories." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "What metric does the Kafka scaler monitor, and what does `lagThreshold` control?",
  code: null,
  options: [
    { text: "Consumer group lag — `lagThreshold` sets the lag per partition that triggers scaling (500 total lag ÷ lagThreshold 100 → 5 replicas)", correct: true,
      explanation: "Lag = latest offset minus the group's committed offset." },
    { text: "Broker disk usage — `lagThreshold` sets the GB level that triggers scaling", correct: false,
      explanation: "Broker health isn't the consumer scaling signal." },
    { text: "Messages per second — `lagThreshold` sets the ingest rate limit", correct: false,
      explanation: "Rate isn't the metric; accumulated lag is." },
    { text: "Rebalance frequency — `lagThreshold` caps rebalances per hour", correct: false,
      explanation: "Invented semantics." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "Which authentication mechanisms does the Kafka scaler support?",
  code: null,
  options: [
    { text: "SASL/PLAIN, SASL/SCRAM, and TLS — configured via Container Apps secrets", correct: true,
      explanation: "Standard Kafka auth mechanisms, wired through secrets." },
    { text: "Managed identity only", correct: false,
      explanation: "Kafka isn't an Azure service — managed identity doesn't apply to it." },
    { text: "Kerberos and OAuth2 exclusively", correct: false,
      explanation: "GSSAPI/OAUTHBEARER exist in Kafka land but aren't the supported set here." },
    { text: "None — Kafka scaling requires an unauthenticated listener", correct: false,
      explanation: "Unauthenticated production Kafka would be reckless — auth is supported." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "What are the two Redis scaler types and how do they differ?",
  code: null,
  options: [
    { text: "Redis Lists (monitors list length via LLEN — simple producer-consumer) and Redis Streams (monitors pending entries of a consumer group — better for in-progress work and failures)", correct: true,
      explanation: "Streams track un-acked work; lists only track length." },
    { text: "Redis Cache and Redis Persistent, differing by storage backend", correct: false,
      explanation: "Deployment persistence isn't the scaler taxonomy." },
    { text: "Redis Pub/Sub and Redis Keyspace, differing by notification type", correct: false,
      explanation: "Neither is a Container Apps Redis scaler type." },
    { text: "Redis GET and Redis SET, for read-heavy vs write-heavy loads", correct: false,
      explanation: "Invented — command names aren't scaler types." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "What is cron-based scaling and what are its key metadata parameters?",
  code: null,
  options: [
    { text: "Scaling that activates a fixed number of replicas during scheduled windows — parameters: `timezone`, `start`, `end` (cron expressions), `desiredReplicas`", correct: true,
      explanation: "Pre-scale before predictable load increases." },
    { text: "Scaling that runs the app only at scheduled times — parameters: `schedule`, `duration`", correct: false,
      explanation: "It sets a replica *baseline* during windows; the parameter names are also wrong." },
    { text: "A cleanup task purging idle replicas nightly — parameters: `cron`, `keepAlive`", correct: false,
      explanation: "Cron scaling adds capacity; it doesn't purge." },
    { text: "Scheduled image updates — parameters: `updateWindow`, `image`", correct: false,
      explanation: "Nothing to do with deployments." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "How does combining a cron scaler with an HTTP scaler work?",
  code: null,
  options: [
    { text: "Container Apps uses the highest replica count among active scalers — cron sets the peak-hours baseline, HTTP handles unexpected spikes, and outside the window the app can scale to zero", correct: true,
      explanation: "The recommended pattern for predictable peaks plus variable spikes." },
    { text: "The cron scaler disables the HTTP scaler during its window", correct: false,
      explanation: "Scalers coexist — the max wins, nothing is disabled." },
    { text: "The two thresholds are summed into a combined replica target", correct: false,
      explanation: "MAX semantics, not addition." },
    { text: "Combining them is invalid — one scaler per app", correct: false,
      explanation: "Multiple rules per app are explicitly supported." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "What does the Prometheus scaler use to determine desired replica count, and when is it the right choice?",
  code: null,
  options: [
    { text: "It evaluates a PromQL `query` against a Prometheus server and divides the result by the `threshold` — right when standard metrics don't reflect the workload (active sessions, pending transactions, business KPIs)", correct: true,
      explanation: "Custom business indicators become scaling signals." },
    { text: "It scrapes the app's /metrics endpoint directly and scales on CPU", correct: false,
      explanation: "The scaler queries a Prometheus *server*, and CPU already has a native rule." },
    { text: "It subscribes to Prometheus alerts and adds a replica per firing alert", correct: false,
      explanation: "Alertmanager isn't involved — PromQL query results are." },
    { text: "It reads Grafana dashboards to infer scaling needs", correct: false,
      explanation: "Grafana visualizes; it's not a scaling data source." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "What are the 4 steps to convert a KEDA ScaledObject spec to a Container Apps scale rule?",
  code: null,
  options: [
    { text: "Map triggers[].type → scale-rule-type; triggers[].metadata → scale-rule-metadata; TriggerAuthentication → secrets in scale-rule-auth (or scale-rule-identity); min/maxReplicaCount → --min/--max-replicas", correct: true,
      explanation: "Container Apps doesn't support the full TriggerAuthentication resource — secrets are referenced directly in the rule." },
    { text: "Apply the ScaledObject YAML as-is with az containerapp update --yaml", correct: false,
      explanation: "ScaledObject is a Kubernetes CRD — Container Apps has its own rule format." },
    { text: "Export the KEDA operator config and import it into the environment", correct: false,
      explanation: "The KEDA operator isn't exposed to you at all." },
    { text: "Only the trigger type needs mapping; everything else transfers automatically", correct: false,
      explanation: "Metadata, auth, and replica bounds all need explicit mapping." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 4", source: "flashcard", type: "single",
  question: "Why should you test custom scaler behavior in staging before production?",
  code: null,
  options: [
    { text: "Custom scalers may have unexpected polling or threshold behaviors — staging validates that scaling responds correctly and thresholds produce expected replica counts", correct: true,
      explanation: "Scaling surprises are cheaper to discover before production traffic." },
    { text: "Custom scalers are disabled by default in production environments", correct: false,
      explanation: "No such production switch exists." },
    { text: "Staging environments poll faster, revealing issues sooner", correct: false,
      explanation: "Polling intervals are identical across environments." },
    { text: "Azure requires a staging validation report before enabling KEDA", correct: false,
      explanation: "Invented process." }
  ]
},

/* ================= CA3 · Unit 5 — Compute resources, performance and cost ================= */
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "What constraint exists between CPU and memory allocation in Container Apps?",
  code: null,
  options: [
    { text: "Memory must be at least twice the CPU value in GiB — e.g. 0.5 cores requires at least 1.0 GiB", correct: true,
      explanation: "The 1:2 CPU:memory ratio is a platform allocation rule." },
    { text: "CPU must be at least twice the memory value", correct: false,
      explanation: "Inverted ratio." },
    { text: "CPU and memory must be equal in numeric value", correct: false,
      explanation: "No 1:1 rule — it's 1:2 minimum." },
    { text: "No constraint — any combination is valid", correct: false,
      explanation: "The platform enforces allowed combinations." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "What happens when a replica exceeds its memory limit vs. its CPU limit?",
  code: null,
  options: [
    { text: "Memory overage: the replica is terminated and restarted (hard failure). CPU overage: the replica is throttled (degradation, not termination)", correct: true,
      explanation: "Memory kills, CPU slows — different symptoms, different fixes." },
    { text: "Both cause immediate termination", correct: false,
      explanation: "CPU overage throttles — only memory kills." },
    { text: "Both cause throttling until usage drops", correct: false,
      explanation: "Memory can't be throttled — it's terminated." },
    { text: "Memory overage triggers scale-out; CPU overage triggers restart", correct: false,
      explanation: "Neither reaction is what actually happens." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "What are the default and maximum (Consumption plan) resource allocations per container?",
  code: null,
  options: [
    { text: "Default 0.25 cores / 0.5 GiB; Consumption maximum 4 cores / 8 GiB", correct: true,
      explanation: "Beyond 4 cores or 8 GiB you need a Dedicated workload profile." },
    { text: "Default 0.5 cores / 1 GiB; maximum 8 cores / 16 GiB", correct: false,
      explanation: "Both doubled — the real values are 0.25/0.5 and 4/8." },
    { text: "Default 1 core / 2 GiB; maximum 16 cores / 32 GiB", correct: false,
      explanation: "Too large on both counts." },
    { text: "Default 0.25 cores / 0.5 GiB; no maximum on Consumption", correct: false,
      explanation: "Consumption caps at 4 cores / 8 GiB per container." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "Do resource limits apply per container or per replica?",
  code: null,
  options: [
    { text: "Per container — in a multi-container app (app + sidecar), each container has its own allocation counted against environment limits", correct: true,
      explanation: "A replica's total is the sum of its containers' allocations." },
    { text: "Per replica — containers inside share one pool", correct: false,
      explanation: "Each container declares its own CPU/memory." },
    { text: "Per revision — all replicas share the revision's allocation", correct: false,
      explanation: "Allocations are per container, multiplied by replicas." },
    { text: "Per environment — apps compete for a global pool", correct: false,
      explanation: "Environment quotas exist, but the allocation unit is the container." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "How do you calculate total peak processing capacity for a container app?",
  code: null,
  options: [
    { text: "Per-replica resources × maximum replica count — e.g. 0.5 cores × 20 max replicas = 10 total cores", correct: true,
      explanation: "Capacity planning multiplies sizing by scaling ceiling." },
    { text: "Environment quota ÷ number of apps", correct: false,
      explanation: "Peak capacity is app-specific, driven by its own max replicas." },
    { text: "Default resources × number of revisions", correct: false,
      explanation: "Revisions aren't a capacity multiplier — replicas are." },
    { text: "vCPU-seconds consumed last month ÷ 720 hours", correct: false,
      explanation: "That's average usage, not peak capacity." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "What is the difference between the Consumption plan and Dedicated workload profiles?",
  code: null,
  options: [
    { text: "Consumption: serverless pay-per-use on shared compute, ideal for variable workloads. Dedicated: specific reserved VM sizes — required for GPU, >4 cores/>8 GiB, consistent latency, or compliance", correct: true,
      explanation: "The two environment types serve different demand profiles." },
    { text: "Consumption is for dev/test; Dedicated is mandatory for production", correct: false,
      explanation: "Plenty of production workloads run Consumption — the criteria are capability needs, not environment type." },
    { text: "Dedicated bills per request while Consumption bills per VM", correct: false,
      explanation: "Inverted billing models." },
    { text: "Consumption supports only Linux containers, Dedicated adds Windows", correct: false,
      explanation: "OS support isn't the differentiator." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "What is the most effective cost optimization for intermittent workloads?",
  code: null,
  options: [
    { text: "Scale-to-zero (`--min-replicas 0`) — no compute charges at zero, combined with reliable event-driven triggers to restart when work arrives", correct: true,
      explanation: "Zero replicas = zero compute cost." },
    { text: "Reserved capacity purchased for one year", correct: false,
      explanation: "Reservations reward *steady* usage — the opposite of intermittent." },
    { text: "Lowering the polling interval to reduce scaler overhead", correct: false,
      explanation: "Polling costs are negligible and the interval isn't configurable anyway." },
    { text: "Running one small always-on replica instead of scaling", correct: false,
      explanation: "Always-on baseline is exactly the cost scale-to-zero eliminates." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "What is the recommended starting point for resource allocation?",
  code: null,
  options: [
    { text: "Start with the defaults (0.25 cores, 0.5 GiB) and increase only when you observe throttling, OOM errors, or degradation correlated with resources", correct: true,
      explanation: "Data-driven sizing beats pre-optimization on assumptions." },
    { text: "Start at the Consumption maximum and shrink monthly", correct: false,
      explanation: "You'd overpay from day one — grow from evidence instead." },
    { text: "Match the model vendor's recommended VM size", correct: false,
      explanation: "VM sizing guides don't map to per-container allocations." },
    { text: "Benchmark locally with Docker stats and double it", correct: false,
      explanation: "Rules of thumb lose to observing the real workload under representative load." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "How do you eliminate cold start latency for latency-sensitive applications?",
  code: null,
  options: [
    { text: "Set a minimum replica count of at least 1 (`--min-replicas 1`) so a replica is always available", correct: true,
      explanation: "The baseline cost buys away the cold-start penalty." },
    { text: "Enable the Always-on setting in the app configuration", correct: false,
      explanation: "Tricky — Always-on is App Service vocabulary; Container Apps uses min replicas." },
    { text: "Increase CPU allocation so startup completes faster", correct: false,
      explanation: "More CPU shortens startup a bit but a cold start still happens." },
    { text: "Reduce the cool-down period to zero", correct: false,
      explanation: "The cool-down delays scale-down; it can't prevent cold starts once at zero." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "What is the trade-off between larger vs. smaller per-replica resource allocations?",
  code: null,
  options: [
    { text: "Larger replicas: fewer replicas, less scaling overhead, but coarser granularity (over-provisioning between steps). Smaller: precise scaling but more frequent scaling events", correct: true,
      explanation: "Granularity vs. churn — pick per workload profile." },
    { text: "Larger replicas are always cheaper per unit of work", correct: false,
      explanation: "No per-unit discount exists — cost scales with resource-seconds." },
    { text: "Smaller replicas get scheduled faster on busy environments", correct: false,
      explanation: "Scheduling latency isn't the taught trade-off." },
    { text: "Larger replicas can't scale to zero", correct: false,
      explanation: "Size doesn't affect scale-to-zero eligibility." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 5", source: "flashcard", type: "single",
  question: "What is the maximum replica count per revision in Azure Container Apps?",
  code: null,
  options: [
    { text: "1,000 replicas", correct: true, explanation: "The per-revision scaling ceiling." },
    { text: "100 replicas", correct: false, explanation: "100 is the *inactive revision retention* threshold — the replica max is 1,000." },
    { text: "300 replicas", correct: false, explanation: "Plausible-sounding, but the limit is 1,000." },
    { text: "Unlimited, subject to subscription quota", correct: false, explanation: "A hard per-revision cap exists." }
  ]
},

/* ================= CA3 · Unit 6 — Revision modes and traffic management ================= */
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What is a revision in Azure Container Apps?",
  code: null,
  options: [
    { text: "An immutable snapshot of a container app version — changes require deploying a new revision", correct: true,
      explanation: "Immutability is what makes rollback and traffic splitting trustworthy." },
    { text: "A git-style diff between two configurations", correct: false,
      explanation: "Revisions are full snapshots, not diffs." },
    { text: "A backup of the app taken daily by the platform", correct: false,
      explanation: "Revisions are created by *changes*, not schedules." },
    { text: "A mutable working copy you edit before publishing", correct: false,
      explanation: "The exact opposite — revisions can't be modified after creation." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What is the difference between revision-scope and application-scope changes?",
  code: null,
  options: [
    { text: "Revision-scope changes (image, scale rules, env vars — the `template` section) create a new revision; application-scope changes (secrets, ingress, traffic splitting) do not", correct: true,
      explanation: "Knowing the split predicts when a rollout happens." },
    { text: "Revision-scope changes need approval; application-scope apply immediately", correct: false,
      explanation: "No approval workflow — the difference is whether a new revision is born." },
    { text: "Application-scope changes create revisions; template changes apply in place", correct: false,
      explanation: "Exactly inverted." },
    { text: "Both create new revisions; they differ only in traffic behavior", correct: false,
      explanation: "Application-scope changes never create revisions." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "How does zero-downtime deployment work in single revision mode?",
  code: null,
  options: [
    { text: "The old revision keeps running and receiving traffic while the new one starts; once healthy and at matching replica count, traffic shifts automatically and the old revision deactivates", correct: true,
      explanation: "Automatic and safe — but no traffic splitting or gradual rollout." },
    { text: "Traffic is paused for a sub-second switchover window", correct: false,
      explanation: "No pause occurs — both revisions overlap during the transition." },
    { text: "A staging slot receives the new version, then swaps", correct: false,
      explanation: "Slots are App Service — Container Apps overlaps revisions instead." },
    { text: "The platform replays buffered requests after the switch", correct: false,
      explanation: "No request buffering — continuity comes from the overlap." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What does multiple revision mode enable, and which command activates it?",
  code: null,
  options: [
    { text: "Several revisions active simultaneously — canary releases, blue-green deployments, A/B testing; enabled via az containerapp update --revision-mode multiple", correct: true,
      explanation: "Each active revision receives traffic and scales independently." },
    { text: "Longer revision history; enabled via --max-inactive-revisions", correct: false,
      explanation: "Retention is a separate setting — mode changes what's *active*." },
    { text: "Parallel environments per revision; enabled via az containerapp env fork", correct: false,
      explanation: "`env fork` is invented." },
    { text: "Automatic rollbacks; enabled via --auto-rollback", correct: false,
      explanation: "No auto-rollback flag exists." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What are the two revision states and how do they affect resources?",
  code: null,
  options: [
    { text: "Active — can receive traffic and scale (consumes resources). Inactive — no resources, no traffic, but available for reactivation (up to 100 retained)", correct: true,
      explanation: "Inactive revisions are free rollback insurance." },
    { text: "Running and stopped — both consume storage billing", correct: false,
      explanation: "Wrong names, and inactive revisions don't bill compute." },
    { text: "Primary and secondary — secondary receives mirrored traffic", correct: false,
      explanation: "Traffic mirroring isn't a revision state concept." },
    { text: "Draft and published — drafts are editable", correct: false,
      explanation: "Revisions are immutable — no draft state exists." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What CLI command splits traffic 80/20 between two revisions?",
  code: null,
  options: [
    { text: "az containerapp ingress traffic set --name <app> --resource-group <rg> --revision-weight <rev1>=80 <rev2>=20", correct: true,
      explanation: "Weights must sum to 100; use `latest=<weight>` to auto-target new deployments." },
    { text: "az containerapp revision split --weights <rev1>:80,<rev2>:20", correct: false,
      explanation: "`revision split` doesn't exist — traffic is ingress configuration." },
    { text: "az containerapp update --traffic <rev1>=80 <rev2>=20", correct: false,
      explanation: "Traffic weights aren't an `update` flag." },
    { text: "az containerapp ingress update --split 80/20", correct: false,
      explanation: "`--split` is invented; the subcommand is `ingress traffic set`." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What is the canary deployment pattern with traffic splitting?",
  code: null,
  options: [
    { text: "Send a small percentage (5–10%) to the new revision, monitor errors and performance, gradually increase, and roll back by shifting all traffic to the stable revision if needed", correct: true,
      explanation: "Progressive exposure with a fast escape hatch." },
    { text: "Deploy to 50% immediately to get statistically significant results", correct: false,
      explanation: "Canary starts SMALL — 50% doubles the blast radius of a bad release." },
    { text: "Route only internal employee traffic to the new revision via a header", correct: false,
      explanation: "Header-based routing isn't Container Apps traffic splitting — weights are percentage-based." },
    { text: "Deploy the canary to a separate environment and compare dashboards", correct: false,
      explanation: "That's a shadow environment pattern, not canary traffic splitting." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What is a revision label and what are its two key use cases?",
  code: null,
  options: [
    { text: "A named endpoint routing directly to a specific revision regardless of traffic splitting — used for canary testing (share the label URL with testers) and blue-green deployments (move the label atomically)", correct: true,
      explanation: "Labels create stable URLs pinned to a revision." },
    { text: "A metadata tag for filtering revisions in the CLI — used for cost reporting and cleanup", correct: false,
      explanation: "Labels are routable endpoints, not just metadata." },
    { text: "A Kubernetes label applied to replica pods — used for affinity and monitoring", correct: false,
      explanation: "The underlying Kubernetes isn't exposed." },
    { text: "An alias for the app FQDN — used for custom domains", correct: false,
      explanation: "Custom domains are separate; labels target *revisions*." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What are the naming rules for revision labels?",
  code: null,
  options: [
    { text: "Start with a letter; lowercase alphanumerics and dashes only; no consecutive dashes; max 64 characters", correct: true,
      explanation: "DNS-friendly constraints since labels become URLs." },
    { text: "Any UTF-8 string up to 256 characters", correct: false,
      explanation: "Labels are URL components — far stricter than free text." },
    { text: "Uppercase letters allowed, max 32 characters", correct: false,
      explanation: "Lowercase only, and the cap is 64." },
    { text: "Must match the revision name suffix exactly", correct: false,
      explanation: "Labels are independent names — that's their point." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "Why might two active revisions with a 50/50 split use more resources than one revision at 100%?",
  code: null,
  options: [
    { text: "Each revision maintains its own minimum replicas (2× minReplicas total), and each sees only half the traffic — possibly not enough to trigger the scale-out that full traffic would", correct: true,
      explanation: "Split traffic changes both the floor and the scaling dynamics." },
    { text: "The platform adds a 20% overhead surcharge for split traffic", correct: false,
      explanation: "No surcharge exists — the effect is structural." },
    { text: "Traffic splitting requires a dedicated load-balancer replica", correct: false,
      explanation: "Ingress routing doesn't consume your replicas." },
    { text: "It can't — two revisions always consume exactly the same total", correct: false,
      explanation: "The min-replica floor per revision proves otherwise." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "What is the recommended workflow before adding a new revision to traffic splitting?",
  code: null,
  options: [
    { text: "Assign a revision label and validate through direct label URL access first — then add it to traffic splitting", correct: true,
      explanation: "Never expose unvalidated changes to production traffic percentages." },
    { text: "Give it 1% of traffic immediately since that's effectively zero risk", correct: false,
      explanation: "1% of production users is not zero — label validation risks none." },
    { text: "Run it in single revision mode first, then switch modes", correct: false,
      explanation: "Mode switching mid-rollout adds churn without the validation benefit of labels." },
    { text: "Duplicate the app and test the copy", correct: false,
      explanation: "App duplication drifts from production config — labels test the real thing." }
  ]
},
{
  group: "ca", module: "CA3 · Unit 6", source: "flashcard", type: "single",
  question: "Why should old revisions be deactivated promptly after a traffic transition, and how should you move through percentages?",
  code: null,
  options: [
    { text: "Active revisions scale independently and consume resources (min replicas included) — move quickly (deploy → 10% → 50% → 100%) and deactivate the old revision after the transition", correct: true,
      explanation: "Inactive revisions stay available for rollback at zero cost." },
    { text: "Old revisions leak secrets if left active — rotate keys at each step", correct: false,
      explanation: "Secrets aren't the issue; resource consumption is." },
    { text: "Old revisions block new deployments — hold at 50/50 for a week to be safe", correct: false,
      explanation: "They block nothing, and extended 50/50 doubles baseline cost." },
    { text: "Deactivation is automatic after 24 hours — no action needed", correct: false,
      explanation: "In multiple revision mode, deactivation is your responsibility." }
  ]
},

/* ================= CA3 · Quiz (module assessment) ================= */
{
  group: "ca", module: "CA3 · Quiz", source: "quiz", type: "single",
  question: "A developer wants to configure a container app that processes messages from an Azure Service Bus queue and scales to zero replicas when no messages are present. Which scaling configuration meets this requirement?",
  code: null,
  options: [
    { text: "Set `--min-replicas 0` with an `azure-servicebus` scale rule", correct: true,
      explanation: "The event-driven scaler wakes the app on queue messages and supports scale-to-zero." },
    { text: "Set `--min-replicas 0` with an HTTP scale rule", correct: false,
      explanation: "HTTP rules react to web traffic — queue messages would never wake the app." },
    { text: "Set `--min-replicas 0` with a CPU scale rule", correct: false,
      explanation: "CPU rules can't scale to zero at all — one replica must run to measure utilization." },
    { text: "Set `--min-replicas 1` with an `azure-servicebus` scale rule", correct: false,
      explanation: "Tricky — right scaler, but min 1 defeats the scale-to-zero requirement." }
  ]
},
{
  group: "ca", module: "CA3 · Quiz", source: "quiz", type: "single",
  question: "A development team wants to ensure their container app has five replicas ready before the morning traffic spike at 8 AM, while still allowing scale-to-zero overnight. Which scaling approach meets this requirement?",
  code: null,
  options: [
    { text: "Configure a cron scale rule combined with an HTTP scale rule", correct: true,
      explanation: "Cron sets the 5-replica baseline before 8 AM; HTTP handles spikes; outside the window the app scales to zero." },
    { text: "Set minimum replicas to five with an HTTP scale rule", correct: false,
      explanation: "A permanent min of 5 kills the overnight scale-to-zero requirement." },
    { text: "Configure a CPU scale rule with a low utilization threshold", correct: false,
      explanation: "CPU rules can't scale to zero and can't pre-scale on a schedule." },
    { text: "Schedule an Azure Automation runbook that updates --min-replicas twice a day", correct: false,
      explanation: "Tricky — workable DIY, but the platform-native answer is the cron scaler combination." }
  ]
},
{
  group: "ca", module: "CA3 · Quiz", source: "quiz", type: "single",
  question: "A team is deploying a new version of their container app and wants to send 10% of traffic to the new version for validation before full rollout. What must they configure?",
  code: null,
  options: [
    { text: "Enable multiple revision mode and configure traffic splitting with revision weights", correct: true,
      explanation: "Canary rollouts need several active revisions plus `ingress traffic set --revision-weight`." },
    { text: "Use single revision mode with zero-downtime deployment", correct: false,
      explanation: "Single mode shifts 100% of traffic automatically — no partial rollout possible." },
    { text: "Configure a cron scale rule to schedule traffic shifts", correct: false,
      explanation: "Cron rules control replica counts, never traffic distribution." },
    { text: "Create a revision label and share its URL with 10% of users", correct: false,
      explanation: "Tricky — labels are for *tester* validation; percentage-based rollout requires traffic weights." }
  ]
},
{
  group: "ca", module: "CA3 · Quiz", source: "quiz", type: "single",
  question: "When configuring KEDA scale rules for Azure services, which authentication method is recommended for production workloads?",
  code: null,
  options: [
    { text: "Managed identity with `--scale-rule-identity`", correct: true,
      explanation: "No secret rotation, less credential exposure, aligned with Azure RBAC (e.g. Service Bus Data Receiver)." },
    { text: "Connection strings stored as container app secrets", correct: false,
      explanation: "Works, but carries rotation duty and exposure risk — second choice behind managed identity." },
    { text: "Anonymous access without authentication", correct: false,
      explanation: "Unauthenticated access to messaging services is not an option in production." },
    { text: "A shared access signature embedded in the scale rule metadata", correct: false,
      explanation: "Credentials never belong in plain metadata — that's what secrets and identities are for." }
  ]
}
);

