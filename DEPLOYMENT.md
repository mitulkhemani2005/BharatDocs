# Deployment

The BharatDocs public website is a Next.js product and download site. It runs independently of the conversion API and retrieves the latest installer details from GitHub Releases. The desktop installer loads its own static conversion interface and connects to a private loopback API.

## Product website

Deploy the `frontend` directory using Node.js 22. The production build and start commands are:

```sh
npm ci
npm run build:web
npm run start
```

The site runs on port 3000 by default. Configure HTTPS and your chosen domain at your hosting provider. Release details are refreshed every five minutes, with a known published installer as a fallback if GitHub is unavailable. All download buttons point directly to GitHub's Windows `.exe` release asset. The product film and images are served from the website's `public/marketing` directory.

## Vercel Services

Import the repository with its root directory set to the repository root so Vercel can read `vercel.json`.

Vercel runs `npm run build:vercel` for the Next.js service, producing the standard `.next` output directory. Local web builds continue to use `.next-web`.

| Service | Framework | Public routing |
| --- | --- | --- |
| `frontend` | Next.js | All website paths, including the homepage, legal pages and static assets |
| `app` | FastAPI | Internal service |

Vercel selects the Python runtime from the FastAPI framework preset and the version specified in `.python-version`. The FastAPI service prepares the translation model and OCR data during its build. The product website retrieves release information from GitHub Releases and has no dependency on the FastAPI service, so a service binding is unnecessary. The desktop installer continues to use its locally bundled API.

Install Python and Node.js dependencies and run `npx vercel@latest dev --local` from the repository root to test the services without linking a Vercel project. For Vercel deployments, FastAPI uses temporary storage under `/tmp/BharatDocs` unless `BHARATDOCS_DOCUMENTS` is explicitly configured. This storage is instance-local and temporary. Keep conversion internal until persistent shared document and configuration storage is available and the conversion workflow is compatible with Vercel's function request and response limits.

## Docker Compose

Install Docker Desktop or Docker Engine with Compose. Copy `.env.example` to `.env`, then run:

```sh
docker compose up --build
```

This starts the product website on port 3000. For private API development, run:

```sh
docker compose --profile api up --build
```

The API is available on port 5000 and stores accepted inputs and translated outputs in the persistent `bharatdocs_data` volume. Model and OCR data are downloaded and checksum-verified when building the API image. Scanned selections are recognized locally at runtime.

The included Compose configuration is for development and private deployments. Before exposing the API publicly, put it behind the product's chosen authentication, request limits, HTTPS termination, and monitoring. The current API does not provide user accounts or request-rate limiting.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PORT` | API listen port; defaults to `5000`. |
| `HOST` | API bind address; defaults to `127.0.0.1`. |
| `CORS_ORIGINS` | Comma-separated web origins allowed by the API. |
| `BHARATDOCS_DOCUMENTS` | Directory that contains `Input`, `Output`, and temporary `Work` folders. |
| `WEB_PORT` | Website port in Docker Compose. Defaults to `3000`. |
| `API_PORT` | Private API port in Docker Compose. Defaults to `5000`. |

## GitHub Releases

The `Windows Release` workflow builds a Windows x64 installer when a `v*` tag is pushed. Keep the tag and `desktop/package.json` version aligned. The workflow publishes `BharatDocs-Setup-<version>.exe` and its SHA-256 checksum to GitHub Releases. Once the release is published as latest, the website automatically links to that installer. Add `WINDOWS_CERTIFICATE` and `WINDOWS_CERTIFICATE_PASSWORD` repository secrets to code-sign public releases.
