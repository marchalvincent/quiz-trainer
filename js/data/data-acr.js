/* AI-200 Quiz Trainer — data: Azure Container Registry (ACR)
   Sources: flashcards ACR Units 2-4 + Questions/ACR Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= ACR · Unit 2 — Registries, repositories, and artifacts ================= */
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is Azure Container Registry (ACR)?",
  code: null,
  options: [
    { text: "A managed, private Docker registry service that stores and distributes container images and related artifacts", correct: true,
      explanation: "ACR is Azure's managed private registry, with access control, geo-replication, and native integration with Azure services." },
    { text: "A managed public registry that mirrors Docker Hub images inside your Azure region", correct: false,
      explanation: "ACR is private by design; it does not mirror Docker Hub. You control exactly what is pushed into it." },
    { text: "A serverless container runtime that executes images without managing infrastructure", correct: false,
      explanation: "Running containers is the job of services like Container Apps or AKS — ACR only stores and distributes images." },
    { text: "A node-level image cache service that accelerates pulls inside AKS clusters", correct: false,
      explanation: "ACR is a standalone registry resource, not a cluster-side cache. Pull acceleration is achieved via geo-replication." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "How does ACR differ from public registries like Docker Hub?",
  code: null,
  options: [
    { text: "It is private, with direct control over access, geo-replication, and native integration with Azure services like AKS", correct: true,
      explanation: "Private access control, geo-replication and Azure-native integration are the key differentiators." },
    { text: "It only accepts images signed with Microsoft's content trust certificates", correct: false,
      explanation: "Content trust is an optional Premium feature — unsigned images are accepted in all tiers." },
    { text: "It stores images in your own storage account so you keep full control of the data plane", correct: false,
      explanation: "ACR manages its own storage internally; you don't bring your own storage account." },
    { text: "It is free of charge as long as images are only pulled from within Azure", correct: false,
      explanation: "ACR is billed per tier (Basic/Standard/Premium) regardless of where pulls originate." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "multi",
  question: "Which of the following are actual ACR service tiers?",
  code: null,
  options: [
    { text: "Basic", correct: true, explanation: "Basic is the entry tier, good for development and learning." },
    { text: "Standard", correct: true, explanation: "Standard offers more storage and throughput for production workloads." },
    { text: "Premium", correct: true, explanation: "Premium adds geo-replication, private endpoints, and content trust." },
    { text: "Developer", correct: false, explanation: "There is no Developer tier in ACR — the entry tier is called Basic." },
    { text: "Enterprise", correct: false, explanation: "There is no Enterprise tier — Premium is the top tier with enterprise features." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "multi",
  question: "Which content formats can be stored in ACR?",
  code: null,
  options: [
    { text: "Docker container images", correct: true, explanation: "Docker images are the primary content type of ACR." },
    { text: "Helm charts", correct: true, explanation: "Helm charts are natively supported for Kubernetes deployment packaging." },
    { text: "OCI-compliant artifacts", correct: true, explanation: "Any artifact following the OCI specification can be stored." },
    { text: "VM disk images (VHD)", correct: false, explanation: "VHDs belong in Azure Compute Galleries or storage accounts, not in a container registry." },
    { text: "NuGet packages", correct: false, explanation: "NuGet packages are hosted in Azure Artifacts feeds, not in ACR." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is the three-level hierarchy used by ACR to organize content?",
  code: null,
  options: [
    { text: "Registry → Repository → Artifact", correct: true,
      explanation: "The registry hosts repositories, and each repository contains artifacts (images with tags, layers, and a manifest)." },
    { text: "Registry → Namespace → Image", correct: false,
      explanation: "Namespaces exist only as slash-separated prefixes inside repository names — they are not a formal hierarchy level." },
    { text: "Subscription → Registry → Image", correct: false,
      explanation: "The subscription is an ARM management scope, not part of ACR's content hierarchy." },
    { text: "Registry → Artifact → Layer", correct: false,
      explanation: "Layers are components of an artifact, but the middle organizational level is the repository." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is the format of a registry's login server URL in ACR?",
  code: null,
  options: [
    { text: "<registry-name>.azurecr.io", correct: true,
      explanation: "Every registry gets a unique login server such as `myregistry.azurecr.io`." },
    { text: "<registry-name>.acr.azure.com", correct: false,
      explanation: "Plausible but wrong — the ACR domain is `azurecr.io`, not `acr.azure.com`." },
    { text: "acr.<region>.azure.io/<registry-name>", correct: false,
      explanation: "The registry name is a subdomain, not a path segment, and the region is not part of the URL." },
    { text: "<registry-name>.registry.windows.net", correct: false,
      explanation: "`*.windows.net` is used by other legacy Azure services, not by ACR." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "multi",
  question: "Which capabilities are provided at the registry level in ACR?",
  code: null,
  options: [
    { text: "Authentication and access control", correct: true, explanation: "The registry is the boundary where identities and permissions are enforced." },
    { text: "Push/pull permissions and retention policies", correct: true, explanation: "Management settings like permissions and retention are registry-level capabilities." },
    { text: "Geo-replication configuration", correct: true, explanation: "Geo-replication (Premium) is configured on the registry itself." },
    { text: "Automatic vulnerability patching of stored images", correct: false, explanation: "ACR can integrate with scanners (e.g., Microsoft Defender), but it never patches images automatically." },
    { text: "Runtime scaling of containers pulled from it", correct: false, explanation: "Runtime concerns like scaling belong to the hosting service (AKS, Container Apps), not the registry." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is a repository in ACR?",
  code: null,
  options: [
    { text: "A collection of container images that share the same name but have different tags", correct: true,
      explanation: "For example, all versions of `inference-api` (v1, v1.2.0, stable…) live in the `inference-api` repository." },
    { text: "A Git-backed folder that stores the Dockerfiles used to build your images", correct: false,
      explanation: "ACR repositories store built artifacts, not source code — Dockerfiles live in source control." },
    { text: "A logical group of registries belonging to the same team", correct: false,
      explanation: "It's the opposite: a registry contains many repositories, not the other way around." },
    { text: "A storage container holding one immutable image layer", correct: false,
      explanation: "Layers are stored internally and deduplicated — a repository groups images by name, not layers." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "How do namespaces work in ACR repositories?",
  code: null,
  options: [
    { text: "Repositories support namespaces using forward slashes, e.g. `production/inference-api`", correct: true,
      explanation: "Slash-separated prefixes provide logical grouping and finer-grained access control." },
    { text: "Namespaces are created as child resources with `az acr namespace create` before use", correct: false,
      explanation: "Tricky — there is no namespace resource or command; the namespace is just part of the repository name." },
    { text: "Each namespace maps to a dedicated storage partition with its own quota", correct: false,
      explanation: "Namespaces are purely a naming convention; storage is shared across the registry." },
    { text: "Namespaces use dot notation, e.g. `production.inference-api`", correct: false,
      explanation: "The separator is a forward slash, not a dot." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is an artifact in ACR?",
  code: null,
  options: [
    { text: "The actual container image or other content stored in a repository, with tags, layers, and a manifest", correct: true,
      explanation: "The artifact is the stored content itself, described by a manifest and addressable by tag or digest." },
    { text: "The JSON deployment template generated when you export a repository", correct: false,
      explanation: "ARM/Bicep templates are unrelated to ACR's content model." },
    { text: "The webhook payload emitted when an image is pushed", correct: false,
      explanation: "Webhook events reference artifacts but are not artifacts themselves." },
    { text: "A signed attestation proving the image was built by ACR Tasks", correct: false,
      explanation: "Attestations/signatures are metadata that may accompany an artifact, not the artifact itself." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is a tag in ACR?",
  code: null,
  options: [
    { text: "A human-readable identifier for a specific version of an artifact, in the format `repository:tag`", correct: true,
      explanation: "Tags like `inference-api:v1.2.0` are the friendly way to reference artifact versions." },
    { text: "An immutable checksum automatically computed from the image content", correct: false,
      explanation: "That describes the digest — tags are human-assigned and mutable." },
    { text: "An Azure resource label used to organize registries for billing", correct: false,
      explanation: "ARM resource tags are a governance feature, unrelated to image tags." },
    { text: "A pointer to the repository's most recently pushed manifest", correct: false,
      explanation: "Only the `latest` tag conventionally behaves like this, and only if you keep pushing to it — tags in general point where you put them." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is the default tag used when no tag is specified on push or pull?",
  code: null,
  options: [
    { text: "latest", correct: true, explanation: "Docker defaults to `latest` when no tag is provided." },
    { text: "stable", correct: false, explanation: "`stable` is a common tagging convention but never a default." },
    { text: "current", correct: false, explanation: "`current` is not a Docker convention at all — invented distractor." },
    { text: "v1", correct: false, explanation: "Version tags are always explicit; Docker never assumes a version." },
    { text: "head", correct: false, explanation: "`head` is a Git concept, not a Docker tag default." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "Can a single artifact have multiple tags?",
  code: null,
  options: [
    { text: "Yes — the same image can be tagged both `inference-api:v1.2.0` and `inference-api:stable`", correct: true,
      explanation: "Multiple tags can point to the same manifest/digest simultaneously." },
    { text: "No — each artifact has exactly one tag, but a tag can point to several artifacts", correct: false,
      explanation: "Inverted: a tag points to exactly one artifact, but an artifact can carry many tags." },
    { text: "Yes, but only within different namespaces of the same repository", correct: false,
      explanation: "No namespace restriction exists — multiple tags coexist in the same repository." },
    { text: "Only if the registry is Premium tier with tag aliasing enabled", correct: false,
      explanation: "Multi-tagging is core Docker/OCI behavior, not a premium feature — 'tag aliasing' doesn't exist." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "Are tags mutable or immutable in ACR?",
  code: null,
  options: [
    { text: "Mutable — pushing a new image with an existing tag moves the tag to the new image", correct: true,
      explanation: "This mutability is exactly why production should pin digests instead of tags." },
    { text: "Immutable — pushing an existing tag is rejected with a conflict error", correct: false,
      explanation: "Pushes to an existing tag succeed and silently retarget it (unless the image was explicitly locked)." },
    { text: "Immutable by default, mutable if you enable overwrite mode on the repository", correct: false,
      explanation: "The default is the reverse — mutable — and 'overwrite mode' is not a real setting." },
    { text: "Mutable only for the `latest` tag; all other tags are frozen at push time", correct: false,
      explanation: "All tags behave identically; `latest` has no special mutability rules." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What are layers in a container image?",
  code: null,
  options: [
    { text: "Filesystem change sets, one per Dockerfile instruction, identified by a hash of their content", correct: true,
      explanation: "Layers are content-addressable filesystem deltas produced by Dockerfile instructions." },
    { text: "The successive tag versions an image has carried over its lifetime", correct: false,
      explanation: "Tag history is unrelated — layers are about filesystem content, not versioning." },
    { text: "Isolation boundaries the kernel enforces between containers at runtime", correct: false,
      explanation: "Runtime isolation uses namespaces/cgroups; image layers are a build-time storage concept." },
    { text: "Compressed snapshots of the container's memory taken at each build stage", correct: false,
      explanation: "Layers capture filesystem state, never memory." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "How does ACR optimize storage for image layers?",
  code: null,
  options: [
    { text: "It deduplicates shared layers — a base layer used by multiple images is stored only once", correct: true,
      explanation: "Content-addressable layers let ACR store one copy of e.g. `python:3.11` shared by many images." },
    { text: "It recompresses all layers with zstd and drops the original gzip copies", correct: false,
      explanation: "Invented — ACR does not transparently recompress your layers." },
    { text: "It moves layers unused for 30 days to an archive tier with slower pulls", correct: false,
      explanation: "There is no automatic archive tiering of layers in ACR." },
    { text: "It merges all layers of an image into a single squashed layer at push time", correct: false,
      explanation: "Squashing would destroy layer sharing — the opposite of how registries optimize storage." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is a manifest in ACR?",
  code: null,
  options: [
    { text: "A descriptor listing an artifact's layers and configuration, identified by an immutable SHA-256 digest", correct: true,
      explanation: "The manifest is the artifact's identity card — its digest (`sha256:…`) never changes." },
    { text: "The Kubernetes YAML file that deploys the image to a cluster", correct: false,
      explanation: "Deployment manifests are a Kubernetes concept; ACR manifests describe image structure." },
    { text: "A changelog of every push and pull operation on a repository", correct: false,
      explanation: "That would be an audit log — manifests describe content, not activity." },
    { text: "The signed SBOM (software bill of materials) attached to an image", correct: false,
      explanation: "An SBOM can be stored as a related artifact, but it is not the manifest." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "Are manifests mutable or immutable?",
  code: null,
  options: [
    { text: "Immutable — once an image is pushed, its digest never changes", correct: true,
      explanation: "Any change to the image produces a different manifest and therefore a different digest." },
    { text: "Mutable — the digest is recomputed whenever a tag is added or removed", correct: false,
      explanation: "Tricky: tags live outside the manifest, so tagging operations never alter the digest." },
    { text: "Mutable — administrators can edit a manifest in place to patch metadata", correct: false,
      explanation: "No in-place edits exist; you push a new image with a new digest instead." },
    { text: "Immutable only when the image is locked with `--write-enabled false`", correct: false,
      explanation: "Locking protects against deletion/overwrite of the reference — digests are cryptographically immutable regardless." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "Why is pulling by digest preferred in production?",
  code: null,
  options: [
    { text: "It guarantees you get the exact image you expect, even if someone pushes a new image with the same tag", correct: true,
      explanation: "Digests are immutable, so every node deploys byte-identical content — full consistency." },
    { text: "Digest pulls skip authentication, reducing latency on every node", correct: false,
      explanation: "Authentication is always enforced — digests change addressing, not security." },
    { text: "Digest-referenced images are cached longer by the container runtime", correct: false,
      explanation: "Runtime cache policies don't depend on how the image was referenced." },
    { text: "Digests are shorter than tags, keeping deployment manifests readable", correct: false,
      explanation: "The opposite — a sha256 digest is far longer than a typical tag." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is the correct format for addressing an artifact by tag?",
  code: null,
  options: [
    { text: "myregistry.azurecr.io/inference-api:v1.2.0", correct: true,
      explanation: "Pattern: `registry/repository:tag`." },
    { text: "myregistry.azurecr.io/inference-api@v1.2.0", correct: false,
      explanation: "`@` introduces a digest reference, not a tag — tags use `:`." },
    { text: "myregistry.azurecr.io:inference-api/v1.2.0", correct: false,
      explanation: "A colon right after the host denotes a port; repository and tag are inverted here." },
    { text: "inference-api.myregistry.azurecr.io:v1.2.0", correct: false,
      explanation: "The repository is a path segment, never a subdomain of the registry." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "What is the correct format for addressing an artifact by digest?",
  code: null,
  options: [
    { text: "myregistry.azurecr.io/inference-api@sha256:0a2e0185…", correct: true,
      explanation: "Pattern: `registry/repository@sha256:hash`." },
    { text: "myregistry.azurecr.io/inference-api:sha256-0a2e0185…", correct: false,
      explanation: "Using `:` would make it a tag named 'sha256-…' — digests require the `@` separator." },
    { text: "myregistry.azurecr.io/inference-api/sha256/0a2e0185…", correct: false,
      explanation: "Slashes would be parsed as repository namespaces, not as a digest." },
    { text: "myregistry.azurecr.io/inference-api#sha256:0a2e0185…", correct: false,
      explanation: "`#` is not valid in image references." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "single",
  question: "When should you use tag-based addressing vs. digest-based addressing?",
  code: null,
  options: [
    { text: "Tags during development for automatic updates; digests in production for guaranteed reproducibility", correct: true,
      explanation: "Mutable tags are convenient in dev; immutable digests give production-grade consistency." },
    { text: "Digests during development for fast iteration; tags in production for readability", correct: false,
      explanation: "Exactly inverted — readability never outweighs reproducibility in production." },
    { text: "Tags for Linux images and digests for Windows images", correct: false,
      explanation: "The OS of the image is irrelevant to the addressing strategy." },
    { text: "Always digests — tags exist only for backward compatibility", correct: false,
      explanation: "Tags remain the recommended mechanism for dev workflows and moving-pointer scenarios like base images." }
  ]
},
{
  group: "acr", module: "ACR · Unit 2", source: "flashcard", type: "multi",
  question: "Which of the following are recommended practices for organizing an ACR registry?",
  code: null,
  options: [
    { text: "Use slash-based namespaces to organize repositories by team or environment", correct: true,
      explanation: "Namespaces like `production/…` and `staging/…` enable logical grouping and scoped permissions." },
    { text: "Enable geo-replication to reduce pull latency in deployment regions", correct: true,
      explanation: "Replicating images close to where they are deployed cuts latency and egress." },
    { text: "Monitor storage and implement retention policies for untagged manifests", correct: true,
      explanation: "Retention policies keep storage costs under control by removing orphaned images." },
    { text: "Create a separate registry per container image to isolate failures", correct: false,
      explanation: "That would explode cost and management overhead — repositories are the isolation unit within a registry." },
    { text: "Keep all images in the root namespace so pull URLs stay short", correct: false,
      explanation: "Flat naming sacrifices organization and access control for a trivial cosmetic gain." }
  ]
},

/* ================= ACR · Unit 3 — Build and run images with ACR Tasks ================= */
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "What is ACR Tasks?",
  code: null,
  options: [
    { text: "A suite of features that offloads container image builds to Azure — you send source code and the cloud builds and pushes", correct: true,
      explanation: "ACR Tasks executes builds in a managed cloud environment, no local Docker needed." },
    { text: "A cron-based job scheduler for running maintenance containers inside AKS", correct: false,
      explanation: "ACR Tasks runs in the registry service, not inside your AKS clusters." },
    { text: "An agent you install on build machines to accelerate docker build with remote caching", correct: false,
      explanation: "No agent is involved — the build happens entirely in Azure, not on your machines." },
    { text: "A GitHub Actions extension pack for publishing images to ACR", correct: false,
      explanation: "ACR Tasks is a native registry capability; it integrates with GitHub but isn't an Actions pack." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "multi",
  question: "Which of the following are key benefits of ACR Tasks?",
  code: null,
  options: [
    { text: "Consistent builds in a controlled cloud environment — no more \"works on my machine\"", correct: true,
      explanation: "Centralized cloud builds eliminate workstation drift." },
    { text: "Building images without Docker installed locally", correct: true,
      explanation: "Source is uploaded and built in Azure, so no local Docker daemon is required." },
    { text: "Multi-platform builds (Linux, Windows, ARM64) without separate build environments", correct: true,
      explanation: "ACR Tasks can target multiple OS/architectures from the same workflow." },
    { text: "Automatic canary rollout of newly built images to your clusters", correct: false,
      explanation: "Deployment orchestration is out of scope — ACR Tasks stops at build and push." },
    { text: "Built-in image signing with managed certificates on every build", correct: false,
      explanation: "Signing/content trust is a separate registry feature, not something ACR Tasks does automatically." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "multi",
  question: "What are the three main scenarios supported by ACR Tasks?",
  code: null,
  options: [
    { text: "Quick tasks — on-demand builds", correct: true, explanation: "`az acr build` gives you an immediate cloud build." },
    { text: "Automatically triggered tasks — continuous integration", correct: true, explanation: "Builds fire on code commits, base image updates, or schedules." },
    { text: "Multi-step tasks — complex workflows", correct: true, explanation: "YAML-defined sequences of build/run/push steps." },
    { text: "Watch tasks — continuous monitoring of running containers", correct: false, explanation: "Invented — monitoring running containers is done by Azure Monitor, not ACR Tasks." },
    { text: "Self-hosted runner tasks — builds on your own agents", correct: false, explanation: "ACR Tasks is fully managed; there is no self-hosted runner mode." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "What does a quick task do in ACR Tasks?",
  code: null,
  options: [
    { text: "Builds a single image and pushes it to the registry on demand — like `docker build` + `docker push`, but in Azure", correct: true,
      explanation: "Quick tasks mirror the local build-push workflow, executed entirely in the cloud." },
    { text: "Runs a lightweight vulnerability scan on an image already in the registry", correct: false,
      explanation: "Scanning is handled by Microsoft Defender for Cloud, not quick tasks." },
    { text: "Promotes an image between namespaces without rebuilding it", correct: false,
      explanation: "Retagging/promotion uses `az acr import` — quick tasks always build from source." },
    { text: "Validates a Dockerfile's syntax without producing an image", correct: false,
      explanation: "Quick tasks perform the full build and push; there is no dry-run-only mode." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "Which CLI command runs a quick task that builds and pushes an image from the current directory?",
  code: null,
  options: [
    { text: "az acr build --registry myregistry --image inference-api:v1.0.0 .", correct: true,
      explanation: "`az acr build` uploads the context (`.`) and builds/pushes in Azure." },
    { text: "az acr task quick --registry myregistry --image inference-api:v1.0.0 .", correct: false,
      explanation: "There is no `az acr task quick` subcommand — quick tasks use `az acr build`." },
    { text: "az acr run --registry myregistry --build inference-api:v1.0.0 .", correct: false,
      explanation: "`az acr run` executes commands/containers; it has no `--build` flag." },
    { text: "docker build --push --registry myregistry -t inference-api:v1.0.0 .", correct: false,
      explanation: "That's a local Docker build — the whole point of quick tasks is offloading to Azure via the az CLI." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "multi",
  question: "Which context locations does ACR Tasks accept for a build?",
  code: null,
  options: [
    { text: "A local directory, compressed and uploaded", correct: true, explanation: "Local files are tarballed and sent to Azure for the build." },
    { text: "A public or private GitHub / Azure DevOps repository URL", correct: true, explanation: "Git contexts enable CI builds straight from source control." },
    { text: "A remote tarball accessible via URL", correct: true, explanation: "A compressed archive URL is a valid build context." },
    { text: "An Azure Blob Storage container referenced by SAS token", correct: false, explanation: "Tricky — a blob could host a tarball URL, but a blob *container* as such is not a supported context type." },
    { text: "An existing image reference to use as an implicit context", correct: false, explanation: "Images are build outputs, not build contexts — contexts are source files." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "multi",
  question: "When are quick tasks the right choice?",
  code: null,
  options: [
    { text: "Validating Dockerfile changes before committing", correct: true, explanation: "Iterate in the cloud without polluting source history." },
    { text: "Building when Docker isn't installed locally", correct: true, explanation: "The build runs in Azure, so no local daemon is needed." },
    { text: "One-off builds and testing new base images or dependency updates", correct: true, explanation: "On-demand experimentation is exactly the quick-task scenario." },
    { text: "Rebuilding automatically every time a base image is patched", correct: false, explanation: "That requires an automatically triggered task with a base image trigger, not a quick task." },
    { text: "Orchestrating build → test → push pipelines with conditional steps", correct: false, explanation: "Sequential/conditional workflows are the domain of multi-step tasks." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "multi",
  question: "What are the three types of automatic triggers in ACR Tasks?",
  code: null,
  options: [
    { text: "Source code triggers", correct: true, explanation: "Commits or PRs in GitHub/Azure DevOps fire a build via webhook." },
    { text: "Base image triggers", correct: true, explanation: "Updates to the `FROM` image queue a rebuild of dependent images." },
    { text: "Scheduled triggers", correct: true, explanation: "Cron expressions run tasks on a timetable." },
    { text: "Registry event triggers", correct: false, explanation: "Push/delete registry events feed webhooks and Event Grid — they are not an ACR Tasks trigger type." },
    { text: "Manifest digest triggers", correct: false, explanation: "Invented — digests are immutable identifiers, not trigger sources." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "How does a source code trigger detect changes in your repository?",
  code: null,
  options: [
    { text: "ACR creates a webhook in the GitHub or Azure DevOps repository that fires on commits and pull requests", correct: true,
      explanation: "The webhook notifies ACR, which queues the task run." },
    { text: "ACR polls the repository every 30 seconds for new commits", correct: false,
      explanation: "Tricky — 30-second polling is how KEDA scalers work in Container Apps, not ACR Tasks; source triggers are webhook-push, not poll." },
    { text: "A GitHub Action added to your workflow file calls `az acr build` on push", correct: false,
      explanation: "You could do that manually, but the native trigger works via webhook without touching your workflows." },
    { text: "The task clones the repo hourly and diffs it against the last build", correct: false,
      explanation: "No scheduled diffing occurs — notification is event-driven." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "What does `{{.Run.ID}}` do in an ACR task definition?",
  code: null,
  options: [
    { text: "Creates a unique tag for each build from the task run identifier", correct: true,
      explanation: "Every triggered build produces a distinctly tagged image, e.g. `myapp:ca1`. " },
    { text: "Injects the Git commit SHA that triggered the build", correct: false,
      explanation: "Plausible but wrong — the run ID is ACR's own identifier, not the commit SHA." },
    { text: "References the managed identity under which the task runs", correct: false,
      explanation: "Identity is configured on the task resource, not through template variables." },
    { text: "Expands to the registry's globally unique resource ID", correct: false,
      explanation: "`{{.Run.ID}}` identifies the *run*, not the registry." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "How should Git personal access tokens (PATs) be stored for ACR Tasks?",
  code: null,
  options: [
    { text: "Securely in Azure Key Vault — never hardcoded in scripts or committed to repositories", correct: true,
      explanation: "Key Vault is the recommended secret store for task credentials." },
    { text: "As a base64-encoded value inside the task YAML file", correct: false,
      explanation: "Base64 is encoding, not encryption — committing it to a repo leaks the token." },
    { text: "In an ACR-managed secret store enabled per repository", correct: false,
      explanation: "Invented — ACR has no per-repository secret store; Key Vault fills that role." },
    { text: "In the registry's admin credentials so tasks reuse them transparently", correct: false,
      explanation: "Admin credentials authenticate to the registry itself and cannot hold third-party tokens." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "What is a base image trigger in ACR Tasks?",
  code: null,
  options: [
    { text: "An automatic rebuild of application images when the base image referenced in their Dockerfile `FROM` statement is updated", correct: true,
      explanation: "ACR tracks the dependency graph and queues rebuilds when a base image gets patched." },
    { text: "A rule that blocks builds whose base image has known CVEs", correct: false,
      explanation: "Vulnerability gating is a Defender/policy concern, not a task trigger." },
    { text: "A trigger that fires when the base image is pulled more than a threshold number of times", correct: false,
      explanation: "Pull counts never trigger tasks." },
    { text: "A nightly job that re-pins your Dockerfile `FROM` lines to the newest digest", correct: false,
      explanation: "ACR never rewrites your Dockerfiles — it rebuilds using the updated base." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "For automatic base image trigger detection with private images, where must the base image reside?",
  code: null,
  options: [
    { text: "In the same ACR registry as the application image", correct: true,
      explanation: "Keeping base and application images in the same registry enables reliable update detection." },
    { text: "In any registry within the same Azure subscription", correct: false,
      explanation: "Tricky — subscription boundaries are irrelevant; it's the registry that matters." },
    { text: "In Docker Hub, since ACR only monitors public upstream images", correct: false,
      explanation: "Public Docker Hub bases can be monitored too, but the private-image requirement is same-registry." },
    { text: "In a Premium-tier registry with geo-replication enabled", correct: false,
      explanation: "Neither Premium nor geo-replication is required for base image triggers." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "What is a scheduled trigger in ACR Tasks typically used for?",
  code: null,
  options: [
    { text: "Running tasks on a cron schedule — nightly builds, periodic security scans, cleanup of untagged images", correct: true,
      explanation: "Scheduled triggers use cron expressions for recurring maintenance and builds." },
    { text: "Delaying a triggered build until a maintenance window opens", correct: false,
      explanation: "There is no deferral queue — scheduled triggers start tasks, they don't gate other triggers." },
    { text: "Rotating registry access tokens at fixed intervals", correct: false,
      explanation: "Token rotation is an identity concern, not something tasks schedule." },
    { text: "Auto-scaling the build agent pool ahead of busy hours", correct: false,
      explanation: "ACR Tasks agents are managed by Azure; you never scale them." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "Which cron expression runs a task daily at midnight UTC?",
  code: null,
  options: [
    { text: "0 0 * * *", correct: true, explanation: "Minute 0, hour 0, every day, every month, every weekday = daily at 00:00 UTC." },
    { text: "0 0 0 * *", correct: false, explanation: "The third field is day-of-month; `0` is invalid there (days start at 1)." },
    { text: "* * 0 0 *", correct: false, explanation: "This misplaces hour/day fields and would be invalid (`0` month)." },
    { text: "0 24 * * *", correct: false, explanation: "Hours run 0-23; `24` is out of range." },
    { text: "0 0 * * 0", correct: false, explanation: "Tricky — the final `0` restricts to Sundays, making it weekly, not daily." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "What are multi-step tasks in ACR Tasks?",
  code: null,
  options: [
    { text: "YAML-defined tasks executing sequential workflows where each step can build images, run containers, or execute commands", correct: true,
      explanation: "Multi-step tasks chain build/run/push steps with dependencies between them." },
    { text: "Tasks split across multiple registries to parallelize large builds", correct: false,
      explanation: "Steps run within one task on one registry — cross-registry splitting is invented." },
    { text: "A wizard in the Azure portal that generates Dockerfiles stage by stage", correct: false,
      explanation: "Multi-step refers to task execution steps, not Dockerfile authoring." },
    { text: "Docker multi-stage builds executed with remote BuildKit cache", correct: false,
      explanation: "Tricky — multi-*stage* builds are a Dockerfile feature; multi-*step* tasks are an ACR workflow feature." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "multi",
  question: "Which capabilities do multi-step tasks support?",
  code: null,
  options: [
    { text: "Build-and-test workflows that validate before pushing", correct: true, explanation: "You can run tests in a container step and only push on success." },
    { text: "Parallel execution of independent steps", correct: true, explanation: "Steps without dependencies between them can run concurrently." },
    { text: "Conditional logic based on previous step results", correct: true, explanation: "`when` conditions let steps react to earlier outcomes." },
    { text: "Automatic pull request creation with the updated image tag", correct: false, explanation: "GitOps PR automation needs external tooling (e.g., Flux/Actions) — not an ACR Tasks step type." },
    { text: "Cross-region failover of the build if a step hangs", correct: false, explanation: "Invented — there is no multi-region failover semantics for task steps." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "Which CLI command creates a multi-step task from a YAML definition?",
  code: null,
  options: [
    { text: "az acr task create --registry myregistry --name build-test-push --context <git-url> --file acr-task.yaml --git-access-token $PAT", correct: true,
      explanation: "`az acr task create` with `--file` registers the YAML-defined multi-step workflow." },
    { text: "az acr build --registry myregistry --steps acr-task.yaml", correct: false,
      explanation: "`az acr build` is for quick single-image builds and has no `--steps` parameter." },
    { text: "az acr task add --registry myregistry --pipeline acr-task.yaml", correct: false,
      explanation: "`az acr task add` doesn't exist; the verb is `create`, the flag is `--file`." },
    { text: "az acr workflow create --definition acr-task.yaml", correct: false,
      explanation: "There is no `az acr workflow` command group." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "single",
  question: "How do you run a container image for testing with ACR Tasks, without any source files?",
  code: null,
  options: [
    { text: "az acr run --registry myregistry --cmd 'inference-api:v1.0.0 python --version' /dev/null", correct: true,
      explanation: "`/dev/null` as context means no source upload — you're just running an existing image." },
    { text: "az acr exec --registry myregistry --image inference-api:v1.0.0 -- python --version", correct: false,
      explanation: "`az acr exec` doesn't exist — running images in the task environment goes through `az acr run --cmd`." },
    { text: "az acr build --registry myregistry --test-only inference-api:v1.0.0", correct: false,
      explanation: "`az acr build` builds from source; it has no `--test-only` mode." },
    { text: "az acr task run --registry myregistry --image inference-api:v1.0.0", correct: false,
      explanation: "`az acr task run` executes a *registered* task by name — it doesn't ad-hoc run an image." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "multi",
  question: "What are typical use cases for `az acr run`?",
  code: null,
  options: [
    { text: "Verifying an image starts correctly", correct: true, explanation: "A smoke-start in the task environment validates the entrypoint." },
    { text: "Checking that required tools and frameworks are present in the image", correct: true, explanation: "e.g. running `python --version` inside the image." },
    { text: "Running smoke tests or health check commands against the container", correct: true, explanation: "Lightweight validation before promoting an image." },
    { text: "Serving production traffic while the main cluster is being upgraded", correct: false, explanation: "Task containers are ephemeral build/test sandboxes, never a serving platform." },
    { text: "Profiling GPU inference performance under load", correct: false, explanation: "The task environment provides no GPUs and isn't meant for performance benchmarking." }
  ]
},
{
  group: "acr", module: "ACR · Unit 3", source: "flashcard", type: "multi",
  question: "Which of the following are ACR Tasks best practices?",
  code: null,
  options: [
    { text: "Incorporate run variables like `{{.Run.ID}}` or `{{.Run.Date}}` in tags for traceable builds", correct: true,
      explanation: "Run variables guarantee unique, auditable tags per build." },
    { text: "Store Git PATs in Azure Key Vault", correct: true,
      explanation: "Never hardcode tokens in scripts or YAML." },
    { text: "Use `.dockerignore` to shrink the build context and speed up uploads", correct: true,
      explanation: "Smaller contexts upload faster and build quicker." },
    { text: "Place frequently changing Dockerfile instructions at the top of the file", correct: false,
      explanation: "Tricky inversion — frequently changing instructions go *late* in the Dockerfile to maximize layer-cache hits." },
    { text: "Disable layer caching so every build is fully reproducible", correct: false,
      explanation: "Caching doesn't hurt reproducibility (content-addressed layers); disabling it just wastes time." }
  ]
},

/* ================= ACR · Unit 4 — Tag and version images ================= */
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "What is a stable tag?",
  code: null,
  options: [
    { text: "A tag like `v1` or `latest` that is reused across pushes — it moves to the new image and the previous image loses the reference", correct: true,
      explanation: "Stable tags are moving pointers: convenient for consumers, unpredictable for reproducibility." },
    { text: "A tag that ACR freezes after 30 days without a push", correct: false,
      explanation: "Invented — tags never freeze automatically." },
    { text: "A tag pointing to an image that passed all its health probes", correct: false,
      explanation: "Health probes are a runtime concept (Container Apps/AKS), unrelated to tagging." },
    { text: "A tag protected against overwrite by default", correct: false,
      explanation: "The opposite — stable tags are defined by being overwritten repeatedly." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "multi",
  question: "What are the ideal use cases for stable tags?",
  code: null,
  options: [
    { text: "Base images receiving security updates, so downstream builds auto-pick up changes", correct: true,
      explanation: "A moving `python:3.11` tag lets dependent images rebuild against the patched base." },
    { text: "Development environments that always want the newest build without config changes", correct: true,
      explanation: "Devs pull the same tag and transparently get the latest version." },
    { text: "Continuous delivery flows where consumers should always get the most current version", correct: true,
      explanation: "Stable tags act as a 'current version' pointer." },
    { text: "Production deployments that must be identical across all nodes", correct: false,
      explanation: "Tricky — production is exactly where stable tags are dangerous; use unique tags or digests." },
    { text: "Compliance audits that must prove which image ran during an incident", correct: false,
      explanation: "Auditability requires unique, never-reused references, not moving pointers." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "What is the main tradeoff of stable tags?",
  code: null,
  options: [
    { text: "Lack of predictability — different nodes may pull the same tag at different times and receive different images", correct: true,
      explanation: "The tag silently retargets on each push, causing inconsistent behavior across nodes." },
    { text: "Increased storage cost, since every push under the tag keeps a named copy", correct: false,
      explanation: "Old images become *untagged* (cheap to purge) — cost isn't the core issue, consistency is." },
    { text: "Slower pulls, because stable tags bypass the layer cache", correct: false,
      explanation: "Tag type has no effect on pull performance or caching." },
    { text: "They cannot be used in Kubernetes manifests", correct: false,
      explanation: "Kubernetes accepts any tag — that's precisely why the risk exists." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "What is a unique tag?",
  code: null,
  options: [
    { text: "A tag such as `v1.2.0-build456` that is never reused — each push gets a new tag, preserving all previous versions", correct: true,
      explanation: "Unique tags create an immutable naming history of every build." },
    { text: "A tag that can only exist once across all repositories of the registry", correct: false,
      explanation: "Tag uniqueness is per-repository practice, not a registry-wide constraint." },
    { text: "The SHA-256 digest that ACR assigns to a manifest at push", correct: false,
      explanation: "Tricky — digests are unique but they're not tags; unique *tags* are human-assigned." },
    { text: "A one-time pull token generated for anonymous access", correct: false,
      explanation: "Pull tokens are an authentication mechanism, unrelated to tagging." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "multi",
  question: "Which scenarios call for unique tags?",
  code: null,
  options: [
    { text: "Production deployments where all nodes must pull the exact same image", correct: true,
      explanation: "A never-reused tag guarantees fleet-wide consistency." },
    { text: "Audit trails tracing exactly which image was deployed", correct: true,
      explanation: "Each deployment maps to one immutable, named build." },
    { text: "Rollback to any previous version and compliance evidence during incidents", correct: true,
      explanation: "Since versions are preserved under their own tags, any of them can be redeployed and proven." },
    { text: "Base images whose security patches should flow to downstream builds automatically", correct: false,
      explanation: "That's the stable-tag scenario — a moving pointer is desired there." },
    { text: "Local dev loops where you rebuild dozens of times per hour", correct: false,
      explanation: "Unique-tagging every dev iteration adds friction with no benefit — stable tags fit dev." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "What is the main tradeoff of unique tags?",
  code: null,
  options: [
    { text: "Deployment configurations must be updated with each new release", correct: true,
      explanation: "Every release means editing the image reference — considered a *benefit* in production where changes should be intentional." },
    { text: "They break image layer deduplication in the registry", correct: false,
      explanation: "Layers are shared by content hash regardless of how images are tagged." },
    { text: "ACR limits each repository to 1,000 tags, forcing aggressive cleanup", correct: false,
      explanation: "Invented limit — no such hard cap drives the tradeoff." },
    { text: "Rollbacks become impossible once a newer tag exists", correct: false,
      explanation: "Inverted — unique tags are what make rollbacks reliable." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "In semantic versioning (`MAJOR.MINOR.PATCH`), what does each part indicate?",
  code: null,
  options: [
    { text: "MAJOR: breaking changes · MINOR: new backward-compatible features · PATCH: bug fixes with no API change", correct: true,
      explanation: "That's the semver contract, applied to container image versioning." },
    { text: "MAJOR: new features · MINOR: bug fixes · PATCH: security updates only", correct: false,
      explanation: "Shifted by one level — features are MINOR, and PATCH covers all fixes, not just security." },
    { text: "MAJOR: product generation · MINOR: build number · PATCH: git commit count", correct: false,
      explanation: "Build metadata doesn't define semver levels — compatibility semantics do." },
    { text: "MAJOR: API version · MINOR: image size class · PATCH: base image revision", correct: false,
      explanation: "Invented semantics — semver describes change impact, not image characteristics." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "How do multi-level tags (`1`, `1.1`, `1.1.0`) combine semantic versioning with stable tags?",
  code: "inference-api:1        # latest 1.x.x (stable)\ninference-api:1.1      # latest 1.1.x (stable)\ninference-api:1.1.0    # exact patch version (unique)",
  options: [
    { text: "Consumers referencing `1` automatically get every 1.x.x update, while those pinning `1.1.0` get only that exact version", correct: true,
      explanation: "Coarser tags are moving stable pointers; the full three-part version is unique and frozen." },
    { text: "ACR resolves `1` to the highest existing semver at pull time using tag ordering", correct: false,
      explanation: "Tricky — no resolution logic exists; `1` is just a tag your pipeline must re-point on each release." },
    { text: "The three tags point to three different images built from the same commit", correct: false,
      explanation: "All levels typically point to the *same* image; they differ in how they move over time." },
    { text: "Only the `1.1.0` tag is pullable; `1` and `1.1` are virtual aliases stored in metadata", correct: false,
      explanation: "All three are ordinary, fully pullable tags." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "multi",
  question: "Which of the following are recognized patterns for generating unique tags?",
  code: null,
  options: [
    { text: "Build ID tags, e.g. `inference-api:build-4567`", correct: true,
      explanation: "Links the image to the CI/CD pipeline run that produced it." },
    { text: "Git commit SHA tags, e.g. `inference-api:abc123f`", correct: true,
      explanation: "Direct traceability from image to the exact source state." },
    { text: "Timestamp tags, e.g. `inference-api:20260102-143022`", correct: true,
      explanation: "Timestamps give visual context about image age and build sequence." },
    { text: "Digest-as-tag, copying the sha256 hash into the tag name", correct: false,
      explanation: "Redundant and error-prone — reference the digest directly with `@sha256:` instead of duplicating it as a tag." },
    { text: "Random UUID tags regenerated on every pull", correct: false,
      explanation: "Tags are set at push time; per-pull tags don't exist." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "How does ACR Tasks auto-generate a unique identifier in an image tag at build time?",
  code: null,
  options: [
    { text: "az acr build --registry myregistry --image inference-api:v1.2.0-{{.Run.ID}} .", correct: true,
      explanation: "The `{{.Run.ID}}` variable expands to the task run identifier, unique per build." },
    { text: "az acr build --registry myregistry --image inference-api:v1.2.0-$RANDOM .", correct: false,
      explanation: "Shell `$RANDOM` isn't traceable to anything — run variables link the tag to the actual build run." },
    { text: "az acr build --registry myregistry --image inference-api:v1.2.0 --auto-tag unique .", correct: false,
      explanation: "`--auto-tag` doesn't exist — uniqueness comes from template variables in the tag." },
    { text: "az acr build --registry myregistry --image inference-api:{{.Build.Digest}} .", correct: false,
      explanation: "`{{.Build.Digest}}` isn't a valid run variable; the digest isn't known until after the build completes." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "What is the default behavior of the `latest` tag in Docker?",
  code: null,
  options: [
    { text: "When pushing or pulling without specifying a tag, Docker uses `latest` by default", correct: true,
      explanation: "`docker pull myimage` is implicitly `docker pull myimage:latest`." },
    { text: "Docker automatically re-points `latest` to the newest push of any tag in the repository", correct: false,
      explanation: "Tricky — `latest` only moves when *you* push it; pushing `v1.2.0` doesn't update `latest`." },
    { text: "`latest` always resolves to the most recently built image by creation timestamp", correct: false,
      explanation: "Same trap — `latest` is an ordinary tag with a misleading name, not a computed pointer." },
    { text: "Pulls of `latest` bypass the local cache to guarantee freshness", correct: false,
      explanation: "Cache behavior is governed by pull policy (e.g., Kubernetes `imagePullPolicy`), not by the tag name." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "multi",
  question: "Why should `latest` be avoided in production deployments?",
  code: null,
  options: [
    { text: "Different nodes may pull `latest` at different times and get different images", correct: true,
      explanation: "A push mid-rollout splits your fleet across two versions." },
    { text: "Deployments change unexpectedly when a new image is pushed", correct: true,
      explanation: "The moving pointer turns unrelated pushes into implicit production changes." },
    { text: "It is difficult to know which version is actually running when troubleshooting", correct: true,
      explanation: "`latest` tells you nothing about the deployed build during an incident." },
    { text: "Images tagged `latest` are excluded from geo-replication", correct: false,
      explanation: "Replication treats all tags equally — invented restriction." },
    { text: "The `latest` tag cannot be locked with `--write-enabled false`", correct: false,
      explanation: "Tricky — any tag including `latest` can be locked; that's not the reason to avoid it." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "What is the recommended approach instead of using `latest` in production Kubernetes manifests?",
  code: null,
  options: [
    { text: "Specify explicit version tags, e.g. `image: myregistry.azurecr.io/inference-api:v1.2.0`", correct: true,
      explanation: "Explicit tags (or digests) make deployments deterministic and auditable." },
    { text: "Set `imagePullPolicy: Never` so nodes reuse their cached copy of `latest`", correct: false,
      explanation: "That trades one inconsistency for another — nodes would run whatever they cached, and new nodes couldn't pull at all." },
    { text: "Use `latest` but restrict pushes to it with an RBAC deny assignment", correct: false,
      explanation: "Creative but wrong — even a rarely-moving `latest` gives you no version visibility in manifests." },
    { text: "Let AKS resolve `latest` to a digest at admission with a mutating webhook", correct: false,
      explanation: "Tricky — such webhooks exist as third-party add-ons, but the recommended baseline is simply explicit tags." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "How do you lock an image in ACR to prevent deletion or modification?",
  code: null,
  options: [
    { text: "az acr repository update --name myregistry --image inference-api:v1.2.0 --write-enabled false", correct: true,
      explanation: "`--write-enabled false` prevents deletion and overwriting, even by administrators." },
    { text: "az acr repository update --name myregistry --image inference-api:v1.2.0 --delete-enabled false", correct: false,
      explanation: "Very tricky — `--delete-enabled false` is a real flag but blocks only deletion; the image could still be overwritten. Locking uses `--write-enabled false`." },
    { text: "az acr repository lock --name myregistry --image inference-api:v1.2.0", correct: false,
      explanation: "There is no `lock` subcommand — locking is a property update." },
    { text: "az lock create --resource myregistry --lock-type CanNotDelete", correct: false,
      explanation: "ARM resource locks protect the *registry resource*, not individual images inside it." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "multi",
  question: "What are the characteristics of a locked image in ACR?",
  code: null,
  options: [
    { text: "It cannot be deleted, even by administrators", correct: true, explanation: "Deletion attempts fail while the lock is in place." },
    { text: "It cannot be overwritten — pushing the same tag fails", correct: true, explanation: "The tag reference is frozen against re-pushes." },
    { text: "It survives retention policies and is not auto-cleaned", correct: true, explanation: "Locked images are exempt from automated cleanup." },
    { text: "It can no longer be pulled without an admin-consented token", correct: false, explanation: "Locking restricts writes only — pulls continue to work normally." },
    { text: "It is automatically geo-replicated to all registry replicas", correct: false, explanation: "Replication is a registry-level Premium feature, unrelated to locking." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "How do you unlock a previously locked image in ACR?",
  code: null,
  options: [
    { text: "az acr repository update --name myregistry --image inference-api:v1.2.0 --write-enabled true", correct: true,
      explanation: "Setting `--write-enabled true` restores normal write/delete behavior." },
    { text: "az acr repository unlock --name myregistry --image inference-api:v1.2.0", correct: false,
      explanation: "No `unlock` subcommand exists — you flip the same `--write-enabled` property back." },
    { text: "az acr repository update --name myregistry --image inference-api:v1.2.0 --locked false", correct: false,
      explanation: "`--locked` is not a valid parameter of this command." },
    { text: "Delete and re-push the image with a new tag", correct: false,
      explanation: "Impossible — the lock prevents deletion in the first place." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "Why do untagged (orphan) images accumulate in ACR?",
  code: null,
  options: [
    { text: "When a new image is pushed with an existing stable tag, the previous image becomes untagged but remains in storage", correct: true,
      explanation: "Every overwrite of a stable tag orphans the previous manifest, silently consuming storage." },
    { text: "Failed multi-step task builds leave partial images without tags", correct: false,
      explanation: "Failed builds don't push manifests — orphans come from tag overwrites." },
    { text: "Geo-replicated copies lose their tags when a replica region is removed", correct: false,
      explanation: "Replica removal deletes replicated data; it doesn't orphan manifests." },
    { text: "Pulling by digest strips the tag from the pulled manifest", correct: false,
      explanation: "Pulls are read-only — they never modify tags." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "How do you purge untagged images older than 30 days in ACR?",
  code: null,
  options: [
    { text: "az acr run --registry myregistry --cmd \"acr purge --filter 'inference-api:.*' --untagged --ago 30d\" /dev/null", correct: true,
      explanation: "`acr purge` is a container command executed via `az acr run` (context `/dev/null`)." },
    { text: "az acr purge --registry myregistry --untagged --ago 30d", correct: false,
      explanation: "Tricky — `acr purge` is not a direct az subcommand; it must run inside a task via `az acr run`." },
    { text: "az acr repository clean --name myregistry --older-than 30d --untagged", correct: false,
      explanation: "`az acr repository clean` doesn't exist." },
    { text: "az acr config retention update --registry myregistry --days 30 --type UntaggedManifests", correct: false,
      explanation: "Very tricky — this is a real command, but it configures the Premium *retention policy*, not an on-demand purge." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "How do you schedule an ACR task that cleans up untagged images weekly?",
  code: null,
  options: [
    { text: "az acr task create --registry myregistry --name cleanup-untagged --cmd \"acr purge --filter '.*:.*' --untagged --ago 7d\" --schedule \"0 0 * * 0\" --context /dev/null", correct: true,
      explanation: "A scheduled task with cron `0 0 * * 0` runs the purge every Sunday at midnight." },
    { text: "Same command but with --schedule \"0 0 * * *\"", correct: false,
      explanation: "Tricky — `0 0 * * *` runs *daily*; weekly needs the day-of-week field set (e.g. `0` for Sunday)." },
    { text: "az acr task create --name cleanup-untagged --trigger purge-weekly --registry myregistry", correct: false,
      explanation: "`--trigger` with named presets doesn't exist; scheduling uses `--schedule` with a cron expression." },
    { text: "az acr schedule create --registry myregistry --cmd \"acr purge --untagged --ago 7d\" --weekly", correct: false,
      explanation: "There is no `az acr schedule` command group." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "single",
  question: "What is the alternative to scheduled purge tasks for managing untagged manifests, and what does it require?",
  code: null,
  options: [
    { text: "Retention policies — automatic registry-wide cleanup of untagged manifests, available only in the Premium tier", correct: true,
      explanation: "Premium retention policies remove untagged manifests after N days without any scheduled task." },
    { text: "Lifecycle management rules — the same blob-tiering policies used by Azure Storage", correct: false,
      explanation: "Tricky — lifecycle management is a Storage-account feature; ACR has its own retention policy mechanism." },
    { text: "Soft delete — untagged manifests are recycled automatically after the soft-delete window", correct: false,
      explanation: "ACR soft delete (preview capability) restores *deleted* artifacts; it doesn't clean up untagged ones." },
    { text: "Retention policies, available from the Standard tier upward", correct: false,
      explanation: "So close — retention policies are correct but they require Premium, not Standard." }
  ]
},
{
  group: "acr", module: "ACR · Unit 4", source: "flashcard", type: "multi",
  question: "Which of the following are tagging and versioning best practices?",
  code: null,
  options: [
    { text: "Use unique tags for production deployments", correct: true,
      explanation: "Guarantees consistency across all nodes and enables rollback." },
    { text: "Reserve stable tags for base images so security updates flow automatically", correct: true,
      explanation: "Combined with base image triggers, patches propagate to dependent images." },
    { text: "Lock production images and include build metadata (build ID, git SHA) in tags", correct: true,
      explanation: "Locking prevents accidental deletion; metadata gives traceability." },
    { text: "Use `latest` in production so nodes always run the current version", correct: false,
      explanation: "Anti-pattern — `latest` in production causes version drift across nodes." },
    { text: "Reuse unique tags after a major version bump to keep the tag list short", correct: false,
      explanation: "Contradiction in terms — reusing a 'unique' tag destroys the audit trail it exists to provide." }
  ]
},

/* ================= ACR · Quiz (module assessment) ================= */
{
  group: "acr", module: "ACR · Quiz", source: "quiz", type: "single",
  question: "Your team builds container images on developer workstations, leading to inconsistent results. You need to ensure all images are built in a controlled environment. Which Azure Container Registry feature addresses this requirement?",
  code: null,
  options: [
    { text: "ACR Tasks quick build", correct: true,
      explanation: "Quick builds offload the build to Azure, ensuring a consistent, controlled cloud environment instead of individual machines." },
    { text: "Geo-replication", correct: false,
      explanation: "Geo-replication distributes *existing* images across regions — it has no effect on how they are built." },
    { text: "Repository namespaces", correct: false,
      explanation: "Namespaces organize repositories logically; they don't control the build environment." },
    { text: "Content trust with signed images", correct: false,
      explanation: "Signing proves provenance of a pushed image but doesn't standardize the environment that built it." },
    { text: "Dedicated agent pools for the registry", correct: false,
      explanation: "Agent pools (Premium) customize *where* ACR Tasks runs — but the feature answering 'build in a controlled environment' is the quick build itself." }
  ]
},
{
  group: "acr", module: "ACR · Quiz", source: "quiz", type: "single",
  question: "You need to deploy a container image to production and ensure every node in your Kubernetes cluster runs the exact same image version, even if someone pushes a new image with the same tag. How should you reference the image?",
  code: null,
  options: [
    { text: "By manifest digest", correct: true,
      explanation: "A digest (`image@sha256:…`) is immutable and always refers to the exact same image, regardless of tag changes." },
    { text: "By the latest tag", correct: false,
      explanation: "`latest` is the least stable reference — any push moves it and splits your fleet." },
    { text: "By semantic version tag", correct: false,
      explanation: "Better than `latest`, but still mutable: someone can re-push `v1.2.0` and change what nodes pull." },
    { text: "By repository namespace and image name only", correct: false,
      explanation: "Omitting the tag implicitly means `latest` — the least deterministic option of all." }
  ]
},
{
  group: "acr", module: "ACR · Quiz", source: "quiz", type: "single",
  question: "Your AI application depends on a base image containing PyTorch. When the PyTorch team releases security patches to the base image, you want your application image to rebuild automatically. Which ACR Tasks trigger type provides this capability?",
  code: null,
  options: [
    { text: "Base image update trigger", correct: true,
      explanation: "It monitors upstream base images and queues a rebuild of dependent images when the base is updated." },
    { text: "Source code commit trigger", correct: false,
      explanation: "Commit triggers react to *your* repository changes — a base image patch involves no commit on your side." },
    { text: "Scheduled trigger", correct: false,
      explanation: "A nightly rebuild would eventually pick up the patch, but it isn't *automatic on release* and wastes builds." },
    { text: "Registry webhook trigger", correct: false,
      explanation: "Webhooks notify external systems about registry events; they are not an ACR Tasks trigger type." }
  ]
},
{
  group: "acr", module: "ACR · Quiz", source: "quiz", type: "single",
  question: "You're implementing a tagging strategy for production deployments. Your requirements include traceability to the source code commit and the ability to roll back to any previous version. Which tagging pattern best meets these requirements?",
  code: null,
  options: [
    { text: "Unique tags with Git commit SHA", correct: true,
      explanation: "Never reused, they preserve every version and directly link each image to the exact source state — traceability plus rollback." },
    { text: "Stable tags like `v1` and `v2`", correct: false,
      explanation: "Stable tags move between pushes: past versions lose their names, breaking rollback-by-tag and commit traceability." },
    { text: "Using only the `latest` tag", correct: false,
      explanation: "One moving pointer means no history, no traceability, no rollback." },
    { text: "Timestamp-only tags like `20260703-1030`", correct: false,
      explanation: "Tricky — timestamps are unique and support rollback, but they don't identify the *source commit*; the SHA requirement fails." },
    { text: "Digest pinning without any tags", correct: false,
      explanation: "Digests give rollback and immutability, but a bare sha256 doesn't reference the source commit — and untagged images risk retention cleanup." }
  ]
},
{
  group: "acr", module: "ACR · Quiz", source: "quiz", type: "single",
  question: "You deployed a critical AI inference API to production and need to prevent the container image from being accidentally deleted. Which ACR feature should you use?",
  code: null,
  options: [
    { text: "Image locking with `--write-enabled false`", correct: true,
      explanation: "Locking prevents deletion and overwriting, even by administrators, and exempts the image from retention cleanup." },
    { text: "Repository namespaces", correct: false,
      explanation: "Namespaces organize and scope access — they don't protect against deletion." },
    { text: "Geo-replication", correct: false,
      explanation: "Extra copies don't help: a delete operation propagates to all replicas." },
    { text: "An ARM `CanNotDelete` lock on the registry resource", correct: false,
      explanation: "Tricky — that protects the registry itself from deletion, but images inside it can still be deleted through the data plane." },
    { text: "Retention policies", correct: false,
      explanation: "Retention policies *delete* (untagged) images — the opposite of protecting one." }
  ]
}
);
