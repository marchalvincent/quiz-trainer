/* AI-200 Quiz Trainer — data: Azure Database for PostgreSQL (PG2) — Vector Search with pgvector
   Sources: flashcards PG2 Units 2-6 (translated FR→EN) + Questions/PG2 Module Assessment */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= PG2 · Unit 2 — Store and Query Embeddings with pgvector ================= */
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you enable the pgvector extension in PostgreSQL?",
  code: null,
  options: [
    { text: "CREATE EXTENSION IF NOT EXISTS vector; — requires appropriate permissions (server admin or the azure_pg_admin role); verify via pg_extension", correct: true,
      explanation: "`SELECT * FROM pg_extension WHERE extname = 'vector';` confirms activation." },
    { text: "CREATE EXTENSION IF NOT EXISTS pgvector;", correct: false,
      explanation: "Classic trap — the extension NAME in SQL is `vector`, even though the project is called pgvector." },
    { text: "az postgres flexible-server extension add --name vector", correct: false,
      explanation: "Azure allowlists extensions via parameters, but activation happens in SQL with CREATE EXTENSION." },
    { text: "pip install pgvector on the application server", correct: false,
      explanation: "The Python helper package doesn't install anything server-side." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "What does the pgvector extension provide?",
  code: null,
  options: [
    { text: "The `vector` data type (single-precision float array), distance operators between vectors, and index types for fast similarity search", correct: true,
      explanation: "Type + operators + indexes: the three pillars." },
    { text: "A REST API for generating embeddings inside the database", correct: false,
      explanation: "Embedding generation stays in your application — pgvector stores and searches." },
    { text: "Automatic embedding refresh when text columns change", correct: false,
      explanation: "No triggers or automation come built in." },
    { text: "GPU-accelerated matrix operations for model training", correct: false,
      explanation: "pgvector does similarity search, not training." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you define a vector column, and what rule must you respect?",
  code: "CREATE TABLE documents (\n    id SERIAL PRIMARY KEY,\n    title TEXT NOT NULL,\n    embedding vector(1536)\n);",
  options: [
    { text: "With `vector(n)` syntax where n must match the embedding model's output dimension — a wrong dimension causes insertion errors", correct: true,
      explanation: "1536 for ada-002, 384 for sentence transformers, up to 3072 for text-embedding-3-large." },
    { text: "With `vector` untyped — the dimension is inferred from the first insert", correct: false,
      explanation: "Dimension-less columns are possible but indexing requires fixed dimensions; the taught rule is declaring n to match the model." },
    { text: "With `float4[]` arrays — vector(n) is an alias", correct: false,
      explanation: "Plain arrays lack the distance operators and index support." },
    { text: "With `embedding(1536)` — the dedicated column type", correct: false,
      explanation: "The type is `vector`, not `embedding`." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you insert an embedding into PostgreSQL?",
  code: null,
  options: [
    { text: "As an array-format literal cast to vector: VALUES ('Title', '[0.0123, -0.0456, …]'::vector) — use multi-row inserts or COPY for large volumes", correct: true,
      explanation: "The bracket literal with a cast is the canonical form." },
    { text: "As a base64 blob: VALUES ('Title', decode('…', 'base64')::vector)", correct: false,
      explanation: "No base64 pathway exists for vector literals." },
    { text: "Via the insert_embedding() function provided by pgvector", correct: false,
      explanation: "Invented function — standard INSERT works." },
    { text: "Only through the psycopg vector adapter — SQL literals are rejected", correct: false,
      explanation: "Adapters are convenient but SQL literals work perfectly." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "What are the three pgvector distance operators?",
  code: null,
  options: [
    { text: "`<->` L2/Euclidean (straight-line, lower = more similar), `<=>` cosine (angle, 0-2, most common for text), `<#>` negative inner product (for max inner product search)", correct: true,
      explanation: "Three operators, three distance semantics." },
    { text: "`<->` cosine, `<=>` L2, `<#>` Manhattan", correct: false,
      explanation: "Swapped — `<->` is L2 and `<=>` is cosine; Manhattan isn't offered." },
    { text: "`~=`, `<@>`, and `<%>`", correct: false,
      explanation: "Invented operator glyphs." },
    { text: "DISTANCE(), COSINE(), and DOT() functions", correct: false,
      explanation: "pgvector uses operators, not function names." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "Which distance operator is recommended for text embeddings and why?",
  code: null,
  options: [
    { text: "Cosine distance (`<=>`) — it measures the angle between vectors ignoring magnitude, focusing on the direction of meaning; most models (including OpenAI) are optimized for cosine similarity", correct: true,
      explanation: "Direction captures semantics; magnitude is noise for normalized embeddings." },
    { text: "L2 (`<->`) — Euclidean distance is the mathematical default", correct: false,
      explanation: "L2 factors in magnitude, which text embedding models don't optimize for." },
    { text: "Negative inner product (`<#>`) — always fastest, always preferred", correct: false,
      explanation: "Fast, but only equivalent to cosine when vectors are pre-normalized — cosine is the safe recommendation." },
    { text: "It doesn't matter — all three produce identical rankings", correct: false,
      explanation: "Rankings differ unless vectors are normalized; the operator choice matters." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "How do you structure a basic similarity search query?",
  code: "SELECT id, title, embedding <=> '[0.0123, ...]'::vector AS distance\nFROM documents\nORDER BY distance\nLIMIT 10;",
  options: [
    { text: "Compute the distance in the SELECT, ORDER BY that distance, and LIMIT the results", correct: true,
      explanation: "Ascending order — smaller distance means more similar." },
    { text: "ORDER BY distance DESC, since higher scores are better", correct: false,
      explanation: "Inverted — pgvector returns *distances*, so ascending order ranks best-first." },
    { text: "Use WHERE embedding MATCHES '[…]' LIMIT 10", correct: false,
      explanation: "No MATCHES operator exists." },
    { text: "Wrap the query in SELECT SIMILARITY(…) to activate the index", correct: false,
      explanation: "Invented function — the ORDER BY on the distance operator drives index use." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "What are the three vector data types of pgvector?",
  code: null,
  options: [
    { text: "vector (single-precision 32-bit, ~6 KB for 1536 dims), halfvec (16-bit, 50% storage reduction), sparsevec (stores only non-zero values + positions)", correct: true,
      explanation: "Standard, compressed, and sparse variants." },
    { text: "vector, densevec, and binaryvec", correct: false,
      explanation: "densevec and binaryvec are invented." },
    { text: "float32, float16, and int8 column types", correct: false,
      explanation: "Tricky — those are Cosmos DB vector policy dataTypes, not pgvector column types." },
    { text: "vector, halfvec, and quantvec", correct: false,
      explanation: "quantvec doesn't exist — the third type is sparsevec." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 2", source: "flashcard", type: "single",
  question: "What limit applies to HNSW indexes on sparsevec columns?",
  code: null,
  options: [
    { text: "Up to 1,000 non-zero elements — beyond that, consider dimensionality reduction or other indexing strategies", correct: true,
      explanation: "The cap applies to non-zero entries, not total dimensions." },
    { text: "Up to 505 dimensions total", correct: false,
      explanation: "Tricky — 505 is the Cosmos DB flat-index cap, a different product." },
    { text: "sparsevec cannot be indexed with HNSW at all", correct: false,
      explanation: "It can — within the 1,000 non-zero element limit." },
    { text: "Up to 16,000 elements, the PostgreSQL page size limit", correct: false,
      explanation: "Page size isn't the constraint here." }
  ]
},

/* ================= PG2 · Unit 3 — Fast Vector Similarity Search ================= */
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "What is the difference between exact and approximate (ANN) search?",
  code: null,
  options: [
    { text: "Exact (no index) computes distance against every vector — guaranteed true neighbors but linear cost; ANN organizes vectors into structures to examine a subset — may miss a few neighbors but completes in milliseconds at any volume", correct: true,
      explanation: "The accuracy/speed trade-off at the heart of vector indexing." },
    { text: "Exact uses B-tree indexes; ANN uses hash indexes", correct: false,
      explanation: "Neither B-tree nor hash indexes do vector similarity." },
    { text: "ANN quantizes vectors to int8; exact keeps float32", correct: false,
      explanation: "Quantization is an orthogonal storage concern." },
    { text: "Exact is server-side; ANN runs in the client SDK", correct: false,
      explanation: "Both run inside PostgreSQL." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "What is recall in an ANN search?",
  code: null,
  options: [
    { text: "The percentage of true nearest neighbors that appear in the approximate results — 95% recall means 95 of the 100 true neighbors returned; most AI apps are fine at 95-99%", correct: true,
      explanation: "The quality metric for approximate indexes." },
    { text: "The number of index partitions revisited per query", correct: false,
      explanation: "That's the `probes` parameter's effect, not recall itself." },
    { text: "The cache hit ratio of the vector index", correct: false,
      explanation: "Memory caching is unrelated to result quality." },
    { text: "The fraction of queries answered within the latency SLA", correct: false,
      explanation: "Recall measures result completeness, not latency compliance." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "How does an IVFFlat index work?",
  code: null,
  options: [
    { text: "It partitions vectors into clusters (lists) via k-means at build time; at query time, pgvector finds the closest centroids (probes parameter) and searches only inside those clusters", correct: true,
      explanation: "Inverted file with flat storage — cluster, then search locally." },
    { text: "It builds a multi-layer navigable graph of neighbor connections", correct: false,
      explanation: "That's HNSW." },
    { text: "It sorts vectors by magnitude for binary search", correct: false,
      explanation: "Magnitude ordering can't answer nearest-neighbor queries." },
    { text: "It hashes vectors into buckets of similar values", correct: false,
      explanation: "LSH-style hashing isn't pgvector's approach." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "How do you choose the `lists` parameter when creating an IVFFlat index?",
  code: "CREATE INDEX documents_embedding_idx ON documents\nUSING ivfflat (embedding vector_cosine_ops)\nWITH (lists = 100);",
  options: [
    { text: "Tables up to 1M rows: rows / 1000; larger tables: sqrt(rows)", correct: true,
      explanation: "e.g. 100,000 rows → 100 lists; 4M rows → ~2,000 lists." },
    { text: "Always 100 — the parameter is auto-tuned afterwards", correct: false,
      explanation: "No auto-tuning — the build-time value sticks." },
    { text: "rows / 10 for maximum granularity", correct: false,
      explanation: "Far too many lists — each cluster would be tiny and unbalanced." },
    { text: "One list per CPU core for parallel search", correct: false,
      explanation: "Lists partition data, not compute." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "What does the `probes` parameter do, and how do you set it?",
  code: null,
  options: [
    { text: "It controls how many clusters are searched at query time — higher = better recall, more latency; set per session with `SET ivfflat.probes = 10;` and start with sqrt(lists)", correct: true,
      explanation: "The runtime recall/latency knob of IVFFlat." },
    { text: "It sets how many neighbors each graph node connects to", correct: false,
      explanation: "That's HNSW's `m` parameter." },
    { text: "It fixes the number of results returned per query", correct: false,
      explanation: "LIMIT does that — probes controls search breadth." },
    { text: "It's set at index build and can't change without rebuild", correct: false,
      explanation: "Inverted — probes is precisely the *runtime-tunable* part of IVFFlat." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "What important data limitation does IVFFlat have?",
  code: null,
  options: [
    { text: "It requires existing data to train the clustering — creating it on an empty table produces an unusable index; load initial data before creating the index", correct: true,
      explanation: "k-means needs vectors to find centroids." },
    { text: "It supports a maximum of 1 million vectors", correct: false,
      explanation: "No such cap — list counts scale with size." },
    { text: "It only works with L2 distance", correct: false,
      explanation: "All three operator classes work with IVFFlat." },
    { text: "It locks the table for reads during build", correct: false,
      explanation: "Index builds block *writes* by default (hence CONCURRENTLY), not reads." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "How does an HNSW index work?",
  code: null,
  options: [
    { text: "Hierarchical Navigable Small World — a multi-layer graph where each vector is a node connected to neighbors; sparse upper layers, dense lower layers; queries navigate coarse-to-fine from top to bottom", correct: true,
      explanation: "Graph navigation replaces cluster scanning." },
    { text: "A k-means clustering with hierarchical centroids", correct: false,
      explanation: "Clustering is IVFFlat's mechanism." },
    { text: "A balanced tree of hyperplane splits", correct: false,
      explanation: "That resembles Annoy's approach, not HNSW." },
    { text: "A compressed bitmap of quantized vector prefixes", correct: false,
      explanation: "Invented structure." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "What do `m` and `ef_construction` control when creating an HNSW index?",
  code: "CREATE INDEX documents_embedding_idx ON documents\nUSING hnsw (embedding vector_cosine_ops)\nWITH (m = 16, ef_construction = 64);",
  options: [
    { text: "`m` = max connections per node (default 16; 32-64 for high recall); `ef_construction` = search width during build (100-200 for production)", correct: true,
      explanation: "Both affect index quality, memory, and build time." },
    { text: "`m` = number of layers; `ef_construction` = nodes per layer", correct: false,
      explanation: "Layer structure is automatic — these tune connectivity and build search width." },
    { text: "`m` = memory budget in MB; `ef_construction` = worker threads", correct: false,
      explanation: "Plausible-sounding, wrong semantics." },
    { text: "`m` = query-time candidates; `ef_construction` = build-time candidates", correct: false,
      explanation: "Query-time width is `ef_search`, a separate session parameter." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "What does `ef_search` control in HNSW?",
  code: null,
  options: [
    { text: "The search width at query time — session-level (`SET hnsw.ef_search = 100;`), default 40; values of 100-200 typically reach 99%+ recall", correct: true,
      explanation: "The runtime recall/latency knob of HNSW." },
    { text: "The number of graph layers traversed", correct: false,
      explanation: "All layers participate — ef_search widens the candidate list." },
    { text: "The rebuild frequency of the graph", correct: false,
      explanation: "Nothing rebuilds automatically." },
    { text: "The maximum LIMIT allowed in queries", correct: false,
      explanation: "LIMIT is independent — ef_search shapes the internal search." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "What advantage does HNSW have over IVFFlat regarding empty tables?",
  code: null,
  options: [
    { text: "HNSW can be created on an empty table — the graph updates incrementally with each insert; IVFFlat needs data for k-means training", correct: true,
      explanation: "Create-then-load works with HNSW; IVFFlat wants load-then-create." },
    { text: "Neither works on empty tables — data must always come first", correct: false,
      explanation: "HNSW handles the empty-table case gracefully." },
    { text: "HNSW auto-rebuilds once the table reaches 1,000 rows", correct: false,
      explanation: "No threshold rebuild — growth is incremental." },
    { text: "IVFFlat works empty; HNSW requires data", correct: false,
      explanation: "Exactly inverted." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 3", source: "flashcard", type: "single",
  question: "Why must the index operator class match the query's distance operator?",
  code: null,
  options: [
    { text: "If they don't match, PostgreSQL ignores the index and does a slow sequential scan — vector_l2_ops↔`<->`, vector_cosine_ops↔`<=>`, vector_ip_ops↔`<#>`; verify with EXPLAIN ANALYZE", correct: true,
      explanation: "Look for 'Index Scan' vs 'Seq Scan' in the plan." },
    { text: "A mismatch raises an error at query time", correct: false,
      explanation: "Worse — it silently falls back to a sequential scan." },
    { text: "The planner transparently converts between distance functions", correct: false,
      explanation: "No conversion exists — distances are mathematically different." },
    { text: "Operator classes only matter for IVFFlat, not HNSW", correct: false,
      explanation: "Both index types bind to one operator class." }
  ]
},

/* ================= PG2 · Unit 4 — Index Lifecycle and Embedding Updates ================= */
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you check whether your vector indexes are being used?",
  code: null,
  options: [
    { text: "Query pg_stat_user_indexes — an idx_scan of zero means the index is unused (often an incompatible operator class, or the planner chose a seq scan on a small table)", correct: true,
      explanation: "Also shows index size via pg_relation_size." },
    { text: "Check pg_indexes for the 'active' flag", correct: false,
      explanation: "pg_indexes lists definitions — no active flag exists." },
    { text: "Run VACUUM VERBOSE and read the index report", correct: false,
      explanation: "VACUUM reports cleanup, not usage statistics." },
    { text: "Enable log_index_usage in server parameters", correct: false,
      explanation: "Invented parameter." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you track the progress of a long index build?",
  code: null,
  options: [
    { text: "Via pg_stat_progress_create_index — it shows the current phase and percentage; HNSW passes through initializing and loading tuples, IVFFlat adds k-means phases", correct: true,
      explanation: "Essential visibility for multi-hour builds." },
    { text: "Via pg_stat_activity's progress column", correct: false,
      explanation: "pg_stat_activity shows the running statement but no build percentage." },
    { text: "The CREATE INDEX statement prints progress to the console", correct: false,
      explanation: "No progress output comes from the statement itself." },
    { text: "Azure portal → Databases → Index operations", correct: false,
      explanation: "Invented portal blade — the system view is the tool." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "multi",
  question: "Which signals indicate an ANN index needs rebuilding?",
  code: null,
  options: [
    { text: "Query latency increasing without data growth", correct: true, explanation: "Structure degradation shows as slow queries." },
    { text: "Users reporting less relevant results (degraded recall)", correct: true, explanation: "Quality regression is a rebuild signal." },
    { text: "More than 20-30% new data added, especially from a new domain", correct: true, explanation: "Distribution drift invalidates IVFFlat centroids particularly." },
    { text: "The index's idx_scan counter growing steadily", correct: false, explanation: "Growing usage is healthy — it means the index serves queries." },
    { text: "VACUUM running more often than daily", correct: false, explanation: "Autovacuum frequency reflects write volume, not index quality." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you rebuild an index without blocking production queries?",
  code: "CREATE INDEX CONCURRENTLY documents_embedding_new_idx\nON documents USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 64);\n\nDROP INDEX documents_embedding_idx;\nALTER INDEX documents_embedding_new_idx RENAME TO documents_embedding_idx;",
  options: [
    { text: "CREATE INDEX CONCURRENTLY with a temporary name, then drop the old index and rename — the CONCURRENTLY build allows writes throughout", correct: true,
      explanation: "REINDEX INDEX is simpler but blocks writes." },
    { text: "REINDEX INDEX — it never blocks anything", correct: false,
      explanation: "Plain REINDEX blocks writes; the concurrent build-and-swap avoids that." },
    { text: "DROP INDEX then CREATE INDEX — queries fall back to seq scan briefly", correct: false,
      explanation: "'Briefly' could be 45 minutes of unusable search on large tables." },
    { text: "ALTER INDEX … REBUILD WITH (ONLINE = ON)", correct: false,
      explanation: "SQL Server syntax." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "What are the two approaches to updating embeddings, and their trade-offs?",
  code: null,
  options: [
    { text: "Synchronous (same transaction: simple, consistent, but adds latency and couples to the embedding service) vs batch/asynchronous (mark stale, process in batches: cheaper API usage, better latency, more failure-resilient)", correct: true,
      explanation: "Most production pipelines converge on the batch pattern." },
    { text: "Push (database triggers call the API) vs pull (app polls for changes)", correct: false,
      explanation: "Tricky — push/pull is Cosmos DB change feed vocabulary; here it's sync vs batch." },
    { text: "Inline (UPDATE) vs shadow-table swapping", correct: false,
      explanation: "Shadow tables aren't the taught pattern for embedding updates." },
    { text: "Eager vs lazy — lazy computes embeddings at first query", correct: false,
      explanation: "Query-time embedding generation would add seconds of latency — not a real option." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you implement batch embedding updates with a staleness flag?",
  code: "ALTER TABLE documents ADD COLUMN embedding_stale BOOLEAN DEFAULT FALSE;\n\n-- Content changes → mark (fast)\nUPDATE documents SET content = '...', embedding_stale = TRUE WHERE id = 42;\n\n-- Background job processes stale rows in batches\nSELECT id, content FROM documents WHERE embedding_stale = TRUE LIMIT 100;",
  options: [
    { text: "Add an embedding_stale boolean; content updates set it TRUE (fast), and a background job selects stale rows in batches, regenerates embeddings, and clears the flag", correct: true,
      explanation: "Decouples the write path from the embedding API." },
    { text: "Add a trigger that calls the embedding API on each UPDATE", correct: false,
      explanation: "In-database API calls block transactions on network I/O — an anti-pattern." },
    { text: "Compare embedding timestamps against content timestamps at query time", correct: false,
      explanation: "Query-time freshness checks add cost to every search." },
    { text: "Store embeddings in a separate table refreshed by TRUNCATE + reload", correct: false,
      explanation: "Full reloads regenerate everything — the flag exists to be selective." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "Why can't you simply overwrite embeddings when changing embedding models?",
  code: null,
  options: [
    { text: "Different models produce vectors with different dimensions and semantic relationships — mixing models in one column breaks search, and the app would return inconsistent results during migration", correct: true,
      explanation: "A vector space is model-specific." },
    { text: "The vector column is append-only once indexed", correct: false,
      explanation: "Updates work fine technically — the problem is semantic incompatibility." },
    { text: "PostgreSQL caches old vectors in shared_buffers", correct: false,
      explanation: "Caching is transparent and irrelevant here." },
    { text: "HNSW indexes reject vectors that differ too much from the graph", correct: false,
      explanation: "Indexes accept any vector of the right dimension." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "What is the recommended migration strategy for a new embedding model?",
  code: null,
  options: [
    { text: "Parallel column strategy: add embedding_v2, index it, backfill in batches, update application queries (testing both in parallel), then drop the old column and index after validation", correct: true,
      explanation: "Zero-downtime migration with a rollback path at every step." },
    { text: "TRUNCATE the table and re-ingest everything with the new model", correct: false,
      explanation: "Data loss plus downtime — the worst combination." },
    { text: "Update embeddings in place, ordered by id, during a maintenance window", correct: false,
      explanation: "In-place mixing breaks search until 100% complete — and windows run out." },
    { text: "Run both models per query and average their distances", correct: false,
      explanation: "Cross-model score averaging is mathematically meaningless." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "How do you estimate vector storage needs?",
  code: null,
  options: [
    { text: "Column: dimensions × 4 bytes × row_count; HNSW index adds ~1.5-2× the column size, IVFFlat ~1-1.5×; e.g. 1M documents at 1536 dims ≈ 6 GB for vectors alone", correct: true,
      explanation: "Index overhead often doubles the vector footprint." },
    { text: "dimensions × 8 bytes × row_count — PostgreSQL stores float8", correct: false,
      explanation: "The vector type uses single-precision (4 bytes), not double." },
    { text: "Storage is negligible — vectors compress to ~10% via TOAST", correct: false,
      explanation: "Float vectors barely compress; TOAST doesn't rescue you." },
    { text: "row_count × 1 KB regardless of dimensions", correct: false,
      explanation: "Dimensions drive the size linearly — 1536 dims is ~6 KB per vector." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 4", source: "flashcard", type: "single",
  question: "Why is VACUUM important for vector tables?",
  code: null,
  options: [
    { text: "MVCC means updates/deletes don't free space immediately — frequent embedding updates accumulate dead tuples fast (each change creates a new row version); tune autovacuum more aggressively, e.g. autovacuum_vacuum_scale_factor = 0.05", correct: true,
      explanation: "6 KB dead tuples pile up quickly when embeddings churn." },
    { text: "VACUUM rebuilds the HNSW graph connections", correct: false,
      explanation: "VACUUM reclaims space — it never restructures indexes." },
    { text: "VACUUM recomputes IVFFlat centroids incrementally", correct: false,
      explanation: "Centroids only change on index rebuild." },
    { text: "Vector tables skip autovacuum by default and need manual runs", correct: false,
      explanation: "Autovacuum covers all tables — the tip is tuning it tighter, not enabling it." }
  ]
},

/* ================= PG2 · Unit 5 — Semantic Retrieval ================= */
{
  group: "pg", module: "PG2 · Unit 5", source: "flashcard", type: "single",
  question: "How do you combine vector search with metadata filters in PostgreSQL?",
  code: "SELECT id, title, embedding <=> $1 AS distance\nFROM documents\nWHERE category = 'contracts' AND created_at > '2024-01-01'\nORDER BY embedding <=> $1 LIMIT 10;",
  options: [
    { text: "Add WHERE clauses — PostgreSQL first identifies rows matching the filters, then computes distances only for those", correct: true,
      explanation: "Filters shrink the candidate set before the expensive vector math." },
    { text: "Vector queries can't take WHERE clauses — filter in application code", correct: false,
      explanation: "WHERE works normally alongside vector ORDER BY." },
    { text: "Use a FILTER() hint inside the ORDER BY expression", correct: false,
      explanation: "No such hint exists." },
    { text: "Run the filter and vector queries separately, INTERSECT the results", correct: false,
      explanation: "One combined query beats two round-trips plus a set operation." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 5", source: "flashcard", type: "single",
  question: "Why create B-tree indexes on filtered columns and run ANALYZE?",
  code: null,
  options: [
    { text: "B-trees accelerate the filtering phase, and ANALYZE updates statistics so the planner correctly chooses between the vector index, metadata indexes, or both based on filter selectivity", correct: true,
      explanation: "Stale statistics lead the planner to bad strategies." },
    { text: "B-trees are required or the vector index refuses to activate", correct: false,
      explanation: "No dependency exists — they optimize different phases." },
    { text: "ANALYZE rebuilds the vector index statistics for better recall", correct: false,
      explanation: "ANALYZE gathers table stats — recall is index-structural." },
    { text: "It's cargo cult — the vector ORDER BY dominates all plans anyway", correct: false,
      explanation: "Selective filters genuinely change the optimal plan." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 5", source: "flashcard", type: "single",
  question: "Why use a distance threshold in addition to LIMIT?",
  code: null,
  options: [
    { text: "LIMIT alone returns the top N regardless of actual similarity — a threshold (e.g. `WHERE embedding <=> $1 < 0.4`) creates a quality floor, returning empty when nothing is similar enough (sometimes the right answer)", correct: true,
      explanation: "Irrelevant top-10 results are worse than an honest 'no match'." },
    { text: "Thresholds activate index shortcuts that LIMIT can't", correct: false,
      explanation: "Performance isn't the argument — result quality is." },
    { text: "LIMIT is applied before the ORDER BY, missing the best results", correct: false,
      explanation: "LIMIT applies after ordering — that part works fine." },
    { text: "Thresholds prevent the planner from choosing brute-force scans", correct: false,
      explanation: "Plan choice doesn't hinge on thresholds." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 5", source: "flashcard", type: "single",
  question: "What are typical cosine distance thresholds with OpenAI embeddings?",
  code: null,
  options: [
    { text: "Between 0.3 (strict, high precision) and 0.6 (permissive, high recall) — the threshold should fall in the gap between relevant (low distances) and irrelevant (high distances) distributions", correct: true,
      explanation: "Tune empirically against labeled examples." },
    { text: "Between 0.9 and 1.0 — cosine distances cluster near 1", correct: false,
      explanation: "0.9+ would accept nearly everything — far too permissive." },
    { text: "Below 0.05 — OpenAI embeddings are extremely tight", correct: false,
      explanation: "0.05 would reject almost all genuinely relevant matches." },
    { text: "Negative values only, since similar vectors have negative distance", correct: false,
      explanation: "Cosine *distance* ranges 0-2; negatives don't occur." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 5", source: "flashcard", type: "single",
  question: "How do you handle a query built from several semantically related example vectors?",
  code: null,
  options: [
    { text: "Average the vectors — the combined embedding represents the 'center' of the examples ('find more documents like these three merger agreements')", correct: true,
      explanation: "Averaging works when the examples share one concept." },
    { text: "Concatenate the vectors into a longer query vector", correct: false,
      explanation: "Dimensions must match the column — concatenation breaks that." },
    { text: "Use only the most recent example — averaging dilutes meaning", correct: false,
      explanation: "For related examples, the centroid captures the shared concept well." },
    { text: "Multiply the vectors element-wise", correct: false,
      explanation: "Element-wise products don't produce meaningful embeddings." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 5", source: "flashcard", type: "single",
  question: "How do you handle distinct query aspects that should NOT be averaged?",
  code: null,
  options: [
    { text: "Query each aspect separately, then combine results (CTEs + combined scores) — averaging 'merger' and 'environmental compliance' would land near neither concept", correct: true,
      explanation: "e.g. two CTEs joined with `(COALESCE(mr.distance,1) + COALESCE(er.distance,1))/2 AS combined_score`." },
    { text: "Average them anyway — the vector space interpolates meanings", correct: false,
      explanation: "The midpoint of two unrelated concepts is semantic nowhere." },
    { text: "Use the longer text's embedding, which dominates anyway", correct: false,
      explanation: "Length doesn't equal importance." },
    { text: "Concatenate the query texts and re-embed as one string", correct: false,
      explanation: "Tricky — sometimes workable, but the taught pattern for distinct aspects is separate queries with combined scoring." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 5", source: "flashcard", type: "single",
  question: "What is hybrid search in PostgreSQL and when is it useful?",
  code: "SELECT id, title,\n    (1 - (embedding <=> $1)) * 0.7 +\n    ts_rank(to_tsvector('english', content), plainto_tsquery('english', $2)) * 0.3 AS hybrid_score\nFROM documents\nWHERE to_tsvector('english', content) @@ plainto_tsquery('english', $2)\n   OR embedding <=> $1 < 0.5\nORDER BY hybrid_score DESC LIMIT 10;",
  options: [
    { text: "It combines vector similarity with full-text keyword search (ts_rank) — useful when users search exact terms (case names, codes, jargon) that semantic search might miss", correct: true,
      explanation: "A weighted sum (e.g. 0.7 vector / 0.3 text) blends both signals." },
    { text: "It queries two different embedding models and merges rankings", correct: false,
      explanation: "Hybrid means vector + keyword, not model ensembling." },
    { text: "It's PostgreSQL's ORDER BY RANK RRF() syntax", correct: false,
      explanation: "Tricky — RANK RRF is Cosmos DB syntax; PostgreSQL composes scores manually (or apps implement RRF themselves)." },
    { text: "It searches both the title and content embeddings simultaneously", correct: false,
      explanation: "Multi-column vector search is a different pattern." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 5", source: "flashcard", type: "single",
  question: "How do you accelerate the keyword-matching half of a hybrid search?",
  code: null,
  options: [
    { text: "Create a GIN index on the tsvector, and for frequently searched columns store the tsvector in a generated column to avoid recomputing it per query", correct: true,
      explanation: "GIN + generated column = fast, precomputed full-text matching." },
    { text: "Create a B-tree index on the content column", correct: false,
      explanation: "B-trees can't serve full-text @@ queries." },
    { text: "Cache ts_rank scores in Redis keyed by query", correct: false,
      explanation: "External caching sidesteps rather than fixes the in-database cost." },
    { text: "Lower hnsw.ef_search so the vector half finishes faster", correct: false,
      explanation: "That tunes the vector half — the question targets keyword matching." }
  ]
},

/* ================= PG2 · Unit 6 — RAG Retrieval Patterns ================= */
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "single",
  question: "What are the three stages of a RAG system?",
  code: null,
  options: [
    { text: "Query embedding (convert the user question to a vector), retrieval (find similar documents in the vector store), generation (pass retrieved documents as context to an LLM)", correct: true,
      explanation: "PostgreSQL acts as the retriever; retrieval quality directly drives generation quality." },
    { text: "Indexing, ranking, and summarization", correct: false,
      explanation: "Plausible-sounding but not the canonical RAG pipeline stages." },
    { text: "Chunking, embedding, and caching", correct: false,
      explanation: "Those belong to *ingestion*, not the query-time flow." },
    { text: "Prompt engineering, fine-tuning, and inference", correct: false,
      explanation: "Fine-tuning is precisely what RAG avoids." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "single",
  question: "Why separate source documents and chunks into two tables in a RAG schema?",
  code: null,
  options: [
    { text: "Flexible retrieval, source tracking for citations, efficient storage (metadata not duplicated per chunk), and easy updates (delete chunks + reingest via ON DELETE CASCADE)", correct: true,
      explanation: "`source_documents` + `document_chunks` is the standard two-table design." },
    { text: "PostgreSQL limits rows to 8 KB, forcing the split", correct: false,
      explanation: "TOAST handles large rows — the design is for flexibility, not limits." },
    { text: "Vector indexes require their own dedicated table", correct: false,
      explanation: "Indexes live on any table — no isolation requirement." },
    { text: "Chunks and documents need different consistency levels", correct: false,
      explanation: "Consistency levels are a Cosmos DB concept." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "multi",
  question: "Which indexes should you create for RAG query patterns?",
  code: null,
  options: [
    { text: "A vector index (HNSW/IVFFlat) for embedding search", correct: true, explanation: "The semantic retrieval workhorse." },
    { text: "A B-tree on document_id to speed up JOINs to source_documents", correct: true, explanation: "Citation joins need fast FK lookups." },
    { text: "A composite (document_id, chunk_index) for context-window retrieval of adjacent chunks", correct: true, explanation: "Fetching chunks 46-48 around a match uses this index." },
    { text: "A GIN index on the embedding column for containment checks", correct: false, explanation: "GIN doesn't apply to vector columns — it serves JSONB and tsvector." },
    { text: "A hash index on chunk content for deduplication", correct: false, explanation: "Not part of the RAG pattern taught — dedup would hash in the app anyway." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "single",
  question: "What is context-window retrieval and why use it?",
  code: null,
  options: [
    { text: "Retrieving adjacent chunks with each match (chunk 47 matches → also fetch 46 and 48) — reduces incomplete answers when a chunk references text it doesn't contain, at the cost of more tokens", correct: true,
      explanation: "'The foregoing conditions' means nothing without the previous chunk." },
    { text: "Limiting retrieval to chunks that fit the LLM's context window", correct: false,
      explanation: "Token budgeting is a separate concern — this is about *adjacent* chunks." },
    { text: "Sliding the search window across time-ordered documents", correct: false,
      explanation: "Nothing temporal here." },
    { text: "Caching the last N retrievals per conversation", correct: false,
      explanation: "That's conversational memory, not context-window retrieval." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "single",
  question: "Why track cumulative tokens during retrieval?",
  code: null,
  options: [
    { text: "LLMs have fixed context windows and you need room for the system prompt, question, and answer — use `SUM(...) OVER (...)` and filter `WHERE cumulative_tokens <= 3000`", correct: true,
      explanation: "10 chunks × 500 tokens = 5,000 tokens gone before the LLM writes a word." },
    { text: "PostgreSQL bills queries by tokens processed", correct: false,
      explanation: "No token billing exists in PostgreSQL." },
    { text: "The embedding model rejects inputs over 8,191 tokens", correct: false,
      explanation: "True for embedding *inputs*, but this concerns the generation context budget." },
    { text: "Token counts determine the ORDER BY ranking", correct: false,
      explanation: "Ranking is similarity-based; tokens gate the cutoff." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "single",
  question: "What are the three chunking strategies and their use cases?",
  code: null,
  options: [
    { text: "Fixed-size (every N chars/tokens: simple, predictable, may cut mid-sentence), semantic (natural boundaries: preserves meaning, variable sizes, ideal for structured docs), overlapping (shared text at boundaries preserves context)", correct: true,
      explanation: "e.g. 200 characters of overlap keeps boundary context intact." },
    { text: "Horizontal, vertical, and diagonal chunking", correct: false,
      explanation: "Invented names." },
    { text: "Token-based, byte-based, and line-based", correct: false,
      explanation: "Units vary but these aren't the three strategies taught." },
    { text: "Eager, lazy, and adaptive chunking", correct: false,
      explanation: "Invented taxonomy." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "single",
  question: "How do you handle document updates in a RAG pipeline?",
  code: null,
  options: [
    { text: "Replacement is simplest for most RAG apps: delete existing chunks (ON DELETE CASCADE handles it via the source document) and reingest the updated content; add a version column if history matters", correct: true,
      explanation: "Chunk-level diffing rarely pays off." },
    { text: "Update chunks in place by matching chunk_index positions", correct: false,
      explanation: "Content shifts across chunk boundaries — positional updates corrupt the mapping." },
    { text: "Append new chunks and let distance ranking prefer the newer ones", correct: false,
      explanation: "Similarity doesn't know about freshness — stale chunks would still match." },
    { text: "RAG pipelines are append-only by design", correct: false,
      explanation: "Updates are routine — replacement is the pattern." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "single",
  question: "Why are citations essential in a RAG system, and what should they include?",
  code: null,
  options: [
    { text: "They turn RAG from a black box into a transparent tool — users verify answers against originals (critical in legal/medical/financial contexts); return source title, URL/ID, section, page number, and distance score", correct: true,
      explanation: "Verifiability builds the trust that adoption requires." },
    { text: "They're an OpenAI API requirement for retrieval-augmented calls", correct: false,
      explanation: "No such API requirement exists." },
    { text: "They boost the LLM's factual accuracy automatically", correct: false,
      explanation: "Citations aid the *reader's* verification — the model doesn't get more accurate by itself." },
    { text: "They reduce token usage by replacing content with references", correct: false,
      explanation: "Citations are additional metadata, not content compression." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "single",
  question: "How do you handle multiple chunks from the same document in the results?",
  code: null,
  options: [
    { text: "Group chunks by source document and present them as one citation with several excerpts — ROW_NUMBER() OVER (PARTITION BY document_id …) limits chunks per document, array_agg aggregates the content", correct: true,
      explanation: "e.g. cap at 3 chunks per document to keep results diverse." },
    { text: "Keep only the single best chunk per document, always", correct: false,
      explanation: "Sometimes several excerpts genuinely help — the pattern groups rather than discards." },
    { text: "Exclude documents that match more than once as over-fitted", correct: false,
      explanation: "Multiple matches signal *relevance*, not overfitting." },
    { text: "Use SELECT DISTINCT ON (document_id) and drop the others silently", correct: false,
      explanation: "Tricky — DISTINCT ON keeps one row; the taught pattern aggregates excerpts instead." }
  ]
},
{
  group: "pg", module: "PG2 · Unit 6", source: "flashcard", type: "multi",
  question: "Which three metrics capture retrieval performance?",
  code: null,
  options: [
    { text: "Precision — the fraction of retrieved chunks that are relevant", correct: true, explanation: "Improve by tightening thresholds." },
    { text: "Recall — the fraction of relevant chunks that are retrieved", correct: true, explanation: "Improve by relaxing thresholds, more chunks, or higher ef_search." },
    { text: "MRR (Mean Reciprocal Rank) — how high the first relevant result appears", correct: true, explanation: "Rewards putting the right answer first." },
    { text: "BLEU — n-gram overlap with reference answers", correct: false, explanation: "BLEU evaluates *generation*, not retrieval." },
    { text: "Perplexity — the model's uncertainty on retrieved text", correct: false, explanation: "A language-model metric, not a retrieval metric." }
  ]
},

/* ================= PG2 · Quiz (module assessment) ================= */
{
  group: "pg", module: "PG2 · Quiz", source: "quiz", type: "single",
  question: "Which pgvector distance operator should you use when your embeddings are normalized to unit length and you want to measure semantic similarity?",
  code: null,
  options: [
    { text: "`<=>` (cosine distance)", correct: true,
      explanation: "Cosine measures the angle between vectors, focusing on meaning direction — the standard for text embeddings." },
    { text: "`<->` (L2 distance)", correct: false,
      explanation: "Euclidean distance factors in magnitude — workable on normalized vectors but not the semantic-similarity standard." },
    { text: "`<#>` (negative inner product)", correct: false,
      explanation: "Tricky — equivalent to cosine for normalized vectors and slightly faster, but the recommended answer for semantic similarity is cosine." },
    { text: "`<~>` (Hamming distance)", correct: false,
      explanation: "Hamming applies to binary vectors — not the float embeddings here." }
  ]
},
{
  group: "pg", module: "PG2 · Quiz", source: "quiz", type: "single",
  question: "You're building a RAG pipeline that needs to retrieve relevant document chunks quickly from a collection of 5 million embeddings. The collection receives occasional batch updates but no real-time inserts. Which index type should you choose?",
  code: null,
  options: [
    { text: "HNSW with high ef_construction value", correct: true,
      explanation: "Best recall (99%+) and query performance for a read-heavy workload; infrequent batch updates tolerate the slower build." },
    { text: "IVFFlat with an appropriate number of lists", correct: false,
      explanation: "Faster to build but lower recall ceiling — the read-heavy profile favors HNSW here." },
    { text: "No index, relying on exact sequential scan", correct: false,
      explanation: "Scanning 5M embeddings per query is unusable for interactive retrieval." },
    { text: "A B-tree index on the embedding column", correct: false,
      explanation: "B-trees can't do similarity search at all." }
  ]
},
{
  group: "pg", module: "PG2 · Quiz", source: "quiz", type: "single",
  question: "When creating an HNSW index, what does the `m` parameter control?",
  code: null,
  options: [
    { text: "The maximum number of connections per node in the graph", correct: true,
      explanation: "Higher m improves recall at the cost of memory and build time." },
    { text: "The number of candidate neighbors considered during index construction", correct: false,
      explanation: "That's `ef_construction`." },
    { text: "The number of lists to partition vectors into", correct: false,
      explanation: "That's IVFFlat's `lists` parameter." },
    { text: "The number of graph layers in the hierarchy", correct: false,
      explanation: "Layer count is derived automatically — not directly configured." }
  ]
},
{
  group: "pg", module: "PG2 · Quiz", source: "quiz", type: "single",
  question: "You need to update embeddings for 50,000 product descriptions after switching to a new embedding model. What approach minimizes the impact on concurrent searches?",
  code: null,
  options: [
    { text: "Batch the updates into transactions of 1,000-5,000 rows each", correct: true,
      explanation: "Small transactions minimize lock duration and dead-tuple buildup, letting concurrent searches proceed." },
    { text: "Update all 50,000 rows in a single transaction", correct: false,
      explanation: "One giant transaction holds locks for the entire duration and floods MVCC with dead tuples." },
    { text: "Drop the existing vector index before updating", correct: false,
      explanation: "Every concurrent search would degrade to sequential scans — the opposite of minimizing impact." },
    { text: "Set the table UNLOGGED during the update for speed", correct: false,
      explanation: "UNLOGGED sacrifices crash safety on live production data — not an update strategy." }
  ]
},
{
  group: "pg", module: "PG2 · Quiz", source: "quiz", type: "single",
  question: "In a hybrid search combining vector similarity with full-text search, what technique helps balance the relevance scores from both search methods?",
  code: null,
  options: [
    { text: "Using Reciprocal Rank Fusion (RRF) to combine rankings", correct: true,
      explanation: "RRF fuses rankings from multiple methods into one balanced result — scores from different scales never fight each other." },
    { text: "Multiplying the vector distance by the text relevance score", correct: false,
      explanation: "Multiplying incompatible scales produces arbitrary weightings." },
    { text: "Always returning vector search results first", correct: false,
      explanation: "Fixed priority ignores the keyword signal entirely." },
    { text: "Normalizing both scores to z-scores and summing", correct: false,
      explanation: "Tricky — statistically reasonable, but the recognized technique in this module is RRF." }
  ]
}
);
