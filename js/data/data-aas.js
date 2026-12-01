/* AI-200 Quiz Trainer — data: Azure App Service (AAS)
   Sources: flashcards AAS Units 2-5 (U5 translated FR→EN) + Questions/AAS Quizz */
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.QUIZ_DATA.push(

/* ================= AAS · Unit 2 — Deploy containers to Azure App Service ================= */
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "multi",
  question: "What are the two container image source options in Azure App Service (Web App for Containers)?",
  code: null,
  options: [
    { text: "Azure Container Registry (ACR)", correct: true,
      explanation: "Recommended for production: Entra ID integration, managed identity, geo-replication, and private network access." },
    { text: "Any HTTPS registry implementing Docker Registry HTTP API V2 (Docker Hub, GHCR, self-hosted)", correct: true,
      explanation: "Public images need only the name; private ones require server URL, username, and password." },
    { text: "A local tarball uploaded through the Kudu console", correct: false,
      explanation: "Kudu is a diagnostic tool — App Service always pulls images from a registry, never from uploaded tarballs." },
    { text: "An Azure Files share containing exported image archives", correct: false,
      explanation: "Azure Files can mount data into apps, but it is not an image source." },
    { text: "A GitHub repository built on the fly by App Service", correct: false,
      explanation: "Tricky — App Service can build *code* deployments from GitHub, but Web App for Containers consumes pre-built images only." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "What are the two authentication methods for pulling images from ACR in App Service?",
  code: null,
  options: [
    { text: "Managed identity (recommended for production) and admin credentials", correct: true,
      explanation: "Managed identity needs no stored credentials; admin credentials are simpler but stored in config and need rotation." },
    { text: "Service principal certificate and repository-scoped tokens", correct: false,
      explanation: "Both exist in the ACR ecosystem, but they are not the two App Service options taught for image pull." },
    { text: "SAS tokens and anonymous pull", correct: false,
      explanation: "SAS tokens are a Storage concept; anonymous pull is an opt-in ACR feature, not an App Service auth method." },
    { text: "Managed identity and SSH deploy keys", correct: false,
      explanation: "SSH deploy keys authenticate Git operations, not registry pulls." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "Which role must a managed identity hold on the registry so App Service can pull images from ACR?",
  code: null,
  options: [
    { text: "AcrPull", correct: true,
      explanation: "AcrPull grants exactly the pull permission needed — least privilege for image consumers." },
    { text: "AcrPush", correct: false,
      explanation: "AcrPush allows pushing images; App Service only needs to pull." },
    { text: "Reader", correct: false,
      explanation: "Tricky — Reader grants ARM read access to the registry resource, but not data-plane pull rights." },
    { text: "Contributor", correct: false,
      explanation: "Massively over-privileged and still not the dedicated data-plane pull role." },
    { text: "AcrImageConsumer", correct: false,
      explanation: "Invented role name — the real pull role is AcrPull." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "What is the difference between system-assigned and user-assigned managed identity for ACR authentication?",
  code: null,
  options: [
    { text: "System-assigned is tied to the web app lifecycle; user-assigned is an independent resource assignable to multiple apps", correct: true,
      explanation: "System-assigned dies with the app; user-assigned lives on and can be shared and pre-configured." },
    { text: "System-assigned supports ACR only; user-assigned works with any registry", correct: false,
      explanation: "Registry compatibility doesn't depend on the identity type." },
    { text: "User-assigned identities are rotated automatically; system-assigned require manual rotation", correct: false,
      explanation: "Neither exposes credentials to rotate — that's the whole point of managed identities." },
    { text: "System-assigned identities can hold roles only within the app's resource group", correct: false,
      explanation: "Both identity types can be granted roles at any scope." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "How do you enable admin credentials on an ACR for use with App Service?",
  code: null,
  options: [
    { text: "az acr update --name myregistry --admin-enabled true", correct: true,
      explanation: "The admin account is disabled by default and enabled via this property update." },
    { text: "az acr credential enable --name myregistry", correct: false,
      explanation: "`az acr credential` has `show` and `renew`, but no `enable` subcommand." },
    { text: "az acr update --name myregistry --sku Standard --admin-mode on", correct: false,
      explanation: "`--admin-mode` doesn't exist, and no SKU change is needed for admin credentials." },
    { text: "az acr login --name myregistry --expose-token", correct: false,
      explanation: "That obtains a temporary access token for your CLI session — it doesn't enable the admin account." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "When creating a Web App for Containers in the Azure portal, which two settings must be chosen on the Basics tab to get a container-based Linux app?",
  code: null,
  options: [
    { text: "Publish = Container, Operating System = Linux", correct: true,
      explanation: "These two selections switch the app to container publishing on Linux workers." },
    { text: "Publish = Code, Runtime stack = Docker", correct: false,
      explanation: "Publish = Code deploys source onto a managed runtime — Docker is not a runtime stack option there." },
    { text: "Publish = Container, Plan type = Consumption", correct: false,
      explanation: "Consumption plans belong to Azure Functions/Container Apps; App Service uses App Service plans." },
    { text: "Deployment source = Registry, SKU = ContainerOptimized", correct: false,
      explanation: "Invented options — neither field exists on the Basics tab." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "Which CLI command creates a Web App for Containers and sets the container image in one step?",
  code: null,
  options: [
    { text: "az webapp create --resource-group myResourceGroup --plan myAppServicePlan --name myDocumentProcessor --container-image-name myregistry.azurecr.io/docprocessor:v1", correct: true,
      explanation: "`az webapp create` accepts `--container-image-name` to provision app and image together." },
    { text: "az webapp create … --deployment-container-image docprocessor:v1", correct: false,
      explanation: "Close to the legacy `--deployment-container-image-name` flag, but misspelled — the current parameter is `--container-image-name`." },
    { text: "az webapp container create … --image myregistry.azurecr.io/docprocessor:v1", correct: false,
      explanation: "`az webapp container` isn't a command group for creation." },
    { text: "az appservice create --kind container --image myregistry.azurecr.io/docprocessor:v1", correct: false,
      explanation: "`az appservice` manages plans, not web apps — and has no `create --kind container`." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "When deploying a public Docker Hub image via the CLI, which extra parameter identifies the registry?",
  code: null,
  options: [
    { text: "--docker-registry-server-url https://index.docker.io/v1/", correct: true,
      explanation: "Public images need only the image name plus the Docker Hub server URL." },
    { text: "--docker-registry-server-url https://hub.docker.com/v2/", correct: false,
      explanation: "Tricky — that's the Docker Hub *website/API* URL; the registry endpoint is `index.docker.io/v1/`." },
    { text: "--registry-source dockerhub", correct: false,
      explanation: "Invented parameter — registries are identified by URL, not by keyword." },
    { text: "No parameter is needed; Docker Hub is always the default registry", correct: false,
      explanation: "App Service doesn't assume Docker Hub — the server URL must be provided." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "multi",
  question: "Which parameters are required to deploy a private image from an external registry like Docker Hub via the CLI?",
  code: null,
  options: [
    { text: "--docker-registry-server-url", correct: true, explanation: "Identifies the registry endpoint (e.g. `https://index.docker.io/v1/`, or `https://ghcr.io` for GitHub)." },
    { text: "--docker-registry-server-user", correct: true, explanation: "Private pulls authenticate with a username…" },
    { text: "--docker-registry-server-password", correct: true, explanation: "…and the matching password or token." },
    { text: "--docker-registry-managed-identity", correct: false, explanation: "Managed identity applies to ACR — external registries like Docker Hub use username/password." },
    { text: "--docker-registry-scope pull-only", correct: false, explanation: "Invented parameter — pull scoping is handled registry-side, not by App Service flags." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "How do you update the container image of a deployed Web App for Containers?",
  code: null,
  options: [
    { text: "az webapp config container set --resource-group myResourceGroup --name myDocumentProcessor --container-image-name myregistry.azurecr.io/docprocessor:v2", correct: true,
      explanation: "App Service then restarts the web app so all instances run the new image." },
    { text: "az webapp update --image myregistry.azurecr.io/docprocessor:v2", correct: false,
      explanation: "`az webapp update` edits app properties but has no `--image` parameter." },
    { text: "az webapp restart --pull-latest --name myDocumentProcessor", correct: false,
      explanation: "`--pull-latest` doesn't exist; a plain restart reuses the configured image reference." },
    { text: "az webapp deployment container set --image docprocessor:v2", correct: false,
      explanation: "`az webapp deployment container` configures continuous deployment, not the image reference." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "How does continuous deployment work for a Web App for Containers?",
  code: null,
  options: [
    { text: "Enable CD with `az webapp deployment container config --enable-cd true`, then configure the registry webhook to call the returned URL on push events", correct: true,
      explanation: "When the registry notifies the webhook, App Service automatically pulls the new image." },
    { text: "App Service polls the registry every 5 minutes for a changed digest of the configured tag", correct: false,
      explanation: "No polling — the flow is push-based via webhook." },
    { text: "Add the app's managed identity to the registry's AcrDeploy role, which streams push events", correct: false,
      explanation: "AcrDeploy doesn't exist, and roles don't create event streams." },
    { text: "Create a GitHub Action that calls `az webapp restart` after each image build", correct: false,
      explanation: "Workable DIY, but the built-in mechanism is the CD webhook returned by `--enable-cd true`." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "What image pull behavior does App Service exhibit on an app restart?",
  code: null,
  options: [
    { text: "It checks for changes and pulls only modified layers, reusing cached layers", correct: true,
      explanation: "Restarts benefit from layer caching — only deltas are downloaded." },
    { text: "It always performs a full pull of all image layers", correct: false,
      explanation: "Tricky — the full pull happens on initial deployment or image reference change, not on a plain restart." },
    { text: "It never contacts the registry and always reuses the local image", correct: false,
      explanation: "A restart still validates the image against the registry for changes." },
    { text: "It re-pulls only if the tag is `latest`", correct: false,
      explanation: "The change check applies to any tag, not just `latest`." }
  ]
},
{
  group: "aas", module: "AAS · Unit 2", source: "flashcard", type: "single",
  question: "How do you retrieve the URL of a deployed Web App for Containers to verify it is running?",
  code: null,
  options: [
    { text: "az webapp show --resource-group myResourceGroup --name myDocumentProcessor --query defaultHostName --output tsv", correct: true,
      explanation: "`defaultHostName` returns the `<app>.azurewebsites.net` host you can open or curl." },
    { text: "az webapp show … --query hostUrl --output tsv", correct: false,
      explanation: "The property is `defaultHostName` — `hostUrl` doesn't exist on the webapp resource." },
    { text: "az webapp list-urls --name myDocumentProcessor", correct: false,
      explanation: "`list-urls` is not an az webapp subcommand." },
    { text: "az webapp browse --name myDocumentProcessor --query url", correct: false,
      explanation: "Tricky — `az webapp browse` opens the site in a browser but doesn't output the URL for scripting, and has no `--query url`." }
  ]
},

/* ================= AAS · Unit 3 — Configure container runtime behavior ================= */
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "What does a custom startup command override in an App Service container?",
  code: null,
  options: [
    { text: "The `CMD` instruction from the Dockerfile — the `ENTRYPOINT` remains unchanged", correct: true,
      explanation: "Startup commands replace CMD for env-specific arguments, migrations, or multiple processes." },
    { text: "The `ENTRYPOINT` instruction — `CMD` remains unchanged", correct: false,
      explanation: "Inverted — ENTRYPOINT stays; only CMD is overridden." },
    { text: "Both `ENTRYPOINT` and `CMD`, replacing the container's full launch sequence", correct: false,
      explanation: "Only the CMD portion is replaced." },
    { text: "The `WEBSITES_PORT` setting, forcing the app onto a new port", correct: false,
      explanation: "Port configuration is a separate app setting, unrelated to the startup command." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "How do you configure a custom startup command via the Azure CLI?",
  code: null,
  options: [
    { text: "az webapp config set --resource-group myResourceGroup --name myApp --startup-file \"gunicorn --bind=0.0.0.0:8000 --workers=4 app:application\"", correct: true,
      explanation: "`--startup-file` on `az webapp config set` carries the startup command; prefix with `/bin/bash -c` when shell processing is needed." },
    { text: "az webapp config set … --startup-command \"gunicorn app:application\"", correct: false,
      explanation: "Tricky — the parameter is named `--startup-file` even when passing a command." },
    { text: "az webapp config appsettings set … --settings STARTUP_COMMAND=\"gunicorn app:application\"", correct: false,
      explanation: "There's no STARTUP_COMMAND app setting — startup commands are site config, not app settings." },
    { text: "az webapp config container set … --entrypoint \"gunicorn app:application\"", correct: false,
      explanation: "No `--entrypoint` flag exists, and the ENTRYPOINT isn't what gets overridden anyway." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "Your container listens on port 8000. How does App Service route HTTP traffic to it?",
  code: null,
  options: [
    { text: "App Service auto-routes to ports 80 or 8080 only — for 8000 you must set the `WEBSITES_PORT` app setting", correct: true,
      explanation: "`az webapp config appsettings set --settings WEBSITES_PORT=8000` tells the platform which container port to target." },
    { text: "App Service reads the `EXPOSE` instruction in the Dockerfile and routes there automatically", correct: false,
      explanation: "Tricky — EXPOSE is documentation metadata; App Service ignores it for routing." },
    { text: "App Service scans common ports at startup and locks onto the first one responding", correct: false,
      explanation: "No port scanning happens — detection covers only the defaults 80/8080." },
    { text: "Set `PORT=8000` as an app setting, the universal App Service port variable", correct: false,
      explanation: "Tricky — some frameworks read `PORT`, but the App Service routing setting is `WEBSITES_PORT`." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "multi",
  question: "Which statements about App Service container port handling are true?",
  code: null,
  options: [
    { text: "Only one port can be exposed for HTTP requests", correct: true,
      explanation: "App Service front-ends route HTTP to a single container port." },
    { text: "TLS termination happens at the platform — the container always receives plain HTTP", correct: true,
      explanation: "You never manage certificates inside the container." },
    { text: "Ports 80 and 8080 are detected automatically without configuration", correct: true,
      explanation: "Any other port requires `WEBSITES_PORT`." },
    { text: "HTTPS traffic is forwarded as TLS so the container must load the certificate", correct: false,
      explanation: "Inverted — the platform terminates TLS before forwarding." },
    { text: "Multiple ports can be exposed if declared comma-separated in `WEBSITES_PORT`", correct: false,
      explanation: "`WEBSITES_PORT` accepts exactly one port." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "Which runtime requires no `WEBSITES_PORT` configuration on App Service, given its default port?",
  code: null,
  options: [
    { text: "Java Spring Boot (default port 8080)", correct: true,
      explanation: "8080 is one of the two auto-detected ports, so Spring Boot works out of the box." },
    { text: "Node.js Express (default port 3000)", correct: false,
      explanation: "3000 isn't auto-detected — Express needs `WEBSITES_PORT=3000`." },
    { text: "Python Gunicorn (default port 8000)", correct: false,
      explanation: "8000 isn't auto-detected — Gunicorn needs `WEBSITES_PORT=8000` (or a bind to 80/8080)." },
    { text: "Flask development server (default port 5000)", correct: false,
      explanation: "5000 requires explicit configuration too." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "What happens to data written to the container file system by default in App Service, and how do you persist it?",
  code: null,
  options: [
    { text: "Writes are ephemeral and lost on restart; set `WEBSITES_ENABLE_APP_SERVICE_STORAGE=true` to persist the `/home` directory", correct: true,
      explanation: "With the setting enabled, `/home` survives restarts and is shared across scaled-out instances." },
    { text: "Writes persist automatically in a hidden storage account created with the app", correct: false,
      explanation: "No hidden persistence exists — the container filesystem is ephemeral by default." },
    { text: "Writes are ephemeral; persistence requires mounting an Azure Files share with `az webapp config storage-account add`", correct: false,
      explanation: "Tricky — BYOS mounting is a real feature, but the taught mechanism for `/home` persistence is the `WEBSITES_ENABLE_APP_SERVICE_STORAGE` setting." },
    { text: "Writes under `/tmp` persist; everything else is discarded", correct: false,
      explanation: "Inverted — `/tmp` is the classic scratch space; the persistable path is `/home`." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "multi",
  question: "Which behaviors apply when App Service persistent storage is enabled?",
  code: null,
  options: [
    { text: "The `/home` directory survives container restarts", correct: true,
      explanation: "That's the core persistence guarantee." },
    { text: "All instances of a scaled-out app share the same `/home` content", correct: true,
      explanation: "It's shared network storage, visible to every instance." },
    { text: "`/home/LogFiles` stores container and application logs", correct: true,
      explanation: "Filesystem logging lands there." },
    { text: "Each instance gets an isolated copy of `/home`, synced hourly", correct: false,
      explanation: "Inverted — `/home` is shared live, not replicated per instance." },
    { text: "The storage quota is dedicated per app, independent of the plan", correct: false,
      explanation: "The quota is shared across all apps in the App Service plan." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "What is the Always-on setting and what does it require?",
  code: null,
  options: [
    { text: "It prevents the app from going idle after ~20 minutes of inactivity, eliminating cold starts; requires Basic tier or higher", correct: true,
      explanation: "Recommended for production apps, long startup times, large images, or background processes." },
    { text: "It keeps a warm standby instance in a second region; requires Premium tier", correct: false,
      explanation: "Multi-region warm standby is an architecture pattern, not what Always-on does." },
    { text: "It pings the app every 5 minutes from the health check service; available in all tiers including Free", correct: false,
      explanation: "Always-on isn't available on Free/Shared tiers, and it's an idle-prevention mechanism, not a health probe." },
    { text: "It pre-pulls new image versions so restarts are instant; requires ACR Premium", correct: false,
      explanation: "Invented — Always-on doesn't interact with image pulls." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "How do you enable Always-on via the CLI?",
  code: null,
  options: [
    { text: "az webapp config set --resource-group myResourceGroup --name myApp --always-on true", correct: true,
      explanation: "Always-on is a site config property set through `az webapp config set`." },
    { text: "az webapp config appsettings set … --settings WEBSITES_ALWAYS_ON=true", correct: false,
      explanation: "Tempting given other WEBSITES_* settings, but Always-on is site config, not an app setting." },
    { text: "az webapp update … --keep-alive enabled", correct: false,
      explanation: "`--keep-alive` doesn't exist on `az webapp update`." },
    { text: "az appservice plan update … --always-on true", correct: false,
      explanation: "Always-on is configured per app, not on the plan." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "How does the App Service health check mechanism work?",
  code: null,
  options: [
    { text: "HTTP requests hit the configured path every minute; after 10 consecutive failed pings an instance is removed from the load balancer, and persistent failure triggers replacement", correct: true,
      explanation: "Note: changing health check configuration restarts the app." },
    { text: "TCP probes test the exposed port every 30 seconds; 3 failures recycle the container", correct: false,
      explanation: "App Service health checks are HTTP-based, minute-interval, with a 10-failure threshold." },
    { text: "The platform inspects container CPU/memory and restarts instances exceeding 90% for 5 minutes", correct: false,
      explanation: "Resource pressure handling is separate — health checks test an HTTP endpoint." },
    { text: "Requests hit `/healthz` by convention every minute; failing instances are rebooted after 5 pings", correct: false,
      explanation: "There is no default path — you configure it — and the threshold is 10, not 5." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "single",
  question: "How do you configure a health check path via the CLI?",
  code: null,
  options: [
    { text: "az webapp config set --resource-group myResourceGroup --name myApp --generic-configurations '{\"healthCheckPath\": \"/health\"}'", correct: true,
      explanation: "The endpoint must return HTTP 200 when healthy." },
    { text: "az webapp config set … --health-check-path /health", correct: false,
      explanation: "Sadly no direct flag — the path goes through `--generic-configurations` JSON." },
    { text: "az webapp config appsettings set … --settings HEALTH_CHECK_PATH=/health", correct: false,
      explanation: "Health check path is site configuration, not an app setting." },
    { text: "az monitor health-probe create --target myApp --path /health", correct: false,
      explanation: "Invented command — App Service health checks aren't Azure Monitor probes." }
  ]
},
{
  group: "aas", module: "AAS · Unit 3", source: "flashcard", type: "multi",
  question: "What should a robust health endpoint verify before returning HTTP 200?",
  code: null,
  options: [
    { text: "Database connectivity", correct: true, explanation: "A healthy instance must reach its data store." },
    { text: "Required external services reachability", correct: true, explanation: "Downstream dependencies matter to real request handling." },
    { text: "Available memory or disk space", correct: true, explanation: "Resource exhaustion makes an instance effectively unhealthy — return 503 in that case." },
    { text: "The version number of the deployed container image", correct: false, explanation: "Version info belongs in an info endpoint; it says nothing about health." },
    { text: "That the App Service plan has Always-on enabled", correct: false, explanation: "Platform configuration isn't something the app probes at request time." }
  ]
},

/* ================= AAS · Unit 4 — Configure application settings ================= */
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "What are App Service app settings and how are they delivered to the container?",
  code: null,
  options: [
    { text: "Name-value pairs injected as environment variables when the container starts, encrypted at rest", correct: true,
      explanation: "They let the same image run in every environment with different configuration." },
    { text: "A JSON file mounted read-only at `/home/site/config/appsettings.json`", correct: false,
      explanation: "Plausible for .NET developers, but App Service delivers settings as environment variables, not a mounted file." },
    { text: "Key-value pairs stored in an attached App Configuration store, fetched by SDK at runtime", correct: false,
      explanation: "Azure App Configuration is a separate service — native app settings need no SDK." },
    { text: "Docker build arguments applied when App Service rebuilds the image", correct: false,
      explanation: "App Service never rebuilds images — settings apply at container start." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "How do you create or update app settings via the Azure CLI?",
  code: null,
  options: [
    { text: "az webapp config appsettings set --resource-group myResourceGroup --name myApp --settings KEY1=value1 KEY2=value2", correct: true,
      explanation: "`appsettings set` creates or updates the listed name-value pairs." },
    { text: "az webapp config set --resource-group myResourceGroup --name myApp --env KEY1=value1", correct: false,
      explanation: "`az webapp config set` handles site config (startup file, always-on) — there is no `--env` flag." },
    { text: "az webapp env set --name myApp KEY1=value1", correct: false,
      explanation: "`az webapp env` doesn't exist." },
    { text: "az webapp config appsettings update --add KEY1 value1", correct: false,
      explanation: "The subcommand is `set` with `--settings`, not `update --add`." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "How must the .NET configuration key `ConnectionStrings:DefaultConnection` be written as an app setting name on Linux containers?",
  code: null,
  options: [
    { text: "ConnectionStrings__DefaultConnection (double underscores replace colons)", correct: true,
      explanation: "Colons aren't valid in Linux environment variable names; .NET maps `__` back to `:`." },
    { text: "ConnectionStrings_DefaultConnection (single underscore)", correct: false,
      explanation: "So close — a single underscore is NOT translated back to a colon by .NET configuration." },
    { text: "ConnectionStrings.DefaultConnection (dot notation)", correct: false,
      explanation: "Dots are not the hierarchical separator .NET expects in env vars." },
    { text: "CONNECTIONSTRINGS__DEFAULTCONNECTION (must also be uppercase)", correct: false,
      explanation: "Tricky — double underscore is right, but uppercasing is unnecessary; the mapping is case-insensitive, so the recommended form keeps the original casing." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "What is the difference between connection strings and app settings in App Service?",
  code: null,
  options: [
    { text: "Connection strings are specialized app settings whose environment variables get a type prefix like `SQLAZURECONNSTR_`; plain app settings are preferred for non-.NET apps", correct: true,
      explanation: "The prefix convention mainly benefits .NET; Python/Node apps usually stick to plain settings." },
    { text: "Connection strings are encrypted at rest whereas app settings are stored in plain text", correct: false,
      explanation: "Both are encrypted at rest — encryption isn't the differentiator." },
    { text: "Connection strings support Key Vault references while app settings don't", correct: false,
      explanation: "Key Vault references work in app settings too." },
    { text: "Connection strings are visible to the container only during startup and are wiped afterwards", correct: false,
      explanation: "Invented — both remain available as environment variables for the container's lifetime." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "Which environment variable prefix does App Service apply to a PostgreSQL connection string?",
  code: null,
  options: [
    { text: "POSTGRESQLCONNSTR_", correct: true, explanation: "Each connection string type has its own prefix; PostgreSQL uses `POSTGRESQLCONNSTR_`." },
    { text: "PGSQLCONNSTR_", correct: false, explanation: "Plausible abbreviation, but the prefix spells out POSTGRESQL." },
    { text: "SQLAZURECONNSTR_", correct: false, explanation: "That prefix belongs to SQL Azure connection strings." },
    { text: "CUSTOMCONNSTR_", correct: false, explanation: "`CUSTOMCONNSTR_` applies to the Custom type — PostgreSQL has a dedicated prefix." },
    { text: "DBCONNSTR_", correct: false, explanation: "Invented — no generic DB prefix exists." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "How do you export App Service app settings for bulk editing?",
  code: null,
  options: [
    { text: "az webapp config appsettings list … --output json > settings.json, edit the file, then re-import with `--settings @settings.json`", correct: true,
      explanation: "The `@file` syntax feeds the edited JSON back to `appsettings set`; the portal equivalent is Advanced edit." },
    { text: "az webapp config appsettings export --file settings.json, then `import`", correct: false,
      explanation: "There are no export/import subcommands — you combine `list` and `set @file`." },
    { text: "Download `.env` from the Kudu console, edit, and re-upload", correct: false,
      explanation: "Kudu shows environment variables read-only at `/Env`; it doesn't manage an .env file." },
    { text: "az webapp config backup --settings-only, edit the blob, then restore", correct: false,
      explanation: "Backups snapshot the app, not an editable settings file workflow." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "What is a slot setting and why is it useful?",
  code: null,
  options: [
    { text: "An app setting that stays with the deployment slot instead of swapping with the application — ideal for `ENVIRONMENT=production` or environment-specific endpoints", correct: true,
      explanation: "Slot settings prevent staging values from following the app into production during a swap." },
    { text: "A setting that applies to all slots of the app simultaneously", correct: false,
      explanation: "Inverted — slot settings are pinned to one slot, not broadcast to all." },
    { text: "A read-only setting injected by the platform to identify the current slot name", correct: false,
      explanation: "That describes `WEBSITE_SLOT_NAME`, a system variable — not the slot setting feature." },
    { text: "A setting that only takes effect during the swap operation window", correct: false,
      explanation: "Slot settings are always active in their slot — the swap is just when their stickiness matters." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "How do you mark settings as slot settings via the CLI?",
  code: null,
  options: [
    { text: "az webapp config appsettings set … --slot staging --slot-settings ENVIRONMENT=staging API_ENDPOINT=https://api-staging.example.com", correct: true,
      explanation: "`--slot-settings` (instead of `--settings`) pins the values to the targeted slot." },
    { text: "az webapp config appsettings set … --slot staging --settings ENVIRONMENT=staging --sticky true", correct: false,
      explanation: "`--sticky` doesn't exist — stickiness comes from using `--slot-settings`." },
    { text: "az webapp deployment slot config --name myApp --slot staging --pin ENVIRONMENT", correct: false,
      explanation: "Invented subcommand — slot pinning is part of appsettings set." },
    { text: "az webapp config slotsettings add --setting ENVIRONMENT", correct: false,
      explanation: "No `slotsettings` command group exists." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "What is the correct syntax for a Key Vault reference in an App Service app setting?",
  code: null,
  options: [
    { text: "@Microsoft.KeyVault(SecretUri=https://myvault.vault.azure.net/secrets/my-secret)", correct: true,
      explanation: "App Service resolves the reference and injects the secret as a normal environment variable — no code changes." },
    { text: "@AzureKeyVault(https://myvault.vault.azure.net/secrets/my-secret)", correct: false,
      explanation: "The provider token is `@Microsoft.KeyVault(...)` with a named `SecretUri=` parameter." },
    { text: "keyvault://myvault/secrets/my-secret", correct: false,
      explanation: "URI-scheme style is used by some other platforms, not App Service." },
    { text: "${vault:myvault/my-secret}", correct: false,
      explanation: "Shell-style interpolation isn't supported in app settings." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "multi",
  question: "What are the three requirements for Key Vault references to work in App Service?",
  code: null,
  options: [
    { text: "A managed identity enabled on the web app", correct: true,
      explanation: "The identity is what authenticates to Key Vault." },
    { text: "The managed identity granted read access to the Key Vault secrets", correct: true,
      explanation: "Without secret-read permission, resolution fails." },
    { text: "The Key Vault reference syntax used in the app setting value", correct: true,
      explanation: "`@Microsoft.KeyVault(SecretUri=…)` marks the setting for resolution." },
    { text: "A Premium App Service plan with VNet integration", correct: false,
      explanation: "Key Vault references work on regular tiers; VNet integration is only needed for network-restricted vaults." },
    { text: "The secret version pinned explicitly in the URI", correct: false,
      explanation: "Tricky — versionless references are valid and resolve to the latest version (refreshed within 24h or on restart)." }
  ]
},
{
  group: "aas", module: "AAS · Unit 4", source: "flashcard", type: "single",
  question: "How can you verify the environment variables actually applied to an App Service container?",
  code: null,
  options: [
    { text: "Open the Kudu (SCM) site at `https://<app-name>.scm.azurewebsites.net/Env`", correct: true,
      explanation: "The Env page lists all environment variables, app settings and system variables included." },
    { text: "Run `az webapp config appsettings list` — it shows what the container received", correct: false,
      explanation: "Tricky — that lists what is *configured*, not what was *injected*; verifying injection is exactly what Kudu /Env is for." },
    { text: "Check the App Service metrics dashboard under Configuration insights", correct: false,
      explanation: "Metrics track performance counters, not environment variables." },
    { text: "Inspect `/proc/1/environ` through the Log stream", correct: false,
      explanation: "The log stream shows logs, not files; shell inspection would require SSH, and Kudu /Env is the intended tool." }
  ]
},

/* ================= AAS · Unit 5 — Observe and troubleshoot containerized apps ================= */
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "single",
  question: "How do you enable container logging in App Service?",
  code: null,
  options: [
    { text: "az webapp log config --resource-group myResourceGroup --name myApp --docker-container-logging filesystem", correct: true,
      explanation: "Logs are stored under `/home/LogFiles/` and become available via the portal and CLI." },
    { text: "az webapp log config … --container-logs enabled", correct: false,
      explanation: "The parameter is `--docker-container-logging` with a destination value like `filesystem`." },
    { text: "az webapp config appsettings set … --settings WEBSITES_CONTAINER_LOGGING=true", correct: false,
      explanation: "Container logging is a log config command, not an app setting." },
    { text: "az monitor log start --resource myApp --category containers", correct: false,
      explanation: "Invented command — Azure Monitor diagnostic settings come later, for shipping logs to Log Analytics." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "multi",
  question: "Which output types are captured in App Service container logs?",
  code: null,
  options: [
    { text: "Application output — messages written to stdout", correct: true, explanation: "stdout is the primary application log channel." },
    { text: "Error output — exception traces and errors on stderr", correct: true, explanation: "stderr is captured alongside stdout." },
    { text: "Framework logs — web server startup messages and request logs", correct: true, explanation: "Framework/server output is part of the captured stream." },
    { text: "Platform messages — container lifecycle events managed by App Service", correct: true, explanation: "Pull, start, and restart events appear in the logs." },
    { text: "Kernel audit events from the container host", correct: false, explanation: "Host kernel logs are never exposed to tenants in a PaaS." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "single",
  question: "How do you stream an App Service container's logs in real time from the CLI?",
  code: null,
  options: [
    { text: "az webapp log tail --resource-group myResourceGroup --name myApp", correct: true,
      explanation: "Portal equivalent: Monitoring > Log stream. Each line carries an instance identifier on scaled-out apps; stop with Ctrl+C." },
    { text: "az webapp log stream --resource-group myResourceGroup --name myApp", correct: false,
      explanation: "Tricky — 'Log stream' is the portal blade name, but the CLI verb is `tail`." },
    { text: "az webapp log follow --name myApp", correct: false,
      explanation: "`follow` is a docker/kubectl idiom (`-f`), not an az subcommand." },
    { text: "az webapp ssh --command 'tail -f /home/LogFiles/*.log'", correct: false,
      explanation: "`az webapp ssh` opens an interactive session but has no `--command` parameter for one-shot tailing." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "single",
  question: "What is Kudu and how do you access it?",
  code: null,
  options: [
    { text: "The advanced diagnostic console of App Service, at `https://<app-name>.scm.azurewebsites.net`, requiring web app management credentials", correct: true,
      explanation: "The SCM site exposes environment variables, file browsing, and diagnostic dumps." },
    { text: "A CLI extension installed with `az extension add --name kudu`", correct: false,
      explanation: "Kudu is a built-in web console, not a CLI extension." },
    { text: "A sidecar container automatically deployed next to your app for debugging", correct: false,
      explanation: "Kudu runs on the platform side, not as a sidecar in your container." },
    { text: "The Azure portal blade found under Monitoring > Diagnostics", correct: false,
      explanation: "Kudu is a separate site on the `.scm.` subdomain — reachable from the portal, but not a portal blade." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "multi",
  question: "Which capabilities does Kudu provide for troubleshooting containerized apps?",
  code: null,
  options: [
    { text: "Environment variables page to verify app settings are injected", correct: true,
      explanation: "The /Env page is the go-to for configuration verification." },
    { text: "File system browser for `/home` and `/home/LogFiles/`", correct: true,
      explanation: "Persisted files and logs are browsable." },
    { text: "Diagnostic dump — a ZIP with logs, configuration, and diagnostics", correct: true,
      explanation: "Handy for offline analysis or support tickets." },
    { text: "Full access to the container's file system and running processes", correct: false,
      explanation: "Explicitly NOT — Kudu can't see inside the container; use SSH for internal inspection." },
    { text: "Live editing of the running container's Dockerfile", correct: false,
      explanation: "Dockerfiles are build-time artifacts — nothing can edit them at runtime." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "single",
  question: "How do you send App Service logs to a Log Analytics workspace?",
  code: null,
  options: [
    { text: "Create a diagnostic setting: az monitor diagnostic-settings create --resource <app-id> --workspace <workspace-id> --logs '[{\"category\":\"AppServiceConsoleLogs\",\"enabled\":true},…]'", correct: true,
      explanation: "Diagnostic settings route chosen log categories from the app resource to the workspace." },
    { text: "az webapp log config --workspace <workspace-id> --categories console,http", correct: false,
      explanation: "`az webapp log config` manages local logging destinations; workspace routing goes through diagnostic settings." },
    { text: "Install the Log Analytics agent inside the container image", correct: false,
      explanation: "Agent-in-container is an anti-pattern here — the platform exports logs without touching your image." },
    { text: "az monitor log-analytics workspace link --app myApp", correct: false,
      explanation: "Invented subcommand — workspaces don't 'link' to apps directly." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "single",
  question: "Which diagnostic log category contains the container's stdout and stderr?",
  code: null,
  options: [
    { text: "AppServiceConsoleLogs", correct: true, explanation: "Console logs = the container's stdout/stderr stream." },
    { text: "AppServiceHTTPLogs", correct: false, explanation: "HTTP logs cover request/response information, not console output." },
    { text: "AppServicePlatformLogs", correct: false, explanation: "Platform logs record container lifecycle events (pull, start, stop)." },
    { text: "AppServiceAppLogs", correct: false, explanation: "App logs carry application-level logging when configured, distinct from raw console output." },
    { text: "AppServiceContainerLogs", correct: false, explanation: "Invented category name — console output lives in AppServiceConsoleLogs." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "single",
  question: "Which KQL query returns errors from the last hour in AppServiceConsoleLogs, most recent first?",
  code: "AppServiceConsoleLogs\n| where Level == \"Error\"\n| where TimeGenerated > ago(1h)\n| project TimeGenerated, ResultDescription\n| order by TimeGenerated desc",
  options: [
    { text: "The query shown above — filter on Level and TimeGenerated, project columns, order descending", correct: true,
      explanation: "`ago(1h)` bounds the window; `order by … desc` puts newest entries first." },
    { text: "The same query but with `WHERE` and `ORDER BY` uppercase, SQL-style", correct: false,
      explanation: "KQL operators are lowercase (`where`, `order by`) and pipe-separated — SQL casing conventions don't apply." },
    { text: "The same query but using `select` instead of `project`", correct: false,
      explanation: "KQL uses `project` for column selection — `select` is SQL." },
    { text: "The same query but with `TimeGenerated > now(-1h)`", correct: false,
      explanation: "Tricky — `now()` takes no offset argument in that form; the idiomatic KQL is `ago(1h)`." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "multi",
  question: "Which prerequisites must the container image satisfy to enable SSH access in App Service?",
  code: null,
  options: [
    { text: "Install `openssh-server` and start the SSH daemon alongside the application", correct: true,
      explanation: "Both processes must run — e.g. `service ssh start && gunicorn app:application`." },
    { text: "Configure SSH to listen on port 2222", correct: true,
      explanation: "2222 is the port App Service expects for the SSH bridge." },
    { text: "Set the root password to `Docker!`", correct: true,
      explanation: "This exact password is required by App Service — the SSH endpoint is only reachable through the authenticated portal/tunnel." },
    { text: "Expose port 22 and add your public key to `authorized_keys`", correct: false,
      explanation: "Tricky — standard SSH practice, but App Service uses port 2222 and password `Docker!`, not port 22 with key auth." },
    { text: "Run the container as a privileged user with CAP_NET_ADMIN", correct: false,
      explanation: "No extra capabilities are needed for the SSH bridge." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "multi",
  question: "A container fails to start on App Service. Which are the frequent root causes?",
  code: null,
  options: [
    { text: "Missing environment variables required at startup", correct: true,
      explanation: "Apps crashing while reading absent configuration is the classic cause." },
    { text: "Mismatch between `WEBSITES_PORT` and the port the container listens on", correct: true,
      explanation: "The platform can't route traffic, and startup detection fails." },
    { text: "Application crash during initialization (missing dependencies)", correct: true,
      explanation: "Check the log stream and test the image locally with the same configuration." },
    { text: "The image was built with multi-stage builds, which App Service doesn't support", correct: false,
      explanation: "Multi-stage builds are fully supported — they only affect how the image is built, not how it runs." },
    { text: "Health check path configured with a trailing slash", correct: false,
      explanation: "A wrong health path degrades load balancing, but it doesn't prevent the container from starting." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "single",
  question: "Your containerized app returns 404 for every request after deployment. What is a classic cause?",
  code: null,
  options: [
    { text: "The application listens on `localhost` instead of `0.0.0.0`", correct: true,
      explanation: "Bound to localhost, the app is unreachable from the platform's forwarded traffic — bind to all interfaces and verify `WEBSITES_PORT`." },
    { text: "TLS is terminated by the platform, so the app must redirect HTTP to HTTPS", correct: false,
      explanation: "Platform TLS termination is normal and doesn't cause 404s." },
    { text: "The image was pulled by digest instead of by tag", correct: false,
      explanation: "How the image is referenced has no impact on request routing." },
    { text: "Always-on is disabled, so requests during idle return 404", correct: false,
      explanation: "Cold starts cause slow responses, not 404s." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "single",
  question: "Environment variables seem missing inside the container. What is the recommended diagnostic sequence?",
  code: null,
  options: [
    { text: "Verify the app settings are saved (portal/CLI), check the variables in Kudu `/Env`, and look for name typos or casing issues", correct: true,
      explanation: "Settings not saved after edit, typos, or reading variables before injection are the frequent causes." },
    { text: "Restart the app three times to force setting propagation, then clear the image cache", correct: false,
      explanation: "One restart applies new settings — repeated restarts and cache clearing are cargo-cult fixes." },
    { text: "Rebuild the image with the variables baked in via ENV instructions", correct: false,
      explanation: "Baking config into images defeats the purpose of app settings and hides the actual problem." },
    { text: "Enable diagnostic settings so the variables appear in Log Analytics", correct: false,
      explanation: "Diagnostic settings route *logs* — they don't expose environment variables." }
  ]
},
{
  group: "aas", module: "AAS · Unit 5", source: "flashcard", type: "multi",
  question: "Which measures reduce slow cold starts for a containerized App Service app?",
  code: null,
  options: [
    { text: "Enable Always-on (Basic tier minimum)", correct: true,
      explanation: "Prevents the ~20-minute idle shutdown that causes cold starts." },
    { text: "Reduce the image size (lighter base image, multi-stage builds)", correct: true,
      explanation: "Smaller images pull and start faster." },
    { text: "Defer heavy initializations at application startup", correct: true,
      explanation: "Lazy-loading heavy resources shortens time-to-first-request." },
    { text: "Set `WEBSITES_PORT` to 80 so the platform skips port detection", correct: false,
      explanation: "Port configuration affects routing correctness, not startup speed." },
    { text: "Switch the plan to per-second billing to prioritize scheduling", correct: false,
      explanation: "Invented — billing granularity has no effect on container scheduling." }
  ]
},

/* ================= AAS · Quiz (module assessment) ================= */
{
  group: "aas", module: "AAS · Quiz", source: "quiz", type: "single",
  question: "A container image is configured to listen on port 8000. After deploying to App Service, requests return connection errors. What configuration change resolves this issue?",
  code: null,
  options: [
    { text: "Set the `WEBSITES_PORT` app setting to 8000", correct: true,
      explanation: "App Service only auto-detects ports 80 and 8080 — any other port must be declared via `WEBSITES_PORT`." },
    { text: "Modify the Dockerfile to use `EXPOSE 80`", correct: false,
      explanation: "EXPOSE is documentation metadata; it doesn't change what port the app listens on nor what App Service routes to." },
    { text: "Enable the HTTP/2 protocol in the platform settings", correct: false,
      explanation: "HTTP/2 changes the protocol negotiation, not the target container port." },
    { text: "Add `--port 8000` to the app's startup command", correct: false,
      explanation: "Tricky — that could change where the app listens, but the platform still wouldn't route to 8000 without `WEBSITES_PORT`." },
    { text: "Scale up to a tier that supports custom ports", correct: false,
      explanation: "Custom container ports work on all tiers — this is configuration, not capacity." }
  ]
},
{
  group: "aas", module: "AAS · Quiz", source: "quiz", type: "single",
  question: "A document processing application writes output files during processing. After a container restart, the output files are missing. How do you configure App Service to persist these files?",
  code: null,
  options: [
    { text: "Set `WEBSITES_ENABLE_APP_SERVICE_STORAGE` to `true` and write files to the `/home` directory", correct: true,
      explanation: "With the setting enabled, `/home` persists across restarts and is shared by all instances." },
    { text: "Configure a larger container image with more disk space", correct: false,
      explanation: "Size doesn't matter here — the container filesystem is ephemeral regardless of capacity." },
    { text: "Enable always-on to prevent container restarts", correct: false,
      explanation: "Always-on prevents idle shutdowns, but restarts still happen (deployments, platform maintenance) and would wipe the files." },
    { text: "Write files to `/tmp`, which is backed by persistent SSD storage", correct: false,
      explanation: "`/tmp` is the least persistent location of all — pure scratch space." },
    { text: "Set `WEBSITES_PERSIST_STORAGE=true` on the App Service plan", correct: false,
      explanation: "Invented setting name and wrong scope — the real setting is `WEBSITES_ENABLE_APP_SERVICE_STORAGE` on the app." }
  ]
},
{
  group: "aas", module: "AAS · Quiz", source: "quiz", type: "single",
  question: "A production application requires different API endpoint URLs for staging and production deployment slots. Which configuration approach ensures the staging URL doesn't swap to production during a slot swap?",
  code: null,
  options: [
    { text: "Configure the `API_ENDPOINT` setting as a slot setting", correct: true,
      explanation: "Slot settings stick to their slot instead of following the app during a swap." },
    { text: "Store the API endpoint in the container image for each environment", correct: false,
      explanation: "Per-environment images break the 'build once, deploy everywhere' principle and complicate swaps further." },
    { text: "Use connection strings instead of app settings for the API endpoint", correct: false,
      explanation: "Connection strings swap with the app just like regular settings unless marked as slot settings." },
    { text: "Reference the endpoint from Key Vault so both slots resolve the same secret", correct: false,
      explanation: "Tricky — a shared secret gives both slots the SAME value; the need here is different values that don't swap." }
  ]
},
{
  group: "aas", module: "AAS · Quiz", source: "quiz", type: "single",
  question: "A container starts successfully but health checks are failing, and App Service removes instances from the load balancer. The application has a `/healthz` endpoint that returns HTTP 200. What is the most likely cause?",
  code: null,
  options: [
    { text: "The health check path in App Service is configured differently than the application's health endpoint path", correct: true,
      explanation: "If App Service probes e.g. `/health` while the app serves `/healthz`, every probe 404s and instances get pulled." },
    { text: "Health checks require HTTPS, but the container only serves HTTP", correct: false,
      explanation: "TLS terminates at the platform — probes reach the container as plain HTTP like any other request." },
    { text: "The container needs more memory to handle health check requests", correct: false,
      explanation: "A once-a-minute GET is negligible load; resources are not the issue." },
    { text: "The 10-ping failure threshold is too aggressive for the app's startup time", correct: false,
      explanation: "Tricky — slow startup could fail early pings, but the container is described as started and serving 200s; a path mismatch fits better." }
  ]
},
{
  group: "aas", module: "AAS · Quiz", source: "quiz", type: "single",
  question: "A developer needs to verify that app settings are correctly injected into a running container. Which diagnostic tool provides this information?",
  code: null,
  options: [
    { text: "The Kudu diagnostic console Environment page", correct: true,
      explanation: "`https://<app>.scm.azurewebsites.net/Env` lists every environment variable the platform injected." },
    { text: "The log stream in the Azure portal", correct: false,
      explanation: "The log stream shows stdout/stderr — settings appear there only if the app happens to print them." },
    { text: "The App Service metrics dashboard", correct: false,
      explanation: "Metrics are numeric time series; they contain no configuration data." },
    { text: "`az webapp config appsettings list` in the CLI", correct: false,
      explanation: "Tricky — that shows the *configured* values, not proof that the running container received them; Kudu shows the injected reality." }
  ]
}
);

