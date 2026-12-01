/* GH-200 Quiz Trainer — data: GitHub Packages (GHA2M1) — Publish to GitHub Packages & GHCR
   Sources: flashcards GH-200/GHA2M1 Units 2,3,6 + Questions/GH-200/GHA2M1 Quizz
   (Unit 4 "Knowledge check" flashcards overlap the quizz — merged, not duplicated) */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= GHA2M1 · Unit 2 — What is GitHub Packages ================= */
{
  group: "ghpkg", module: "GHA2M1 · Unit 2", source: "flashcard", type: "single",
  question: "What is GitHub Packages?",
  code: null,
  options: [
    { text: "A package-management service to publish public or private packages (code libraries and container images) next to your source code on GitHub", correct: true,
      explanation: "Packages live alongside the repositories that produce them." },
    { text: "A paid artifact CDN for GitHub Enterprise customers", correct: false,
      explanation: "Packages is a core platform service, not an Enterprise-only CDN." },
    { text: "GitHub's fork of npmjs.com", correct: false,
      explanation: "It's multi-ecosystem (npm, NuGet, Maven…), not an npm clone." },
    { text: "A backup service for release binaries", correct: false,
      explanation: "Binary bundles with notes are GitHub *Releases* — Packages feeds package managers." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 2", source: "flashcard", type: "multi",
  question: "Which package managers is GitHub Packages compatible with?",
  code: null,
  options: [
    { text: "npm (NodeJS)", correct: true, explanation: "Registry endpoint npm.pkg.github.com." },
    { text: "NuGet (.NET)", correct: true, explanation: "nuget.pkg.github.com." },
    { text: "RubyGems (Ruby)", correct: true, explanation: "Ruby packages are supported." },
    { text: "Maven and Gradle (Java)", correct: true, explanation: "Both Java build ecosystems work." },
    { text: "pip (Python)", correct: false, explanation: "Tricky — PyPI-style Python packages are not in the taught compatibility list." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 2", source: "flashcard", type: "single",
  question: "What is GitHub Container Registry?",
  code: null,
  options: [
    { text: "A container registry feature of GitHub Packages for Docker images — stored at org or user level (not just repositories), with fine-grained permissions and anonymous access to public images", correct: true,
      explanation: "Authenticate with `echo $GITHUB_TOKEN | docker login ghcr.io -u USERNAME --password-stdin`." },
    { text: "A managed Kubernetes registry mirroring Docker Hub", correct: false,
      explanation: "No mirroring involved — you push your own images to ghcr.io." },
    { text: "A per-repository image cache for Actions runners", correct: false,
      explanation: "It's a full registry, and images attach to accounts/orgs, not only repos." },
    { text: "The legacy name of GitHub Packages", correct: false,
      explanation: "GHCR is the container-specific *part* of Packages." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the difference between GitHub Packages and GitHub Releases?",
  code: null,
  options: [
    { text: "Packages publishes library releases to a package feed or container registry (installed via package managers); Releases bundles packaged software with release notes and downloadable binaries (tarballs/ZIPs)", correct: true,
      explanation: "Feed consumption vs human-downloadable bundles." },
    { text: "Releases are for public code, Packages for private code", correct: false,
      explanation: "Both support public and private." },
    { text: "Packages replaced Releases, kept only for backward compatibility", correct: false,
      explanation: "Both are current, complementary features." },
    { text: "Releases store containers; Packages stores source archives", correct: false,
      explanation: "Inverted — containers go to Packages (GHCR); source archives accompany Releases." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 2", source: "flashcard", type: "single",
  question: "What is the benefit of unified identity and permissions in GitHub Packages?",
  code: null,
  options: [
    { text: "One set of GitHub credentials covers source code and package registries — package visibility and permissions inherit from the repository, so adding a team member grants the right package access automatically", correct: true,
      explanation: "No separate registry accounts to manage." },
    { text: "Packages get their own independent ACL system for stricter control", correct: false,
      explanation: "Inverted — the point is inheritance from repo permissions, not separation." },
    { text: "Anonymous publishing for public repositories", correct: false,
      explanation: "Publishing always requires authentication — only *pulling* public images is anonymous." },
    { text: "Single sign-on across GitHub and Docker Hub", correct: false,
      explanation: "Docker Hub is an unrelated third-party registry." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 2", source: "flashcard", type: "single",
  question: "How can GitHub Actions help with GitHub Packages?",
  code: null,
  options: [
    { text: "A workflow can build, test, and publish your code to GitHub Packages automatically on each push to the repository", correct: true,
      explanation: "CI/CD straight into the package feed with GITHUB_TOKEN authentication." },
    { text: "Actions can approve package downloads for external users", correct: false,
      explanation: "Download access is permission-based, not workflow-approved." },
    { text: "Actions automatically version packages using semantic-release by default", correct: false,
      explanation: "Versioning tools exist but nothing is automatic by default." },
    { text: "Actions is required — packages can only be published from workflows", correct: false,
      explanation: "Local publishing with a PAT works fine; Actions is a convenience." }
  ]
},

/* ================= GHA2M1 · Unit 3 — Publish via workflow ================= */
{
  group: "ghpkg", module: "GHA2M1 · Unit 3", source: "flashcard", type: "single",
  question: "How does this npm publish workflow behave?",
  code: "on:\n  release:\n    types: [created]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 12\n      - run: npm ci\n      - run: npm test\n  publish-gpr:\n    needs: build\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 12\n          registry-url: https://npm.pkg.github.com/\n      - run: npm ci\n      - run: npm publish\n        env:\n          NODE_AUTH_TOKEN: ${{secrets.GITHUB_TOKEN}}",
  options: [
    { text: "On release creation, the build job tests the package; only after it succeeds (`needs: build`) does publish-gpr publish to npm.pkg.github.com, authenticating with GITHUB_TOKEN", correct: true,
      explanation: "Test-then-publish with the built-in token — no PAT needed inside the workflow." },
    { text: "Both jobs run in parallel; publishing is retried if tests fail", correct: false,
      explanation: "`needs: build` serializes them — a failed build blocks publishing entirely." },
    { text: "It publishes to npmjs.com with the repository's deploy key", correct: false,
      explanation: "The registry-url targets GitHub Packages, and auth is GITHUB_TOKEN." },
    { text: "It runs on every push to main", correct: false,
      explanation: "The trigger is `release: types: [created]`." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 3", source: "flashcard", type: "single",
  question: "Which two settings make `npm publish` target GitHub Packages in a workflow?",
  code: null,
  options: [
    { text: "`registry-url: https://npm.pkg.github.com/` on setup-node, and `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` on the publish step", correct: true,
      explanation: "Registry redirection plus token authentication." },
    { text: "`registry: github` in package.json and a `GH_NPM_KEY` secret", correct: false,
      explanation: "Neither is the taught mechanism (publishConfig exists but the workflow pattern uses setup-node's registry-url)." },
    { text: "`npm config set github true` before publishing", correct: false,
      explanation: "Invented npm setting." },
    { text: "Nothing — npm publish auto-detects GitHub when run in Actions", correct: false,
      explanation: "Without the registry-url it would target npmjs.com and fail auth." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 3", source: "flashcard", type: "single",
  question: "How do you push a Docker image to GitHub Container Registry?",
  code: "echo $GITHUB_TOKEN | docker login ghcr.io -u USERNAME --password-stdin\ndocker tag IMAGE_ID ghcr.io/OWNER/IMAGE_NAME:latest\ndocker push ghcr.io/OWNER/IMAGE_NAME:latest",
  options: [
    { text: "Login to `ghcr.io` with the token via --password-stdin, tag the image as `ghcr.io/OWNER/IMAGE_NAME`, then push", correct: true,
      explanation: "GITHUB_TOKEN works directly in Actions workflows." },
    { text: "docker push github.com/OWNER/IMAGE_NAME after gh auth login", correct: false,
      explanation: "The registry host is ghcr.io, not github.com, and docker login is the auth step." },
    { text: "Upload the image tarball as a release asset", correct: false,
      explanation: "Release assets aren't a container registry — no docker pull possible." },
    { text: "docker push ghcr.io/IMAGE_NAME — the owner is inferred from the token", correct: false,
      explanation: "The OWNER namespace is part of the image reference." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 3", source: "flashcard", type: "multi",
  question: "What are the capabilities of GitHub Container Registry?",
  code: null,
  options: [
    { text: "Store container images within your organization or user account, not tied to a specific repository", correct: true, explanation: "Account-level image homes." },
    { text: "Set fine-grained permissions for container images", correct: true, explanation: "Per-image access control." },
    { text: "Access public container images anonymously", correct: true, explanation: "No login needed for public pulls." },
    { text: "Automatic vulnerability patching of stored images", correct: false, explanation: "Scanning integrations exist elsewhere, but GHCR never patches images." },
    { text: "Geo-replication of images across regions", correct: false, explanation: "That's an Azure Container Registry Premium feature — not GHCR." }
  ]
},

/* ================= GHA2M1 · Unit 6 — Packages for code packages ================= */
{
  group: "ghpkg", module: "GHA2M1 · Unit 6", source: "flashcard", type: "single",
  question: "What three pieces of information are needed to authenticate to GitHub Packages?",
  code: null,
  options: [
    { text: "Your GitHub username, a Personal Access Token (PAT), and the GitHub Packages endpoint for your ecosystem (e.g. `https://npm.pkg.github.com`)", correct: true,
      explanation: "Identity + credential + registry address." },
    { text: "An API key, an organization ID, and a region", correct: false,
      explanation: "None of those are GitHub Packages concepts." },
    { text: "Your username, your account password, and the repo name", correct: false,
      explanation: "Password auth isn't supported — a PAT replaces it." },
    { text: "Just the GITHUB_TOKEN — locally and in workflows", correct: false,
      explanation: "GITHUB_TOKEN exists only inside workflow runs; local auth needs a PAT." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 6", source: "flashcard", type: "single",
  question: "How do you authenticate to GitHub Packages for npm and NuGet?",
  code: "npm login --registry=https://npm.pkg.github.com\n\ndotnet nuget add source https://nuget.pkg.github.com/OWNER/index.json -n github -u OWNER -p [PAT]",
  options: [
    { text: "npm: `npm login --registry=https://npm.pkg.github.com` · NuGet: `dotnet nuget add source` with the owner feed URL, username, and PAT", correct: true,
      explanation: "Each ecosystem uses its native tooling pointed at the GitHub endpoint." },
    { text: "gh auth login --packages for both ecosystems", correct: false,
      explanation: "The gh CLI doesn't configure package-manager registries." },
    { text: "Add `github: true` to .npmrc and nuget.config", correct: false,
      explanation: "Invented configuration keys." },
    { text: "OAuth device flow in the browser", correct: false,
      explanation: "Package managers authenticate with PATs, not device flows." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 6", source: "flashcard", type: "single",
  question: "How do you find the install command for a package hosted on GitHub Packages?",
  code: null,
  options: [
    { text: "Each package's home page displays the install command for the project environment — authenticate first, then use the standard package manager", correct: true,
      explanation: "e.g. `npm install @owner/package` or `dotnet add package`." },
    { text: "Only via the REST API's /packages/{id}/install endpoint", correct: false,
      explanation: "Invented endpoint — the package page shows the command." },
    { text: "Packages are installed by cloning the repository", correct: false,
      explanation: "Package managers install from the feed — no cloning." },
    { text: "Through the GitHub CLI exclusively", correct: false,
      explanation: "Standard ecosystem tooling does the job." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Unit 6", source: "flashcard", type: "single",
  question: "How can you automate GitHub Packages management?",
  code: null,
  options: [
    { text: "Use the GitHub API / GraphQL API for integrations (e.g. webhooks on publish), and the `delete-package-versions` action to prune the oldest versions when publishing", correct: true,
      explanation: "Retention automation keeps package feeds lean." },
    { text: "Enable auto-pruning in the package's settings page", correct: false,
      explanation: "No built-in auto-prune toggle — the action handles it." },
    { text: "Set a TTL per package version at publish time", correct: false,
      explanation: "Versions don't carry TTLs." },
    { text: "Management is manual only — automation isn't supported", correct: false,
      explanation: "APIs and actions exist precisely for automation." }
  ]
},

/* ================= GHA2M1 · Quiz ================= */
{
  group: "ghpkg", module: "GHA2M1 · Quiz", source: "quiz", type: "single",
  question: "In which scenario should you NOT use GitHub Packages?",
  code: null,
  options: [
    { text: "When I want to share code between methods of my application", correct: true,
      explanation: "Internal code organization within one app isn't a distributable package — Packages targets libraries and images shared across teams or publicly." },
    { text: "When I want to share container images among developers of your team", correct: false,
      explanation: "A core GHCR use case." },
    { text: "When I want to publish a small code library as an open-source project", correct: false,
      explanation: "Exactly what package feeds are for." },
    { text: "When I want to version internal NuGet libraries for several company projects", correct: false,
      explanation: "Cross-project distribution is a legitimate Packages scenario." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Quiz", source: "quiz", type: "single",
  question: "When pulling an image to your local environment, which credentials are needed?",
  code: null,
  options: [
    { text: "Your GitHub username and a Personal Access Token", correct: true,
      explanation: "The PAT needs the appropriate package read scope." },
    { text: "The name of the organization and an API Key", correct: false,
      explanation: "API keys aren't a GitHub authentication mechanism." },
    { text: "The name of the package and a package key", correct: false,
      explanation: "Packages don't have their own keys." },
    { text: "The GITHUB_TOKEN from any of your workflows", correct: false,
      explanation: "Tricky — GITHUB_TOKEN lives and dies with a workflow run; locally you need a PAT." }
  ]
},
{
  group: "ghpkg", module: "GHA2M1 · Quiz", source: "quiz", type: "single",
  question: "How can you authenticate to GitHub Packages from your local development environment?",
  code: null,
  options: [
    { text: "With a Personal Access Token", correct: true,
      explanation: "PATs are the supported local credential for GitHub Packages." },
    { text: "With an API Key", correct: false,
      explanation: "GitHub doesn't issue API keys." },
    { text: "With my GitHub credentials (username and password)", correct: false,
      explanation: "Password authentication is not supported for package registries." },
    { text: "With an SSH deploy key", correct: false,
      explanation: "Deploy keys authenticate Git operations, not package feeds." }
  ]
}
);
