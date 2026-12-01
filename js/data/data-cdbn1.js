/* AI-200 Quiz Trainer — data: Cosmos DB for NoSQL (CDBN1) — Build queries
   Sources: flashcards CDBN1 Units 2-4 (translated FR→EN) + Questions/CDBN1 Module Assessment */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= CDBN1 · Unit 2 — Explore Cosmos DB for NoSQL ================= */
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the resource hierarchy in Azure Cosmos DB for NoSQL?",
  code: null,
  options: [
    { text: "Account → Database → Container → Items", correct: true,
      explanation: "The account is the top-level management unit (unique DNS endpoint), databases are logical namespaces, containers are the scalability unit storing JSON documents, items are the documents." },
    { text: "Account → Container → Database → Items", correct: false,
      explanation: "Databases contain containers, not the other way around." },
    { text: "Subscription → Database → Collection → Documents", correct: false,
      explanation: "Tricky — 'collection' and 'document' are legacy MongoDB-API vocabulary; the NoSQL API hierarchy starts at the account." },
    { text: "Account → Database → Partition → Items", correct: false,
      explanation: "Partitions are a physical distribution detail inside containers, not a hierarchy level you manage." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "multi",
  question: "What do you configure at the Cosmos DB account level?",
  code: null,
  options: [
    { text: "Default consistency level", correct: true, explanation: "Consistency defaults apply account-wide (overridable per request)." },
    { text: "Geo-replication regions", correct: true, explanation: "Regions are added or removed on the account." },
    { text: "Network access policies", correct: true, explanation: "Firewall/private access is account-level configuration." },
    { text: "Partition keys", correct: false, explanation: "Partition keys are declared per container at creation time." },
    { text: "Indexing policies", correct: false, explanation: "Indexing policies belong to containers, not the account." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "What is a container in Cosmos DB and what are its characteristics?",
  code: null,
  options: [
    { text: "The fundamental unit of scalability — requires a partition key, is schema-agnostic, and distributes data across physical partitions", correct: true,
      explanation: "Documents of different structures can coexist in one container." },
    { text: "A strongly-typed table whose schema is validated on every insert", correct: false,
      explanation: "Containers are schema-agnostic — no schema validation happens." },
    { text: "A single physical storage node hosting up to 50 GB", correct: false,
      explanation: "A container spans MANY physical partitions — it isn't one node." },
    { text: "A logical namespace grouping databases", correct: false,
      explanation: "Inverted — databases group containers." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "What is a partition key and why is it critical?",
  code: null,
  options: [
    { text: "The JSON property that determines how data distributes across physical partitions — it must have high cardinality for balanced distribution", correct: true,
      explanation: "Many distinct values spread the load; few values concentrate it." },
    { text: "The primary key that uniquely identifies each document", correct: false,
      explanation: "That's the `id` property — the partition key governs distribution, and uniqueness is the (partition key + id) pair." },
    { text: "An encryption key protecting a partition's data at rest", correct: false,
      explanation: "Nothing cryptographic — it's a routing/distribution property." },
    { text: "The index used to accelerate cross-partition queries", correct: false,
      explanation: "Indexes are separate; the partition key *avoids* cross-partition queries." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "multi",
  question: "Which pitfalls should you avoid when choosing a partition key?",
  code: null,
  options: [
    { text: "Low-cardinality properties, e.g. a boolean `isActive` (only 2 partitions)", correct: true,
      explanation: "Few distinct values cap the distribution at few logical partitions." },
    { text: "Time-based keys that create hot partitions during activity peaks", correct: true,
      explanation: "All current writes land on the same 'today' partition." },
    { text: "High-cardinality properties like `userId`", correct: false,
      explanation: "Inverted — high cardinality is exactly what you WANT." },
    { text: "Properties that appear in WHERE clauses", correct: false,
      explanation: "Filtering by the partition key is a *benefit* (single-partition routing), not a pitfall." },
    { text: "Keys shorter than 8 characters", correct: false,
      explanation: "Invented rule — key length is irrelevant." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "Can you change the partition key of a container after its creation?",
  code: null,
  options: [
    { text: "No — you must create a new container and migrate the data", correct: true,
      explanation: "The partition key is immutable, which is why choosing it well matters so much." },
    { text: "Yes, via an asynchronous background transformation like indexing policy changes", correct: false,
      explanation: "Tricky — indexing policies transform in place; partition keys never do." },
    { text: "Yes, but only if the container is empty", correct: false,
      explanation: "Even empty, the container's partition key can't be edited — recreate instead." },
    { text: "Yes, once per container lifetime with `az cosmosdb container update --partition-key`", correct: false,
      explanation: "No such capability exists in the CLI or elsewhere." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "What is a RU/s in Cosmos DB?",
  code: null,
  options: [
    { text: "Request Units per second — a capacity measure abstracting CPU, memory, and IOPS; each operation consumes RUs based on complexity, size, and consistency", correct: true,
      explanation: "One currency for all resource consumption." },
    { text: "Replication Units per second — the cross-region sync bandwidth", correct: false,
      explanation: "Invented expansion — RU means Request Unit." },
    { text: "The number of concurrent requests a container accepts", correct: false,
      explanation: "RUs measure work, not connection concurrency." },
    { text: "Rows updated per second, the write throughput ceiling", correct: false,
      explanation: "RUs cover reads, writes, and queries alike — not just writes." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "At which levels can you provision throughput in Cosmos DB?",
  code: null,
  options: [
    { text: "At the database level (shared across its containers) or at the container level (dedicated) — both support manual or autoscale", correct: true,
      explanation: "Shared throughput spreads RU/s across up to 25 containers; dedicated guarantees a container its own capacity." },
    { text: "Only at the account level, divided automatically among databases", correct: false,
      explanation: "Accounts don't hold throughput — databases and containers do." },
    { text: "Only at the container level; databases have no throughput concept", correct: false,
      explanation: "Shared database-level throughput is a real option." },
    { text: "Per partition, with a fixed 10,000 RU/s each", correct: false,
      explanation: "10,000 RU/s is a physical-partition *limit*, not a provisioning level you choose." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the difference between manual and autoscale throughput?",
  code: null,
  options: [
    { text: "Manual provisions a fixed RU/s; autoscale scales between 10% and 100% of the configured maximum based on demand — ideal for unpredictable loads like AI inference traffic", correct: true,
      explanation: "Autoscale absorbs spiky traffic without manual re-provisioning." },
    { text: "Manual bills per hour; autoscale bills per request", correct: false,
      explanation: "Both bill on provisioned/scaled RU/s — the billing unit doesn't change." },
    { text: "Autoscale scales between 0% and 100%, reaching zero when idle", correct: false,
      explanation: "Tricky — the floor is 10% of max, never zero (that's serverless territory)." },
    { text: "Manual is per container only; autoscale is per database only", correct: false,
      explanation: "Both modes exist at both levels." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the minimum throughput for a dedicated container with manual provisioning?",
  code: null,
  options: [
    { text: "400 RU/s", correct: true,
      explanation: "400 RU/s is also the shared-database minimum (spread over up to 25 containers); autoscale's minimum maximum is 1,000 RU/s." },
    { text: "100 RU/s", correct: false,
      explanation: "100 RU/s is where autoscale can scale *down* to, not a manual minimum." },
    { text: "1,000 RU/s", correct: false,
      explanation: "That's the minimum *maximum* for autoscale, not the manual floor." },
    { text: "50 RU/s", correct: false,
      explanation: "Below any real minimum." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "multi",
  question: "Which system properties does Cosmos DB add to every item?",
  code: null,
  options: [
    { text: "`_rid` — internal resource identifier", correct: true, explanation: "System-assigned internal ID." },
    { text: "`_etag` — tag for optimistic concurrency control", correct: true, explanation: "Updated on every modification." },
    { text: "`_ts` — Unix timestamp of the last modification", correct: true, explanation: "Powers change tracking and TTL calculations." },
    { text: "`_pk` — materialized partition key value", correct: false, explanation: "Invented — the partition key lives in your own JSON property." },
    { text: "`_version` — monotonic document version number", correct: false, explanation: "No version counter exists; concurrency uses `_etag`." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the `_etag` field used for in Cosmos DB?",
  code: null,
  options: [
    { text: "Optimistic concurrency control — supply the etag you read; if the item changed meanwhile, the update fails with a conflict, preventing lost updates", correct: true,
      explanation: "Pass it via `if_match=item[\"_etag\"]` on replace operations." },
    { text: "Cache expiration — CDNs use it to invalidate stale documents", correct: false,
      explanation: "HTTP ETags inspired the name, but here it guards concurrent writes." },
    { text: "Deduplication of identical documents at insert time", correct: false,
      explanation: "No dedup mechanism uses etags." },
    { text: "Ordering the change feed within a partition", correct: false,
      explanation: "Feed ordering relies on internal LSNs/`_ts`, not etags." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "multi",
  question: "Which factors influence RU consumption?",
  code: null,
  options: [
    { text: "Document size", correct: true, explanation: "Bigger documents cost more to read and write." },
    { text: "Indexing policy — more indexes mean more RUs on writes", correct: true, explanation: "Every indexed path adds write overhead." },
    { text: "Consistency level — Strong/Bounded staleness cost more", correct: true, explanation: "Quorum reads hit 2 replicas → 2× read cost." },
    { text: "Cross-partition queries vs single-partition queries", correct: true, explanation: "Fan-out across partitions multiplies the cost." },
    { text: "The number of Azure regions where the account exists", correct: false, explanation: "Tricky — replication affects the bill overall, but not the RU charge of an individual operation." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the typical RU cost of a point read (direct read by id + partition key) on a 1 KB item?",
  code: null,
  options: [
    { text: "About 1 RU — the minimum cost of any operation", correct: true,
      explanation: "The point read is the cheapest possible operation in Cosmos DB." },
    { text: "About 5 RUs, the same as a simple query", correct: false,
      explanation: "Tricky — a *query* returning the same item costs ~3× more; the point read is ~1 RU." },
    { text: "About 10 RUs", correct: false,
      explanation: "That's closer to a small write, not a point read." },
    { text: "0 RUs — point reads are free under 1 KB", correct: false,
      explanation: "Nothing is free; 1 RU is the floor." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 2", source: "flashcard", type: "single",
  question: "How do you access the RU consumption of an operation in the SDK?",
  code: null,
  options: [
    { text: "Via the `x-ms-request-charge` response header returned after each operation", correct: true,
      explanation: "In Python: `container.client_connection.last_response_headers`." },
    { text: "Via the `x-ms-ru-consumed` response header", correct: false,
      explanation: "Plausible name, but the real header is `x-ms-request-charge`." },
    { text: "By querying the system container `_billing` in each database", correct: false,
      explanation: "No such system container exists." },
    { text: "Only through Azure Monitor metrics with a 5-minute delay", correct: false,
      explanation: "Monitor aggregates exist, but the per-operation charge is available immediately in the response." }
  ]
},

/* ================= CDBN1 · Unit 3 — Implement the SDK ================= */
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "What is the main entry class of the Python SDK for Cosmos DB?",
  code: null,
  options: [
    { text: "CosmosClient — it manages connection pooling, request routing, and failover", correct: true,
      explanation: "Created with the account endpoint and credentials: `CosmosClient(endpoint, credential=key)`." },
    { text: "CosmosConnection — the low-level TCP session manager", correct: false,
      explanation: "Invented class name." },
    { text: "DocumentClient — the modern replacement for CosmosClient", correct: false,
      explanation: "Inverted — DocumentClient is the *legacy* name from old SDKs." },
    { text: "AzureCosmosFactory — builds per-database clients", correct: false,
      explanation: "No factory class exists; CosmosClient is the single entry point." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "What is the endpoint format of a Cosmos DB account?",
  code: null,
  options: [
    { text: "https://<account-name>.documents.azure.com:443/", correct: true,
      explanation: "The account's unique DNS endpoint." },
    { text: "https://<account-name>.cosmos.azure.com:443/", correct: false,
      explanation: "Plausible — `cosmos.azure.com` hosts the portal/data explorer, but the data endpoint is `documents.azure.com`." },
    { text: "https://cosmosdb.azure.com/<account-name>/", correct: false,
      explanation: "The account is a subdomain, not a path." },
    { text: "tcp://<account-name>.documents.azure.com:10255", correct: false,
      explanation: "Port 10255 belongs to the MongoDB API surface, not NoSQL over HTTPS." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "What are the two main authentication methods in Cosmos DB?",
  code: null,
  options: [
    { text: "Account keys (shared secrets with full access, simple for dev) and Microsoft Entra ID RBAC (identity-based, recommended in production)", correct: true,
      explanation: "Entra ID supports conditional access, audit logs, and managed identity." },
    { text: "SAS tokens and connection strings", correct: false,
      explanation: "SAS tokens are a Storage concept — Cosmos DB uses keys or Entra ID." },
    { text: "Client certificates and API keys", correct: false,
      explanation: "Neither is a Cosmos DB auth mechanism." },
    { text: "OAuth device flow and account keys", correct: false,
      explanation: "Device flow is an interactive login flow, not a Cosmos DB data-plane method." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "What is the advantage of `DefaultAzureCredential` for Entra ID authentication?",
  code: null,
  options: [
    { text: "It automatically selects the appropriate credential per environment — Azure CLI/Visual Studio locally, managed identity in production — one code path everywhere", correct: true,
      explanation: "No environment-specific authentication code to maintain." },
    { text: "It caches the account keys locally so they never transit the network", correct: false,
      explanation: "DefaultAzureCredential is about Entra ID tokens, not account keys." },
    { text: "It rotates account keys automatically every 90 days", correct: false,
      explanation: "Key rotation is a separate operational task — unrelated to this class." },
    { text: "It grants temporary Contributor rights on the subscription", correct: false,
      explanation: "It acquires tokens for the identity's *existing* roles — it never grants rights." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "Which built-in RBAC data roles exist for Cosmos DB?",
  code: null,
  options: [
    { text: "Cosmos DB Built-in Data Reader (reads) and Cosmos DB Built-in Data Contributor (read/write)", correct: true,
      explanation: "The two built-in data-plane roles for Entra ID auth." },
    { text: "Cosmos DB Query Executor and Cosmos DB Admin", correct: false,
      explanation: "Invented role names." },
    { text: "AcrPull and AcrPush", correct: false,
      explanation: "Those are Container Registry roles — wrong service." },
    { text: "Data Owner, Data Writer, and Data Viewer", correct: false,
      explanation: "That trio resembles Storage/Event Hubs role naming, not Cosmos DB's." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "Why should you reuse a single `CosmosClient` instance?",
  code: null,
  options: [
    { text: "The client maintains connection pools, caches routing information, and manages background operations — a new client per request adds latency and can exhaust connections", correct: true,
      explanation: "Create once, share everywhere (singleton pattern)." },
    { text: "Azure bills per client instantiation", correct: false,
      explanation: "No billing is tied to client creation — the cost is performance." },
    { text: "Multiple clients cause write conflicts on the same container", correct: false,
      explanation: "Concurrency is handled server-side regardless of client count." },
    { text: "The SDK refuses to create more than one client per process", correct: false,
      explanation: "It allows it — which is exactly why the guidance matters." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "How do you get a container reference via the SDK without any network call?",
  code: null,
  options: [
    { text: "Via `get_database_client()` and `get_container_client()` — they return lightweight objects without validating the resource exists", correct: true,
      explanation: "Validation happens lazily on the first actual operation." },
    { text: "Via `read_database()` and `read_container()`", correct: false,
      explanation: "Tricky — the `read_*` methods DO make network calls to fetch resource properties." },
    { text: "Via `connect_container(cached=True)`", correct: false,
      explanation: "Invented method." },
    { text: "It's impossible — every SDK accessor validates existence remotely", correct: false,
      explanation: "The `get_*_client` accessors are explicitly offline." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "What is the difference between `create_database()` and `create_database_if_not_exists()`?",
  code: null,
  options: [
    { text: "`create_database()` fails with HTTP 409 if the database exists; `create_database_if_not_exists()` creates or returns the existing one — idempotent, recommended for initialization", correct: true,
      explanation: "Idempotent setup code survives re-runs." },
    { text: "The second one also creates the containers declared in a template", correct: false,
      explanation: "It only handles the database resource." },
    { text: "`create_database()` is synchronous, the other asynchronous", correct: false,
      explanation: "Sync/async depends on which SDK client you use, not the method pair." },
    { text: "They're identical; the long name is a deprecated alias", correct: false,
      explanation: "Their failure semantics differ — that's the whole point." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "Which parameters are required to create a container?",
  code: null,
  options: [
    { text: "`id` (container name) and `partition_key` (JSON path via `PartitionKey(path=\"/...\")`); `offer_throughput` is optional for dedicated throughput", correct: true,
      explanation: "Name + partition key are the two mandatory design decisions." },
    { text: "`id`, `partition_key`, and `indexing_policy`", correct: false,
      explanation: "Indexing policy is optional — a default policy indexes everything." },
    { text: "`id` only — the partition key can be added later", correct: false,
      explanation: "The partition key is immutable and required at creation." },
    { text: "`id`, `schema`, and `throughput`", correct: false,
      explanation: "Containers are schema-agnostic — no schema parameter exists." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "How do you configure autoscale throughput when creating a container?",
  code: null,
  options: [
    { text: "Via `ThroughputProperties(auto_scale_max_throughput=4000)` — autoscale between 400 and 4000 RU/s", correct: true,
      explanation: "The floor is 10% of the configured maximum." },
    { text: "Via `offer_throughput=4000, autoscale=True`", correct: false,
      explanation: "`autoscale` isn't a flag — autoscale uses the ThroughputProperties object." },
    { text: "Via `ThroughputProperties(min_throughput=400, max_throughput=4000)`", correct: false,
      explanation: "You only set the max; the 10% floor is derived automatically." },
    { text: "Autoscale can only be enabled in the portal after creation", correct: false,
      explanation: "The SDK supports it directly at creation." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "Which write methods does the SDK provide, and when should each be used?",
  code: null,
  options: [
    { text: "`create_item()` (fails with 409 if id exists), `upsert_item()` (insert or replace — ideal for caches/sync), `replace_item()` (fails if absent, supports `if_match` etag)", correct: true,
      explanation: "Three methods, three failure semantics — pick by intent." },
    { text: "`insert_item()`, `update_item()`, and `merge_item()`", correct: false,
      explanation: "None of those method names exist in the SDK." },
    { text: "`create_item()` and `patch_item()` only — replace was removed", correct: false,
      explanation: "`replace_item()` is alive and well (patch also exists, but replace wasn't removed)." },
    { text: "A single `save_item()` with a mode parameter", correct: false,
      explanation: "Invented unified method." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "Which read method is the most efficient and why?",
  code: null,
  options: [
    { text: "`read_item(item=\"id\", partition_key=\"value\")` — a point read routing directly to the right partition without query parsing, ~1 RU for 1 KB", correct: true,
      explanation: "Raises `CosmosResourceNotFoundError` if the item doesn't exist." },
    { text: "`query_items()` with a WHERE on id — the optimizer converts it to a point read", correct: false,
      explanation: "Tricky — even an id-filtered query goes through the query engine and costs more RUs." },
    { text: "`read_all_items()` filtered client-side for small containers", correct: false,
      explanation: "Reading everything to find one item is the least efficient pattern possible." },
    { text: "`read_item(item=\"id\")` — the partition key is inferred from the id", correct: false,
      explanation: "The partition key can't be inferred; it's a required parameter." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 3", source: "flashcard", type: "single",
  question: "How do you delete an item via the SDK?",
  code: null,
  options: [
    { text: "delete_item(item=\"id\", partition_key=\"value\") — requires both id and partition key; raises CosmosResourceNotFoundError if absent", correct: true,
      explanation: "Like reads, deletes address items by the (id, partition key) pair." },
    { text: "delete_item(item=\"id\") — the partition key is optional for deletes", correct: false,
      explanation: "The partition key is required to route the operation." },
    { text: "remove_item(query=\"SELECT...\") — delete by query predicate", correct: false,
      explanation: "No query-based delete exists in the SDK." },
    { text: "container.delete(item) — passing the full document", correct: false,
      explanation: "Wrong method name and signature." }
  ]
},

/* ================= CDBN1 · Unit 4 — Query Cosmos DB ================= */
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "What is the basic query syntax of Cosmos DB for NoSQL?",
  code: null,
  options: [
    { text: "SQL extended for JSON — alias the collection in FROM (`SELECT * FROM products p`) and project fields with `SELECT p.id, p.name`", correct: true,
      explanation: "Familiar SQL keywords operating over JSON documents." },
    { text: "MongoDB-style find() filters expressed as JSON", correct: false,
      explanation: "That's the MongoDB API — the NoSQL API speaks SQL." },
    { text: "GraphQL queries with a schema generated from documents", correct: false,
      explanation: "No GraphQL surface exists in Cosmos DB." },
    { text: "OData query strings on the REST endpoint", correct: false,
      explanation: "OData conventions aren't the query language here." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you execute a query via the Python SDK?",
  code: null,
  options: [
    { text: "container.query_items(query=query, enable_cross_partition_query=True) — returns an iterator", correct: true,
      explanation: "Iterate the result, or use `.by_page()` for pagination." },
    { text: "container.execute_sql(query) — returns a list", correct: false,
      explanation: "`execute_sql` doesn't exist." },
    { text: "client.query(container, query) — queries go through the client", correct: false,
      explanation: "Queries are container-level operations." },
    { text: "container.find(query_dict)", correct: false,
      explanation: "`find` is MongoDB vocabulary." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "multi",
  question: "Which string functions can you use in WHERE filters?",
  code: null,
  options: [
    { text: "CONTAINS, e.g. `CONTAINS(p.name, \"Speaker\")`", correct: true, explanation: "Substring matching." },
    { text: "STARTSWITH and ENDSWITH", correct: true, explanation: "Prefix and suffix matching." },
    { text: "UPPER / LOWER", correct: true, explanation: "Case manipulation for case-insensitive comparisons." },
    { text: "LIKE with % wildcards as the primary pattern operator", correct: false, explanation: "Tricky — a LIKE keyword exists in newer versions, but the taught filter set is CONTAINS/STARTSWITH/ENDSWITH; % patterns aren't the norm here." },
    { text: "REGEXP_MATCH with full PCRE support", correct: false, explanation: "Invented — RegexMatch exists in some form but not full PCRE, and it's not in this unit's toolbox." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you filter by several possible values of a property?",
  code: null,
  options: [
    { text: "With the IN operator: WHERE p.categoryId IN (\"electronics\", \"appliances\", \"computers\")", correct: true,
      explanation: "IN tests membership in a value list." },
    { text: "With ANY: WHERE p.categoryId = ANY(\"electronics\", \"appliances\")", correct: false,
      explanation: "ANY isn't a Cosmos DB SQL operator in this form." },
    { text: "With nested ORs only — IN is not supported", correct: false,
      explanation: "IN is supported and cleaner than OR chains." },
    { text: "With ARRAY_CONTAINS(p.categoryId, [...])", correct: false,
      explanation: "Inverted usage — ARRAY_CONTAINS checks values inside a document array, not a literal list." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "Why use parameterized queries in Cosmos DB?",
  code: null,
  options: [
    { text: "Security (injection prevention) and performance (query plan caching for repeated queries with different values)", correct: true,
      explanation: "Syntax: `@paramName` plus `parameters=[{\"name\": \"@param\", \"value\": val}]`." },
    { text: "They're required — literal values are rejected by the query engine", correct: false,
      explanation: "Literals work fine; parameters are a best practice, not a requirement." },
    { text: "They automatically convert data types between JSON and SQL", correct: false,
      explanation: "No type conversion service is involved." },
    { text: "They bypass the RU charge for the query compilation step", correct: false,
      explanation: "Plan caching helps performance, but nothing becomes free." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you route a query to a single partition?",
  code: null,
  options: [
    { text: "Include the partition key in the WHERE clause and pass `partition_key=\"value\"` to `query_items()` (or set `enable_cross_partition_query=False`)", correct: true,
      explanation: "Single-partition routing avoids the fan-out overhead." },
    { text: "Add `WITH PARTITION (\"value\")` at the end of the SQL text", correct: false,
      explanation: "No such SQL clause exists — routing is an SDK-level parameter." },
    { text: "Sort by the partition key so the router picks the right partition", correct: false,
      explanation: "ORDER BY has no influence on routing." },
    { text: "Use `read_item()` — it's the only single-partition operation", correct: false,
      explanation: "Point reads are single-partition, but queries can be too." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "What is the impact of a cross-partition query vs a single-partition query?",
  code: null,
  options: [
    { text: "Cross-partition queries fan out to all partitions, consume more RUs, and have higher latency — prefer single-partition queries whenever possible", correct: true,
      explanation: "Each partition touched adds cost and coordination." },
    { text: "Cross-partition queries are faster because partitions work in parallel", correct: false,
      explanation: "Parallelism doesn't offset the aggregate RU and latency overhead." },
    { text: "They cost the same; only result ordering differs", correct: false,
      explanation: "The cost difference is precisely why partition key design matters." },
    { text: "Cross-partition queries fail unless the container has autoscale", correct: false,
      explanation: "They work on any throughput mode — they're just more expensive." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you sort and paginate results in Cosmos DB?",
  code: null,
  options: [
    { text: "ORDER BY for sorting; `max_item_count` in `query_items()` plus iteration with `.by_page()` for pagination", correct: true,
      explanation: "Pages are fetched lazily as you iterate." },
    { text: "ORDER BY with OFFSET/FETCH exclusively — by_page() is deprecated", correct: false,
      explanation: "OFFSET LIMIT exists in the SQL, but by_page() is the taught SDK pagination and isn't deprecated." },
    { text: "SORT BY and PAGE keywords in the SQL text", correct: false,
      explanation: "Neither keyword exists." },
    { text: "Pagination requires storing a cursor document in the container", correct: false,
      explanation: "Continuation is handled by the SDK — no cursor documents." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "What does the VALUE keyword do in a SELECT?",
  code: null,
  options: [
    { text: "It returns scalars or arrays without an object wrapper — `SELECT VALUE p.name` returns `[\"Smart Speaker\", …]` instead of `[{\"name\": …}]`", correct: true,
      explanation: "Also used with object literals to shape custom JSON results." },
    { text: "It validates that the property exists before returning it", correct: false,
      explanation: "Existence checks use IS_DEFINED, not VALUE." },
    { text: "It casts the property to its declared schema type", correct: false,
      explanation: "There is no schema to cast against." },
    { text: "It deduplicates identical values like DISTINCT", correct: false,
      explanation: "DISTINCT exists separately — VALUE only unwraps." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "Which aggregate functions does Cosmos DB support?",
  code: null,
  options: [
    { text: "COUNT, SUM, AVG, MIN, MAX — always apply filters to limit scope and reduce RUs", correct: true,
      explanation: "The standard five aggregates." },
    { text: "COUNT and SUM only; AVG requires client-side computation", correct: false,
      explanation: "AVG is natively supported." },
    { text: "All T-SQL aggregates including STDEV and VAR", correct: false,
      explanation: "Statistical aggregates like STDEV aren't part of the surface." },
    { text: "GROUP BY aggregations only — bare aggregates are rejected", correct: false,
      explanation: "Bare aggregates work fine (GROUP BY also exists, but isn't required)." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you filter on the presence of a value inside a document array, and how do you join array elements?",
  code: null,
  options: [
    { text: "ARRAY_CONTAINS(p.features, \"wifi\") in the WHERE; and `JOIN f IN p.features` for self-joins on array elements", correct: true,
      explanation: "JOIN…IN unrolls the array so each element can be filtered or projected." },
    { text: "p.features.includes(\"wifi\") and INNER JOIN on a features table", correct: false,
      explanation: "JavaScript methods and relational joins don't apply to document arrays." },
    { text: "CONTAINS(p.features, \"wifi\") — the same function works for arrays", correct: false,
      explanation: "Tricky — CONTAINS is for strings; arrays need ARRAY_CONTAINS." },
    { text: "WHERE \"wifi\" IN p.features — the IN operator handles arrays", correct: false,
      explanation: "IN tests against a literal list, not a document array." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Unit 4", source: "flashcard", type: "multi",
  question: "Which strategies reduce the RU cost of a query?",
  code: null,
  options: [
    { text: "Filter early to shrink the result set as much as possible", correct: true, explanation: "Less data processed = fewer RUs." },
    { text: "Project only the needed fields instead of SELECT *", correct: true, explanation: "Smaller payloads cost less." },
    { text: "Use the partition key to route to a single partition, and TOP to limit results", correct: true, explanation: "Both avoid unnecessary work." },
    { text: "Ensure the indexing policy supports your query patterns", correct: true, explanation: "Missing indexes turn queries into scans." },
    { text: "Prefer cross-partition queries so the load spreads over more partitions", correct: false, explanation: "Inverted — fan-out costs more; spreading load is not the goal of a single query." }
  ]
},

/* ================= CDBN1 · Quiz (module assessment) ================= */
{
  group: "cdbn", module: "CDBN1 · Quiz", source: "quiz", type: "single",
  question: "A developer is designing a container for an AI application that stores user interaction logs. Each document includes a `userId` property. The application frequently retrieves all logs for a specific user. Which partition key selection provides the best performance for this access pattern?",
  code: null,
  options: [
    { text: "Use `userId` as the partition key", correct: true,
      explanation: "High cardinality (one ID per user) and a perfect match with the dominant access pattern — per-user queries become single-partition." },
    { text: "Use a timestamp property as the partition key", correct: false,
      explanation: "Time-based keys create hot partitions during peaks, and per-user queries would fan out across every time partition." },
    { text: "Use a boolean `isProcessed` property as the partition key", correct: false,
      explanation: "Cardinality of 2 caps the container at two logical partitions — the textbook low-cardinality pitfall." },
    { text: "Use a composite `userId_date` synthetic key", correct: false,
      explanation: "Tricky — synthetic keys are a real technique, but here they'd split one user's logs across partitions, breaking the 'all logs for a user' pattern." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Quiz", source: "quiz", type: "single",
  question: "An AI application caches model inference results in Azure Cosmos DB. The application periodically recomputes results and needs to store them regardless of whether a cached entry already exists. Which SDK method handles this requirement most effectively?",
  code: null,
  options: [
    { text: "Use `upsert_item()` to insert or replace the item", correct: true,
      explanation: "Insert-or-replace semantics are idempotent — ideal for caches where entry existence is unknown." },
    { text: "Use `create_item()` to insert the item", correct: false,
      explanation: "Fails with HTTP 409 whenever the cached entry already exists." },
    { text: "Use `replace_item()` to update the item", correct: false,
      explanation: "Fails when the entry does NOT exist yet — the mirror problem of create." },
    { text: "Use `create_item()` inside a try/except that falls back to `replace_item()`", correct: false,
      explanation: "Works but wastes a round-trip and RUs on conflicts — upsert does it in one call." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Quiz", source: "quiz", type: "single",
  question: "An AI application stores product recommendations with document IDs in the format `product-{id}`. The application needs to retrieve a specific recommendation by its known ID and category. Which method provides the most efficient retrieval?",
  code: null,
  options: [
    { text: "Use `read_item()` with the item ID and partition key", correct: true,
      explanation: "A point read — direct partition routing, no query parsing, ~1 RU for a 1 KB item." },
    { text: "Use `query_items()` with a WHERE clause filtering by ID", correct: false,
      explanation: "The query engine parses and plans — several times the RU cost of a point read for the same result." },
    { text: "Use `query_items()` with `enable_cross_partition_query=True`", correct: false,
      explanation: "Worst option: full fan-out across partitions for an item whose location is already known." },
    { text: "Use `read_all_items()` and filter in application code", correct: false,
      explanation: "Reading the whole container for one document maximizes RUs and latency." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Quiz", source: "quiz", type: "single",
  question: "A developer is building a search feature that accepts user-provided filter values. The feature filters products by category and maximum price. What is the primary reason to use parameterized queries instead of string concatenation?",
  code: null,
  options: [
    { text: "Parameterized queries prevent injection attacks and enable query plan caching", correct: true,
      explanation: "Security against user-supplied input plus performance for repeated executions — the two key benefits." },
    { text: "Parameterized queries automatically convert data types", correct: false,
      explanation: "No automatic type conversion happens — values pass through as provided." },
    { text: "Parameterized queries run faster than queries with literal values", correct: false,
      explanation: "Tricky half-truth — plan caching helps repeated queries, but a single execution isn't inherently faster; and it misses the security half." },
    { text: "String concatenation is rejected by the SDK for SELECT statements", correct: false,
      explanation: "Concatenated queries execute fine — which is exactly what makes injection dangerous." }
  ]
},
{
  group: "cdbn", module: "CDBN1 · Quiz", source: "quiz", type: "single",
  question: "A data analyst notices that queries filtering products by price range consume more RUs than expected. The container uses `categoryId` as the partition key. Which optimization would most effectively reduce RU consumption?",
  code: null,
  options: [
    { text: "Add the partition key (`categoryId`) to the WHERE clause to enable single-partition routing", correct: true,
      explanation: "Turning the cross-partition query into a single-partition one eliminates the fan-out overhead." },
    { text: "Remove the ORDER BY clause from the query", correct: false,
      explanation: "Sorting has a modest cost — the fan-out across partitions is the dominant expense here." },
    { text: "Increase the container's provisioned throughput", correct: false,
      explanation: "More RU/s raises the *budget*, not the efficiency — the query still burns the same RUs." },
    { text: "Switch the query to eventual consistency", correct: false,
      explanation: "Tricky — consistency affects read costs (2× vs 1×), but the account default likely already reads 1 replica; the structural fix is partition routing." }
  ]
}
);
