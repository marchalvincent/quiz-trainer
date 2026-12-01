/* AI-200 Quiz Trainer — data: Azure Database for PostgreSQL (PG3) — Optimize Vector Search
   Sources: flashcards PG3 Units 2-6 (translated FR→EN) + Questions/PG3 Module Assessment */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= PG3 · Unit 2 — Tune PostgreSQL for pgvector ================= */
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "Why is vector search so compute-intensive?",
  code: null,
  options: [
    { text: "Each distance calculation for a 1536-dimension embedding involves 1,536 floating-point operations — searching 1 million vectors without an index exceeds 1.5 billion FLOPs per query", correct: true,
      explanation: "The math scales with dimensions × rows — indexes exist to avoid it." },
    { text: "Vectors must be decompressed from TOAST on every read", correct: false,
      explanation: "TOAST access isn't the dominating cost — the distance math is." },
    { text: "PostgreSQL serializes all vector operations on one core", correct: false,
      explanation: "Parallel plans exist — the issue is raw operation count." },
    { text: "Every comparison requires a disk seek", correct: false,
      explanation: "Cached data still burns CPU on the arithmetic." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "What is the computational cost ranking of the three distance functions?",
  code: null,
  options: [
    { text: "L2 (`<->`) most expensive (square root of sum of squares), cosine (`<=>`) normalizes internally and is scale-invariant, inner product (`<#>`) fastest but requires pre-normalized vectors", correct: true,
      explanation: "Pick inner product only when normalization is guaranteed." },
    { text: "Cosine is most expensive, L2 cheapest", correct: false,
      explanation: "L2's square root makes it the priciest of the three." },
    { text: "All three cost exactly the same FLOPs", correct: false,
      explanation: "Their formulas differ — so do their costs." },
    { text: "Inner product is slowest because it can't use SIMD", correct: false,
      explanation: "Inverted — inner product is the fastest." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "How much storage does a 1536-dimension vector consume, and what's the impact of doubling dimensions?",
  code: null,
  options: [
    { text: "~6,144 bytes (float4) plus overhead — 1M vectors ≈ 6 GB; a 3072-dim vector needs 4× the compute and 2× the storage of 1536; consider 768/1024 dimensions as a compromise", correct: true,
      explanation: "Compute scales worse than storage because comparisons compound." },
    { text: "~1,536 bytes — one byte per dimension", correct: false,
      explanation: "Each dimension is a 4-byte float, not a byte." },
    { text: "~12 KB — PostgreSQL stores vectors in double precision", correct: false,
      explanation: "The vector type is single-precision float4." },
    { text: "Negligible — vectors compress to ~5% in TOAST", correct: false,
      explanation: "Float arrays barely compress." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "What does `shared_buffers` control and what value should you target?",
  code: null,
  options: [
    { text: "PostgreSQL's shared memory cache — it should hold the vector indexes and hot data; start at 25% of available memory; a cache hit ratio below 99% means it's too small", correct: true,
      explanation: "Vector workloads live or die by keeping indexes in memory." },
    { text: "The per-connection sort memory — target 4 MB", correct: false,
      explanation: "That's work_mem." },
    { text: "The planner's estimate of OS cache — target 75%", correct: false,
      explanation: "That's effective_cache_size." },
    { text: "The WAL buffer size — target 16 MB", correct: false,
      explanation: "wal_buffers is a different parameter entirely." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "What does `work_mem` control, and what precaution applies?",
  code: null,
  options: [
    { text: "Memory for individual operations (sorts, hash joins) — the ~4 MB default is often too small for similarity sorting; but it applies PER-operation PER-connection, so prefer session-level `SET work_mem = '256MB'` over global changes", correct: true,
      explanation: "A global 256 MB × 100 connections × multiple operations = memory exhaustion." },
    { text: "Total memory per connection — safe to raise globally", correct: false,
      explanation: "It's per *operation*, which is why global raises are dangerous." },
    { text: "The memory reserved for index builds only", correct: false,
      explanation: "Index builds use maintenance_work_mem." },
    { text: "The buffer for COPY operations", correct: false,
      explanation: "Unrelated to COPY buffering." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "What does `effective_cache_size` do?",
  code: null,
  options: [
    { text: "It informs the query planner of memory available for caching (shared_buffers + OS file cache) — it allocates nothing but influences index-scan vs seq-scan choices; set to ~75% of total memory (auto-configured on Azure)", correct: true,
      explanation: "A planner hint, not an allocation." },
    { text: "It allocates a secondary cache beyond shared_buffers", correct: false,
      explanation: "No allocation happens — it's purely advisory." },
    { text: "It caps the total memory PostgreSQL may use", correct: false,
      explanation: "No enforcement role at all." },
    { text: "It sizes the Redis-compatible result cache", correct: false,
      explanation: "PostgreSQL has no built-in result cache." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "Why lower `random_page_cost` on Azure, and to what value?",
  code: null,
  options: [
    { text: "The 4.0 default reflects spinning disks; Azure uses SSD where random and sequential access perform similarly — lowering to 1.1-1.5 encourages index scans, benefiting vector search", correct: true,
      explanation: "Planner cost constants must match the actual hardware." },
    { text: "Raise it to 8.0 — Azure remote storage is slower than local disks", correct: false,
      explanation: "Inverted — SSD narrows the random/sequential gap, so the value goes DOWN." },
    { text: "Set it to 0 to force index scans always", correct: false,
      explanation: "Zero would distort all cost math — 1.1-1.5 is the calibrated range." },
    { text: "It's locked on Azure and can't be changed", correct: false,
      explanation: "It's a tunable server parameter." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "What are the defaults and tuning guidance for `ivfflat.probes` and `hnsw.ef_search`?",
  code: null,
  options: [
    { text: "ivfflat.probes defaults to 1 (fast but may miss results — start at 5-10% of lists); hnsw.ef_search defaults to 40 (100-200 for high precision, down to 20 for latency-critical)", correct: true,
      explanation: "Both are session-level: `SET ivfflat.probes = 10;` / `SET hnsw.ef_search = 100;`." },
    { text: "Both default to 100 and rarely need changes", correct: false,
      explanation: "probes defaults to 1 — often the single biggest recall problem." },
    { text: "probes defaults to sqrt(lists); ef_search to 2×m", correct: false,
      explanation: "Those are *recommended starting points* mixed up with defaults." },
    { text: "They're index-build parameters requiring a rebuild to change", correct: false,
      explanation: "Both are runtime session parameters — that's their charm." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "single",
  question: "How do you verify a vector query is using its index?",
  code: null,
  options: [
    { text: "EXPLAIN ANALYZE — look for 'Index Scan using [name]' (good) vs 'Seq Scan' (slow); on unexpected seq scans, check the operator/operator-class match and run ANALYZE to refresh statistics", correct: true,
      explanation: "The plan never lies." },
    { text: "Check pg_stat_statements for the query's cache ratio", correct: false,
      explanation: "Useful for hot-query analysis but doesn't show plan choice per query." },
    { text: "Time the query — under 100 ms means the index worked", correct: false,
      explanation: "Small tables can seq-scan fast; timing is ambiguous evidence." },
    { text: "SELECT * FROM pg_index_usage(query)", correct: false,
      explanation: "Invented function." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "multi",
  question: "Which Azure Monitor metrics should you watch for pgvector workloads?",
  code: null,
  options: [
    { text: "CPU percent — sustained high CPU means compute-bound vector operations", correct: true, explanation: "Distance math saturates cores first." },
    { text: "Memory percent — near limits means upgrade the tier or optimize", correct: true, explanation: "Indexes falling out of cache destroys latency." },
    { text: "Storage IO percent — high values mean data doesn't fit in cache", correct: true, explanation: "Vector reads hitting disk is the red flag." },
    { text: "Active connections — near limits calls for connection pooling", correct: true, explanation: "Each backend process costs memory too." },
    { text: "Egress bandwidth — vector results saturate network first", correct: false, explanation: "Result payloads are small; network is rarely the vector bottleneck." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the pgvector tuning best practices?",
  code: null,
  options: [
    { text: "Establish baselines before any change", correct: true, explanation: "You can't prove improvement without a before." },
    { text: "Change one parameter at a time", correct: true, explanation: "Multi-change experiments can't attribute effects." },
    { text: "Test with realistic data — small-dataset tuning fails at scale", correct: true, explanation: "Cache behavior and plans change with volume." },
    { text: "Monitor for regressions and document the settings", correct: true, explanation: "Tuning is a living process, not a one-off." },
    { text: "Copy the parameter set from a similar-sized deployment", correct: false, explanation: "Workload shapes differ — borrowed configs skip the measurement discipline." }
  ]
},

/* ================= PG3 · Unit 3 — Choose and Configure Vector Indexes ================= */
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "At what table size do vector indexes become essential?",
  code: null,
  options: [
    { text: "Under 10K rows: limited benefit (seq scan often fine); 10K-100K: moderate; 100K-1M: significant, required for interactive use; over 1M: essential — queries unusable without", correct: true,
      explanation: "Index urgency scales with row count." },
    { text: "From the very first row — always index vectors", correct: false,
      explanation: "Tiny tables seq-scan faster than they index-scan." },
    { text: "Only above 100M rows — PostgreSQL scans are fast", correct: false,
      explanation: "Million-row scans already take seconds of pure FLOPs." },
    { text: "Indexes only matter when filters are present", correct: false,
      explanation: "Pure similarity queries benefit most of all." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "What speedup does an ANN index provide, and at what cost?",
  code: null,
  options: [
    { text: "100×-1000× speed improvement in exchange for 95-99% recall instead of 100% — the difference between the 8th and 10th nearest vector rarely matters to users", correct: true,
      explanation: "A trade nearly every production system should take." },
    { text: "10× speedup with zero recall loss", correct: false,
      explanation: "Understates the speedup and overstates the accuracy." },
    { text: "100× speedup but recall drops to 50-70%", correct: false,
      explanation: "Well-tuned ANN stays at 95-99% recall." },
    { text: "The speedup applies only to cosine distance", correct: false,
      explanation: "All operator classes benefit." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "How does the IVFFlat `lists` guidance scale with table size?",
  code: null,
  options: [
    { text: "Up to 100K rows: 100 lists; 100K-1M: 1,000; 1-10M: 4,000-10,000; beyond 10M: sqrt(rows)", correct: true,
      explanation: "Larger tables need more, smaller clusters." },
    { text: "Always sqrt(rows) regardless of size", correct: false,
      explanation: "sqrt applies to the 10M+ range; smaller tables use the staged guidance." },
    { text: "One list per 100 rows at every scale", correct: false,
      explanation: "That over-partitions large tables massively." },
    { text: "lists = number of CPU cores × 100", correct: false,
      explanation: "Hardware doesn't determine data partitioning." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "What are the advantages and drawbacks of IVFFlat?",
  code: null,
  options: [
    { text: "Advantages: fast build, low memory, runtime tunability (adjust probes without rebuild). Drawbacks: needs training data, lower recall ceiling, needs rebuild when distribution changes", correct: true,
      explanation: "The budget-friendly option with maintenance strings attached." },
    { text: "Advantages: highest recall, no rebuild ever. Drawbacks: slowest builds", correct: false,
      explanation: "That mixes HNSW's strengths with the wrong drawbacks." },
    { text: "Advantages: works on empty tables. Drawbacks: high memory", correct: false,
      explanation: "Inverted — empty-table support and high memory both belong to HNSW." },
    { text: "Advantages: exact results. Drawbacks: only L2 support", correct: false,
      explanation: "IVFFlat is approximate and supports all operator classes." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "How should you set `ef_construction` relative to `m` for an HNSW index?",
  code: null,
  options: [
    { text: "At least 2×m, and 4×m for high quality — it only affects build time and graph quality, not query-time behavior", correct: true,
      explanation: "m=16 → ef_construction 32 minimum, 64 for production quality." },
    { text: "Exactly equal to m — larger values are ignored", correct: false,
      explanation: "Larger values genuinely improve graph quality." },
    { text: "10×m minimum or the graph is unusable", correct: false,
      explanation: "Overkill — 2-4×m is the guidance." },
    { text: "ef_construction also sets the query-time candidate list", correct: false,
      explanation: "Query time is governed by ef_search, a separate parameter." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "When should you choose IVFFlat over HNSW?",
  code: null,
  options: [
    { text: "Limited memory budget, low tolerance for build time, 90-95% recall acceptable, frequent bulk updates", correct: true,
      explanation: "HNSW wins when memory is ample, recall must hit 99%+, and the workload is read-mostly." },
    { text: "Whenever recall must exceed 99%", correct: false,
      explanation: "Inverted — 99%+ recall is HNSW territory." },
    { text: "For read-heavy workloads with rare updates", correct: false,
      explanation: "That profile is HNSW's sweet spot." },
    { text: "Never — HNSW supersedes IVFFlat in all cases", correct: false,
      explanation: "Build speed and memory keep IVFFlat relevant, e.g. daily full refreshes." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "What is DiskANN and when should you consider it?",
  code: null,
  options: [
    { text: "An Azure-specific index type offering high recall, fast build times, and excellent performance for very large datasets (100M+ vectors) — consider it for enterprise-scale workloads", correct: true,
      explanation: "The third option beyond the two community index types." },
    { text: "The pgvector community's replacement for IVFFlat", correct: false,
      explanation: "It's Azure-specific, not a community default." },
    { text: "A disk-only mode of HNSW for memory-constrained servers", correct: false,
      explanation: "It's a distinct index type, not an HNSW mode." },
    { text: "A deprecated Microsoft Research prototype", correct: false,
      explanation: "It's current and production-oriented at large scale." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "Why use CREATE INDEX CONCURRENTLY in production, and what's the trade-off?",
  code: null,
  options: [
    { text: "Default index creation locks the table against writes; CONCURRENTLY allows writes during the build — longer and more resource-hungry, but zero downtime; track via pg_stat_progress_create_index", correct: true,
      explanation: "The standard for any live table." },
    { text: "CONCURRENTLY parallelizes the build across workers for speed", correct: false,
      explanation: "It's *slower*, not faster — the win is non-blocking." },
    { text: "It builds the index on a replica and ships it to the primary", correct: false,
      explanation: "No cross-server index shipping exists." },
    { text: "It's required for HNSW — plain CREATE INDEX only does IVFFlat", correct: false,
      explanation: "Both index types build either way." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "What are the approximate build times for 1 million vectors?",
  code: null,
  options: [
    { text: "IVFFlat (lists=1000): 5-15 minutes; HNSW (m=16, ef=64): 15-45 minutes — HNSW build times grow super-linearly (2-6h for 10M vectors)", correct: true,
      explanation: "Build-time budgets often decide the index type." },
    { text: "Both under a minute on modern hardware", correct: false,
      explanation: "Optimistic by an order of magnitude." },
    { text: "IVFFlat: hours; HNSW: minutes", correct: false,
      explanation: "Inverted — IVFFlat is the fast builder." },
    { text: "Identical times — the algorithms differ only at query time", correct: false,
      explanation: "Graph construction costs far more than k-means clustering." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you rebuild a degraded index, and what does it do per type?",
  code: null,
  options: [
    { text: "REINDEX INDEX CONCURRENTLY — for IVFFlat it refreshes the centroids, for HNSW it rebuilds the graph; degradation signs: rising latency without growth, degraded recall, large data replacements", correct: true,
      explanation: "Concurrent reindex keeps the table available throughout." },
    { text: "VACUUM FULL — it rebuilds all indexes as a side effect", correct: false,
      explanation: "VACUUM FULL rewrites the table with an exclusive lock — a heavy hammer, not the index tool." },
    { text: "ALTER INDEX … RECLUSTER", correct: false,
      explanation: "Invented syntax." },
    { text: "Indexes never degrade — only statistics do", correct: false,
      explanation: "ANN structures genuinely drift as data distribution changes." }
  ]
},

/* ================= PG3 · Unit 4 — Optimize Data Layout ================= */
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "What is the relationship between dimensions and vector storage?",
  code: null,
  options: [
    { text: "Linear — each dimension adds 4 bytes: 384 dims ≈ 1.5 KB/vector (1.5 GB per million), 1536 ≈ 6 KB (6 GB/M), 3072 ≈ 12 KB (12 GB/M); HNSW adds ~50%", correct: true,
      explanation: "Dimension choice is a storage and compute decision." },
    { text: "Quadratic — doubling dimensions quadruples storage", correct: false,
      explanation: "Storage is linear; *compute* per comparison is also linear (the 4× was compute for double dims × double work)." },
    { text: "Logarithmic thanks to delta encoding", correct: false,
      explanation: "No delta encoding exists for vectors." },
    { text: "Constant 8 KB per vector regardless of dimensions", correct: false,
      explanation: "Dimensions drive size directly." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "How do you store vectors from different models in the same table?",
  code: "CREATE TABLE products (\n    title_embedding vector(768),\n    image_embedding vector(512)\n);\nCREATE INDEX ON products USING hnsw (title_embedding vector_cosine_ops);\nCREATE INDEX ON products USING hnsw (image_embedding vector_cosine_ops);",
  options: [
    { text: "One vector column per model, each with its own index — a single index cannot cover multiple vector columns", correct: true,
      explanation: "e.g. a 768-dim title embedding and a 512-dim image embedding side by side." },
    { text: "One wide column sized for the largest model, zero-padding smaller vectors", correct: false,
      explanation: "Zero-padding corrupts distance calculations across models." },
    { text: "A single JSONB column holding named vectors", correct: false,
      explanation: "JSONB vectors can't be indexed for similarity at all." },
    { text: "Separate tables per model joined by product id — same-table storage is impossible", correct: false,
      explanation: "Same-table multi-column storage works fine." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "When should you use structured columns vs JSONB for metadata?",
  code: null,
  options: [
    { text: "Structured columns for attributes known at design time, filtered/sorted often, performance-critical (efficient B-trees); JSONB for dynamic attributes and nested structures — hybrid approach recommended", correct: true,
      explanation: "Frequent filters get columns; the long tail goes to JSONB." },
    { text: "JSONB everywhere — flexibility always wins", correct: false,
      explanation: "JSONB range filtering is weak — hot filters deserve real columns." },
    { text: "Structured only — JSONB is an anti-pattern in production", correct: false,
      explanation: "Overcorrection — dynamic attributes genuinely fit JSONB." },
    { text: "JSONB for numbers, columns for text", correct: false,
      explanation: "Data type isn't the criterion — query patterns are." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "Why do structured columns outperform JSONB for range filters?",
  code: null,
  options: [
    { text: "`price BETWEEN 100 AND 500` uses a composite B-tree; the JSONB equivalent `(attributes->>'price')::numeric BETWEEN …` needs either a GIN index (which doesn't help ranges) or a sequential scan", correct: true,
      explanation: "GIN accelerates containment, not comparisons." },
    { text: "JSONB values are stored as strings, making comparisons lexicographic", correct: false,
      explanation: "The cast handles typing — the problem is *index support*, not semantics." },
    { text: "JSONB fields can't appear in WHERE clauses", correct: false,
      explanation: "They can — they just filter slowly without expression indexes." },
    { text: "PostgreSQL forbids indexes on JSONB extractions", correct: false,
      explanation: "Expression indexes on extractions are exactly the workaround." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "What does a composite index (category_id, price) support — and not support?",
  code: null,
  options: [
    { text: "It serves `WHERE category_id = 5` and `WHERE category_id = 5 AND price < 100`, but NOT `WHERE price < 100` alone — price isn't the leftmost column", correct: true,
      explanation: "The leftmost-prefix rule of B-tree composites." },
    { text: "It serves any combination of the two columns in any order", correct: false,
      explanation: "The leading-column rule says otherwise." },
    { text: "Only the exact two-column combination — single-column filters need their own indexes", correct: false,
      explanation: "Leading-column-only filters (category_id) are covered." },
    { text: "It's equivalent to two single-column indexes", correct: false,
      explanation: "Composites and single-column indexes have different coverage." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "What is a partial index and when should you use it?",
  code: null,
  options: [
    { text: "An index covering only a subset of rows via WHERE — if most queries filter on the same condition (e.g. in-stock products), it shrinks the index: `CREATE INDEX … ON products (category_id) WHERE in_stock = true`", correct: true,
      explanation: "Smaller index, faster scans, cheaper writes for the excluded rows." },
    { text: "An index built on a sample of rows for approximate answers", correct: false,
      explanation: "Partial ≠ sampled — coverage is exact within the predicate." },
    { text: "An unfinished CONCURRENTLY build left in invalid state", correct: false,
      explanation: "That's an *invalid* index, a failure artifact." },
    { text: "An index on the first N characters of a text column", correct: false,
      explanation: "That's a prefix/expression index, MySQL-style." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "Which index types serve JSONB fields, and for what?",
  code: null,
  options: [
    { text: "GIN for containment queries (`@>`, `?`, `?|`, `?&` — but no ranges); expression indexes for range filters on extracted fields, e.g. `CREATE INDEX ON products (((attributes->>'price')::numeric))`", correct: true,
      explanation: "Two tools for two query classes." },
    { text: "GIN covers everything including ranges", correct: false,
      explanation: "The classic misconception — GIN can't do range comparisons." },
    { text: "B-tree directly on the JSONB column handles all operators", correct: false,
      explanation: "A B-tree on the whole JSONB value serves equality of the entire document only." },
    { text: "JSONB can't be indexed — normalize to columns first", correct: false,
      explanation: "GIN and expression indexes exist precisely for JSONB." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "What is the most efficient pattern for combining filters with vector search?",
  code: null,
  options: [
    { text: "Pre-filtering — apply metadata filters first to shrink the vector set: if 5% of products match, you search 100K vectors instead of 2 million", correct: true,
      explanation: "Filters in the WHERE clause of the vector query do this naturally." },
    { text: "Post-filtering always — vector first preserves ranking quality", correct: false,
      explanation: "Post-filtering is the fallback when filters can't pre-filter efficiently, not the default." },
    { text: "Run filters and vector search in parallel connections and intersect", correct: false,
      explanation: "Two connections can't beat one well-planned query." },
    { text: "Materialize filtered subsets into temp tables per query", correct: false,
      explanation: "Temp-table churn per query is overhead, not optimization." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "What is the post-filtering pattern and when is it useful?",
  code: "WITH candidates AS (\n    SELECT ... FROM products ORDER BY embedding <=> $1 LIMIT 100\n)\nSELECT ... FROM candidates WHERE in_stock = true ... ORDER BY distance LIMIT 10;",
  options: [
    { text: "Retrieve more vector candidates than needed (e.g. 100), then apply filters and keep the top 10 — useful when filters can't be pre-filtered efficiently", correct: true,
      explanation: "The candidate multiplier compensates for rows the filters will drop." },
    { text: "Filter results in application code after fetching 10", correct: false,
      explanation: "Fetching exactly 10 then filtering leaves you short — the over-fetch happens in SQL." },
    { text: "A deprecated pattern superseded by pre-filtering", correct: false,
      explanation: "Both patterns coexist — selectivity decides." },
    { text: "Applying LIMIT before ORDER BY for speed", correct: false,
      explanation: "That would return arbitrary rows." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 4", source: "flashcard", type: "single",
  question: "When should you consider table partitioning for vector workloads, and which schemes fit?",
  code: null,
  options: [
    { text: "Tables beyond tens of millions of rows, queries filtering naturally by a partition key (date, category, tenant), efficient old-data dropping, or prohibitive index build times — range by date or list/hash by category; parent-table indexes propagate to partitions", correct: true,
      explanation: "Partition pruning turns huge scans into partition-local ones." },
    { text: "Any table over 1 GB — partitioning is free performance", correct: false,
      explanation: "Partitioning adds complexity; small tables gain nothing." },
    { text: "Only hash partitioning works with vector columns", correct: false,
      explanation: "Range and list partitioning work equally well." },
    { text: "Partitioned tables can't have vector indexes", correct: false,
      explanation: "Indexes on the parent cascade to all partitions." }
  ]
},

/* ================= PG3 · Unit 5 — Scale for High-Volume Workloads ================= */
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "single",
  question: "What are the memory-per-vCore ratios of the three compute tiers?",
  code: null,
  options: [
    { text: "Burstable: 2 GB/vCore (dev, low traffic); General Purpose: 4 GB/vCore (balanced production); Memory Optimized: 8 GB/vCore (large working sets, vector workloads)", correct: true,
      explanation: "Memory Optimized keeps HNSW indexes in cache — the vector-workload tier." },
    { text: "2, 8, and 16 GB per vCore respectively", correct: false,
      explanation: "General Purpose is 4, Memory Optimized 8." },
    { text: "All tiers share 4 GB/vCore; only max vCores differ", correct: false,
      explanation: "The ratio is exactly what differentiates them." },
    { text: "1, 2, and 4 GB per vCore", correct: false,
      explanation: "Halved across the board." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "single",
  question: "What sizing is recommended for 1-10M vectors?",
  code: null,
  options: [
    { text: "Memory Optimized 8-16 vCores, memory exceeding index size +50%, and 32+ vCores for high concurrency", correct: true,
      explanation: "Under 1M: General Purpose 4-8 vCores; over 10M: Memory Optimized 32+ with replicas and partitioning." },
    { text: "Burstable with maximum burst credits", correct: false,
      explanation: "Burstable is for dev and intermittent loads — not million-vector search." },
    { text: "General Purpose 2 vCores with aggressive caching", correct: false,
      explanation: "2 vCores can't push millions of distance computations interactively." },
    { text: "Whatever tier fits the budget — sizing barely matters with HNSW", correct: false,
      explanation: "HNSW needs its graph in memory — sizing is decisive." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "single",
  question: "When do you scale up (vertical) vs scale out (horizontal)?",
  code: null,
  options: [
    { text: "Scale up when single-query latency is too high, under memory pressure, or below the tier maximum; scale out when total query volume exceeds one server, for read-heavy loads tolerating staleness — up first, then out", correct: true,
      explanation: "Vertical fixes unit latency; horizontal fixes aggregate throughput." },
    { text: "Always out first — replicas are cheaper than bigger tiers", correct: false,
      explanation: "Replicas don't make a single slow query faster." },
    { text: "Up for reads, out for writes", correct: false,
      explanation: "Inverted-ish — replicas serve READS; writes stay on the primary regardless." },
    { text: "They're interchangeable — pick by cost alone", correct: false,
      explanation: "They solve different bottlenecks." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "single",
  question: "How do read replicas work in Azure Database for PostgreSQL?",
  code: null,
  options: [
    { text: "Asynchronous streaming physical replication — the primary handles reads+writes, each replica serves reads only; up to 5 replicas per primary, possibly cross-region; each has its own endpoint, so the application routes queries", correct: true,
      explanation: "No automatic read/write splitting — routing is app-side." },
    { text: "Synchronous replication with automatic query routing", correct: false,
      explanation: "Replication is async and routing is manual." },
    { text: "Logical replication of selected tables only", correct: false,
      explanation: "Read replicas use physical replication of the whole server." },
    { text: "Up to 15 replicas with built-in load balancing", correct: false,
      explanation: "The limit is 5, and no load balancer is included." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "single",
  question: "What is replica lag and how do you measure it?",
  code: null,
  options: [
    { text: "Asynchronous replication means replicas may trail by milliseconds to seconds — acceptable for recommendations; consistency-critical reads go to the primary; measure via `EXTRACT(EPOCH FROM (now() - pg_last_xact_replay_timestamp()))`", correct: true,
      explanation: "Route by freshness requirement." },
    { text: "The time between VACUUM runs on the replica", correct: false,
      explanation: "Nothing to do with vacuum scheduling." },
    { text: "Network round-trip time to the replica endpoint", correct: false,
      explanation: "Lag is about data freshness, not latency." },
    { text: "Replicas are always synchronous on Azure, so lag is zero", correct: false,
      explanation: "Replication is asynchronous — lag exists by design." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "single",
  question: "Which vector search results benefit most from caching?",
  code: null,
  options: [
    { text: "High query frequency + low change rate + bounded key space: popular product embeddings, precomputed 'similar items', user embedding lookups — NOT arbitrary vector queries (infinite space) or fast-changing data", correct: true,
      explanation: "Cache what repeats; arbitrary semantic queries never repeat exactly." },
    { text: "All queries equally — put Redis in front of everything", correct: false,
      explanation: "Unbounded key spaces produce near-zero hit rates." },
    { text: "Only writes — read caching is ineffective for vectors", correct: false,
      explanation: "Write caching isn't even a coherent concept here." },
    { text: "Nothing — pgvector results are non-deterministic and uncacheable", correct: false,
      explanation: "ANN results are stable between index changes — perfectly cacheable." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "single",
  question: "How do you implement caching with Azure Cache for Redis?",
  code: "def get_product_embedding(product_id):\n    cache_key = f\"embedding:{product_id}\"\n    cached = redis_client.get(cache_key)\n    if cached:\n        return json.loads(cached)\n    embedding = fetch_embedding_from_db(product_id)\n    redis_client.setex(cache_key, 3600, json.dumps(embedding))  # 1h TTL\n    return embedding",
  options: [
    { text: "Cache-aside with a TTL: check Redis, fall back to the database on miss, store with setex — sub-millisecond hits; 15-60 min TTLs are reasonable for product recommendations", correct: true,
      explanation: "The classic cache-aside pattern with expiry." },
    { text: "Write-through: every DB write synchronously updates Redis", correct: false,
      explanation: "The shown pattern is cache-aside (lazy) with TTL, not write-through." },
    { text: "Redis pub/sub streaming DB changes to subscribers", correct: false,
      explanation: "Pub/sub is messaging, not the caching pattern here." },
    { text: "Redis as primary store with PostgreSQL as backup", correct: false,
      explanation: "Inverting the roles loses durability and query power." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "multi",
  question: "Which metrics should you track to anticipate scaling needs?",
  code: null,
  options: [
    { text: "DB level: CPU % (>70% = plan scaling), memory %, storage IO %, active connections", correct: true, explanation: "The four capacity dials." },
    { text: "Query level: P95/P99 latency and throughput (queries/sec)", correct: true, explanation: "Tail latency reveals pressure before averages do." },
    { text: "Cache hit ratio", correct: true, explanation: "Below 99% means memory pressure on vector workloads." },
    { text: "The number of tables per schema", correct: false, explanation: "Schema shape isn't a capacity signal." },
    { text: "WAL segment file names", correct: false, explanation: "Internal bookkeeping — not a scaling metric." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 5", source: "flashcard", type: "multi",
  question: "Which cost optimization strategies apply to vector workloads?",
  code: null,
  options: [
    { text: "Right-sizing — scale down when average CPU stays under 30%", correct: true, explanation: "Idle headroom is money." },
    { text: "Reserved capacity — up to 65% off for 1-3 year commitments on the baseline", correct: true, explanation: "Reserve the floor, pay-as-you-go the peaks." },
    { text: "Storage: drop unused indexes (HNSW adds ~50%), archive old vectors, choose appropriate precision", correct: true, explanation: "Vector indexes are storage-hungry — prune them." },
    { text: "Non-prod: Burstable tier, scaled-down staging, smaller datasets", correct: true, explanation: "Dev environments don't need production sizing." },
    { text: "Disable autovacuum to save CPU cycles", correct: false, explanation: "Deferred vacuum debt costs more than the cycles saved — never disable it." }
  ]
},

/* ================= PG3 · Unit 6 — Connection Optimization ================= */
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "single",
  question: "What steps make up PostgreSQL connection establishment, and what's the total cost?",
  code: null,
  options: [
    { text: "TCP handshake (1-3 round trips), TLS negotiation (mandatory on Azure), authentication, server process allocation (one backend per connection), session initialization — 50-200 ms total", correct: true,
      explanation: "This cost is why pooling matters so much." },
    { text: "A single UDP packet exchange — nearly free", correct: false,
      explanation: "PostgreSQL is TCP with TLS — multiple round trips." },
    { text: "Thread allocation from a pre-warmed pool — ~1 ms", correct: false,
      explanation: "PostgreSQL forks *processes*, not threads — the expensive part." },
    { text: "The cost depends only on password hashing strength", correct: false,
      explanation: "Auth is one step among five." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "single",
  question: "How does the max connection count vary by tier?",
  code: null,
  options: [
    { text: "Burstable B1ms: 50 · General Purpose 2 vCores: 859 · GP 4 vCores: 1,718 · Memory Optimized 4 vCores: 3,437 · MO 16 vCores: 5,000 — exceeding them causes connection failures", correct: true,
      explanation: "Limits scale with memory since each backend process consumes it." },
    { text: "A flat 100 connections on every tier", correct: false,
      explanation: "Limits vary enormously by tier and size." },
    { text: "Unlimited — Azure queues excess connections", correct: false,
      explanation: "No queuing — excess connections are refused." },
    { text: "Exactly 1,000 per vCore", correct: false,
      explanation: "The real numbers follow memory, not a per-vCore constant." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "single",
  question: "What are PgBouncer's three pooling modes, and which suits vector workloads?",
  code: null,
  options: [
    { text: "Session (connection held all session — full features, minimal reduction), transaction (held per transaction — best for most apps), statement (per statement — max reduction, no multi-statement transactions); vector workloads: transaction mode", correct: true,
      explanation: "Vector searches are simple stateless selects — transaction mode fits perfectly." },
    { text: "Passive, active, and aggressive modes", correct: false,
      explanation: "Invented mode names." },
    { text: "Session, transaction, statement — with statement recommended for vectors", correct: false,
      explanation: "Tricky — statement mode breaks multi-statement transactions; transaction mode is the recommendation." },
    { text: "Read, write, and mixed modes", correct: false,
      explanation: "PgBouncer doesn't split by operation type." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "multi",
  question: "Which limitations does PgBouncer transaction mode impose?",
  code: null,
  options: [
    { text: "Session variables reset between transactions — use SET LOCAL instead", correct: true, explanation: "Plain SET leaks across pooled clients." },
    { text: "Named prepared statements may not work (bound to connections)", correct: true, explanation: "The connection behind you changes between transactions." },
    { text: "LISTEN/NOTIFY doesn't work (requires persistent connections)", correct: true, explanation: "Notifications need a stable connection to deliver to." },
    { text: "SELECT queries are limited to 30 seconds", correct: false, explanation: "No query time limit comes from pooling." },
    { text: "TLS is unavailable through the pooler", correct: false, explanation: "PgBouncer speaks TLS fine." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "single",
  question: "How do you configure an application-level pool with psycopg_pool?",
  code: "from psycopg_pool import ConnectionPool\npool = ConnectionPool(\n    conninfo=\"postgresql://...:6432/mydb\",\n    min_size=5, max_size=20,\n    max_idle=300,      # close idle connections after 5 min\n    max_lifetime=3600  # recycle after 1h\n)",
  options: [
    { text: "ConnectionPool with min_size/max_size bounds, max_idle to close inactive connections, and max_lifetime to recycle them periodically", correct: true,
      explanation: "Note the conninfo pointing at PgBouncer's port 6432 — both pooling layers combine." },
    { text: "psycopg.pool.SimpleConnectionPool(5, 20, dsn)", correct: false,
      explanation: "That's the psycopg2 legacy API — psycopg 3 uses psycopg_pool.ConnectionPool." },
    { text: "Pools are configured server-side; the client only sets pool=True", correct: false,
      explanation: "Application pools are client-side objects." },
    { text: "ConnectionPool(auto=True) sizes everything dynamically", correct: false,
      explanation: "No auto mode — you set the bounds." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "single",
  question: "How do you size a connection pool?",
  code: null,
  options: [
    { text: "Min size large enough for baseline traffic without waits; max size = DB capacity ÷ number of app instances (10 instances, 1,000 connections → max 100 each); recycle connections every 30-60 min", correct: true,
      explanation: "The division prevents N instances from collectively exceeding the server limit." },
    { text: "Max size = server max connections, on every instance", correct: false,
      explanation: "Ten instances × full limit = 10× over capacity." },
    { text: "Always min=1, max=10 — the universal default", correct: false,
      explanation: "Defaults ignore your actual traffic and instance count." },
    { text: "Size equals CPU core count on the app server", correct: false,
      explanation: "DB capacity, not app cores, is the constraint." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "single",
  question: "Why use SET LOCAL for session parameters on pooled connections?",
  code: "SET LOCAL work_mem = '256MB';           -- big sorts\nSET LOCAL hnsw.ef_search = 200;         -- high precision\nSET LOCAL hnsw.ef_search = 20;          -- fast queries",
  options: [
    { text: "SET LOCAL applies only to the current transaction and reverts at its end — safe for pooled connections where plain SET would leak settings to the next borrower", correct: true,
      explanation: "Per-query precision tuning without cross-contamination." },
    { text: "SET LOCAL is faster to parse than SET", correct: false,
      explanation: "Parsing speed is irrelevant — scope is the point." },
    { text: "SET LOCAL persists across transactions but not sessions", correct: false,
      explanation: "Inverted — it's transaction-scoped precisely." },
    { text: "PgBouncer rejects plain SET commands", correct: false,
      explanation: "It doesn't reject them — it just can't isolate their effects, which is the danger." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "single",
  question: "How do you reduce network round trips when fetching multiple items?",
  code: null,
  options: [
    { text: "One query with `WHERE id = ANY(%s)` passing a list of IDs, instead of individual queries — can cut latency from hundreds of ms to single digits", correct: true,
      explanation: "One round trip amortizes across all items." },
    { text: "Pipeline the individual queries with executemany", correct: false,
      explanation: "executemany batches *writes* efficiently — reads want the ANY() set query." },
    { text: "Open one connection per item in parallel", correct: false,
      explanation: "Parallel connection storms multiply overhead instead of removing it." },
    { text: "Enable TCP_NODELAY on the socket", correct: false,
      explanation: "Socket flags don't eliminate round trips." }
  ]
},
{
  group: "pg", module: "PG3 · Unit 6", source: "flashcard", type: "single",
  question: "How do you handle transient connection failures and pool exhaustion?",
  code: null,
  options: [
    { text: "Retry with exponential backoff plus random jitter (`(2 ** attempt) + random.uniform(0, 1)`) on OperationalError; catch PoolTimeout and return a clear 'service busy, retry' error rather than timing out unpredictably", correct: true,
      explanation: "Jitter prevents synchronized retry storms across instances." },
    { text: "Fixed 1-second retries, unlimited attempts", correct: false,
      explanation: "Fixed intervals synchronize storms; unlimited attempts hang forever." },
    { text: "Catch all exceptions and reconnect immediately in a tight loop", correct: false,
      explanation: "Tight reconnect loops amplify outages." },
    { text: "Raise the pool max_size on PoolTimeout dynamically", correct: false,
      explanation: "Auto-inflating pools blow past database connection limits under load." }
  ]
},

/* ================= PG3 · Quiz (module assessment) ================= */
{
  group: "pg", module: "PG3 · Quiz", source: "quiz", type: "single",
  question: "You're tuning PostgreSQL for a vector search workload with 2 million 1536-dimensional embeddings. Queries are slow and you observe a cache hit ratio of 85%. Which configuration change should you prioritize?",
  code: null,
  options: [
    { text: "Increase `shared_buffers` to keep more data in the PostgreSQL cache", correct: true,
      explanation: "85% vs the 99% target means data and indexes don't fit in memory — expensive disk reads dominate." },
    { text: "Decrease `random_page_cost` to encourage more index scans", correct: false,
      explanation: "A good Azure tweak in general, but it doesn't fix data falling out of cache." },
    { text: "Increase `ivfflat.probes` to search more index partitions", correct: false,
      explanation: "More probes means MORE work per query — it addresses recall, not cache misses." },
    { text: "Increase `work_mem` globally to 512 MB", correct: false,
      explanation: "Sort memory isn't the bottleneck, and global work_mem raises risk memory exhaustion." }
  ]
},
{
  group: "pg", module: "PG3 · Quiz", source: "quiz", type: "single",
  question: "You need to create a vector index for a dataset of 5 million product embeddings that receives frequent batch updates (daily full refresh). Build time must be under 30 minutes. Which index configuration should you choose?",
  code: null,
  options: [
    { text: "IVFFlat with lists set to sqrt(rows)", correct: true,
      explanation: "IVFFlat builds far faster than HNSW (5-15 min vs 15-45+ per million) — essential for a daily full refresh under 30 minutes." },
    { text: "HNSW with m=16 and ef_construction=64", correct: false,
      explanation: "HNSW on 5M vectors would blow well past the 30-minute build budget." },
    { text: "HNSW with m=8 and ef_construction=32", correct: false,
      explanation: "Tricky — lighter parameters shorten the build but still exceed the budget at 5M vectors while sacrificing recall." },
    { text: "No index — a daily-refreshed table should stay unindexed", correct: false,
      explanation: "5M unindexed vectors make every query a multi-second scan." }
  ]
},
{
  group: "pg", module: "PG3 · Quiz", source: "quiz", type: "single",
  question: "Your filtered vector search query filters by `category_id` and then orders by vector similarity. The query plan shows a sequential scan on the products table. What should you check first?",
  code: null,
  options: [
    { text: "Verify that a B-tree index exists on the `category_id` column", correct: true,
      explanation: "A seq scan while filtering metadata points at the missing B-tree — PostgreSQL scans every row to apply the filter." },
    { text: "Verify that the vector index uses the same operator class as the query", correct: false,
      explanation: "Tricky — a real cause of vector index misses, but the *filter-driven* seq scan points first at the metadata index." },
    { text: "Increase `hnsw.ef_search` to expand the search space", correct: false,
      explanation: "ef_search tunes recall once the index is used — it can't fix a seq scan." },
    { text: "Rewrite the query to post-filter after the vector ORDER BY", correct: false,
      explanation: "Restructuring before fixing the missing index treats the symptom." }
  ]
},
{
  group: "pg", module: "PG3 · Quiz", source: "quiz", type: "single",
  question: "You're implementing connection management for an AI application that makes 500 vector queries per second during peak traffic. Your Azure Database for PostgreSQL instance supports 1,719 max connections. Which approach should you use?",
  code: null,
  options: [
    { text: "Enable PgBouncer in transaction mode with a pool size appropriate for your application instances", correct: true,
      explanation: "Transaction mode multiplexes many clients over few server connections — 500 q/s without exhausting limits." },
    { text: "Create a new database connection for each query request", correct: false,
      explanation: "500 × (50-200 ms establishment) per second — connection churn would consume the server." },
    { text: "Enable PgBouncer in session mode to maintain persistent connections", correct: false,
      explanation: "Session mode barely reduces connection counts — each client still monopolizes one server connection." },
    { text: "Raise max_connections to 5,000 via server parameters", correct: false,
      explanation: "Connection limits follow tier memory — and thousands of backends would thrash it anyway." }
  ]
},
{
  group: "pg", module: "PG3 · Quiz", source: "quiz", type: "single",
  question: "You're scaling a recommendation engine that currently runs on a General Purpose 8 vCore instance. CPU utilization averages 75% and P95 query latency is 150 ms, but you need to achieve sub-50ms latency. What scaling approach should you try first?",
  code: null,
  options: [
    { text: "Upgrade to a Memory Optimized tier with more vCores", correct: true,
      explanation: "High CPU + slow single queries = scale UP first: more memory keeps HNSW cached, more vCores speed the distance math." },
    { text: "Add read replicas to distribute query load", correct: false,
      explanation: "Replicas add *throughput* — each individual query stays just as slow." },
    { text: "Implement application-level caching with Azure Cache for Redis", correct: false,
      explanation: "Caching only helps repeated queries — arbitrary recommendation queries mostly miss." },
    { text: "Enable PgBouncer to reduce per-query overhead", correct: false,
      explanation: "Pooling trims connection setup, not the 150 ms of compute-bound query time." }
  ]
}
);
