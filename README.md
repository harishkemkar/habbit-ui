# Habit Tracker UI

> **A personal habit-tracking dashboard built with React and Material UI, deployed on AWS ECS Fargate.**

This repository contains the user interface for a personal habit tracker inspired by forming consistent routines around activities such as reading, cycling, meditation, and exercise. It started as a Create React App project and developed into a working dashboard backed by FastAPI and Amazon DynamoDB.

The frontend provides habit management, daily completion tracking, weekly progress, streak displays, and a seven-day activity heatmap. The production application is packaged as a container, delivered through Amazon ECR and ECS Fargate, and reached through an Application Load Balancer (ALB).

> **Repository scope:** React components, frontend API integration, UI build, and container packaging. AWS infrastructure and ECS service definitions are managed in separate repositories.

## Quick start

**Local development:** Install dependencies, configure the API base URL, then start React. See [Local end-to-end runbook](#local-end-to-end-runbook) for the backend prerequisites.

```bash
npm ci
npm start
```

**AWS deployment:** Apply `habit-infra` → build and push images using GitHub Actions → apply `habit-ecs-tasks` → validate the ALB and application. See [AWS deployment runbook](#aws-deployment-runbook).

## Contents

- [Features](#features)
- [How the application fits together](#how-the-application-fits-together)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [What we built and how we built it](#what-we-built-and-how-we-built-it)
- [Getting started locally](#getting-started-locally)
- [Local end-to-end runbook](#local-end-to-end-runbook)
- [React environment variables](#react-environment-variables)
- [API integration](#api-integration)
- [Dashboard components and data flow](#dashboard-components-and-data-flow)
- [Streaks, weekly metrics, and heatmap behavior](#streaks-weekly-metrics-and-heatmap-behavior)
- [Available scripts](#available-scripts)
- [Production build and containers](#production-build-and-containers)
- [CI/CD and AWS deployment](#cicd-and-aws-deployment)
- [AWS deployment runbook](#aws-deployment-runbook)
- [Reprovisioning and teardown](#reprovisioning-and-teardown)
- [Testing and validation](#testing-and-validation)
- [Troubleshooting](#troubleshooting)
- [Security and operational notes](#security-and-operational-notes)
- [Related repositories](#related-repositories)
- [References](#references)

## Features

The application combines **daily actions**, **progress feedback**, and **habit administration** in one interface.


| Feature | Description |
|---|---|
| Habit creation | Create habits with a title, frequency, and status. |
| Habit management | View, search, update, and delete habit definitions. |
| Complete Today | Mark habit activity on the current date using the backend completion API. |
| Dashboard | View today's date, active habits, completed count, and progress. |
| Weekly progress | Show per-habit completion count against a configured weekly target. |
| Per-habit streak | Display a sequence of consecutive completion dates. |
| Dashboard streak indicator | Show the largest calculated habit streak in the dashboard. |
| Seven-day heatmap | Display completion activity as colored squares for the most recent seven dates. |
| Week strip | Show the current surrounding days in a compact date component. |
| Responsive habit grid | Show multiple habit cards per row on bigger screens and a single column on narrow screens. |
| Manage Habits | Keep CRUD controls separate from the daily tracking dashboard. |

**Observed behavior:** After completing a habit and refreshing the page, the seven-day heatmap reflects the stored completion. This read-after-refresh behavior is verified; automatic refresh without reloading is not guaranteed by the current implementation.

## How the application fits together

### Request flow


1. A user opens the ALB hostname in a browser.
2. ALB forwards normal frontend routes to the React UI container, which serves static build assets through its web server.
3. React uses `axios` and API helpers to request habits and completion records from the FastAPI backend through the ALB's API routing.
4. FastAPI reads and writes records in DynamoDB.
5. The dashboard calculates metrics in the browser from the API responses.

### ALB routing

**Logical request paths:**

| Request | Destination |
|---|---|
| `/` and frontend assets | React UI ECS service |
| `/api/*` | FastAPI ECS service |
| `/docs`, `/openapi.json` | FastAPI documentation and OpenAPI routes |

The browser calls the FastAPI API separately. The frontend server does not require direct DynamoDB access.

## Technology stack

- **React:** Component-based frontend.
- **Create React App (`react-scripts`):** Development server, tests, and production build scripts.
- **JavaScript / JSX:** Application logic and components.
- **Material UI (`@mui/material`):** Responsive grids, cards, typography, chips, buttons, and progress indicators.
- **Axios:** HTTP requests to the API.
- **Docker:** Container packaging for deployment.
- **Amazon ECR:** Container image registry.
- **Amazon ECS Fargate:** Runs the UI container.
- **Application Load Balancer:** Serves the UI and forwards API paths to FastAPI.
- **GitHub Actions:** Automated image build and push workflow.
- **FastAPI + DynamoDB:** Separate backend and persistent data store; neither is part of this repository.

## Project structure

The tree below combines **files confirmed in our shared development snippets** with conventional Create React App files and deployment artifacts that should be checked against the latest Git checkout. It is not presented as a verified `tree` output.

```text
habit-ui/
|-- public/                       # React static assets (CRA convention)
|   `-- index.html                # HTML entry template (verify)
|-- src/
|   |-- api/
|   |   `-- habits.js             # Completion and habit API helpers (confirmed)
|   |-- components/
|   |   |-- Dashboard.js          # Fetch data; compute metrics; lay out cards (confirmed)
|   |   |-- HabitCard.js          # Show habit info and completion control (confirmed)
|   |   |-- HabitHeatmap.js       # Seven-day activity visualization (confirmed)
|   |   |-- WeekStrip.js          # Week/date strip (confirmed)
|   |   |-- StatsCard.js          # Small stat display card (confirmed)
|   |   |-- HabitForm.js          # Habit creation UI (reported in project)
|   |   |-- HabitList.js          # Habit list/management UI (reported in project)
|   |   `-- UpdateHabit.js        # Habit editing UI (reported in project)
|   |-- App.js                    # App composition (verify)
|   `-- index.js                  # React bootstrapping (verify)
|-- .github/
|   `-- workflows/                # CI workflow location if defined here (verify)
|-- Dockerfile                    # React build and web-server packaging (verify)
|-- package.json                  # npm scripts and dependencies
|-- package-lock.json             # Locked npm dependencies if tracked
|-- .gitignore                    # Git exclusions (verify)
|-- .env.example                  # Recommended non-secret template; create if absent
`-- README.md                     # This implementation guide
```

### Folder and file responsibilities

| Path | Responsibility | Implementation detail |
|---|---|---|
| `src/components/` | Reusable application screens and widgets | Displays the React UI using Material UI. |
| `src/api/habits.js` | Backend API client functions | Encapsulates calls such as `getCompletions()` and `completeHabit()`. |
| `src/components/Dashboard.js` | Page composition and derived metrics | Fetches habits/completions and passes per-habit values to cards. |
| `src/components/HabitCard.js` | Habit-level presentation and action | Renders status, weekly targets, streak and `HabitHeatmap`. |
| `src/components/HabitHeatmap.js` | Activity visualization | Looks up seven dates for one habit in fetched completion records. |
| `src/components/WeekStrip.js` | Date context | Renders a compact strip of days. |
| `src/components/StatsCard.js` | Overview statistics | Displays numeric values for dashboard summaries. |
| `public/` | Static browser files | Contains HTML and assets used by CRA if standard structure is retained. |
| `Dockerfile` | Container packaging | Builds/serves the production React bundle; check exact image stages. |
| `.github/workflows/` | Automation, if present | Should contain workflow definitions for building and publishing the UI image. |
| `package.json` | Dependency and command manifest | Defines `npm start`, `npm test`, `npm run build`, and other scripts. |

### How components exchange data

- `Dashboard.js` calls the backend habit endpoint and `getCompletions()`.
- `Dashboard.js` computes display values and passes `habitId`, `streak`, target/progress counts, and `completions` to `HabitCard.js`.
- `HabitCard.js` renders `HabitHeatmap.js` with `habitId` and `completions`.
- The completion button calls `completeHabit()` from the API helpers. In the observed UI, refreshing after the successful write retrieves the latest activity data.

### Confirm the actual file tree before publication

From the `habit-ui` repository root, you can inspect tracked files with:

```bash
git ls-files
```

On Windows Git Bash or Linux, this displays the tracked paths without including `node_modules/`. Replace any entries labeled **verify** with their actual paths before publishing the README.

## What we built and how we built it

The implementation evolved in five stages, from basic CRUD screens to an AWS-hosted activity dashboard.


This is a practical implementation record, not just a list of React commands.

### Phase 1: From CRUD screens to an application

We first created habit management screens for adding, viewing, updating and deleting habit definitions. Each habit carries a unique ID, a user ID, a title, a daily/weekly frequency and a status. React components invoke the FastAPI endpoints rather than connecting to DynamoDB directly.

### Phase 2: Store activity independently of definitions

A habit is not equivalent to a completion. Instead of updating an activity flag inside the habit record each day, we introduced a separate completion history through `GET /api/completions` and `POST /api/completions`. The backend persists those records in `habit-completions`. This makes it possible to show a history rather than only today's checkbox state.

### Phase 3: Build a useful dashboard

`Dashboard.js` loads both data sets on mount, derives habit counts and completion metrics, and feeds the display components with props. A `WeekStrip` gives date context; `StatsCard` provides numeric summaries; `HabitCard` displays frequency, progress, status and the completion action.

The main card layout was changed from a long vertical list into a responsive Material UI grid. On a desktop screen it shows two cards per row (`xs={12}`, `md={6}`), shortening the page, while retaining single-column behavior on smaller screens.

### Phase 4: Completion activity visualization

We added `HabitHeatmap.js` and passed `habitId` and the fetched `completions` array from `Dashboard.js` to `HabitCard.js` to `HabitHeatmap.js`. The component tests each of the past seven dates against completion history to color each square. We observed that recording a completion and refreshing the dashboard updated the corresponding square.

### Phase 5: Deploy a static frontend container

The React UI is developed with Create React App, built as static files, packaged in a Docker image, pushed to ECR using GitHub Actions, and hosted by an ECS Fargate UI service. The ALB exposes the UI and routes API traffic independently to FastAPI. Terraform in the other repositories defines the AWS resources and runtime wiring.

**What this documentation does not claim:** There was no confirmed automated frontend test suite, authentication system, HTTPS configuration, or automatic post-completion state refresh in the excerpts available. Do not mark these features as implemented without reviewing the code and deployed environment.

## Getting started locally

> **Start here** if you want to run the React development server. For a full frontend-and-backend walkthrough, continue to the [local end-to-end runbook](#local-end-to-end-runbook).


### Prerequisites

- Node.js and npm versions compatible with this repository's `package.json` and lockfile.
- A running instance of the `habit-api` backend, with its configured DynamoDB tables and AWS permissions.
- Network access from your browser to the API base URL.

### Install dependencies

```bash
npm ci
```

Use `npm install` if a compatible lockfile is not present, then commit the resulting lockfile for reproducible builds.

### Configure the API endpoint

Create `.env.local` in the repository root:

```dotenv
REACT_APP_API_BASE_URL=http://localhost:8000/api
```

This points to a locally running API with `/api`-prefixed routes. If your FastAPI routes are registered under `/api`, the complete request constructed by the UI will be `/api/habits`; if the local backend only exposes `/habits`, align the frontend base URL/path handling with the actual API routes.

### Start the frontend

```bash
npm start
```

Open <http://localhost:3000>. The development server reloads when code changes, and build/lint errors appear in the terminal or browser.

### Local dependency check

Before testing features, verify that the backend returns habits and completions and that browser requests are not blocked by CORS or failed routing. A running frontend alone does not imply that the backend is connected.

## Local end-to-end runbook

> **Important:** The local frontend is not a substitute for the API and database. It needs a reachable FastAPI service and its configured DynamoDB tables.


This sequence recreates the user-facing workflow on a development computer. The backend still requires valid DynamoDB configuration; the frontend alone cannot store records.

### Option A: Frontend with a locally running API

1. In the `habit-api` repository, configure the API's AWS region, DynamoDB table names and locally available AWS credentials/profile as required by **that** repository. Do not place those credentials in this UI repository.
2. Start the backend using its documented local Docker workflow. A representative command is below; verify the backend Dockerfile's exposed port and start command:

```bash
docker build -t habit-api .
docker run --rm -p 8000:8000 --env-file .env habit-api
```

3. In a browser, open `http://localhost:8000/docs` and inspect the **actual** API paths. If endpoints are `/habits` and `/completions` locally rather than `/api/habits` and `/api/completions`, use the correct base URL convention in the UI.
4. In the `habit-ui` repository, install and configure:

```bash
npm ci
```

Create `.env.local` in the UI root. For backend routes such as `/api/habits`, use:

```dotenv
REACT_APP_API_BASE_URL=http://localhost:8000/api
```

For backend routes such as `/habits`, use instead:

```dotenv
REACT_APP_API_BASE_URL=http://localhost:8000
```

This distinction matters because `Dashboard.js` appends `/habits` to the base URL. Check that `src/api/habits.js` follows the same convention. Restart `npm start` after changing `.env.local`.

5. Start the React dev server:

```bash
npm start
```

6. Open `http://localhost:3000`, create a habit, mark today complete, refresh, and inspect the progress card and heatmap. If requests fail in the browser but work in Swagger, inspect the backend's CORS configuration and the exact URL in DevTools → Network.

### Option B: Frontend container locally

**Use this only if the repository's production Dockerfile is present and accepts the correct API base URL at build time.** A representative build-argument pattern, if your Dockerfile defines `ARG REACT_APP_API_BASE_URL` and passes it to `npm run build`, is:

```bash
docker build --build-arg REACT_APP_API_BASE_URL=http://localhost:8000/api -t habit-ui:local .
docker run --rm -p 8080:80 habit-ui:local
```

Then open `http://localhost:8080` and inspect network requests. A browser-based React app connects to `localhost` on the **browser's machine**, not inside the container. Container-to-container Docker DNS names are not browser-resolvable API URLs. Be sure the local API allows that frontend origin if CORS applies.

**Note:** These Docker build arguments are illustrative; verify your actual Dockerfile before using them. Runtime `docker run -e REACT_APP_API_BASE_URL=...` does not update a Create React App bundle by itself.

## React environment variables

`Dashboard.js` constructs a request using:

```javascript
axios.get(`${process.env.REACT_APP_API_BASE_URL}/habits`)
```

The API helpers in `src/api/habits.js` should use a compatible base URL and route convention. For deployment behind an ALB that forwards `/api/*` to FastAPI, the configured base URL must match the application's actual route design.

**Important Create React App behavior:** Variables starting with `REACT_APP_` are embedded into the JavaScript bundle **at build time**, not dynamically read by the user's browser from ECS task environment variables after the image is built. Changing the base URL therefore usually requires a new frontend build/image (unless a separate runtime-config mechanism is implemented).

Do **not** store AWS keys, passwords, or other secrets in any `REACT_APP_*` variable. Browsers can inspect the bundled values.

Suggested `.env.example`:

```dotenv
REACT_APP_API_BASE_URL=http://localhost:8000/api
```

Keep machine-specific `.env.local` files out of version control.

## API integration

The frontend communicates with the backend for server-side persistence. These are the main endpoints discussed during the project; verify exact paths against the live FastAPI OpenAPI specification.

| Purpose | Expected operation |
|---|---|
| List habits | `GET /api/habits` |
| Create habit | `POST /api/habits` |
| Update habit | `PUT /api/habits/{user_id}/{habit_id}` |
| Delete habit | `DELETE /api/habits/{user_id}/{habit_id}` |
| Fetch completions | `GET /api/completions` |
| Record a completion | `POST /api/completions` |

**Example habit payload:**

```json
{
  "user_id": "harish",
  "habit_id": "reading",
  "title": "Reading",
  "frequency": "daily",
  "status": "active"
}
```

**Example completion payload:**

```json
{
  "habit_id": "reading",
  "completion_date": "2026-12-08"
}
```

A completion date uses the string form `YYYY-MM-DD`. The API stores completion history independently from the habit definitions.

## Dashboard components and data flow

### `Dashboard.js`

- Loads habits using `axios`.
- Loads completion history using `getCompletions()`.
- Calculates `totalHabits`, `activeHabits`, `dailyHabits`, `weeklyHabits`, `completedToday`, and `todayProgress`.
- Calculates habit streak values and passes them as props.
- Renders the week strip, habit cards, an overall progress card, and stat cards.
- Passes all completion records to each card so its heatmap can filter by habit.

### `HabitCard.js`

Receives properties including `habitId`, `title`, `frequency`, `status`, `weeklyCompleted`, `weeklyTarget`, `streak`, and `completions`.

Displays the habit name, frequency, streak, weekly progress indicator, status, completion action, and `HabitHeatmap`. The completion action calls the API helper `completeHabit()`.

### `HabitHeatmap.js`

Iterates over the most recent seven calendar dates and marks each date complete when any completion record matches both `habit_id` and `completion_date`. The colored cells are presentation of existing API data, not a separate database or API endpoint.

### `WeekStrip.js` and `StatsCard.js`

Provide reusable date navigation/display and dashboard numeric cards, keeping the main dashboard code easier to read.

## Streaks, weekly metrics, and heatmap behavior

These details document the existing UI logic and its limits so readers do not confuse a prototype metric with production-ready analytics.

**Streaks:** The initial algorithm counts backward through the latest consecutive completion dates returned for a habit. The historical implementation does **not** enforce the rule that the latest completion must be today or yesterday, so a streak displayed for an older sequence may look 'current' when it is not. Weekly habits also require different streak semantics (for example, consecutive scheduled weeks). Duplicate dates can interrupt the simple comparison algorithm unless deduplicated.

**Dashboard streak:** The metric presented as 'Current Streak' is the maximum computed per-habit streak, not a separate cross-habit streak.

**Weekly progress:** In the shared Dashboard code, `weeklyCompleted` is calculated from the total completion records supplied to the component; it is **not yet filtered to the current calendar week**. The UI label 'This Week' is therefore only accurate if the API response is already week-scoped. A future refinement should filter to a clearly defined week and cap/display over-target completion appropriately.

**Today progress:** The shared implementation divides the number of completion records matching the local date by the total number of habits. If duplicate completions are possible, this can overcount; a robust approach would count distinct completed active habits and treat weekly habits according to the chosen product rules.

**Heatmap:** The seven-day display uses local calendar date strings generated in `sv-SE` format. Confirm intended timezone behavior, especially when users and API services operate across timezones.

## Available scripts

These commands are retained from the original Create React App README:

### `npm start`
Runs the React development server. Open <http://localhost:3000>.

### `npm test`
Starts the configured test runner in interactive/watch mode. Actual available tests depend on the repository.

### `npm run build`
Produces an optimized production bundle in the `build/` directory. This bundle can be served by a static web server such as Nginx.

### `npm run eject`
**Use with caution:** permanently copies configuration/build tooling into the repository, making subsequent maintenance your responsibility. Ejecting is not needed for the described deployment workflow.

## Production build and containers

The UI is a static React bundle after `npm run build`. During the Habit Tracker project, the UI image was deployed to ECS Fargate and served on **container port 80**.

A typical container lifecycle is:

1. Install dependencies using the lockfile.
2. Build React with the correct public API base URL.
3. Copy the `build/` output to a static web-server image.
4. Expose port 80 in the container.
5. Push the image to ECR and deploy it through ECS.

The exact Dockerfile and Nginx configuration should be checked in the repository rather than copied from a generic example; for a single-page app, verify fallback routing for client-side URLs when relevant.

## CI/CD and AWS deployment

**Ownership of deployment steps:**

| Stage | Responsible location |
|---|---|
| Foundation: VPC, ALB, ECS cluster, ECR, IAM, DynamoDB | `habit-infra` |
| UI frontend source, Docker build definition | **This repository** |
| Build and push UI image to ECR | GitHub Actions workflow |
| Create/update ECS UI task definition and service | `habit-ecs-tasks` |

The overall sequence is:

1. Provision foundation with HCP Terraform and `habit-infra`.
2. Build/push both UI and API images to their ECR repositories.
3. Apply `habit-ecs-tasks` to create task definitions, ECS services, and logs.
4. Check healthy ALB targets and reachable UI/API.

Separating source repositories from deployment Terraform isolates application build changes from changes to long-lived AWS infrastructure. Container images should preferably be identified by immutable tags or digests for traceable releases; rebuilding a mutable `latest` image tag alone does not prove what running ECS tasks use.

### AWS runtime layout

- UI requests arrive at the ALB and route to the UI ECS service.
- The UI container serves static assets on port 80.
- Backend `/api/*` calls arrive at the same ALB and route to a separate FastAPI ECS service.
- DynamoDB access occurs through backend task credentials, not frontend browser code.
- UI and API logs are collected separately in CloudWatch.

## AWS deployment runbook

> **Deployment order matters:** foundational AWS resources must exist before GitHub Actions can push to ECR, and the required images should be present before the ECS services are started.


The steps here document the deployment order and concrete checks we used. They are deliberately separated by repository so it is clear which Terraform state owns each AWS resource.

### 1. Provision foundation with HCP Terraform

Open the HCP Terraform workspace associated with `habit-infra` and review/apply its configuration. Verify these resources exist before building or deploying images:

- VPC with public/private subnets and networking routes
- ALB with UI and API target groups plus listener rules
- ECS cluster
- UI and API ECR repositories
- ECS execution and task IAM roles
- `habit-habits` and `habit-completions` DynamoDB tables

HCP Terraform owns the infrastructure state in its workspace. Keep credentials out of GitHub source; for new setups, prefer OIDC-based short-lived provider credentials over static keys. The code and exact workspace configuration should be verified in `habit-infra`.

### 2. Build and push images using GitHub Actions

The UI's GitHub Actions workflow should perform these operations:

1. Check out the UI source code.
2. Supply `REACT_APP_API_BASE_URL` for the deployed ALB/API route **during the React build**.
3. Install dependencies and run the production build (directly or in Docker).
4. Authenticate to AWS/ECR with a configured role or properly scoped credentials.
5. Build, tag, and push the UI image to its provisioned ECR repository.

Repeat the equivalent workflow for `habit-api`. Confirm the expected artifact tags/digests in both ECR repositories. AWS documents the requirement to authenticate Docker to ECR before pushing images and to have the repository available.

If your UI and API are served behind the same ALB origin and the frontend code is designed for a relative API path, a relative `/api` base URL can avoid tying a frontend build to a particular ALB DNS name. This is a design suggestion; confirm it works with your existing API helper URL concatenation before applying it.

### 3. Apply `habit-ecs-tasks`

Open that repository's HCP Terraform workspace, confirm it reads outputs from `habit-infra`, and review/apply the deployment plan. It creates or updates:

- CloudWatch log groups for the UI and API
- ECS Fargate task definitions containing the ECR image URLs, ports and logging config
- ECS UI and API services with the intended subnets, security groups and target groups

In our documented target configuration, the UI listens on container port **80** and the API on port **8000**. Fargate tasks use `awsvpc`; ALB target groups for these tasks should be `ip` type. Check the API task role can access the DynamoDB tables; the execution role has different permissions.

### 4. Verify the deployment in AWS

Using the AWS Management Console:

1. **ECR:** Verify that both images exist at the tags referenced by the current task definitions.
2. **ECS → Cluster → Services:** Verify UI and API services reach their desired running task count. Review deployment and service events.
3. **ECS → Tasks:** Verify specific running task-definition revisions and container health/status.
4. **EC2 → Target Groups:** Confirm UI and API targets are healthy. Diagnose unhealthy targets using their reason codes, listener routing, ports and security groups.
5. **CloudWatch Logs:** Inspect separate UI and API log groups when builds start but application calls fail.
6. **Browser:** Open the ALB hostname for the dashboard and `/docs` for the API. Create a test habit, record a completion, refresh and verify it persists in the heatmap.

### 5. Changing code after the first deployment

- Commit a frontend change and trigger the UI image build/push workflow.
- Confirm the new image is in ECR with an explicit tag/digest.
- Update the ECS task definition to that immutable image reference and deploy through the owned Terraform workflow. If relying on mutable `latest`, make sure a new ECS deployment happens, and verify its running digest.
- The ALB and VPC should not need to be recreated for ordinary frontend changes.
- After the deployment completes, check UI behavior and API calls again.

### 6. Rollback guidance

Preserve the previous working image tag/digest and task-definition revision. To roll back, point the ECS UI service at the last known-good revision through the infrastructure owner's deployment process, confirm task health, and perform browser smoke tests. Avoid manually changing ECS resources without reconciling the Terraform configuration, since it can create configuration drift.

## Testing and validation

**Local smoke tests**

- Run `npm start` and open the dashboard.
- Confirm habit creation/listing works against the intended API.
- Mark a habit complete; refresh and observe completion history and heatmap values.
- View cards at narrow and desktop widths to validate grid behavior.
- Run `npm test` for any tests included in the repository.
- Run `npm run build` before a deployment.

**Deployed smoke tests**

- Open the ALB root and confirm the dashboard loads.
- Open the backend `/docs` route and confirm FastAPI documentation loads.
- Check browser Network tools for failed API requests.
- Verify the UI and API ECS target groups show healthy tasks.
- Confirm a newly recorded completion remains after refresh.

## Reprovisioning and teardown

This is a learning project, so recreating a full working AWS environment is a meaningful objective. The safe dependency order is:

| Build/rebuild | Teardown |
|---|---|
| Apply `habit-infra` | Destroy `habit-ecs-tasks` first |
| Build/push UI and API images | Decide whether ECR images and DynamoDB records should be retained/backed up |
| Apply `habit-ecs-tasks` | Destroy `habit-infra` afterward |
| Run smoke tests | Confirm AWS resources and costs are actually gone |

Destroying the environment does **not** automatically guarantee zero AWS charges, and deleting DynamoDB tables can erase habit data. Review lingering storage, logs, elastic IPs and other account resources as well as backups and retention settings before teardown.

## Troubleshooting

Use browser DevTools for frontend request failures, ECS service events for deployment failures, and CloudWatch logs for container/runtime errors.


| Symptom | Suggested checks |
|---|---|
| Blank dashboard | Browser console errors, JavaScript bundle load, API base URL, and response status. |
| Habit cards appear but don't update | API response data, completion persistence, and refresh behavior. |
| HTTP 404 with Nginx page on API call | ALB listener path rules and whether the request actually reaches FastAPI. |
| CORS error locally | Backend CORS origins and use of the correct API URL/port. |
| UI container is healthy but page is stale | ECS running image digest, GitHub Actions build stage, cache, and release tag. |
| Heatmap does not change until refresh | Current design fetches completions on dashboard mount; add a completion refresh callback or state update for immediate changes. |
| Unexpected zero/old streak | Sort/deduplicate dates and check whether streak should end today or yesterday. |
| Weekly count seems too large | Current component counts all fetched completion records unless the backend scopes responses. |
| Progress exceeds 100% | Duplicate completion records may increase counts; count distinct completed habits and bound percentage. |

## Security and operational notes

Keep the distinction clear: **React runs in the browser**, while **FastAPI accesses AWS resources using its ECS task role**.


- **Never** store access keys, passwords, or IAM secrets in React source, `.env` client variables, or frontend images.
- Frontend code runs in users' browsers, so API URLs and other bundled variables are public information.
- Use backend IAM task roles to authorize DynamoDB access.
- Do not rely on hiding UI buttons as authorization; enforce access and validation in the API.
- Protect access to any publicly exposed API and enable HTTPS if deploying beyond a controlled learning environment.
- Stop or destroy learning infrastructure only after accounting for DynamoDB data retention and potential charges.

## Related repositories

- **`habit-infra`**: Modular AWS foundation defined with Terraform/HCP Terraform.
- **`habit-ecs-tasks`**: ECS services, task definitions, and CloudWatch log groups.
- **`habit-api`**: FastAPI backend, habit CRUD, and completion persistence.
- **`habit-ui`**: This frontend application.

## References

- [Create React App getting started](https://create-react-app.dev/docs/getting-started/)
- [Create React App available scripts](https://create-react-app.dev/docs/available-scripts/)
- [Create React App environment variables](https://create-react-app.dev/docs/adding-custom-environment-variables/)
- [Material UI Grid](https://mui.com/material-ui/react-grid/)
- [AWS ECS / Application Load Balancer](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/alb.html)

## Author

**Harish Kemkar**  
Habit Tracker | Cloud-Native Learning Project
