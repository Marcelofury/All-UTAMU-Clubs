# Cloud DevOps Coursework Report

## Group details

| # | Member name |
|---|---|
| 1 | Butera Marcel |
| 2 | Mubbala Paul |
| 3 | Kiretwa Nicodem |
| 4 | Otim Michael |
| 5 | Tinkamanyire Gilbert |

**GitHub repository:** https://github.com/Marcelofury/All-UTAMU-Clubs  
**Coursework folder:** `cloud-coursework/` (branch `feat/setup`, merged into `main`)

| Field | Value |
|---|---|
| Project | Cloud DevOps Student Task & Course Tracker |
| Repository | https://github.com/Marcelofury/All-UTAMU-Clubs (folder `cloud-coursework/`) |
| AWS region | `eu-north-1` (Europe / Stockholm) |
| Static site bucket | `all-utamu-clubs-coursework-app-2026` |
| Terraform state bucket | `my-coursework-tfstate-2026`, key `coursework/terraform.tfstate` |
| Live website | http://all-utamu-clubs-coursework-app-2026.s3-website.eu-north-1.amazonaws.com |
| Date | 28 November 2026 |

> All screenshots referenced below should be pasted into the marked screenshot areas. Suggested storage folder: `docs/screenshots/`.

---

## 1. Task 1 — Problem statement, requirements and AWS justification

### Problem statement

Manual deployment through the AWS console is slow, unreviewable and impossible to reproduce reliably. This project replaces it with a Git-centred workflow: application code and infrastructure live in one repository, pull requests are automatically tested and validated, and every push to `main` converges AWS to the declared state and syncs the static files.

The application solves a student problem as well: coursework tasks and deployment knowledge are normally scattered across notes and chat threads. The tracker provides a single dashboard with live counters, a persistent task list and a deployment-information view.

### Functional requirements

| ID | Requirement | Implementation |
|---|---|---|
| FR1 | Three working, navigable sections | `#dashboard`, `#task-manager`, `#system-info` with primary navigation in `app/index.html` |
| FR2 | Live counters and status summary | `summarizeTasks()` feeds four stat cards, a progress bar and a status message |
| FR3 | Add, filter, toggle and delete tasks | Form, filter buttons and per-task buttons handled in `app/app.js` |
| FR4 | Persistence across reloads | `localStorage` key `cloud-devops-tracker.tasks.v1`, with defensive parsing |
| FR5 | Prominent version badge | `Version: v1.0.0 | Build: #100` in header and footer (also in System Info) |
| FR6 | Responsive layout | Fluid CSS grids and a 640 px breakpoint |
| FR7 | Declarative infrastructure | Four Terraform files in `cloud-coursework/terraform/` |
| FR8 | Automated CI/CD | `ci.yml` on pull requests, `cd.yml` on pushes to `main` |

### Non-functional requirements

| ID | Requirement | How it is met |
|---|---|---|
| NFR1 | Zero external test dependencies | Node built-in `node:test`; `npm test` runs 11 tests |
| NFR2 | Deterministic tooling | Node 20 in CI, Terraform pinned to 1.9.8, AWS provider `~> 5.0` |
| NFR3 | Credential safety | Keys only in GitHub secrets, masked in logs, never in source files |
| NFR4 | Least exposure | Public read-only bucket policy; ACLs remain blocked |
| NFR5 | Reproducibility | One `terraform init/apply` path and one `aws s3 sync` command |
| NFR6 | Reviewability | Infrastructure changes arrive through pull requests with green checks |
| NFR7 | Fast CI | `terraform init -backend=false` needs no AWS credentials |
| NFR8 | Auditable state | Versioned S3 remote backend keeps previous state revisions |

### AWS service justification

**Amazon S3.** The application is pure static HTML/CSS/JS, so S3 website hosting serves it directly with no server, patching or capacity planning, at minimal cost. The classic website endpoint is HTTP-only; HTTPS would require CloudFront with ACM, noted as a future improvement.

**IAM and bucket policies.** Public access is granted only through a Terraform-managed bucket policy allowing `s3:GetObject` on `bucket_arn/*`. Public ACLs stay blocked. The CI/CD principal is an IAM user whose access keys are stored as GitHub secrets; a production account should replace these with GitHub OIDC and a least-privilege role. Account-level S3 Block Public Access must allow public bucket policies.

**Why not ECS/EC2?** The app compiles to three static files, so containers, load balancers and servers would add cost and complexity without adding functionality.

---

## 2. Task 2 — Web application

`cloud-coursework/app/` contains `index.html`, `styles.css`, `app.js` and `tests/app.test.js`. There is no build step and no runtime dependency.

- **Dashboard Overview** — total, active, completed and percentage counters update instantly.
- **Task Manager** — add, filter (all/active/completed), toggle complete and delete; persisted in `localStorage`.
- **System & Deployment Info** — architecture, remote state location, build metadata and pipeline behaviour.
- **Version badge** — exactly `Version: v1.0.0 | Build: #100` in both header and footer; changed to v1.0.1 for the live demo.

`npm test` (Node built-in runner) passes **11/11 tests** covering HTML structure, version badges and core task logic.

**[SCREENSHOT AREA 01 — npm test output]**
_Paste the terminal screenshot showing 11 passing tests here. Suggested file: `docs/screenshots/01-npm-test.png`._

---

## 3. Task 3 — Terraform Infrastructure as Code

Files: `providers.tf`, `variables.tf`, `main.tf`, `outputs.tf` in `cloud-coursework/terraform/`.

Resources provisioned:

| Resource | Purpose |
|---|---|
| `aws_s3_bucket.website` | Hosts the static files |
| `aws_s3_bucket_website_configuration.website` | `index.html` document plus SPA-style error document |
| `aws_s3_bucket_public_access_block.website` | Blocks ACLs, allows a public bucket policy |
| `aws_s3_bucket_policy.public_read` | Allows public `s3:GetObject` |
| Outputs | `website_endpoint` (full `http://` URL) and `bucket_id` |

### Terraform state management

Terraform state maps configuration addresses to real AWS objects and stores attributes such as bucket ARN and website endpoint. Local state would be machine-bound and easy to lose or drift, so the S3 backend stores it at `s3://my-coursework-tfstate-2026/coursework/terraform.tfstate` in `eu-north-1`. The bucket must exist before `terraform init`, so it was created manually with versioning enabled. CI uses `init -backend=false` for validation without credentials; CD performs a normal `init`, reads the shared state, and applies the diff. State files are never committed (`.gitignore`) and should never be hand-edited. Native S3 locking is a documented next step (Terraform 1.10+).

### Commands executed in AWS CloudShell

```bash
cd cloud-coursework/terraform
terraform fmt -check
terraform init
terraform validate
terraform plan
terraform apply -auto-approve
terraform output -raw website_endpoint
terraform output -raw bucket_id
```

**[SCREENSHOT AREA 02 — terraform fmt -check]**
_Paste terminal screenshot here. Suggested file: `docs/screenshots/02-fmt-check.png`._

**[SCREENSHOT AREA 03 — terraform init]**
_Paste terminal screenshot showing successful backend initialisation. Suggested file: `docs/screenshots/03-init.png`._

**[SCREENSHOT AREA 04 — terraform validate]**
_Paste terminal screenshot showing “Success! The configuration is valid”. Suggested file: `docs/screenshots/04-validate.png`._

**[SCREENSHOT AREA 05 — terraform plan]**
_Paste terminal screenshot showing the planned S3 resources. Suggested file: `docs/screenshots/05-plan.png`._

**[SCREENSHOT AREA 06 — terraform apply]**
_Paste terminal screenshot showing apply complete with outputs. Suggested file: `docs/screenshots/06-apply.png`._

---

## 4. Task 4 — CI/CD pipelines

| Workflow | Trigger | Jobs |
|---|---|---|
| `ci.yml` | `pull_request` → `main` | `test-app` (`npm test` on Node 20) and `validate-terraform` (`fmt -check`, `init -backend=false`, `validate`) |
| `cd.yml` | `push` → `main` | Configure AWS credentials from secrets, `terraform init`, `terraform apply -auto-approve`, read `bucket_id`, `aws s3 sync ./cloud-coursework/app` |

Workflows are at the **repository root** (`.github/workflows/`) because GitHub does not detect nested workflow files. Required repository secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION=eu-north-1`.

Verified run history:

- CI on PR #1: **success** — https://github.com/Marcelofury/All-UTAMU-Clubs/actions/runs/46142292635
- CD on `Release v1.0.1` (attempt 2 after granting S3 IAM access): **success** — https://github.com/Marcelofury/All-UTAMU-Clubs/actions/runs/46143886428

**[SCREENSHOT AREA 07 — CI green on pull request]**
_Paste the PR Checks tab showing both green jobs. Suggested file: `docs/screenshots/07-ci-green.png`._

**[SCREENSHOT AREA 08 — CD green on main]**
_Paste the Actions run showing the Deploy to S3 job green. Suggested file: `docs/screenshots/08-cd-green.png`._

---

## 5. Live demo — v1.0.0 to v1.0.1

1. Open the live S3 URL and capture the v1.0.0 header badge.
2. Replace every `v1.0.0` with `v1.0.1` in `cloud-coursework/app/index.html` (and keep the test expectation in sync).
3. Commit `Release v1.0.1` and push to `main` (commit `51c887b`).
4. Wait ~30 seconds for CD to go green; it runs `terraform apply` (no-op) and `aws s3 sync` with `--delete`.
5. Hard-refresh with **Ctrl+Shift+R** and confirm `Version: v1.0.1 | Build: #100`.
6. Verify the object itself from CloudShell:

```bash
BUCKET=$(terraform -chdir=cloud-coursework/terraform output -raw bucket_id)
URL=$(terraform -chdir=cloud-coursework/terraform output -raw website_endpoint)
aws s3 cp "s3://$BUCKET/index.html" - | grep -o 'Version: v[^<]*'
curl -s "$URL" | grep -o 'Version: v[^<]*'
```

7. Reset to v1.0.0 before class and repeat the push/verification.

**[SCREENSHOT AREA 09 — live v1.0.0]**
_Paste browser screenshot showing header badge v1.0.0. Suggested file: `docs/screenshots/09-live-v100.png`._

**[SCREENSHOT AREA 10 — live v1.0.1]**
_Paste browser screenshot showing header badge v1.0.1. Suggested file: `docs/screenshots/10-live-v101.png`._

**[SCREENSHOT AREA 11 — CLI verification]**
_Paste CloudShell screenshot showing the grep/curl output for v1.0.1. Suggested file: `docs/screenshots/11-cli-verify.png`._

---

## 6. Architecture diagram

PlantUML source: [`architecture.puml`](architecture.puml). Draw the same flow in draw.io and paste the exported image into the area below:

`Developer → GitHub → GitHub Actions (CI/CD) → Terraform → AWS S3 → User Browser`

Add a second arrow from the S3 **state** bucket back to Terraform labelled `remote state`.

**[SCREENSHOT AREA 12 — draw.io architecture diagram]**
_Paste exported diagram here. Suggested file: `docs/screenshots/12-architecture.png`._

---

## 7. Screenshot index

| Area | Evidence | Suggested file |
|---|---|---|
| 01 | `npm test` passing | `01-npm-test.png` |
| 02 | `terraform fmt -check` | `02-fmt-check.png` |
| 03 | `terraform init` | `03-init.png` |
| 04 | `terraform validate` | `04-validate.png` |
| 05 | `terraform plan` | `05-plan.png` |
| 06 | `terraform apply` | `06-apply.png` |
| 07 | CI green on PR | `07-ci-green.png` |
| 08 | CD green on main | `08-cd-green.png` |
| 09 | Live v1.0.0 | `09-live-v100.png` |
| 10 | Live v1.0.1 | `10-live-v101.png` |
| 11 | CLI verification | `11-cli-verify.png` |
| 12 | Architecture diagram | `12-architecture.png` |

---

## 8. Conclusion and next steps

The project demonstrates a complete IaC + CI/CD workflow: a responsive static application, eleven automated tests, Terraform-managed S3 infrastructure with versioned remote state, pull-request validation, and automated deployment on merge. The live version change from v1.0.0 to v1.0.1 proved the pipeline works end to end.

Future improvements: HTTPS via CloudFront + ACM, GitHub OIDC instead of long-lived keys, native S3 state locking, and least-privilege IAM policies limited to the two buckets.
