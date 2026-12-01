/* AI-200 Quiz Trainer — data: Azure Database for PostgreSQL (PG1) — Build and query
   Sources: flashcards PG1 Units 2-6 (translated FR→EN) + Questions/PG1 Module Assessment */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= PG1 · Unit 2 — Explore Azure Database for PostgreSQL ================= */
{
  group: "pg", module: "PG1 · Unit 2", source: "flashcard", type: "single",
  question: "What is Azure Database for PostgreSQL?",
  code: null,
  options: [
    { text: "A fully managed relational database service based on the open-source PostgreSQL community engine — Microsoft handles provisioning, patching, backups, and high availability", correct: true,
      explanation: "The community edition engine with managed infrastructure." },
    { text: "A Microsoft fork of PostgreSQL with a proprietary storage engine", correct: false,
      explanation: "It runs the genuine community edition, not a fork." },
    { text: "A compatibility layer translating PostgreSQL wire protocol onto SQL Server", correct: false,
      explanation: "No translation — it's real PostgreSQL." },
    { text: "A self-hosted PostgreSQL image maintained by Microsoft for AKS", correct: false,
      explanation: "It's a managed PaaS, not a container image you operate." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 2", source: "flashcard", type: "single",
  question: "Why is PostgreSQL interesting for AI applications?",
  code: null,
  options: [
    { text: "It combines transactional reliability, flexible modeling with JSONB, and an extension ecosystem including vector similarity search (pgvector)", correct: true,
      explanation: "One engine covers relational data, semi-structured metadata, and embeddings." },
    { text: "It ships with a built-in LLM for in-database inference", correct: false,
      explanation: "No LLM lives inside PostgreSQL — extensions add vector *storage and search*." },
    { text: "It automatically generates embeddings for text columns", correct: false,
      explanation: "Embedding generation stays in your application via an embedding model API." },
    { text: "It is the only Azure database supporting Python UDFs", correct: false,
      explanation: "Not the AI relevance argument — pgvector and JSONB are." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 2", source: "flashcard", type: "single",
  question: "How are compute and storage organized in Azure Database for PostgreSQL?",
  code: null,
  options: [
    { text: "They're separated into independent components — the engine runs on a Linux VM while data files reside on Azure managed storage, enabling independent scaling and durability via storage replicas", correct: true,
      explanation: "Scale compute without touching storage, and vice versa." },
    { text: "They're co-located on the same hardware for minimal latency", correct: false,
      explanation: "Inverted — the separation is the architectural point." },
    { text: "Storage is ephemeral and rebuilt from backups on restart", correct: false,
      explanation: "Managed storage is durable — backups are an extra safety layer." },
    { text: "Each database gets a dedicated storage account you manage", correct: false,
      explanation: "Storage is managed invisibly — no storage account is exposed." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 2", source: "flashcard", type: "single",
  question: "What are the three compute tiers and their use cases?",
  code: null,
  options: [
    { text: "Burstable (B-series: dev, small apps, intermittent), General Purpose (D-series: balanced production), Memory Optimized (E-series: heavy caching, complex analytics, in-memory AI computation)", correct: true,
      explanation: "The tier determines the memory-per-vCore ratio and burst behavior." },
    { text: "Basic, Standard, and Premium", correct: false,
      explanation: "That's the ACR tier naming — PostgreSQL uses Burstable/General Purpose/Memory Optimized." },
    { text: "Serverless, Provisioned, and Dedicated", correct: false,
      explanation: "Closer to Cosmos DB/Synapse vocabulary." },
    { text: "Consumption, Standard, and Isolated", correct: false,
      explanation: "App Service plan names, not PostgreSQL tiers." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 2", source: "flashcard", type: "single",
  question: "What are the backup capabilities of Azure Database for PostgreSQL?",
  code: null,
  options: [
    { text: "Automatic backups (snapshots + transaction logs), 7-day default retention extensible to 35 days, AES 256-bit encryption, and point-in-time restore to the second", correct: true,
      explanation: "Zone-redundant or locally redundant backup storage." },
    { text: "Manual pg_dump exports scheduled by the user", correct: false,
      explanation: "Backups are automatic — pg_dump remains available but isn't the platform mechanism." },
    { text: "Continuous geo-replication to a paired region with 24h retention", correct: false,
      explanation: "Geo-redundancy options exist, but retention is 7-35 days, not 24 hours." },
    { text: "Weekly full backups only, restorable to the day", correct: false,
      explanation: "Transaction logs enable restore to the *second*, not the day." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 2", source: "flashcard", type: "single",
  question: "What is PgBouncer and on which tiers is it available?",
  code: null,
  options: [
    { text: "A built-in lightweight connection pooler reducing connection establishment overhead — port 6432, available only on General Purpose and Memory Optimized (not Burstable)", correct: true,
      explanation: "Enabled via server configuration; clients switch from port 5432 to 6432." },
    { text: "A query result cache available on all tiers", correct: false,
      explanation: "PgBouncer pools connections; it never caches results." },
    { text: "A load balancer distributing writes across replicas, Memory Optimized only", correct: false,
      explanation: "Replicas are read-only — nothing distributes writes." },
    { text: "A driver-side pool bundled with psycopg, tier-independent", correct: false,
      explanation: "psycopg_pool is the application-side pool — PgBouncer runs server-side." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 2", source: "flashcard", type: "multi",
  question: "Which extensions are relevant for AI applications?",
  code: null,
  options: [
    { text: "pgvector — vector types and similarity search for embeddings", correct: true, explanation: "The core AI extension." },
    { text: "pg_trgm — trigram text similarity (fuzzy matching, autocomplete)", correct: true, explanation: "Approximate text matching." },
    { text: "PostGIS — geospatial capabilities", correct: true, explanation: "Location-aware AI scenarios." },
    { text: "hstore — key-value type for semi-structured data", correct: true, explanation: "Lightweight key-value pairs; activated like the others via CREATE EXTENSION." },
    { text: "pg_ml — in-database model training and inference", correct: false, explanation: "Invented name — no such extension is in the Azure-relevant list." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 2", source: "flashcard", type: "single",
  question: "What key decision points should you consider when configuring the service?",
  code: null,
  options: [
    { text: "Choose the compute tier by workload profile (Burstable dev/PoC, General Purpose steady prod, Memory Optimized large caches/analytics) and verify required extensions availability early", correct: true,
      explanation: "Discovering a missing extension after committing to a design is expensive." },
    { text: "Choose the PostgreSQL version last, after schema design", correct: false,
      explanation: "Version choice affects available features and extensions — it comes early." },
    { text: "Always start Memory Optimized and downgrade later", correct: false,
      explanation: "Overpaying by default isn't the guidance — match the tier to the workload." },
    { text: "Prefer Burstable for production APIs to leverage CPU bursting", correct: false,
      explanation: "Bursting is for intermittent loads — production APIs want General Purpose or higher." }
  ]
},

/* ================= PG1 · Unit 3 — Connect to PostgreSQL ================= */
{
  group: "pg", module: "PG1 · Unit 3", source: "flashcard", type: "single",
  question: "What is the endpoint format of an Azure Database for PostgreSQL server?",
  code: null,
  options: [
    { text: "<server-name>.postgres.database.azure.com", correct: true,
      explanation: "Connect on port 5432 (direct) or 6432 (PgBouncer)." },
    { text: "<server-name>.postgresql.azure.com", correct: false,
      explanation: "Plausible but wrong — the domain includes `.database.`." },
    { text: "<server-name>.database.windows.net", correct: false,
      explanation: "That's Azure SQL Database's domain." },
    { text: "postgres://<server-name>.azure.io", correct: false,
      explanation: "Invented domain." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 3", source: "flashcard", type: "single",
  question: "What are the two authentication methods and their differences?",
  code: null,
  options: [
    { text: "Microsoft Entra (short-lived OAuth 2.0 tokens, centralized management, managed identities, audit trails — more secure) and PostgreSQL native (username + password stored encrypted in the database)", correct: true,
      explanation: "Native auth remains for legacy apps or identities outside the Entra tenant." },
    { text: "Account keys and SAS tokens", correct: false,
      explanation: "Storage-service vocabulary — not PostgreSQL." },
    { text: "Kerberos and LDAP", correct: false,
      explanation: "Traditional on-prem methods, not the Azure options taught." },
    { text: "Certificate-based mutual TLS and API keys", correct: false,
      explanation: "Neither is a first-class auth method here." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 3", source: "flashcard", type: "single",
  question: "How do you obtain an Entra token for PostgreSQL in Python?",
  code: "from azure.identity import DefaultAzureCredential\ncredential = DefaultAzureCredential()\ntoken = credential.get_token(\"https://ossrdbms-aad.database.windows.net/.default\")\n# Use token.token as the password",
  options: [
    { text: "Request a token for the resource `https://ossrdbms-aad.database.windows.net` via azure-identity, then use it as the connection password", correct: true,
      explanation: "PostgreSQL validates the token against the configured Entra administrator." },
    { text: "Request a token for `https://database.azure.com` and pass it in the username", correct: false,
      explanation: "Wrong resource URI, and the token goes in the *password* field." },
    { text: "Call `az postgres flexible-server token` and export it as PGTOKEN", correct: false,
      explanation: "Invented CLI command and env variable." },
    { text: "Entra tokens can't authenticate database connections — only the portal", correct: false,
      explanation: "Token-as-password is precisely the supported flow." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 3", source: "flashcard", type: "single",
  question: "Which sslmode values validate the server certificate?",
  code: null,
  options: [
    { text: "verify-ca (encryption + certificate validated against CAs) and verify-full (adds hostname verification)", correct: true,
      explanation: "disable/allow/prefer/require either skip encryption or skip certificate validation." },
    { text: "require and above — require already validates certificates", correct: false,
      explanation: "Classic trap — `require` encrypts but does NOT validate the certificate." },
    { text: "All modes except disable validate certificates", correct: false,
      explanation: "allow/prefer/require don't validate anything." },
    { text: "Only verify-full — verify-ca checks the hostname without the CA chain", correct: false,
      explanation: "Inverted — verify-ca checks the CA chain; verify-full adds the hostname check." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 3", source: "flashcard", type: "single",
  question: "Which SSL mode is recommended for production and why?",
  code: null,
  options: [
    { text: "verify-full — it validates the server certificate against trusted CAs AND verifies the certificate hostname matches the server, guaranteeing you're talking to the real Azure PostgreSQL server", correct: true,
      explanation: "Azure requires TLS 1.2/1.3 by default; verify-full closes the impersonation gap." },
    { text: "require — encryption without validation is the Azure-recommended balance", correct: false,
      explanation: "Tricky — require encrypts, but without validation a man-in-the-middle could impersonate the server." },
    { text: "prefer — it adapts automatically to server capabilities", correct: false,
      explanation: "Opportunistic encryption is unacceptable for production." },
    { text: "verify-ca — hostname verification breaks with Azure's rotating certificates", correct: false,
      explanation: "Invented limitation — verify-full works fine on Azure." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 3", source: "flashcard", type: "single",
  question: "How do you enable PgBouncer via Azure CLI, and which port do you use afterwards?",
  code: null,
  options: [
    { text: "az postgres flexible-server parameter set --name pgbouncer.enabled --value true (plus server/resource-group), then connect on port 6432 instead of 5432", correct: true,
      explanation: "Available only on General Purpose and Memory Optimized tiers." },
    { text: "az postgres flexible-server pgbouncer enable, then port 5433", correct: false,
      explanation: "No dedicated pgbouncer subcommand, and the port is 6432." },
    { text: "Install PgBouncer on a jumpbox VM and point it at port 5432", correct: false,
      explanation: "The built-in PgBouncer removes exactly that operational burden." },
    { text: "az postgres flexible-server update --enable-pooling true, same port 5432", correct: false,
      explanation: "It's a server *parameter* (pgbouncer.enabled), and the pooled port differs." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 3", source: "flashcard", type: "single",
  question: "What are the two network access models of Azure Database for PostgreSQL?",
  code: null,
  options: [
    { text: "Public access (public IP + firewall rules for allowed client IPs) and private access (private IP inside an Azure VNet — reachable from the VNet, peered networks, or VPN/ExpressRoute)", correct: true,
      explanation: "Private access is common in production for network isolation." },
    { text: "Open access and gateway access", correct: false,
      explanation: "Invented model names." },
    { text: "Public with mandatory Private Link, or fully air-gapped", correct: false,
      explanation: "Private Link isn't mandatory with public access, and 'air-gapped' isn't an Azure model." },
    { text: "IPv4 mode and IPv6 mode", correct: false,
      explanation: "IP version isn't the access model distinction." }
  ]
},

/* ================= PG1 · Unit 4 — Create and Manage Schemas ================= */
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "How does PostgreSQL organize its objects hierarchically?",
  code: null,
  options: [
    { text: "Server → Databases → Schemas → Tables; each database is an isolated container, schemas provide namespaces, and the default schema is `public`", correct: true,
      explanation: "For most AI apps, one database with the public schema suffices." },
    { text: "Server → Schemas → Databases → Tables", correct: false,
      explanation: "Schemas live INSIDE databases, not above them." },
    { text: "Cluster → Tablespaces → Tables → Partitions", correct: false,
      explanation: "Tablespaces are a storage detail, not the logical hierarchy taught." },
    { text: "Account → Database → Container → Items", correct: false,
      explanation: "That's the Cosmos DB hierarchy." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "When should you use separate databases vs separate schemas?",
  code: null,
  options: [
    { text: "Separate databases for complete isolation, distinct applications, and independent backup/restore; separate schemas when objects are linked by foreign keys or queries join across namespaces", correct: true,
      explanation: "Cross-database queries and foreign keys don't work — schemas keep them possible." },
    { text: "Always separate databases — schemas are deprecated", correct: false,
      explanation: "Schemas are a core, current feature." },
    { text: "Schemas for security isolation, databases for naming only", correct: false,
      explanation: "Roughly inverted — databases give the harder isolation." },
    { text: "One database per table for granular restore", correct: false,
      explanation: "Absurd granularity — restore works at database level with sane design." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "Which primary key type suits a table expected to exceed 2 billion rows with heavy AI insert volume?",
  code: null,
  options: [
    { text: "BIGSERIAL — a 64-bit auto-incrementing integer", correct: true,
      explanation: "SERIAL (32-bit) overflows past ~2.1 billion; UUID suits out-of-DB generation; composite keys combine columns." },
    { text: "SERIAL — auto-increment handles any volume", correct: false,
      explanation: "SERIAL is 32-bit and overflows at ~2.1 billion rows." },
    { text: "UUID — required beyond 2 billion rows", correct: false,
      explanation: "UUIDs work at scale but aren't *required* — BIGSERIAL is the natural fit here." },
    { text: "INTEGER with a custom sequence recycling deleted IDs", correct: false,
      explanation: "ID recycling is dangerous and doesn't fix the 32-bit ceiling." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "Which constraint enforces that a status column only accepts specific values?",
  code: null,
  options: [
    { text: "CHECK, e.g. `CHECK (status IN ('pending', 'completed'))`", correct: true,
      explanation: "CHECK validates values against a condition at the database level." },
    { text: "UNIQUE (status)", correct: false,
      explanation: "UNIQUE prevents duplicates — it would allow only ONE row per status value." },
    { text: "NOT NULL DEFAULT 'pending'", correct: false,
      explanation: "Guarantees presence and a default, but any string remains insertable." },
    { text: "FOREIGN KEY to a status table — the only way in PostgreSQL", correct: false,
      explanation: "A lookup table works but isn't the *only* way — CHECK is the direct answer." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "multi",
  question: "Which data types are relevant for AI workloads?",
  code: null,
  options: [
    { text: "JSONB — indexable binary JSON for variable structures", correct: true, explanation: "The go-to for flexible metadata." },
    { text: "TIMESTAMPTZ — always preferred for temporal data (stored in UTC)", correct: true, explanation: "Avoids timezone bugs." },
    { text: "TEXT / VARCHAR — variable strings (no performance difference)", correct: true, explanation: "VARCHAR(n) only when a length cap matters." },
    { text: "BYTEA — binary data (small objects)", correct: true, explanation: "For small binary payloads." },
    { text: "MONEY — for token cost tracking", correct: false, explanation: "MONEY is discouraged (locale issues) and not part of the AI-relevant list." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you implement a one-to-many relationship in PostgreSQL?",
  code: null,
  options: [
    { text: "A foreign key in the 'many' table referencing the 'one' table's primary key, e.g. `conversation_id BIGINT NOT NULL REFERENCES conversations(id)`", correct: true,
      explanation: "The standard relational pattern." },
    { text: "An array column of child IDs in the 'one' table", correct: false,
      explanation: "Arrays of IDs break referential integrity — no FK enforcement." },
    { text: "A junction table with a composite primary key", correct: false,
      explanation: "Tricky — junction tables implement many-to-MANY." },
    { text: "A JSONB column embedding the child rows", correct: false,
      explanation: "Embedding denormalizes and loses constraints — not the relational answer." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "What do the referential actions RESTRICT and CASCADE do on delete?",
  code: null,
  options: [
    { text: "RESTRICT (default) blocks the delete if referencing rows exist; CASCADE automatically deletes the referencing rows — beware CASCADE deleting more than intended", correct: true,
      explanation: "SET NULL and SET DEFAULT are the other options." },
    { text: "RESTRICT delays the delete until references disappear; CASCADE archives the children", correct: false,
      explanation: "No deferral or archiving semantics exist." },
    { text: "RESTRICT deletes only the parent; CASCADE asks for confirmation", correct: false,
      explanation: "Databases don't ask for confirmation." },
    { text: "Both prevent deletion; they differ on updates only", correct: false,
      explanation: "CASCADE definitely deletes children on parent delete." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you implement a many-to-many relationship?",
  code: null,
  options: [
    { text: "A junction table referencing both tables with a composite primary key, e.g. `conversation_tags(conversation_id, tag_id)` with `PRIMARY KEY (conversation_id, tag_id)`", correct: true,
      explanation: "Each FK typically uses ON DELETE CASCADE to clean up link rows." },
    { text: "Foreign keys in both tables pointing at each other", correct: false,
      explanation: "Mutual FKs model one-to-one, painfully — not many-to-many." },
    { text: "A JSONB array of tag IDs with a GIN index", correct: false,
      explanation: "Workable for reads but loses referential integrity." },
    { text: "PostgreSQL's MANYTOMANY table constraint", correct: false,
      explanation: "Invented constraint." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "What is PostgreSQL's default index type and what is it suited for?",
  code: null,
  options: [
    { text: "B-tree — suited to equality and range comparisons; create on columns frequent in WHERE, JOIN, and ORDER BY; column order matters in composite indexes (leading columns)", correct: true,
      explanation: "The general-purpose workhorse index." },
    { text: "GIN — the default because JSONB is so common", correct: false,
      explanation: "GIN is specialized (JSONB containment, full-text) — B-tree is the default." },
    { text: "Hash — fastest for the equality-dominated web workloads", correct: false,
      explanation: "Hash indexes exist but aren't the default." },
    { text: "BRIN — block-range index optimized for SSDs", correct: false,
      explanation: "BRIN targets huge naturally-ordered tables, and isn't the default." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 4", source: "flashcard", type: "single",
  question: "How do you modify an existing table without losing data, and what transactional guarantee does PostgreSQL DDL have?",
  code: null,
  options: [
    { text: "ALTER TABLE (ADD COLUMN, ALTER COLUMN … SET NOT NULL, DROP COLUMN); adding a column with DEFAULT is efficient, and DDL is transactional — wrappable in BEGIN/COMMIT/ROLLBACK", correct: true,
      explanation: "Transactional DDL is a PostgreSQL superpower many engines lack." },
    { text: "Recreate the table and copy data — ALTER TABLE locks permanently", correct: false,
      explanation: "ALTER TABLE handles most changes in place." },
    { text: "ALTER TABLE works but DDL auto-commits and can't be rolled back", correct: false,
      explanation: "Tricky — that's MySQL/Oracle behavior; PostgreSQL DDL rolls back fine." },
    { text: "Only via pg_dump/restore with a modified schema file", correct: false,
      explanation: "Dump-and-restore is a last resort, not the standard path." }
  ]
},

/* ================= PG1 · Unit 5 — Query Data ================= */
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "single",
  question: "What is the logical execution order of SQL clauses?",
  code: null,
  options: [
    { text: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT/OFFSET", correct: true,
      explanation: "Understanding this order explains alias visibility and filter behavior." },
    { text: "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY", correct: false,
      explanation: "Textual order, not logical order — SELECT executes late." },
    { text: "FROM → GROUP BY → WHERE → SELECT → HAVING → LIMIT", correct: false,
      explanation: "WHERE precedes GROUP BY; HAVING follows it." },
    { text: "WHERE → FROM → SELECT → ORDER BY → GROUP BY", correct: false,
      explanation: "FROM always comes first." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "single",
  question: "Why can't you filter by a column alias in WHERE?",
  code: null,
  options: [
    { text: "Aliases defined in SELECT are only visible to clauses executing after SELECT (ORDER BY, LIMIT) — WHERE runs before, so the alias doesn't exist yet; repeat the expression in WHERE instead", correct: true,
      explanation: "A direct consequence of the logical execution order." },
    { text: "A parser limitation fixed by quoting the alias", correct: false,
      explanation: "Quoting changes nothing — the alias genuinely doesn't exist at WHERE time." },
    { text: "You can, but it silently matches the column of the same name", correct: false,
      explanation: "It errors out (or resolves to a real column if one shares the name) — the rule is about execution order." },
    { text: "Because WHERE only accepts indexed expressions", correct: false,
      explanation: "WHERE accepts arbitrary expressions, indexed or not." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "multi",
  question: "Which PostgreSQL-specific filtering operators are useful?",
  code: null,
  options: [
    { text: "ILIKE — case-insensitive pattern matching", correct: true, explanation: "`content ILIKE '%error%'` ignores case." },
    { text: "NULLS FIRST / NULLS LAST — control NULL position in sorts", correct: true, explanation: "Explicit NULL placement in ORDER BY." },
    { text: "COALESCE — returns the first non-null value", correct: true, explanation: "`COALESCE(title, 'Untitled')` for display fallbacks." },
    { text: "NVL — Oracle-style null substitution", correct: false, explanation: "NVL is Oracle — PostgreSQL uses COALESCE." },
    { text: "MATCH ... AGAINST — full-text shorthand", correct: false, explanation: "That's MySQL syntax; PostgreSQL uses tsvector/tsquery." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "single",
  question: "Which operators extract values from JSONB?",
  code: null,
  options: [
    { text: "`->` element as JSON, `->>` element as text, `#>` nested path as JSON, `#>>` nested path as text", correct: true,
      explanation: "e.g. `metadata->>'status'`, `checkpoint_data#>>'{results,0,score}'`." },
    { text: "`.` dot notation like JavaScript objects", correct: false,
      explanation: "Dot notation doesn't traverse JSONB." },
    { text: "`=>` for keys and `~>` for arrays", correct: false,
      explanation: "`=>` belongs to hstore literals — invented for JSONB." },
    { text: "JSON_VALUE() and JSON_QUERY() functions only", correct: false,
      explanation: "SQL Server vocabulary — PostgreSQL uses arrow operators." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "single",
  question: "Which JSONB existence and containment operators can use GIN indexes?",
  code: null,
  options: [
    { text: "`?` (key existence, e.g. `metadata ? 'priority'`) and `@>` (containment, e.g. `checkpoint_data @> '{\"status\": \"completed\"}'`)", correct: true,
      explanation: "GIN indexes accelerate exactly these operators." },
    { text: "`->>` and `#>>` — extraction operators are index-backed", correct: false,
      explanation: "Tricky — extraction needs *expression* indexes; GIN backs existence/containment." },
    { text: "`LIKE` on the JSONB cast to text", correct: false,
      explanation: "Casting to text defeats all JSONB indexing." },
    { text: "`BETWEEN` on numeric JSONB fields", correct: false,
      explanation: "Range queries on JSONB fields need expression indexes, not GIN." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "single",
  question: "Why does OFFSET pagination become slow, and what is the alternative?",
  code: "WHERE (created_at, id) < ('2024-06-15 10:30:00', 12345)\nORDER BY created_at DESC, id DESC\nLIMIT 20;",
  options: [
    { text: "OFFSET scans and discards all skipped rows (page 1000 = 20,000 rows scanned); keyset (cursor-based) pagination uses WHERE clauses to skip, with constant performance", correct: true,
      explanation: "The row-value comparison `(created_at, id) < (…)` continues exactly where the last page ended." },
    { text: "OFFSET invalidates the query plan cache on each page", correct: false,
      explanation: "Plan caching isn't the issue — discarded row scanning is." },
    { text: "OFFSET locks the skipped rows, blocking writers", correct: false,
      explanation: "Reads don't lock rows in MVCC." },
    { text: "OFFSET is fine; the problem is LIMIT forcing a full sort", correct: false,
      explanation: "Inverted — LIMIT with an index is cheap; OFFSET does the wasted work." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "single",
  question: "What is a CTE and what precaution applies to recursive CTEs?",
  code: null,
  options: [
    { text: "A Common Table Expression (WITH) defines a named temporary result for the query's duration; recursive CTEs (anchor + UNION ALL + self-reference) should always include a depth limit to avoid infinite loops", correct: true,
      explanation: "e.g. `WHERE tt.depth < 10` in the recursive member." },
    { text: "A materialized view refreshed at query time; recursion requires a trigger", correct: false,
      explanation: "CTEs aren't materialized views, and recursion is native syntax." },
    { text: "A temporary table persisted for the session; recursion needs an index on the anchor", correct: false,
      explanation: "CTEs live only for the statement, and indexes don't govern recursion safety." },
    { text: "A stored procedure alias; recursion is forbidden in SQL", correct: false,
      explanation: "WITH RECURSIVE is standard PostgreSQL." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "single",
  question: "What does the RETURNING clause do?",
  code: null,
  options: [
    { text: "It retrieves values from inserted/updated/deleted rows in a single round trip — essential for auto-generated IDs, timestamps, or computed defaults", correct: true,
      explanation: "`INSERT INTO conversations (…) VALUES (…) RETURNING id;` avoids a separate SELECT." },
    { text: "It returns the number of affected rows as a result set", correct: false,
      explanation: "Row counts come with every statement — RETURNING returns row *values*." },
    { text: "It converts the statement into a dry run without applying changes", correct: false,
      explanation: "The statement fully executes — RETURNING just adds output." },
    { text: "It's PostgreSQL's name for SQL Server's OUTPUT INTO a table", correct: false,
      explanation: "RETURNING streams to the client, not into another table." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 5", source: "flashcard", type: "single",
  question: "How do you perform an upsert in PostgreSQL?",
  code: "INSERT INTO user_preferences (user_id, preference_key, preference_value)\nVALUES ('user123', 'theme', 'dark')\nON CONFLICT (user_id, preference_key)\nDO UPDATE SET preference_value = EXCLUDED.preference_value;",
  options: [
    { text: "INSERT … ON CONFLICT … DO UPDATE, using the EXCLUDED pseudo-table to reference the values that would have been inserted (DO NOTHING silently skips)", correct: true,
      explanation: "`(xmax = 0)` returns true for freshly inserted rows if you need to distinguish." },
    { text: "INSERT … ON DUPLICATE KEY UPDATE", correct: false,
      explanation: "MySQL syntax — PostgreSQL uses ON CONFLICT." },
    { text: "MERGE INTO … WHEN MATCHED THEN UPDATE", correct: false,
      explanation: "Tricky — MERGE arrived in PostgreSQL 15, but the canonical upsert taught here is ON CONFLICT." },
    { text: "REPLACE INTO user_preferences VALUES (…)", correct: false,
      explanation: "REPLACE INTO is MySQL/SQLite — and it deletes-then-inserts, losing other columns." }
  ]
},

/* ================= PG1 · Unit 6 — Integrate SDKs ================= */
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "What is the recommended Python library for PostgreSQL?",
  code: null,
  options: [
    { text: "psycopg (version 3) — sync and async interfaces, connection pooling, full PostgreSQL feature support; install with `pip install \"psycopg[binary]\"`", correct: true,
      explanation: "The modern successor to psycopg2." },
    { text: "psycopg2 — version 3 is still in beta", correct: false,
      explanation: "psycopg 3 is stable and recommended." },
    { text: "sqlalchemy — direct drivers are discouraged", correct: false,
      explanation: "SQLAlchemy is an ORM layered on drivers — the recommended driver is psycopg." },
    { text: "azure-postgres — the Azure-specific SDK", correct: false,
      explanation: "Invented package — Azure PostgreSQL speaks standard protocols." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "How do you open a connection and cursor safely with psycopg?",
  code: "with psycopg.connect(connection_string) as conn:\n    with conn.cursor() as cur:\n        cur.execute(\"SELECT * FROM conversations WHERE id = %s\", (conversation_id,))\n        row = cur.fetchone()",
  options: [
    { text: "With context managers (`with` blocks) — they guarantee proper cleanup even when exceptions occur", correct: true,
      explanation: "Connection and cursor both close deterministically." },
    { text: "With try/finally calling `conn.dispose()`", correct: false,
      explanation: "`dispose()` is SQLAlchemy vocabulary; context managers are the psycopg idiom." },
    { text: "psycopg auto-closes connections at garbage collection — no pattern needed", correct: false,
      explanation: "Relying on GC leaks connections under load." },
    { text: "With the @connected decorator from psycopg.helpers", correct: false,
      explanation: "Invented API." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "How do you prevent SQL injection with psycopg?",
  code: null,
  options: [
    { text: "Always use parameterized queries with `%s` (positional) or `%(name)s` (named) placeholders — never string formatting or concatenation with user input", correct: true,
      explanation: "The driver handles quoting and typing safely." },
    { text: "Escape quotes manually with `str.replace(\"'\", \"''\")`", correct: false,
      explanation: "Hand-rolled escaping is exactly how injections slip through." },
    { text: "Use f-strings but validate input length first", correct: false,
      explanation: "Length checks don't sanitize content — f-strings remain injectable." },
    { text: "Enable `sql_safe_mode` in the connection options", correct: false,
      explanation: "Invented setting." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "Which cursor method should you use for large result sets?",
  code: null,
  options: [
    { text: "Iterate directly over the cursor — it avoids loading everything into memory (fetchone for single rows, fetchall for small sets)", correct: true,
      explanation: "Streaming iteration keeps memory flat." },
    { text: "fetchall() with a generous work_mem", correct: false,
      explanation: "fetchall loads the entire result client-side — the exact problem." },
    { text: "fetchmany(10_000_000) as a single batch", correct: false,
      explanation: "A giant batch is fetchall in disguise." },
    { text: "Export to CSV first, then read the file", correct: false,
      explanation: "COPY-to-file has uses, but cursor iteration is the direct answer." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "How do you configure timeouts on a psycopg connection?",
  code: null,
  options: [
    { text: "psycopg.connect(conn_string, connect_timeout=10, options=\"-c statement_timeout=30000\") — connect_timeout bounds establishment, statement_timeout (ms) bounds query execution", correct: true,
      explanation: "Two different timeouts for two different failure modes." },
    { text: "psycopg.connect(conn_string, timeout=30) — one timeout covers everything", correct: false,
      explanation: "No unified `timeout` parameter exists." },
    { text: "SET GLOBAL statement_timeout = 30000 on the server", correct: false,
      explanation: "SET GLOBAL is MySQL — and app-level timeouts belong with the connection." },
    { text: "cur.execute(query, timeout=30)", correct: false,
      explanation: "execute() takes no timeout parameter." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "What retry strategy should you adopt for transient failures?",
  code: null,
  options: [
    { text: "Retry with exponential backoff on OperationalError (connection, timeout) — but never retry constraint violations or syntax errors, which require code changes", correct: true,
      explanation: "Retrying a UniqueViolation just fails again — classify before retrying." },
    { text: "Retry everything up to 10 times — the database sorts it out", correct: false,
      explanation: "Blind retries turn deterministic bugs into slow deterministic bugs." },
    { text: "Never retry — fail fast and alert the operator", correct: false,
      explanation: "Transient network errors deserve retries; fail-fast-everything hurts availability." },
    { text: "Retry only SELECTs; all writes are unsafe to retry", correct: false,
      explanation: "Idempotent writes (upserts) retry safely — the classification is transient-vs-permanent, not read-vs-write." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "multi",
  question: "Which psycopg exceptions correspond to constraint violations?",
  code: null,
  options: [
    { text: "UniqueViolation — unique constraint", correct: true, explanation: "Duplicate key insert attempts." },
    { text: "ForeignKeyViolation — foreign key constraint", correct: true, explanation: "Referencing a missing parent or deleting a referenced one." },
    { text: "CheckViolation — CHECK constraint", correct: true, explanation: "Value outside the allowed condition; always roll back after any of these." },
    { text: "IndexViolation — index integrity failure", correct: false, explanation: "Invented exception name." },
    { text: "DeadlockDetected — constraint deadlock", correct: false, explanation: "Tricky — DeadlockDetected is real but it's a concurrency error, not a constraint violation." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "What is a deadlock and how should the application handle it?",
  code: null,
  options: [
    { text: "Two transactions wait on each other's locks (circular dependency); PostgreSQL detects it and kills one — catch DeadlockDetected, roll back, and retry; minimize by acquiring locks in a consistent order", correct: true,
      explanation: "Consistent lock ordering prevents most deadlocks by design." },
    { text: "A connection stuck past its timeout; increase statement_timeout", correct: false,
      explanation: "That's a slow query, not a deadlock." },
    { text: "A corrupted index requiring REINDEX", correct: false,
      explanation: "Deadlocks are transient concurrency events, not corruption." },
    { text: "PostgreSQL can't detect deadlocks — the app must implement lock timeouts", correct: false,
      explanation: "Inverted — PostgreSQL detects and resolves them automatically by killing one transaction." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "How do you optimize bulk inserts in PostgreSQL?",
  code: "with cur.copy(\"COPY messages (conversation_id, role, content) FROM STDIN\") as copy:\n    for record in records:\n        copy.write_row(record)",
  options: [
    { text: "executemany for hundreds to a few thousand rows; the COPY command for 10,000+ rows (2-10× faster than individual inserts)", correct: true,
      explanation: "COPY streams rows past the SQL parser." },
    { text: "Individual INSERTs inside one big transaction — commit batching is enough", correct: false,
      explanation: "Better than autocommit-per-row, but still far slower than COPY at scale." },
    { text: "Multiple threads each running single-row INSERTs", correct: false,
      explanation: "Parallel slow inserts are still slow — and contend on locks." },
    { text: "INSERT … SELECT from a temp JSONB blob", correct: false,
      explanation: "Creative but not the taught fast path." }
  ]
},
{
  group: "pg", module: "PG1 · Unit 6", source: "flashcard", type: "single",
  question: "Why use a connection pool with psycopg, and how?",
  code: null,
  options: [
    { text: "Creating connections is expensive (network handshakes, authentication) — `ConnectionPool(conn_string, min_size=1, max_size=10)` maintains reusable connections borrowed via `pool.connection()`", correct: true,
      explanation: "From `psycopg_pool`; the pool amortizes establishment costs." },
    { text: "Pools encrypt traffic between app instances", correct: false,
      explanation: "TLS handles encryption — pools handle reuse." },
    { text: "Pools merge concurrent queries into batched statements", correct: false,
      explanation: "No query merging happens — connections are reused, queries stay individual." },
    { text: "PostgreSQL requires pools beyond 10 concurrent connections", correct: false,
      explanation: "No such requirement — pools are a performance best practice." }
  ]
},

/* ================= PG1 · Quiz (module assessment) ================= */
{
  group: "pg", module: "PG1 · Quiz", source: "quiz", type: "single",
  question: "Your AI application needs to store conversation metadata with varying structures. Some conversations include custom fields like model configuration, while others have user preferences. Which PostgreSQL data type best supports this requirement?",
  code: null,
  options: [
    { text: "JSONB", correct: true,
      explanation: "Indexable binary JSON storing variable structures, queryable with PostgreSQL's JSON operators — ideal when structure varies per record." },
    { text: "TEXT", correct: false,
      explanation: "You could stuff JSON strings in TEXT, but you'd lose validation, operators, and GIN indexing." },
    { text: "VARCHAR(MAX)", correct: false,
      explanation: "VARCHAR(MAX) is SQL Server syntax — it doesn't even exist in PostgreSQL." },
    { text: "hstore", correct: false,
      explanation: "Tricky — hstore handles flat key-value pairs but not nested structures like model configurations." }
  ]
},
{
  group: "pg", module: "PG1 · Quiz", source: "quiz", type: "single",
  question: "You insert a new conversation record and need the auto-generated ID immediately to insert related messages. Which PostgreSQL clause retrieves the generated value without a separate query?",
  code: null,
  options: [
    { text: "RETURNING", correct: true,
      explanation: "`INSERT … RETURNING id` gives back generated IDs, timestamps, and defaults in the same round trip." },
    { text: "OUTPUT", correct: false,
      explanation: "OUTPUT is SQL Server's equivalent — not PostgreSQL." },
    { text: "SELECT LAST_INSERT_ID()", correct: false,
      explanation: "LAST_INSERT_ID() is MySQL — PostgreSQL's closest native cousin is currval/lastval, and RETURNING beats both." },
    { text: "SELECT SCOPE_IDENTITY()", correct: false,
      explanation: "Another SQL Server function." }
  ]
},
{
  group: "pg", module: "PG1 · Quiz", source: "quiz", type: "single",
  question: "You need to insert a user preference record. If the record already exists, you want to update the value without creating a duplicate. Which PostgreSQL clause handles this scenario?",
  code: null,
  options: [
    { text: "INSERT INTO table ON CONFLICT DO UPDATE", correct: true,
      explanation: "PostgreSQL's upsert — handles unique violations by updating the existing row via the EXCLUDED pseudo-table." },
    { text: "INSERT INTO table ON DUPLICATE KEY UPDATE", correct: false,
      explanation: "MySQL's upsert syntax — invalid in PostgreSQL." },
    { text: "INSERT INTO table IF NOT EXISTS", correct: false,
      explanation: "IF NOT EXISTS applies to DDL (CREATE TABLE) — not INSERT." },
    { text: "UPDATE OR INSERT INTO table", correct: false,
      explanation: "Firebird syntax — invented for PostgreSQL." }
  ]
},
{
  group: "pg", module: "PG1 · Quiz", source: "quiz", type: "single",
  question: "Your Python application creates many short-lived database connections to store individual messages during AI inference. What approach should you use to improve performance?",
  code: null,
  options: [
    { text: "Use a ConnectionPool to maintain reusable connections that the application can borrow and return", correct: true,
      explanation: "Pools amortize the expensive handshake/auth cost across many operations." },
    { text: "Open a new connection for each message and close it immediately after", correct: false,
      explanation: "That's the current problem — 50-200 ms of establishment overhead per message." },
    { text: "Keep a single global connection open for the entire application lifetime", correct: false,
      explanation: "One connection serializes all concurrent work — no concurrency support." },
    { text: "Batch messages in memory and flush hourly over a fresh connection", correct: false,
      explanation: "Hour-old unsaved inference data is a durability risk the pool avoids without the delay." }
  ]
},
{
  group: "pg", module: "PG1 · Quiz", source: "quiz", type: "single",
  question: "You're designing a table for AI agent task checkpoints. Tasks have a status that should only be 'pending', 'in_progress', 'completed', or 'failed'. Which constraint enforces this rule at the database level?",
  code: null,
  options: [
    { text: "CHECK (status IN ('pending', 'in_progress', 'completed', 'failed'))", correct: true,
      explanation: "CHECK validates values against a condition — only the allowed statuses can be written." },
    { text: "UNIQUE (status)", correct: false,
      explanation: "UNIQUE would allow only ONE task per status across the whole table — a very different (and wrong) rule." },
    { text: "NOT NULL DEFAULT 'pending'", correct: false,
      explanation: "Guarantees presence and a default but doesn't restrict which values are allowed." },
    { text: "ENUM('pending', 'in_progress', 'completed', 'failed') inline in the column", correct: false,
      explanation: "Tricky — PostgreSQL has ENUM but as a separate CREATE TYPE, not inline MySQL-style; the assessment's answer is CHECK." }
  ]
}
);
