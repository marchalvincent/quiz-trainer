/* AI-200 Quiz Trainer — data: Cosmos DB for NoSQL (CDBN3) — Optimize Query Performance
   Sources: flashcards CDBN3 Units 2-6 (translated FR→EN) + Questions/CDBN3 Module Assessment */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= CDBN3 · Unit 2 — Understand Indexes ================= */
{
  group: "cdbn", module: "CDBN3 · Unit 2", source: "flashcard", type: "single",
  question: "What is the default indexing behavior in Cosmos DB?",
  code: null,
  options: [
    { text: "All fields of every item are automatically indexed with range indexes — any property is queryable without configuration, but useless fields (like embedding arrays) get indexed too", correct: true,
      explanation: "Convenient by default, wasteful for AI workloads with large vectors." },
    { text: "Only `id` and the partition key are indexed until you add paths", correct: false,
      explanation: "Inverted — the default policy includes everything (`/*`)." },
    { text: "Nothing is indexed; the first query on a property triggers index creation", correct: false,
      explanation: "No on-demand index creation exists." },
    { text: "Only scalar properties at the document root are indexed", correct: false,
      explanation: "Default indexing is recursive across nested paths." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the four main index types in Cosmos DB for AI workloads?",
  code: null,
  options: [
    { text: "Range indexes — equality, comparisons, ORDER BY, string functions", correct: true, explanation: "The most common type, covering standard filters." },
    { text: "Composite indexes — multi-property sorting and filtering", correct: true, explanation: "Required for ORDER BY on 2+ fields." },
    { text: "Spatial indexes — geospatial queries (ST_DISTANCE, ST_WITHIN…)", correct: true, explanation: "For geographic data." },
    { text: "Vector indexes — similarity search via VectorDistance (flat, quantizedFlat, diskANN)", correct: true, explanation: "The AI-specific index family." },
    { text: "Columnstore indexes — analytical aggregation acceleration", correct: false, explanation: "Columnstore belongs to SQL Server/Synapse, not Cosmos DB." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 2", source: "flashcard", type: "single",
  question: "Which indexing modes are available in Cosmos DB?",
  code: null,
  options: [
    { text: "Consistent (default — synchronous index updates on every write) and None (pure key-value store, faster bulk writes but queries scan)", correct: true,
      explanation: "The 'lazy' mode is deprecated and must not be used." },
    { text: "Consistent, Lazy, and None — lazy being recommended for bulk loads", correct: false,
      explanation: "Tricky — lazy exists historically but is deprecated; recommending it is the trap." },
    { text: "Synchronous, Asynchronous, and Scheduled", correct: false,
      explanation: "Invented mode names." },
    { text: "Automatic and Manual, toggled per query", correct: false,
      explanation: "Indexing modes are container-level, not per query." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 2", source: "flashcard", type: "multi",
  question: "Which factors increase index storage in Cosmos DB?",
  code: null,
  options: [
    { text: "The number of indexed properties", correct: true, explanation: "Each included path adds entries." },
    { text: "Value cardinality — unique values widen the index", correct: true, explanation: "More distinct values, more index data." },
    { text: "Arrays — each element is indexed separately, so large arrays (embeddings) massively inflate storage", correct: true, explanation: "The embedding-in-range-index problem." },
    { text: "The document count in the change feed", correct: false, explanation: "The feed is a log view, not index storage." },
    { text: "The number of composite indexes' ORDER directions", correct: false, explanation: "ASC/DESC direction choices don't multiply storage." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 2", source: "flashcard", type: "single",
  question: "Is the partition key automatically indexed in Cosmos DB?",
  code: null,
  options: [
    { text: "Not necessarily — with an exclude-by-default strategy (`/*` in excludedPaths) the partition key must be explicitly included, or queries filtering on it do intra-partition scans", correct: true,
      explanation: "A subtle trap of selective indexing policies." },
    { text: "Yes, always — the partition key is indexed regardless of policy", correct: false,
      explanation: "Tricky — `id` and `_ts` are always indexed, but the partition key follows the policy." },
    { text: "No — partition keys can never be indexed, since routing replaces indexing", correct: false,
      explanation: "Routing finds the partition; the index accelerates filtering *within* it." },
    { text: "Only if it's also the document id", correct: false,
      explanation: "The id has its own guaranteed index — that doesn't extend to a distinct partition key property." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 2", source: "flashcard", type: "single",
  question: "What is the path syntax in a Cosmos DB indexing policy?",
  code: null,
  options: [
    { text: "`/*` all properties recursively · `/prop/?` a property's scalar value · `/array/[]` all array elements · `/nested/path/*` everything under a path — most specific path wins", correct: true,
      explanation: "The precedence rule lets specific excludes override general includes and vice versa." },
    { text: "`$.prop` JSONPath expressions with `..` for recursion", correct: false,
      explanation: "JSONPath syntax isn't used — Cosmos DB has its own path grammar." },
    { text: "`prop.nested.*` dot notation with glob stars", correct: false,
      explanation: "Paths are slash-separated, not dotted." },
    { text: "Regular expressions matched against property names", correct: false,
      explanation: "No regex matching in indexing paths." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 2", source: "flashcard", type: "single",
  question: "How do you create a selective indexing policy (only queried properties)?",
  code: "{\n  \"includedPaths\": [\n    {\"path\": \"/title/?\"},\n    {\"path\": \"/category/?\"},\n    {\"path\": \"/createdDate/?\"}\n  ],\n  \"excludedPaths\": [{\"path\": \"/*\"}]\n}",
  options: [
    { text: "Exclude everything with `\"excludedPaths\": [{\"path\": \"/*\"}]` and explicitly include only the required properties", correct: true,
      explanation: "The most-specific-wins rule makes the includes override the blanket exclude." },
    { text: "Set indexingMode to `selective` and list the properties", correct: false,
      explanation: "No `selective` mode exists — selectivity comes from path configuration." },
    { text: "Remove the default policy entirely; unlisted properties are then unindexed", correct: false,
      explanation: "A policy always exists — you shape it, you don't remove it." },
    { text: "Exclude `/*` alone; Cosmos DB auto-detects queried properties over time", correct: false,
      explanation: "No adaptive auto-indexing exists — includes are explicit." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 2", source: "flashcard", type: "single",
  question: "Which system properties are always indexed in Cosmos DB?",
  code: null,
  options: [
    { text: "`id` and `_ts` are always indexed in consistent mode; `_etag` is excluded by default but can be included", correct: true,
      explanation: "These guarantees hold even with aggressive exclusion policies." },
    { text: "All underscore-prefixed system properties", correct: false,
      explanation: "`_etag`, `_self`, `_rid` are not indexed by default." },
    { text: "`id` only — timestamps follow the policy", correct: false,
      explanation: "`_ts` is also always indexed." },
    { text: "None — system properties obey the same policy as user properties", correct: false,
      explanation: "`id` and `_ts` are special-cased." }
  ]
},

/* ================= CDBN3 · Unit 3 — Range and Composite Indexes ================= */
{
  group: "cdbn", module: "CDBN3 · Unit 3", source: "flashcard", type: "single",
  question: "What do range indexes support in Cosmos DB?",
  code: null,
  options: [
    { text: "Equality, comparisons (>, <, >=, <=), single-property ORDER BY, and string functions (CONTAINS, STARTSWITH, IS_DEFINED…) — without them queries scan the partition", correct: true,
      explanation: "The workhorse index for standard filters." },
    { text: "Only numeric range comparisons — strings need a text index", correct: false,
      explanation: "Range indexes cover strings too, including the string functions." },
    { text: "Multi-property ORDER BY on up to three fields", correct: false,
      explanation: "Multi-property sorting is the composite index's job." },
    { text: "Vector similarity below 505 dimensions", correct: false,
      explanation: "That's the flat *vector* index — range indexes never do similarity." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 3", source: "flashcard", type: "single",
  question: "When is a composite index mandatory in Cosmos DB?",
  code: null,
  options: [
    { text: "When a query has an ORDER BY on 2 or more properties — without a matching composite index, the query fails with an error", correct: true,
      explanation: "Not just slower: it *fails*. Classic exam point." },
    { text: "When a query filters on 2 or more properties", correct: false,
      explanation: "Tricky — multi-property filters *benefit* from composite indexes but work without them; multi-property ORDER BY *requires* one." },
    { text: "When a container exceeds 10,000 RU/s", correct: false,
      explanation: "Throughput doesn't gate index types." },
    { text: "When using ORDER BY with a WHERE clause", correct: false,
      explanation: "Single-property ORDER BY + WHERE works from range indexes." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you define a composite index for `ORDER BY relevanceScore DESC, uploadDate DESC`?",
  code: null,
  options: [
    { text: "\"compositeIndexes\": [[{\"path\": \"/relevanceScore\", \"order\": \"descending\"}, {\"path\": \"/uploadDate\", \"order\": \"descending\"}]]", correct: true,
      explanation: "An array of arrays: each inner array is one composite index with ordered paths." },
    { text: "\"compositeIndexes\": [{\"paths\": [\"/relevanceScore\", \"/uploadDate\"], \"order\": \"descending\"}]", correct: false,
      explanation: "The order is declared per path, not once per index." },
    { text: "Two entries in includedPaths with a shared `sortGroup` attribute", correct: false,
      explanation: "`sortGroup` is invented — composites have their own section." },
    { text: "\"orderByIndexes\": [\"/relevanceScore DESC\", \"/uploadDate DESC\"]", correct: false,
      explanation: "No `orderByIndexes` section exists." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 3", source: "flashcard", type: "single",
  question: "Does a composite index (relevanceScore DESC, uploadDate DESC) support `ORDER BY relevanceScore ASC, uploadDate ASC`?",
  code: null,
  options: [
    { text: "Yes — a composite index supports the exact opposite order on all paths, but NOT mixed orders like DESC, ASC (that needs a separate index)", correct: true,
      explanation: "Full reversal works; partial reversal doesn't." },
    { text: "No — each direction combination requires its own index", correct: false,
      explanation: "The full mirror image is covered for free." },
    { text: "Yes — composite indexes ignore direction entirely", correct: false,
      explanation: "Direction matters for mixed orders; only the complete reverse is equivalent." },
    { text: "Only if both properties are numeric", correct: false,
      explanation: "Data type doesn't change the direction rules." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you optimize a query that filters on one property and sorts by another?",
  code: "-- Before (range index + separate sort)\nWHERE c.documentType = 'pdf' ORDER BY c.uploadDate DESC\n\n-- After (uses a composite index)\nWHERE c.documentType = 'pdf' ORDER BY c.documentType, c.uploadDate DESC",
  options: [
    { text: "Rewrite the query to include the filtered property in the ORDER BY, enabling use of a composite index", correct: true,
      explanation: "Adding `c.documentType` to the ORDER BY lets the (documentType, uploadDate) composite serve both filter and sort." },
    { text: "Move the sort into application code after fetching", correct: false,
      explanation: "Client-side sorting fetches more data and pays more RUs." },
    { text: "Replace ORDER BY with GROUP BY, which is index-free", correct: false,
      explanation: "GROUP BY changes semantics entirely." },
    { text: "Duplicate the sort property into the partition key", correct: false,
      explanation: "Partition key design doesn't replace composite indexes for sorting." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 3", source: "flashcard", type: "single",
  question: "What rule applies to composite indexes for multi-property filters?",
  code: null,
  options: [
    { text: "Place equality filters first in the index definition, the range filter last — one composite index supports only ONE range filter", correct: true,
      explanation: "Multiple range filters require multiple composite indexes (one per range filter, combined with the equality filters)." },
    { text: "Place the range filter first so the index prunes early", correct: false,
      explanation: "Inverted — equality first, range last." },
    { text: "Order properties alphabetically for deterministic behavior", correct: false,
      explanation: "Ordering is semantic (equality vs range), not alphabetical." },
    { text: "A composite index supports unlimited range filters if directions match", correct: false,
      explanation: "The one-range-filter limit is the core constraint." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 3", source: "flashcard", type: "single",
  question: "What is a tuple index and when should you use it?",
  code: null,
  options: [
    { text: "An index over the combination of several properties within array elements — for queries filtering on multiple properties of the SAME array element (path: `/chunks/[]/{position, tokens}/?`)", correct: true,
      explanation: "e.g. chunks filtered by position AND tokens together." },
    { text: "A two-column composite index limited to numeric pairs", correct: false,
      explanation: "Tuple indexes target array elements, not top-level pairs." },
    { text: "The internal structure Cosmos DB uses for the partition key + id pair", correct: false,
      explanation: "Invented internal detail." },
    { text: "An index on tuples returned by VALUE projections", correct: false,
      explanation: "Projections aren't indexed — documents are." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 3", source: "flashcard", type: "single",
  question: "What happens during an indexing policy transformation?",
  code: null,
  options: [
    { text: "An asynchronous background transformation with no availability impact — new indexes only serve queries once complete; removed indexes stop being used immediately; best practice: add new → wait → remove old", correct: true,
      explanation: "The asymmetry (add = wait, remove = instant) drives the replacement sequence." },
    { text: "The container is locked read-only until the rebuild finishes", correct: false,
      explanation: "No locking — availability is unaffected." },
    { text: "Queries fail with 503 while the index rebuilds", correct: false,
      explanation: "Queries keep running; they just can't use the not-yet-built index." },
    { text: "Changes apply instantly in both directions thanks to metadata-only updates", correct: false,
      explanation: "Additions require a real rebuild — only removals take effect immediately." }
  ]
},

/* ================= CDBN3 · Unit 4 — Tune Vector Indexes ================= */
{
  group: "cdbn", module: "CDBN3 · Unit 4", source: "flashcard", type: "single",
  question: "How do vector indexes integrate into the global indexing policy?",
  code: null,
  options: [
    { text: "They coexist with range/composite/spatial indexes — the embedding must be excluded from includedPaths AND defined in vectorIndexes, with the (immutable) vector policy as a prerequisite", correct: true,
      explanation: "Two moves: exclude from range indexing, declare in vectorIndexes." },
    { text: "They replace the indexing policy entirely on vector-enabled containers", correct: false,
      explanation: "Standard indexes remain essential for metadata filtering." },
    { text: "They live in the vector policy, separate from the indexing policy", correct: false,
      explanation: "Tricky — the vector *policy* declares vector properties; the vector *indexes* live in the indexing policy." },
    { text: "They're created automatically when a vector policy exists", correct: false,
      explanation: "You must declare vectorIndexes explicitly." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 4", source: "flashcard", type: "single",
  question: "Which vector index type should you choose by dataset size?",
  code: null,
  options: [
    { text: "flat: small datasets, 100% exact, max 505 dims · quantizedFlat: 1K-50K vectors/partition, max 4,096 dims · diskANN: >50K vectors/partition, best production performance", correct: true,
      explanation: "Size per partition is the primary selector." },
    { text: "flat for production, diskANN for dev experiments", correct: false,
      explanation: "Inverted — diskANN is the production choice at scale." },
    { text: "quantizedFlat everywhere — it's the universal default", correct: false,
      explanation: "It's the middle option, not a universal answer." },
    { text: "diskANN under 1,000 vectors for future-proofing", correct: false,
      explanation: "Below 1,000 vectors/partition the engine scans anyway — no benefit." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 4", source: "flashcard", type: "single",
  question: "When would you use a `flat` index despite its limitations?",
  code: null,
  options: [
    { text: "When metadata filters strongly reduce the search space (e.g. a few hundred documents per category) or when 100% precision is absolutely required", correct: true,
      explanation: "Small effective search spaces make brute-force cheap." },
    { text: "When embeddings exceed 4,096 dimensions", correct: false,
      explanation: "Inverted — flat is capped at 505 dimensions, the LOWEST." },
    { text: "When write throughput matters more than read latency", correct: false,
      explanation: "Write patterns don't drive this choice." },
    { text: "When using the euclidean distance function", correct: false,
      explanation: "Distance functions work with all index types." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 4", source: "flashcard", type: "single",
  question: "Which optional parameters tune vector indexes?",
  code: null,
  options: [
    { text: "`quantizationByteSize` (quantizedFlat & diskANN, 1-512: bigger = more precision, more storage) and `indexingSearchListSize` (diskANN only, 10-500, default 100: higher = better index, slower build)", correct: true,
      explanation: "Tune only if production shows precision problems." },
    { text: "`efConstruction` and `M` — the standard HNSW parameters", correct: false,
      explanation: "HNSW parameters belong to other vector stores." },
    { text: "`recallTarget` — Cosmos DB auto-tunes to hit the target recall", correct: false,
      explanation: "No auto-tuning parameter exists." },
    { text: "`shardCount` — the number of parallel index segments", correct: false,
      explanation: "Invented parameter." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 4", source: "flashcard", type: "single",
  question: "How do you correctly exclude embeddings from range indexes, depending on the indexing strategy?",
  code: null,
  options: [
    { text: "Selective strategy: simply don't include the embedding path. Default strategy (`/*` included): explicitly add `{\"path\": \"/embedding/*\"}` to excludedPaths", correct: true,
      explanation: "The action depends on whether your policy includes-by-default or excludes-by-default." },
    { text: "Set the embedding's dataType to `binary` so indexing skips it", correct: false,
      explanation: "Data types don't opt out of indexing." },
    { text: "Embeddings are auto-excluded once a vector policy exists", correct: false,
      explanation: "Tricky — no automatic exclusion; forgetting this is the classic storage-cost mistake." },
    { text: "Rename the property with a leading underscore, like system properties", correct: false,
      explanation: "Naming conventions don't affect indexing." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 4", source: "flashcard", type: "single",
  question: "Why is it important to coordinate vector indexes and metadata indexes?",
  code: null,
  options: [
    { text: "To enable pre-filtering — Cosmos DB first identifies documents matching metadata filters via range/composite indexes, then compares vectors only on those documents, drastically reducing RUs", correct: true,
      explanation: "Unindexed filter fields would force vector comparison over everything, then filtering." },
    { text: "Because vector indexes corrupt if metadata fields lack indexes", correct: false,
      explanation: "No corruption — only wasted RUs." },
    { text: "Because RRF requires equal index counts on both sides", correct: false,
      explanation: "Invented constraint." },
    { text: "To keep the index transformation windows aligned", correct: false,
      explanation: "Transformation timing isn't the concern — query efficiency is." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 4", source: "flashcard", type: "single",
  question: "What must be planned carefully when creating a container with a vector policy, and why?",
  code: null,
  options: [
    { text: "The vector policy is immutable: dimensions must match the embedding model (model change = new container + migration), data type (float16 halves storage), and distance function (cosine for most text models)", correct: true,
      explanation: "Every element of the policy is a one-shot decision." },
    { text: "Only the distance function is frozen; dimensions can grow later", correct: false,
      explanation: "The entire policy is immutable, dimensions included." },
    { text: "The policy is editable but changes trigger a full reindex", correct: false,
      explanation: "It's not editable at all — that's the point." },
    { text: "Nothing — vector policies auto-migrate when the model changes", correct: false,
      explanation: "No auto-migration exists; you rebuild and re-embed." }
  ]
},

/* ================= CDBN3 · Unit 5 — Strategic Indexing for RU Costs ================= */
{
  group: "cdbn", module: "CDBN3 · Unit 5", source: "flashcard", type: "single",
  question: "What analysis should you perform before designing an indexing policy?",
  code: null,
  options: [
    { text: "Catalog the application's query patterns: filtered properties (equality or range?), sorted properties and directions, property combinations, and access frequency — prioritize the most frequent queries", correct: true,
      explanation: "Indexes follow queries, not the schema." },
    { text: "Measure the average document size to size the index budget", correct: false,
      explanation: "Document size matters for RU costs but doesn't tell you *what* to index." },
    { text: "List all properties and index the largest ones first", correct: false,
      explanation: "Property size is irrelevant — query usage is the criterion." },
    { text: "Benchmark with indexingMode none as the baseline", correct: false,
      explanation: "Interesting experiment, but not the design methodology." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 5", source: "flashcard", type: "single",
  question: "Which query metrics indicate a missing index in Cosmos DB?",
  code: null,
  options: [
    { text: "Low index utilization (the query scans) and a high retrieved-document count relative to returned results — enable via `populate_query_metrics=True` and read `x-ms-documentdb-query-metrics`", correct: true,
      explanation: "Retrieved >> output means the engine reads far more than it returns." },
    { text: "High RU charge alone — anything above 10 RUs means a missing index", correct: false,
      explanation: "Absolute RU cost varies legitimately — the *ratio* and utilization are diagnostic." },
    { text: "HTTP 429 responses on queries", correct: false,
      explanation: "429s signal throughput exhaustion, not necessarily missing indexes." },
    { text: "A `missingIndexes` array in the query response", correct: false,
      explanation: "Cosmos DB doesn't suggest indexes in responses." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 5", source: "flashcard", type: "single",
  question: "Which properties should be excluded from the indexing policy?",
  code: null,
  options: [
    { text: "Properties stored but never filtered or sorted: large displayed text fields (content, summary), binary data, embedding arrays, raw metadata", correct: true,
      explanation: "They cost write RUs and storage without ever serving a query." },
    { text: "All string properties longer than 100 characters", correct: false,
      explanation: "Length isn't the criterion — query usage is." },
    { text: "The partition key, since routing already handles it", correct: false,
      explanation: "Inverted trap — the partition key should be explicitly INCLUDED under an exclude-by-default strategy." },
    { text: "System properties like `_ts`", correct: false,
      explanation: "`_ts` is always indexed and can't be excluded anyway." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 5", source: "flashcard", type: "single",
  question: "On what basis should you prioritize creating composite indexes?",
  code: null,
  options: [
    { text: "Query frequency, data volume, and filter complexity — limit yourself to the 5-10 most impactful query patterns to avoid write overhead", correct: true,
      explanation: "Each composite index taxes every write; spend that budget on frequent queries." },
    { text: "Create one composite index per query found in the codebase", correct: false,
      explanation: "Exhaustive indexing bloats write costs — prioritization is the point." },
    { text: "Only queries executed by premium-tier users", correct: false,
      explanation: "Invented criterion." },
    { text: "Alphabetical property order to maximize index reuse", correct: false,
      explanation: "Reuse depends on query shapes, not alphabet." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 5", source: "flashcard", type: "single",
  question: "How should the indexing policy differ between write-heavy and read-heavy workloads?",
  code: null,
  options: [
    { text: "Write-heavy (massive ingestion, streaming): minimize indexes — write overhead outweighs rare queries. Read-heavy (search, dashboards): full indexing is justified. Most AI apps are read-heavy", correct: true,
      explanation: "Many users searching + batch ingestion = read-heavy profile." },
    { text: "Write-heavy workloads need MORE indexes to keep queries fast during ingestion", correct: false,
      explanation: "Inverted — every index multiplies ingestion cost." },
    { text: "Identical policies; only throughput should differ", correct: false,
      explanation: "The policy is exactly where the profiles diverge." },
    { text: "Read-heavy workloads should use indexingMode none with a query cache", correct: false,
      explanation: "None mode makes every query a scan — the opposite of read optimization." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 5", source: "flashcard", type: "single",
  question: "How do you track the progress of an indexing policy transformation?",
  code: null,
  options: [
    { text: "Via the Azure portal (progress percentage) or the CLI — the SDK returns the policy but not real-time progress; large containers can take hours", correct: true,
      explanation: "Plan transformation windows for multi-million-item containers." },
    { text: "Via the `x-ms-index-progress` header on every SDK response", correct: false,
      explanation: "Close to a real header name pattern, but SDK responses don't carry live progress." },
    { text: "Via the change feed, which emits transformation events", correct: false,
      explanation: "The feed logs document changes, not index operations." },
    { text: "Transformations are instant, so tracking is unnecessary", correct: false,
      explanation: "On big containers they take hours." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 5", source: "flashcard", type: "single",
  question: "Why test index performance with realistic data rather than synthetic data?",
  code: null,
  options: [
    { text: "Production data distributions are non-uniform (some categories dominate) and affect query performance differently — only representative volumes and distributions validate the strategy", correct: true,
      explanation: "Uniform synthetic data hides hot-category behavior." },
    { text: "Synthetic data can't be indexed by composite indexes", correct: false,
      explanation: "Indexes don't care about data origin." },
    { text: "Azure bills synthetic-data RUs at a higher test rate", correct: false,
      explanation: "Invented billing rule." },
    { text: "Realistic data compresses better, lowering storage costs", correct: false,
      explanation: "Compression isn't the reason — distribution realism is." }
  ]
},

/* ================= CDBN3 · Unit 6 — Consistency Levels ================= */
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "What are the five consistency levels of Cosmos DB, from strongest to weakest?",
  code: null,
  options: [
    { text: "Strong → Bounded staleness → Session → Consistent prefix → Eventual", correct: true,
      explanation: "Strong = linearizability; bounded = max K versions/T seconds behind; session = read-your-writes; prefix = never out of order; eventual = no guarantees, max throughput." },
    { text: "Strong → Session → Bounded staleness → Eventual → Consistent prefix", correct: false,
      explanation: "Bounded staleness sits above Session, and Consistent prefix above Eventual." },
    { text: "Serializable → Repeatable read → Read committed → Read uncommitted → Chaos", correct: false,
      explanation: "Those are relational isolation levels, not Cosmos DB consistency levels." },
    { text: "Global → Regional → Zonal → Session → Local", correct: false,
      explanation: "Invented geographic taxonomy." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "When should you use Strong consistency, and what are its trade-offs?",
  code: null,
  options: [
    { text: "Financial/transactional systems and strict compliance — trade-offs: higher write latency (global consensus), incompatible with multiple write regions, and 2× read cost (2 replicas)", correct: true,
      explanation: "The strongest guarantee, the steepest bill." },
    { text: "All production workloads — strong is the safe default", correct: false,
      explanation: "Session is the recommended default; strong is overkill for most apps." },
    { text: "Read-heavy analytics needing fresh aggregates cheaply", correct: false,
      explanation: "Analytics tolerate staleness — and strong doubles read costs." },
    { text: "Multi-region write deployments requiring linearizability", correct: false,
      explanation: "Contradiction — strong is NOT supported with multiple write regions." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "Why is Session consistency the most popular level for AI applications?",
  code: null,
  options: [
    { text: "It guarantees read-your-writes within a session (a user who uploads a document sees it immediately in their searches), reads a single replica (1× cost), and balances practical consistency with performance", correct: true,
      explanation: "The default recommendation for good reason." },
    { text: "It's the only level compatible with vector search", correct: false,
      explanation: "Vector search works at any consistency level." },
    { text: "It synchronizes all users' views within 5 seconds", correct: false,
      explanation: "That resembles bounded staleness — session guarantees are per-session." },
    { text: "It's free while other levels bill extra RUs", correct: false,
      explanation: "Session costs 1× like prefix/eventual — strong/bounded cost 2×, but nothing is 'free'." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "What is the impact of the consistency level on read RU consumption?",
  code: null,
  options: [
    { text: "Strong and Bounded staleness read 2 replicas → 2× cost; Session, Consistent prefix, and Eventual read 1 replica → 1× — dropping Strong to Session halves read costs", correct: true,
      explanation: "The quorum read is what doubles the price." },
    { text: "Each level down saves 10% RUs linearly", correct: false,
      explanation: "It's a binary 2×/1× split, not a gradient." },
    { text: "Consistency affects only write RUs, never reads", correct: false,
      explanation: "Inverted — the documented cost difference is on reads." },
    { text: "Eventual reads are free below 1 KB", correct: false,
      explanation: "The 1 RU minimum always applies." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "How do you guarantee read-your-writes with session tokens in Python?",
  code: null,
  options: [
    { text: "Capture the session token via a `response_hook` after the write (header `x-ms-session-token`) and pass it as `session_token=...` in subsequent reads", correct: true,
      explanation: "The token carries the session's write position to the read path." },
    { text: "Set `read_your_writes=True` on the CosmosClient", correct: false,
      explanation: "No such flag — tokens are the mechanism." },
    { text: "Reuse the same `CosmosClient` instance; tokens flow automatically within it", correct: false,
      explanation: "Very tricky — the same client DOES manage tokens automatically; the pattern taught here covers passing tokens explicitly across boundaries (e.g. between service instances), captured via response_hook." },
    { text: "Wrap write and read in a transactional batch", correct: false,
      explanation: "Batches are atomic writes within a partition — not a read-consistency mechanism." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "How do you use different consistency levels for different operations in Python?",
  code: null,
  options: [
    { text: "Create multiple CosmosClient instances with different levels, e.g. `CosmosClient(url, credential, consistency_level=ConsistencyLevel.Strong)` for critical ops and an Eventual client for analytics", correct: true,
      explanation: "You can relax below the account default per client/request — one client per consistency profile." },
    { text: "Pass `consistency=...` on each query_items call", correct: false,
      explanation: "Tricky — per-request overrides exist in some SDK surfaces, but the taught pattern is per-client configuration." },
    { text: "Change the account default before each operation via the management API", correct: false,
      explanation: "Account-level flapping would affect all consumers and take minutes." },
    { text: "Impossible — consistency is fixed per account", correct: false,
      explanation: "The account sets the *default*; clients can relax it." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "Which consistency level is recommended for vector search?",
  code: null,
  options: [
    { text: "Eventual is generally acceptable — semantic similarity results don't need absolute freshness; use Session with tokens if users must immediately find their just-uploaded documents", correct: true,
      explanation: "Match the level to the freshness requirement, not to habit." },
    { text: "Strong — approximate indexes require exact replicas", correct: false,
      explanation: "Index approximation and replica consistency are unrelated." },
    { text: "Bounded staleness — vector queries fail below it", correct: false,
      explanation: "Vector queries run at any level." },
    { text: "Consistency doesn't apply to vector queries", correct: false,
      explanation: "Vector queries are reads like any other — levels apply fully." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "How does the consistency level impact multi-region deployments?",
  code: null,
  options: [
    { text: "Strong requires replication to all regions before confirming and doesn't support multiple write regions; Session and weaker confirm after local majority commit with async cross-region replication — recommended for distributed AI apps", correct: true,
      explanation: "Strong turns every write into a global round-trip." },
    { text: "All levels behave identically; only failover time differs", correct: false,
      explanation: "Write confirmation semantics differ fundamentally." },
    { text: "Multi-region accounts are forced to Eventual", correct: false,
      explanation: "All levels except Strong-with-multi-write work multi-region." },
    { text: "Session consistency stops working across regions", correct: false,
      explanation: "Session tokens work globally — that's part of their appeal." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Unit 6", source: "flashcard", type: "single",
  question: "What are PBS (Probabilistically Bounded Staleness) metrics?",
  code: null,
  options: [
    { text: "They show how often eventual-consistency reads actually return the freshest data (portal: Metrics → Consistency) — if PBS > 99%, eventual can safely serve more operations", correct: true,
      explanation: "Empirical evidence that 'eventual' is fresher than its guarantees suggest." },
    { text: "They predict the probability of write conflicts in multi-master mode", correct: false,
      explanation: "Conflict metrics are separate — PBS measures read freshness." },
    { text: "They bound the RU cost of stale reads", correct: false,
      explanation: "PBS is about freshness probability, not cost." },
    { text: "They alert when replication lag exceeds the bounded-staleness window", correct: false,
      explanation: "Tricky — that's monitoring for bounded staleness accounts; PBS quantifies eventual-read freshness." }
  ]
},

/* ================= CDBN3 · Quiz (module assessment) ================= */
{
  group: "cdbn", module: "CDBN3 · Quiz", source: "quiz", type: "single",
  question: "A developer needs to optimize a query that filters documents by `documentType` and sorts results by `uploadDate` in descending order. Which index configuration best supports this query pattern?",
  code: null,
  options: [
    { text: "Create a composite index with `documentType` (ascending) followed by `uploadDate` (descending)", correct: true,
      explanation: "Equality filter property first, sort property last — the composite index rule." },
    { text: "Create separate range indexes on `documentType` and `uploadDate`", correct: false,
      explanation: "Separate range indexes can't serve the combined filter+sort efficiently." },
    { text: "Create a composite index with `uploadDate` (descending) followed by `documentType` (ascending)", correct: false,
      explanation: "Order matters — the equality filter must come FIRST in the composite definition." },
    { text: "Create a tuple index on `/{documentType, uploadDate}/?`", correct: false,
      explanation: "Tuple indexes target properties within array elements — not top-level filter+sort." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Quiz", source: "quiz", type: "single",
  question: "An AI application stores 500,000 embeddings per partition and needs to perform fast similarity searches with acceptable accuracy trade-offs. Which vector index type is most appropriate?",
  code: null,
  options: [
    { text: "diskANN", correct: true,
      explanation: "500K vectors/partition is far beyond 50K — diskANN's approximate algorithm delivers the best performance at that scale with high accuracy." },
    { text: "flat", correct: false,
      explanation: "Brute-force over 500K vectors per query would be extremely slow and expensive — and flat caps at 505 dimensions." },
    { text: "quantizedFlat", correct: false,
      explanation: "Tricky — fine up to ~50K vectors/partition, but at 500K the brute-force-over-compressed-vectors approach falls behind diskANN." },
    { text: "hnsw", correct: false,
      explanation: "HNSW isn't a Cosmos DB index type." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Quiz", source: "quiz", type: "single",
  question: "A team discovers that embedding arrays are consuming significant storage space. The embeddings are used only for vector similarity searches. How should they modify the indexing policy to reduce storage costs?",
  code: null,
  options: [
    { text: "Exclude the embedding path from `includedPaths` and add a vector index for the embedding property", correct: true,
      explanation: "Range-indexing every float of every vector is the storage sink — vector search only needs the vectorIndexes entry." },
    { text: "Set `indexingMode` to `none` to disable all indexing on the container", correct: false,
      explanation: "That kills every metadata filter and sort — collateral damage far beyond the goal." },
    { text: "Change the embedding data type from `float32` to `float16` in the range index", correct: false,
      explanation: "Tricky — float16 does halve VECTOR storage, but it's a vector-policy setting; the range-index waste is fixed by exclusion." },
    { text: "Shorten the embedding arrays by truncating to 256 dimensions", correct: false,
      explanation: "Truncation destroys semantic fidelity and breaks the vector policy's dimension contract." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Quiz", source: "quiz", type: "single",
  question: "A document search application queries by category and date range, but users report that recently uploaded documents don't appear in search results. The account uses eventual consistency by default. What change would ensure users see their own uploads immediately?",
  code: null,
  options: [
    { text: "Use session consistency and pass session tokens from write operations to subsequent reads", correct: true,
      explanation: "Read-your-writes at 1× read cost — exactly the guarantee this scenario needs." },
    { text: "Change the default consistency to strong consistency for all operations", correct: false,
      explanation: "It would work, but at 2× read cost and higher write latency — massive overkill for a per-user freshness need." },
    { text: "Increase the container's provisioned throughput to speed up replication", correct: false,
      explanation: "RU/s doesn't accelerate replica convergence — consistency is a protocol matter." },
    { text: "Add `ORDER BY c._ts DESC` so fresh documents rank first", correct: false,
      explanation: "Sorting can't surface documents the replica hasn't received yet." }
  ]
},
{
  group: "cdbn", module: "CDBN3 · Quiz", source: "quiz", type: "single",
  question: "Query metrics show that a frequently executed query has low index utilization and high retrieved-to-output document ratios. What does this indicate and how should the developer respond?",
  code: null,
  options: [
    { text: "The query is performing scans instead of using indexes efficiently — analyze which properties need indexes and add appropriate range or composite indexes", correct: true,
      explanation: "Retrieved >> output means Cosmos DB reads far more documents than it returns, for lack of proper indexes." },
    { text: "The container has too many indexes — remove indexes to improve utilization metrics", correct: false,
      explanation: "Inverted — low utilization means indexes are MISSING for this query, not excessive." },
    { text: "The query is returning too many results — add a TOP clause to improve the ratio", correct: false,
      explanation: "TOP shrinks the output side, making the retrieved-to-output ratio WORSE, not better." },
    { text: "The metrics indicate healthy behavior for cross-partition queries — no action needed", correct: false,
      explanation: "A frequent query scanning documents it discards is a cost problem worth fixing regardless of partitioning." }
  ]
}
);
