/* GH-200 Quiz Trainer — data: GitHub Actions in the enterprise (GHA2M3)
   Sources: flashcards GH-200/GHA2M3 Units 2-8 + Questions/GH-200/GHA2M3 Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= GHA2M3 · Unit 2 — Enterprise models ================= */
{
  group: "ghent", module: "GHA2M3 · Unit 2", source: "flashcard", type: "single",
  question: "What is GitHub Enterprise Cloud (GHEC)?",
  code: null,
  options: [
    { text: "A cloud-based GitHub solution with enterprise-grade security: SAML/SCIM identity provider integration for SSO, data residency options, HA, automated backups, audit logs — no on-premises infrastructure to manage", correct: true,
      explanation: "The managed enterprise offering hosted by GitHub." },
    { text: "A GitHub instance installed in your own Azure subscription", correct: false,
      explanation: "Self-hosting in your infrastructure is GHES, not GHEC." },
    { text: "A billing tier that adds unlimited Actions minutes", correct: false,
      explanation: "GHEC is a platform model, not just a quota bump." },
    { text: "GitHub's on-premises appliance for regulated industries", correct: false,
      explanation: "The appliance model describes Enterprise Server." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 2", source: "flashcard", type: "single",
  question: "What are the two user management models in GHEC?",
  code: null,
  options: [
    { text: "Standard User Model (users manage their own accounts, limited admin control) and Enterprise Managed Users / EMU (accounts fully managed via the identity provider — admins control usernames, emails, lifecycle; managed users can only join their own enterprise)", correct: true,
      explanation: "EMU trades user autonomy for full enterprise control." },
    { text: "Local accounts and LDAP accounts", correct: false,
      explanation: "LDAP is a GHES authentication option — GHEC's models are Standard vs EMU." },
    { text: "Members and outside collaborators", correct: false,
      explanation: "Those are roles within an organization, not user management models." },
    { text: "Free users and licensed users", correct: false,
      explanation: "Licensing isn't the management model distinction." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 2", source: "flashcard", type: "single",
  question: "What is GHEC Data Residency?",
  code: null,
  options: [
    { text: "A feature to store specific data (repository contents, metadata, audit logs) in a defined geographic region (e.g. US, Europe) for data protection compliance — encrypted in transit and at rest", correct: true,
      explanation: "Regulatory geography without leaving the cloud model." },
    { text: "A CDN replicating repositories close to developers", correct: false,
      explanation: "Residency is about compliance boundaries, not latency." },
    { text: "The requirement that GHES appliances stay in one datacenter", correct: false,
      explanation: "It's a GHEC (cloud) feature." },
    { text: "An export tool for GDPR data subject requests", correct: false,
      explanation: "Residency governs where data *lives*, not how it's exported." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 2", source: "flashcard", type: "single",
  question: "What is GitHub Enterprise Server (GHES)?",
  code: null,
  options: [
    { text: "A self-hosted GitHub deployed in your own infrastructure (on-premises or private cloud) — full control over data/backups/DR, integrates LDAP/SAML/Active Directory, ideal for strict compliance (healthcare, finance)", correct: true,
      explanation: "Your hardware, your rules, your maintenance." },
    { text: "GitHub's managed dedicated tenant in the GitHub cloud", correct: false,
      explanation: "Managed cloud with isolation is GHEC territory — GHES is self-hosted." },
    { text: "A read-only mirror of GitHub.com for air-gapped networks", correct: false,
      explanation: "GHES is a full read-write GitHub instance." },
    { text: "The rebranded name of GitHub Enterprise Cloud", correct: false,
      explanation: "GHES and GHEC are the two distinct enterprise models." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 2", source: "flashcard", type: "multi",
  question: "What are the key components of GitHub Enterprise Server?",
  code: null,
  options: [
    { text: "The GitHub Application (repos, PRs, issues — like GitHub.com)", correct: true, explanation: "Core functionality." },
    { text: "Administrative Dashboard and System Administration Tools", correct: true, explanation: "User/org management plus server configuration and performance monitoring." },
    { text: "Backup and Disaster Recovery features", correct: true, explanation: "Creating and restoring backups is on you — the tools ship with GHES." },
    { text: "Built-in monitoring and logging (Prometheus and Grafana)", correct: true, explanation: "Server health dashboards and audit-friendly logs." },
    { text: "A bundled public Marketplace mirror with all community actions", correct: false, explanation: "Public actions reach GHES via controlled sync (actions-sync), not a bundled mirror." }
  ]
},

/* ================= GHA2M3 · Unit 3 — Manage actions and workflows ================= */
{
  group: "ghent", module: "GHA2M3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you configure a GitHub Actions use policy at the enterprise level?",
  code: null,
  options: [
    { text: "Enterprise account → Policies → Actions: enable Actions for all/some/no organizations, and allow all actions, GitHub-authored only, or an allowlist ('Allow enterprise, and select non-enterprise, actions and reusable workflows')", correct: true,
      explanation: "The enterprise policy caps what organizations below can permit." },
    { text: "Each organization opts in independently; no enterprise-wide policy exists", correct: false,
      explanation: "The enterprise level is precisely where the umbrella policy lives." },
    { text: "Via a policies.yml committed to every repository", correct: false,
      explanation: "Policies are platform settings, not repo files." },
    { text: "Through the REST API only — no UI exists", correct: false,
      explanation: "The Policies UI is the primary interface." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you manually sync public actions for GitHub Enterprise Server?",
  code: null,
  options: [
    { text: "Use the `actions-sync` tool to download and sync specific public actions into the enterprise instance — stricter control than automatic access", correct: true,
      explanation: "Each Marketplace action is vetted and imported deliberately." },
    { text: "Enable Marketplace mirroring in the GHES admin console", correct: false,
      explanation: "No automatic mirroring toggle — the sync tool is the mechanism." },
    { text: "git clone the action repos into an `actions` organization manually", correct: false,
      explanation: "Close in spirit, but actions-sync is the purpose-built tool." },
    { text: "GHES instances always have live Marketplace access", correct: false,
      explanation: "Isolated instances specifically may NOT — hence the sync tool." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 3", source: "flashcard", type: "multi",
  question: "What should you document as corporate standards for GitHub Actions workflows?",
  code: null,
  options: [
    { text: "Repositories for storage and file/folder naming conventions", correct: true, explanation: "Where things live and what they're called." },
    { text: "Location of shared components", correct: true, explanation: "So teams reuse instead of reinvent." },
    { text: "Plans for ongoing maintenance", correct: true, explanation: "Ownership and upkeep expectations." },
    { text: "Contribution guidelines", correct: true, explanation: "How teams propose changes — documented in a wiki or repo markdown." },
    { text: "The list of all repository secrets and their values", correct: false, explanation: "Secret VALUES documented in a wiki would be a security incident, not a standard." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 3", source: "flashcard", type: "single",
  question: "How do you create a workflow template at the organization level?",
  code: "{\n  \"name\": \"Octo Organization Workflow\",\n  \"description\": \"CI workflow template.\",\n  \"iconName\": \"example-icon\",\n  \"categories\": [\"Go\"],\n  \"filePatterns\": [\"package.json$\"]\n}",
  options: [
    { text: "Create the .yml workflow in the org's `.github` repository under `workflow-templates/`, plus a `.properties.json` metadata file with the same name — members find it under Actions → New workflow", correct: true,
      explanation: "The template appears in a 'Workflows created by <organization>' section." },
    { text: "Publish the workflow to the Marketplace with an org scope", correct: false,
      explanation: "The Marketplace distributes actions — templates live in the .github repo." },
    { text: "Add the template under each repository's .github/templates/", correct: false,
      explanation: "Per-repo copies defeat the purpose — the ORG's .github repo centralizes it." },
    { text: "Use `workflow_call` in any repo — that's what makes templates appear", correct: false,
      explanation: "workflow_call creates *reusable workflows*, a different mechanism from templates." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 3", source: "flashcard", type: "single",
  question: "Which `.properties.json` parameters are required for a workflow template?",
  code: null,
  options: [
    { text: "`name` and `description` — while `iconName`, `categories`, and `filePatterns` are optional", correct: true,
      explanation: "filePatterns regexes enable the template only for repos matching root files." },
    { text: "All five parameters are required", correct: false,
      explanation: "Only name and description are mandatory." },
    { text: "`name`, `description`, and `iconName`", correct: false,
      explanation: "iconName is optional — the SVG lives in workflow-templates/ when used." },
    { text: "None — the JSON file itself is optional", correct: false,
      explanation: "The metadata file accompanies every template." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 3", source: "flashcard", type: "single",
  question: "What are the three types of reusable templates in GitHub Actions?",
  code: null,
  options: [
    { text: "Reusable workflows (workflow_call, standardize CI/CD across repos), reusable actions (custom actions encapsulating logic), and workflow templates (predefined structures in the org's .github repo)", correct: true,
      explanation: "Three reuse levels: whole pipelines, steps of logic, starting structures." },
    { text: "Forks, mirrors, and submodules", correct: false,
      explanation: "Git repository mechanisms — not Actions reuse types." },
    { text: "Composite actions, Docker actions, JavaScript actions", correct: false,
      explanation: "Those are custom *action* types — one of the three reuse categories." },
    { text: "Templates, blueprints, and starters", correct: false,
      explanation: "Invented taxonomy." }
  ]
},

/* ================= GHA2M3 · Unit 4 — Control access and usage ================= */
{
  group: "ghent", module: "GHA2M3 · Unit 4", source: "flashcard", type: "single",
  question: "What are the repository-level workflow permission levels, and what should enterprises default to?",
  code: null,
  options: [
    { text: "Read (view workflows only), Write (edit but not create), Admin (create, edit, manage permissions) — default is Read and Write, but enterprises should restrict to Read unless explicitly needed", correct: true,
      explanation: "Least privilege applies to workflow management too." },
    { text: "Viewer, Editor, Owner — defaulting to Owner", correct: false,
      explanation: "Wrong names and a maximal default would be backwards." },
    { text: "Read and Admin only — Write doesn't exist for workflows", correct: false,
      explanation: "The three-level model includes Write (edit, not create)." },
    { text: "Permissions apply per workflow file, not per repository", correct: false,
      explanation: "The levels are repository-scoped." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 4", source: "flashcard", type: "multi",
  question: "What are the risks of using external (third-party) GitHub Actions?",
  code: null,
  options: [
    { text: "Malicious code execution — untrusted actions could introduce vulnerabilities", correct: true, explanation: "You run their code with your privileges." },
    { text: "Dependency tampering — supply chain attacks via third-party actions", correct: true, explanation: "A compromised action compromises every consumer." },
    { text: "Secrets exposure — external actions may inadvertently log secrets", correct: true, explanation: "Secrets passed to actions travel through their code." },
    { text: "License fees charged per marketplace action execution", correct: false, explanation: "Marketplace actions don't bill per execution — the risks are security, not cost." },
    { text: "External actions run slower due to sandboxing", correct: false, explanation: "No special sandbox slows them — that's not the concern." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 4", source: "flashcard", type: "single",
  question: "How do you configure external action restrictions at the organization level?",
  code: null,
  options: [
    { text: "Organization Settings → Actions → Policies → 'Allowed actions and reusable workflows': allow only GitHub-verified actions (recommended), allow specific external actions via allowlist, or block all external actions (strictest)", correct: true,
      explanation: "Three graduated postures for third-party action risk." },
    { text: "Add a CODEOWNERS rule on .github/workflows/", correct: false,
      explanation: "That gates workflow file *changes*, not which actions may run." },
    { text: "Set `allowed-actions:` in each workflow file", correct: false,
      explanation: "Policies are settings, not workflow keys." },
    { text: "Enable Dependabot to block unverified actions", correct: false,
      explanation: "Dependabot updates versions — it doesn't enforce allowlists." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 4", source: "flashcard", type: "multi",
  question: "What are the risks of self-hosted runners on public repositories?",
  code: null,
  options: [
    { text: "Remote Code Execution — anyone can submit a PR with malicious scripts that run on the runner", correct: true, explanation: "The fundamental public-repo runner threat." },
    { text: "Cryptocurrency mining abusing runner resources", correct: true, explanation: "Free compute attracts abuse." },
    { text: "Data exfiltration of secrets stored on the runner", correct: true, explanation: "Runner-resident credentials can be extracted." },
    { text: "Lateral movement into corporate networks", correct: true, explanation: "A runner inside the network is a pivot point." },
    { text: "GitHub bills public-repo runner minutes at a premium", correct: false, explanation: "Self-hosted minutes aren't billed by GitHub at all — the risks are security ones." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 4", source: "flashcard", type: "multi",
  question: "What are the mitigation strategies for self-hosted runner risks?",
  code: null,
  options: [
    { text: "Restrict self-hosted runners to private repositories only", correct: true, explanation: "Removes the anonymous-PR attack surface." },
    { text: "Require workflow approval for PRs from external contributors", correct: true, explanation: "A human gate before untrusted code executes." },
    { text: "Use ephemeral runners that reset after each job", correct: true, explanation: "Nothing persists for the next (possibly malicious) job." },
    { text: "Store credentials in GitHub Secrets Management, not environment variables", correct: true, explanation: "Keeps secrets off the runner's persistent state." },
    { text: "Give runners public IPs so traffic is easier to observe", correct: false, explanation: "Public exposure INCREASES risk — runners belong behind firewalls/VPNs." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 4", source: "flashcard", type: "single",
  question: "What are the two default workflow permission options for GITHUB_TOKEN, and which is recommended?",
  code: null,
  options: [
    { text: "Read-only (recommended — workflows read repo content but can't push, create issues, or modify settings) and Read and Write (higher risk, only for trusted workflows)", correct: true,
      explanation: "Default-deny on write is the enterprise baseline." },
    { text: "Admin and Maintainer — Maintainer recommended", correct: false,
      explanation: "Those are collaborator roles, not token permission modes." },
    { text: "Scoped and unscoped — scoped recommended", correct: false,
      explanation: "The taught pair is read-only vs read-write." },
    { text: "Ephemeral and persistent — ephemeral recommended", correct: false,
      explanation: "GITHUB_TOKEN is always job-scoped; the setting is about permissions." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 4", source: "flashcard", type: "single",
  question: "How do you enforce approval for workflow runs from forked repositories?",
  code: null,
  options: [
    { text: "Organization Settings → Actions → Policies → 'Fork Pull Request Workflows' → 'Require approval for workflows running from forks'", correct: true,
      explanation: "Untrusted fork workflows wait for maintainer approval before running." },
    { text: "Disable pull requests from forks entirely", correct: false,
      explanation: "Open-source collaboration needs fork PRs — approval gating keeps them safe." },
    { text: "Set `on: pull_request: forks: false` in workflows", correct: false,
      explanation: "Invented YAML key." },
    { text: "Fork workflows never run automatically — no setting needed", correct: false,
      explanation: "Behavior depends on the policy — hence the explicit setting." }
  ]
},

/* ================= GHA2M3 · Unit 5 — Reusable components ================= */
{
  group: "ghent", module: "GHA2M3 · Unit 5", source: "flashcard", type: "single",
  question: "What are the three types of reusable components in GitHub Actions?",
  code: null,
  options: [
    { text: "Reusable workflows (defined once, referenced across repos), custom GitHub Actions (encapsulating repeated tasks), and shared scripts (Bash/PowerShell/Python used in workflows)", correct: true,
      explanation: "Pipelines, packaged logic, and raw scripts." },
    { text: "Templates, snippets, and macros", correct: false,
      explanation: "Invented trio." },
    { text: "Workflows, jobs, and steps", correct: false,
      explanation: "The structural hierarchy, not the reuse taxonomy." },
    { text: "Marketplace actions, forks, and gists", correct: false,
      explanation: "Distribution channels and Git features, not component types." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 5", source: "flashcard", type: "single",
  question: "What repository structure is recommended for centralized reusable components?",
  code: null,
  options: [
    { text: "Separate repositories by type: an actions repository (`org-actions-repo`), a workflows repository (`org-reusable-workflows`), and a scripts repository (`org-scripts-library`)", correct: true,
      explanation: "Purpose-per-repo with predictable naming." },
    { text: "One monorepo holding actions, workflows, and scripts together", correct: false,
      explanation: "The taught structure separates by component type." },
    { text: "A repository per team, each with its own copies", correct: false,
      explanation: "Per-team copies reintroduce the duplication reuse eliminates." },
    { text: "Everything in the org's .github repository", correct: false,
      explanation: "The .github repo hosts *templates* — actions and scripts get their own repos." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 5", source: "flashcard", type: "single",
  question: "What naming conventions apply to reusable workflow files?",
  code: null,
  options: [
    { text: "`[scope]-[purpose].yml` (e.g. `ci-test.yml`, `deploy-app.yml`), versioned directories (`v1/`, `v2/`) for maintainability, and PascalCase or kebab-case for actions", correct: true,
      explanation: "Predictable names make components discoverable." },
    { text: "UUID-based filenames to guarantee uniqueness", correct: false,
      explanation: "Machine-unique but human-hostile." },
    { text: "snake_case exclusively, per YAML conventions", correct: false,
      explanation: "The taught conventions are scope-purpose plus Pascal/kebab-case." },
    { text: "Filenames must match the calling repository's name", correct: false,
      explanation: "No such coupling exists." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 5", source: "flashcard", type: "multi",
  question: "What are the best practices for ongoing maintenance of reusable components?",
  code: null,
  options: [
    { text: "Semantic versioning tags (v1.0.0), avoiding `latest` to prevent breaking changes", correct: true, explanation: "Consumers pin and upgrade deliberately." },
    { text: "Automated testing before merging plus Dependabot for dependency updates", correct: true, explanation: "CI for your CI components." },
    { text: "README.md, CHANGELOG.md, and CONTRIBUTING.md documentation", correct: true, explanation: "Reuse requires understanding." },
    { text: "Restricted write access, code reviews, CODEOWNERS, and Secret Scanning", correct: true, explanation: "Security controls on high-leverage code." },
    { text: "Silent removal of deprecated versions to force upgrades", correct: false, explanation: "Inverted — notify users first and provide migration guides." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 5", source: "flashcard", type: "single",
  question: "What are the three methods for distributing GitHub Actions in an enterprise?",
  code: null,
  options: [
    { text: "GitHub Marketplace (public, no access restrictions), organization-owned repositories (internal use with teams/RBAC), and GitHub Packages containerized actions (secure internal distribution, authentication required)", correct: true,
      explanation: "Public reach, org control, or authenticated container delivery." },
    { text: "Email, shared drives, and internal wikis", correct: false,
      explanation: "Code distribution happens through platform mechanisms." },
    { text: "npm, NuGet, and Docker Hub", correct: false,
      explanation: "External registries aren't the enterprise distribution trio." },
    { text: "Forking, mirroring, and vendoring", correct: false,
      explanation: "Git techniques, not the distribution methods taught." }
  ]
},

/* ================= GHA2M3 · Unit 6 — Manage runners ================= */
{
  group: "ghent", module: "GHA2M3 · Unit 6", source: "flashcard", type: "single",
  question: "How do GitHub-hosted and self-hosted runners compare?",
  code: null,
  options: [
    { text: "GitHub-hosted: automatic OS updates, GitHub-managed, clean instance per job, per-minute cost after free quota, limited customization, no private network access. Self-hosted: manual updates, user-managed, customizable hardware/OS/software, can reach internal networks", correct: true,
      explanation: "Convenience and isolation vs control and connectivity." },
    { text: "Self-hosted runners also get a clean instance per job automatically", correct: false,
      explanation: "Cleanliness per job is a GitHub-hosted guarantee — self-hosted persistence is your responsibility (or use ephemeral runners)." },
    { text: "GitHub-hosted runners can join your VPN with a config flag", correct: false,
      explanation: "No private network access for GitHub-hosted runners — that's a self-hosted advantage." },
    { text: "Self-hosted runners are billed per minute by GitHub", correct: false,
      explanation: "Self-hosted usage is free with GitHub — you pay for your own hardware." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 6", source: "flashcard", type: "single",
  question: "How do you manage IP allowlists when using GitHub-hosted runners?",
  code: null,
  options: [
    { text: "GitHub-hosted runners use dynamic IPs — allow GitHub's published ranges from `https://api.github.com/meta` and review them regularly since they change", correct: true,
      explanation: "Self-hosted runners, by contrast, use static/controlled IPs behind your firewall/VPN." },
    { text: "Request a static IP for your runners from GitHub support", correct: false,
      explanation: "Hosted runner IPs are dynamic — no static assignment exists (larger runners' static IP feature aside, the taught approach is the meta API)." },
    { text: "IP allowlists don't work with GitHub-hosted runners at all", correct: false,
      explanation: "They work — using the published ranges." },
    { text: "Hosted runners always egress through a single documented IP", correct: false,
      explanation: "The ranges are numerous and rotating." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 6", source: "flashcard", type: "single",
  question: "What are runner groups and on which plans are they available?",
  code: null,
  options: [
    { text: "A way to organize and control self-hosted runners, restricting which repositories can use specific runners — available on GitHub Team and GitHub Enterprise plans (not Free or Pro)", correct: true,
      explanation: "Access boundaries around runner fleets." },
    { text: "Autoscaling pools of GitHub-hosted runners, any plan", correct: false,
      explanation: "Groups organize *self-hosted* runners and require Team/Enterprise." },
    { text: "Runner clusters sharing a filesystem, Enterprise Server only", correct: false,
      explanation: "No shared filesystem semantics — and GHEC Team plans have them too." },
    { text: "A labeling convention with no platform enforcement", correct: false,
      explanation: "Groups are enforced access controls, unlike informal labels." }
  ]
},

/* ================= GHA2M3 · Unit 7 — Configure self-hosted runners ================= */
{
  group: "ghent", module: "GHA2M3 · Unit 7", source: "flashcard", type: "single",
  question: "What are the steps to set up and register a self-hosted runner?",
  code: "./config.sh --url https://github.com/<org-name> --token <token>\n./run.sh",
  options: [
    { text: "GitHub Enterprise → Settings → Actions → Runners → New Runner, select the OS, then run the provided config.sh (with URL and token) and run.sh commands", correct: true,
      explanation: "The registration token binds the machine to your org/enterprise." },
    { text: "Install the GitHub mobile app on the server and scan a QR code", correct: false,
      explanation: "Registration is CLI-based with a token." },
    { text: "docker pull github/runner and set RUNNER_ORG env", correct: false,
      explanation: "Container-based runners exist as patterns, but the taught flow is config.sh/run.sh." },
    { text: "Add the machine's SSH key to the organization settings", correct: false,
      explanation: "SSH keys authenticate Git, not runner registration." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 7", source: "flashcard", type: "single",
  question: "How do you configure proxy settings for a self-hosted runner?",
  code: "export http_proxy=http://proxy.company.com:8080\nexport https_proxy=http://proxy.company.com:8080\nexport no_proxy=localhost,127.0.0.1",
  options: [
    { text: "Set http_proxy, https_proxy, and no_proxy environment variables — BEFORE starting the runner", correct: true,
      explanation: "Proxy config after start doesn't apply — a classic quiz trap." },
    { text: "Pass --proxy to run.sh at any time; it hot-reloads", correct: false,
      explanation: "No hot-reload — environment variables must precede startup." },
    { text: "Configure the proxy in the workflow YAML per job", correct: false,
      explanation: "The runner's network config is machine-side, not workflow-side." },
    { text: "Runners auto-detect corporate proxies via WPAD", correct: false,
      explanation: "Explicit environment variables are required." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 7", source: "flashcard", type: "single",
  question: "How do you route jobs to specific self-hosted runners with labels?",
  code: "./config.sh --url https://github.com/<org> --token <token> --labels \"high-memory,gpu\"\n\njobs:\n  build:\n    runs-on: [self-hosted, high-memory]",
  options: [
    { text: "Assign custom labels during runner configuration (`--labels`), then target them in the workflow with `runs-on: [self-hosted, high-memory]`", correct: true,
      explanation: "The job queues until a runner carrying ALL listed labels is available." },
    { text: "Set `runner-preference` in repository settings", correct: false,
      explanation: "Invented setting — labels do the routing." },
    { text: "Name the runner machine after the job", correct: false,
      explanation: "Hostnames don't route jobs." },
    { text: "Jobs pick the least busy runner automatically; routing isn't controllable", correct: false,
      explanation: "Labels give you explicit control." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 7", source: "flashcard", type: "single",
  question: "How do you create runner groups and assign runners to them?",
  code: null,
  options: [
    { text: "Organization Settings → Actions → Runners → New group (name + repository access), then assign runners at registration (`--runnergroup \"Linux-Runners\"`) or by editing an existing runner", correct: true,
      explanation: "Groups scope which repositories may use which runner fleets." },
    { text: "Groups are created automatically per label", correct: false,
      explanation: "Labels and groups are independent mechanisms." },
    { text: "Via a runner-groups.yml in the .github repository", correct: false,
      explanation: "Groups are settings, not files." },
    { text: "Only GitHub support can create runner groups", correct: false,
      explanation: "Self-service in organization settings." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 7", source: "flashcard", type: "multi",
  question: "How do you monitor the status of self-hosted runners?",
  code: null,
  options: [
    { text: "GitHub UI: Organization Settings → Actions → Runners (Idle, Active, Offline)", correct: true, explanation: "The at-a-glance status view." },
    { text: "GitHub API: GET /orgs/<org-name>/actions/runners", correct: true, explanation: "Programmatic status for tooling." },
    { text: "Logs in the `_diag/` directory of the runner installation", correct: true, explanation: "The runner's own diagnostic trail." },
    { text: "Prometheus/Grafana exporters for CPU, memory, and job metrics", correct: true, explanation: "Fleet-level observability." },
    { text: "The runner emails its status to org admins daily", correct: false, explanation: "No email heartbeat exists." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 7", source: "flashcard", type: "single",
  question: "A job stays stuck in Queued. What is the likely cause and fix?",
  code: null,
  options: [
    { text: "No runners carry the required labels — add runners with those labels or update the labels", correct: true,
      explanation: "Queued means no matching runner; Offline runners point to network/token/crash issues (restart with ./run.sh)." },
    { text: "The workflow YAML has a syntax error", correct: false,
      explanation: "Syntax errors fail the run immediately — they don't queue it." },
    { text: "GitHub throttles queued jobs for billing reasons", correct: false,
      explanation: "Self-hosted job queuing isn't billing-related." },
    { text: "The runner group has too many runners", correct: false,
      explanation: "More runners never cause queuing." }
  ]
},

/* ================= GHA2M3 · Unit 8 — Encrypted secrets ================= */
{
  group: "ghent", module: "GHA2M3 · Unit 8", source: "flashcard", type: "single",
  question: "At which four levels can GitHub Actions secrets be managed?",
  code: null,
  options: [
    { text: "Enterprise (all orgs in GHEC), organization (all/selected repos), repository (single repo), environment (specific deployment environments like staging/prod)", correct: true,
      explanation: "Four scopes from broadest to most specific." },
    { text: "Global, regional, local, and ephemeral", correct: false,
      explanation: "Invented taxonomy." },
    { text: "Enterprise, organization, and repository only — environments share repo secrets", correct: false,
      explanation: "Environment-level secrets are a distinct fourth scope." },
    { text: "Workflow, job, step, and action", correct: false,
      explanation: "Those are execution units, not secret scopes." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 8", source: "flashcard", type: "single",
  question: "How do you create an organization-level secret?",
  code: "gh secret set SECRET_NAME --org my-org --body \"super-secret-value\"",
  options: [
    { text: "Organization Settings → Secrets and variables → Actions → New organization secret (name, value, repository access policy) — or `gh secret set SECRET_NAME --org my-org`", correct: true,
      explanation: "The access policy chooses all repositories or a selected subset." },
    { text: "Create it in any repo and check 'promote to organization'", correct: false,
      explanation: "No promotion mechanism — org secrets are created at org level." },
    { text: "Secrets can only be created via the REST API at org level", correct: false,
      explanation: "UI and CLI both work." },
    { text: "Add it to the org's .github repository secrets", correct: false,
      explanation: "That would be a repo-level secret of that particular repo." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 8", source: "flashcard", type: "single",
  question: "How do you use a secret in a workflow?",
  code: "steps:\n  - name: Hello world action\n    uses: actions/hello-world@v1\n    with:\n      super_secret: ${{ secrets.SuperSecret }}\n    env:\n      super_secret: ${{ secrets.SuperSecret }}",
  options: [
    { text: "Reference `${{ secrets.Name }}` — via `with` to pass it as an action input, or `env` to expose it as an environment variable", correct: true,
      explanation: "Two injection paths for two consumption styles." },
    { text: "Secrets are auto-injected as env vars named after them", correct: false,
      explanation: "Nothing is automatic — you explicitly map each secret." },
    { text: "Use `secrets.get('SuperSecret')` in a run step", correct: false,
      explanation: "No runtime API — the `${{ }}` expression resolves at step setup." },
    { text: "Mount /run/secrets like Docker Swarm", correct: false,
      explanation: "Docker Swarm semantics don't apply." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 8", source: "flashcard", type: "multi",
  question: "What are best practices to mitigate script injection attacks in workflows?",
  code: "env:\n  TITLE: ${{ github.event.pull_request.title }}\nrun: |\n  if [[ \"$TITLE\" =~ ^octocat ]]; then echo \"OK\"; fi",
  options: [
    { text: "Use JavaScript actions instead of inline scripts (context values as arguments, not embedded in shell commands)", correct: true, explanation: "Arguments don't get shell-interpreted." },
    { text: "Use intermediate environment variables for context values in inline scripts", correct: true, explanation: "`$TITLE` via env is safe; `${{ ... }}` inlined in the script is injectable." },
    { text: "Use CodeQL scanner workflow templates to detect injection vulnerabilities", correct: true, explanation: "Automated detection of the pattern." },
    { text: "Apply the rule of least privilege to all tokens", correct: true, explanation: "A successful injection then has minimal blast radius." },
    { text: "Quote all `${{ }}` expressions in run blocks — quoting makes them safe", correct: false, explanation: "Tricky — quoting does NOT protect against expression injection; the env-var indirection does." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 8", source: "flashcard", type: "single",
  question: "Which credential type poses the greatest security risk in GitHub Actions, and what's the preferred order?",
  code: null,
  options: [
    { text: "Classic PATs are the riskiest (broad access across all the user's repos); prefer GITHUB_TOKEN > repository deploy keys > GitHub App tokens > fine-grained PATs", correct: true,
      explanation: "GITHUB_TOKEN is auto-generated, repo-scoped, and expires after the job." },
    { text: "GITHUB_TOKEN is riskiest since every workflow gets one", correct: false,
      explanation: "Inverted — its automatic scoping and expiry make it the SAFEST." },
    { text: "Deploy keys are riskiest because they never expire", correct: false,
      explanation: "Deploy keys are single-repo Git-only — far narrower than classic PATs." },
    { text: "All credential types carry equivalent risk once stored as secrets", correct: false,
      explanation: "Storage security doesn't equalize their scopes." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 8", source: "flashcard", type: "single",
  question: "What are artifact attestations in GitHub Actions?",
  code: null,
  options: [
    { text: "Build provenance records — verifying what was built, where, and how, for supply chain security; generated with `actions/attest-build-provenance@v2` and verified with the GitHub CLI", correct: true,
      explanation: "Cryptographic answers to 'where did this binary come from?'." },
    { text: "Digital signatures maintainers add manually to releases", correct: false,
      explanation: "Attestations are generated by the build workflow, not manual signatures." },
    { text: "The checksums GitHub computes for uploaded artifacts", correct: false,
      explanation: "Checksums verify integrity; attestations prove *provenance*." },
    { text: "Compliance certificates for SOC 2 audits", correct: false,
      explanation: "Different compliance universe." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Unit 8", source: "flashcard", type: "single",
  question: "How do you integrate GitHub Actions with third-party secret managers?",
  code: null,
  options: [
    { text: "HashiCorp Vault via `hashicorp/vault-action@v2` (Vault token in GitHub Secrets), AWS Secrets Manager via the CLI writing to `$GITHUB_ENV`, Azure Key Vault via `Azure/get-keyvault-secrets@v1`", correct: true,
      explanation: "A bootstrap credential in GitHub Secrets unlocks the external vault." },
    { text: "Point the `secrets` context at the vault URL in workflow settings", correct: false,
      explanation: "The secrets context only reads GitHub-stored secrets." },
    { text: "Third-party vaults can't be used from Actions", correct: false,
      explanation: "Dedicated actions exist for the major vaults." },
    { text: "Sync the vault into GitHub Secrets nightly with cron", correct: false,
      explanation: "Runtime fetching is the pattern — bulk syncing copies secrets around unnecessarily." }
  ]
},

/* ================= GHA2M3 · Quiz ================= */
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "What actions can you take at enterprise level to manage the use of GitHub Actions in your enterprise instance?",
  code: null,
  options: [
    { text: "Configure a GitHub Actions use policy", correct: true,
      explanation: "Enterprise policies decide which orgs can use Actions and which actions are allowed." },
    { text: "Create workflow templates", correct: false,
      explanation: "Templates are created at ORGANIZATION level (the .github repo)." },
    { text: "Manually sync public actions in Enterprise Cloud", correct: false,
      explanation: "Tricky — actions-sync applies to Enterprise SERVER, not Cloud." },
    { text: "Assign repository-level workflow permissions for all repos", correct: false,
      explanation: "Those are configured per repository, not at enterprise level." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "What actions can you take to configure self-hosted runners for your enterprise use?",
  code: null,
  options: [
    { text: "Create and add custom labels to your runners", correct: true,
      explanation: "Labels are assigned at configuration/registration and route jobs to the right runners." },
    { text: "Add proxy configurations to your runners after they start", correct: false,
      explanation: "Proxy env variables must be set BEFORE starting the runner." },
    { text: "Add the IP address or IP address range of your runners at repository level", correct: false,
      explanation: "IP allowlists are configured at organization or enterprise level." },
    { text: "Register the runner by adding its SSH key to the enterprise", correct: false,
      explanation: "Registration uses config.sh with a token, not SSH keys." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "What are encrypted secrets?",
  code: null,
  options: [
    { text: "Encrypted environment variables for storing sensitive information", correct: true,
      explanation: "Tokens and credentials injected into workflows, never appearing in logs." },
    { text: "Authentication tokens you can generate in your account settings", correct: false,
      explanation: "That describes PATs — secrets are the *storage* mechanism." },
    { text: "The equivalent of SSH keys in GitHub", correct: false,
      explanation: "SSH keys authenticate Git operations — different concept." },
    { text: "Hashed passwords stored in the repository", correct: false,
      explanation: "Nothing is stored in the repository, and secrets are encrypted, not hashed." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "Which credential type poses the greatest security risk if used in GitHub Actions?",
  code: null,
  options: [
    { text: "Personal access token (classic)", correct: true,
      explanation: "Classic PATs grant broad access to all the user's personal and organizational repositories — every write-access user effectively inherits those privileges." },
    { text: "Repository deploy keys", correct: false,
      explanation: "Scoped to one repository, Git-only — far narrower." },
    { text: "GitHub App tokens", correct: false,
      explanation: "Fine-grained and installable on selected repos." },
    { text: "GITHUB_TOKEN", correct: false,
      explanation: "The SAFEST option: auto-generated, repo-scoped, expires with the job." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "Which feature enforces that tests pass before code can be merged?",
  code: null,
  options: [
    { text: "Repository rule sets", correct: true,
      explanation: "Rule sets / branch protection require status checks (CI tests) to pass before merging into protected branches." },
    { text: "Organization secrets", correct: false,
      explanation: "Secrets store credentials — they gate nothing." },
    { text: "Workflow templates", correct: false,
      explanation: "Templates standardize workflow creation, not merge requirements." },
    { text: "Runner groups", correct: false,
      explanation: "Runner groups control runner access, not merges." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "Which of the following is unique to GitHub Enterprise Cloud (GHEC)?",
  code: null,
  options: [
    { text: "Centralized user management with identity provider integration", correct: true,
      explanation: "SAML/SCIM SSO and lifecycle management are the GHEC hallmark — no infrastructure to install." },
    { text: "Requires on-premises infrastructure", correct: false,
      explanation: "That's GHES." },
    { text: "IT teams must install it", correct: false,
      explanation: "GHES again — GHEC is hosted by GitHub." },
    { text: "Runs in a private cloud", correct: false,
      explanation: "Private-cloud deployment describes GHES." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "What is a key benefit of using reusable workflows?",
  code: null,
  options: [
    { text: "Reduces redundancy and maintenance overhead", correct: true,
      explanation: "Define CI/CD logic once (workflow_call), reference it from many repos, update centrally." },
    { text: "Blocks external contributors automatically", correct: false,
      explanation: "Access control is a different feature set." },
    { text: "Only usable in the same repository", correct: false,
      explanation: "Inverted — cross-repository reuse is the whole point." },
    { text: "Restricts workflows to internal users", correct: false,
      explanation: "Reuse is about deduplication, not restriction." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "What is a benefit of using GitHub-hosted runners?",
  code: null,
  options: [
    { text: "Automatic OS and package updates", correct: true,
      explanation: "GitHub maintains the OS, preinstalled tools, and runner application — zero maintenance for you." },
    { text: "Full control over hardware", correct: false,
      explanation: "Hardware control is the self-hosted advantage." },
    { text: "Internal network access", correct: false,
      explanation: "Hosted runners can't reach your private networks." },
    { text: "Install custom software", correct: false,
      explanation: "Persistent custom software needs self-hosted runners (hosted VMs reset per job)." }
  ]
},
{
  group: "ghent", module: "GHA2M3 · Quiz", source: "quiz", type: "single",
  question: "What is a best practice for managing encrypted secrets?",
  code: null,
  options: [
    { text: "Scope secrets to the lowest level needed", correct: true,
      explanation: "Least privilege: prefer repo/environment scoping over broad org/enterprise exposure." },
    { text: "Print them in logs for debugging", correct: false,
      explanation: "Secrets are masked in logs for a reason — never print them." },
    { text: "Reuse the same secret across all repos", correct: false,
      explanation: "Broad reuse multiplies the blast radius of a single leak." },
    { text: "Store secrets in archived workflow logs", correct: false,
      explanation: "Logs are not a secret store — ever." }
  ]
}
);
