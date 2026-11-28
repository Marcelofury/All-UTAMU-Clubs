# Report Notes — Cloud DevOps Coursework

Final group report with screenshot placeholders: [`REPORT.md`](REPORT.md).

Project: **Cloud DevOps Student Task & Course Tracker** — a static single-page application delivered with Terraform (Infrastructure as Code) and GitHub Actions (CI/CD) to Amazon S3.

This file contains the material you can quote directly in the written report for **Task 1 (requirements and AWS service justification)**, **Task 3 (Terraform state management)** and the **Task 4 live demo script**.

---

## Task 1 — Problem statement and requirements

### Problem statement

A coursework web application must be delivered reliably and repeatedly without manual console work. The traditional approach — uploading files by hand through the AWS console — is slow, error-prone, impossible to review and impossible to reproduce. This project replaces that process with a pipeline in which:

1. application code and infrastructure are stored together in Git;
2. every pull request is automatically tested and validated before merge;
3. every push to `main` converges the AWS account to the state declared in Terraform and syncs the static files;
4. anyone with the repository and the documented prerequisites can reproduce the same deployment.

The application itself solves a student-facing problem: coursework tasks, deadlines and deployment knowledge are scattered across notes and chat threads. The tracker provides one dashboard with live counters, a persistent task list and a deployment-information view, served as a static site so there is no server to maintain.

### Functional requirements

| ID | Requirement | Implementation |
|---|---|---|
| FR1 | Provide three navigable sections | `app/index.html` has `#dashboard`, `#task-manager`, `#system-info` plus a primary nav; `app.js` toggles the `hidden` attribute and active states. |
| FR2 | Show a live status summary and counters | `summarizeTasks()` computes total, active, completed and percentage; `render()` updates the four stat cards, progress bar and status copy on every change. |
| FR3 | Add, filter, toggle and delete tasks | `#task-form` adds tasks, `[data-filter]` buttons filter by all/active/completed, toggle and delete buttons dispatch through `toggleTask()` / `deleteTask()`. |
| FR4 | Persist tasks between reloads | `saveTasks()` / `loadTasks()` use the `cloud-devops-tracker.tasks.v1` key in `localStorage`, with defensive parsing of corrupt data. |
| FR5 | Display build metadata prominently | Exact string `Version: v1.0.0 | Build: #100` appears in the header, footer and system-information panel. |
| FR6 | Respond to different screen sizes | `styles.css` uses fluid grids (`auto-fit`/`minmax`) and a 640 px breakpoint; nav scrolls horizontally on small screens. |
| FR7 | Provision the website declaratively | `terraform/main.tf` declares the bucket, website configuration, public access block and bucket policy. |
| FR8 | Automate tests and deployment | `ci.yml` runs on pull requests; `cd.yml` runs on pushes to `main` and syncs `app/` to the bucket. |

### Non-functional requirements

| ID | Requirement | How it is met |
|---|---|---|
| NFR1 | Zero runtime/dependency cost for tests | `app/package.json` has no `dependencies` or `devDependencies`; tests use Node's built-in `node:test` and `node:assert`. |
| NFR2 | Deterministic tooling | Node 20 in CI, Terraform pinned to 1.9.8, AWS provider constrained to `~> 5.0`. |
| NFR3 | Security of credentials | No keys in code; three GitHub repository secrets (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`). Secrets are masked in logs. |
| NFR4 | Least exposure | Public access is read-only on objects via an explicit bucket policy; ACLs remain blocked; no public write permission is granted. |
| NFR5 | Reproducibility | One `terraform init/apply` path, one `aws s3 sync` command, output values consumed instead of hard-coded bucket names in the deploy step. |
| NFR6 | Reviewability | Infrastructure changes arrive as pull requests that must pass `npm test` and `terraform validate` before merge. |
| NFR7 | Fast feedback | CI has no AWS credentials and runs `terraform init -backend=false`, so validation needs no cloud access and finishes quickly. |
| NFR8 | Auditability | Terraform state is stored remotely with versioning enabled, so previous state revisions can be recovered. |

### AWS service justification

**Amazon S3 (static website hosting).** The application is entirely static HTML/CSS/ES modules — there is no server-side rendering, database or runtime secret. S3 website hosting serves those files directly at very low cost, scales to arbitrary traffic without capacity planning and needs no patching or load balancer. The `index_document` setting provides the entry point, and `error_document = index.html` keeps navigation robust. The trade-off is that the classic S3 website endpoint supports HTTP only; HTTPS would require placing a CloudFront distribution with an ACM certificate in front of the bucket (a documented future improvement, deliberately out of scope for this coursework).

**IAM and bucket policy.** Access control is expressed in two layers. The `aws_s3_bucket_public_access_block` resource blocks public ACLs (`block_public_acls = true`, `ignore_public_acls = true`) but allows a bucket policy (`block_public_policy = false`, `restrict_public_buckets = false`). The `aws_iam_policy_document` data source then grants only `s3:GetObject` on `bucket_arn/*` to everyone. This is safer than ACL-based `public-read`: the policy is versioned in Git, reviewable in a pull request, scoped to read-only, and cannot be changed by an end user. Note that the **account-level** S3 Block Public Access setting must also permit public bucket policies, otherwise AWS rejects the policy at apply time. The CI/CD principal itself is an IAM user (or role) whose access keys are stored as GitHub secrets; in a production account these should be replaced by GitHub OIDC federation and a role with a policy limited to the state bucket and the website bucket.

**Why not EC2/ECS/CloudFront here?** The earlier UTAMU Tech Clubs Hub project used ECS Fargate because it had a React build served by nginx. This coursework app compiles to three static files, so a container, load balancer and ECS cluster would add cost and operational complexity without adding functionality. S3 is the smallest sufficient service.

### Reproducibility checklist

1. Install Node.js 20+ and Terraform 1.5+ (CI uses 1.9.8), and configure AWS credentials locally.
2. The state bucket already exists as `my-coursework-tfstate-2026` in **eu-north-1 (Stockholm)** and is intentionally **not** managed by this Terraform configuration. If recreating it in another account:
   ```powershell
   aws s3api create-bucket --bucket my-coursework-tfstate-2026 --region eu-north-1 --create-bucket-configuration LocationConstraint=eu-north-1
   aws s3api put-bucket-versioning --bucket my-coursework-tfstate-2026 --versioning-configuration Status=Enabled
   ```
3. From `terraform/`, run `terraform fmt -check`, `terraform init`, `terraform validate`, `terraform plan`, `terraform apply -auto-approve`.
4. From `app/`, run `npm test` (no `npm install` needed).
5. In GitHub, add repository secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION` (set the region to `eu-north-1`); push to `main` and observe the CD workflow.
6. Verify with `terraform output -raw website_endpoint` and open the URL in a browser.

The only environment-specific inputs are the two bucket names (state bucket in `providers.tf`, app bucket in `variables.tf`) and the region (`AWS_REGION` secret / `aws_region` variable). Everything else is pinned in code.

---

## Task 3 — Terraform state management and the S3 remote backend

**What state is.** Terraform records the mapping between configuration addresses (for example `aws_s3_bucket.website`) and real AWS objects in a state file. It also stores resource attributes such as the bucket ARN and the generated website endpoint that are needed to plan updates and to destroy resources safely. Without state, a second `terraform apply` would try to create the bucket again.

**Why local state is unsuitable here.** A local `terraform.tfstate` would live on one laptop, would be lost if that machine changed, could drift from what CI applied, and could be edited by two people at once. A **remote backend** stores the state in a shared location so every developer and the CD runner see the same source of truth.

**The chosen backend.** `terraform/providers.tf` declares:

```hcl
backend "s3" {
  bucket = "my-coursework-tfstate-2026"
  key    = "coursework/terraform.tfstate"
   region = "eu-north-1"
}
```

The state file is therefore `s3://my-coursework-tfstate-2026/coursework/terraform.tfstate`. The `key` acts as a namespace, so several projects can share one state bucket safely. The bucket must exist **before** `terraform init` — Terraform cannot create its own backend — which is why the bucket was created manually in eu-north-1 with versioning enabled. Versioning is important: if a bad apply corrupts the state, an earlier object version can be restored. Server-side encryption should also be enabled on that bucket for a production account.

**How the workflows treat the backend.** CI deliberately runs `terraform init -backend=false`: `terraform validate` only checks syntax and provider schemas, so no state and no AWS credentials are needed. CD runs a normal `terraform init`, which downloads the AWS provider, connects to the S3 backend, reads the state, and then `terraform apply -auto-approve` calculates the diff against reality. The deploy step reads `terraform output -raw bucket_id` rather than duplicating the bucket name, so the sync always targets the bucket Terraform actually manages.

**Concurrency and locking.** Two applies at the same time could corrupt state. Terraform 1.10+ supports native S3 state locking with `use_lockfile = true`; older versions used a DynamoDB lock table. This project pins Terraform 1.9.8 and relies on the simple rule that applies happen only from the single `main` branch workflow, with pull requests limited to validation. If parallel applies are ever introduced, add native locking (and upgrade the pinned version) or a DynamoDB-based lock table.

**State hygiene.** Never commit `.terraform/` directories or `*.tfstate` files (see `.gitignore`). Never hand-edit state — use `terraform state mv`, `import` or `rm` commands instead. Secrets do not belong in outputs; the outputs here expose only a public URL and a bucket name. If the app bucket is ever deleted outside Terraform, `terraform refresh`/`plan` detects the drift and proposes to recreate it.

**Teardown order.** `terraform destroy` removes the website bucket, policy and website configuration but never the state bucket, because the backend bucket is intentionally outside this configuration. Empty the state bucket only when the project is permanently retired.

---

## Task 4 — CI/CD evidence checklist

In this repository the workflow files are at the **repository root** (`.github/workflows/`) because GitHub does not detect nested workflow files. Their working directories are `cloud-coursework/app` and `cloud-coursework/terraform`.

Capture these screenshots for the report:

| Evidence | Where to capture |
|---|---|
| `terraform fmt -check`, `init`, `validate`, `plan`, `apply` | Local terminal, run inside `terraform/`. |
| CI green on pull request | GitHub PRChecks tab: **Test web app** and **Validate Terraform** both green. |
| CD green on merge | GitHub Actions run on `main`: **Deploy to S3** job green. |
| v1.0.0 live | Browser showing the header badge `Version: v1.0.0 | Build: #100`. |
| v1.0.1 live | Browser after hard refresh showing `Version: v1.0.1 | Build: #100`. |

Suggested draw.io diagram text: `Developer → GitHub → GitHub Actions (CI/CD) → Terraform → AWS S3 → User Browser`, with a second arrow from the S3 state bucket back to Terraform labelled `remote state`.

---

## Live demo script (v1.0.0 → v1.0.1)

1. Open the live S3 website URL in a browser and screenshot the header badge `Version: v1.0.0 | Build: #100`.
2. On a local clone of `main`, replace **every** `v1.0.0` in `app/index.html` with `v1.0.1` (header badge, footer badge and the Release entry in System Info).
3. Commit and push:
   ```powershell
   git add app/index.html
   git commit -m "Release v1.0.1"
   git push origin main
   ```
4. Open **Actions** and wait roughly 30 seconds for the CD workflow to go green. It runs `terraform apply -auto-approve` (a no-op because infrastructure is unchanged) and then `aws s3 sync` with `--delete`.
5. Hard-refresh the browser with **Ctrl+Shift+R** (this bypasses the cached `index.html`) and screenshot `Version: v1.0.1 | Build: #100`.
6. **Reset before class** — replace `v1.0.1` with `v1.0.0` again in `app/index.html`, commit as `Reset demo to v1.0.0`, and push to `main`. Wait for CD to go green and verify the live badge reads v1.0.0.

Why this works: the S3 website endpoint serves the current object immediately; the browser is the only layer that can cache `index.html`, so a hard refresh proves the new object was actually uploaded by the workflow rather than showing a cached page.
