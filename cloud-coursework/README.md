# Cloud DevOps Coursework — Static Site, Terraform & GitHub Actions

A production-style coursework project: a responsive **Cloud DevOps Student Task & Course Tracker** served from **Amazon S3**, provisioned with **Terraform** using an **S3 remote backend**, and delivered by **GitHub Actions** CI/CD.

The final group report (with screenshot placeholders) is [`docs/REPORT.md`](docs/REPORT.md); supporting notes are in [`docs/REPORT_NOTES.md`](docs/REPORT_NOTES.md).

## Repository layout

```
All-UTAMU-Clubs/
├── .github/workflows/          # GitHub only detects workflows at the repository root
│   ├── ci.yml                  # PR → npm test + terraform fmt/init -backend=false/validate
│   └── cd.yml                  # push main → terraform apply + aws s3 sync
└── cloud-coursework/
    ├── app/                    # Static website (no build step, no runtime dependencies)
    │   ├── index.html          # Three sections + v1.0.0 badges in header and footer
    │   ├── styles.css          # Responsive dark theme
    │   ├── app.js              # ES module: testable logic + guarded DOM initialisation
    │   ├── package.json        # "test": "node --test" — zero dependencies
    │   └── tests/app.test.js   # HTML structure, version badges and task logic tests
    ├── terraform/
    │   ├── providers.tf        # AWS provider + S3 remote backend
    │   ├── variables.tf        # aws_region, bucket_name, environment
    │   ├── main.tf             # Bucket, website config, public access block, policy
    │   └── outputs.tf          # website_endpoint and bucket_id
    ├── docs/REPORT_NOTES.md    # Task 1, Task 3 and demo script
    ├── README.md
    └── .gitignore
```

The root workflows use `cloud-coursework/app` and `cloud-coursework/terraform` as their working directories. If this folder is later split into a standalone repo, move the workflows into that repo's `.github/workflows/` and change the paths back to `app/` and `terraform/`.

## Prerequisites

- Node.js 20 or newer (tests use the built-in `node:test` runner; no `npm install` required)
- Terraform 1.5 or newer (CI/CD pins 1.9.8)
- AWS CLI configured with credentials that can create S3 buckets and write objects
- A bucket for Terraform state, created once before running `init` (see bootstrap below)
- S3 account-level Block Public Access must allow public bucket policies

## 1. Remote state bucket (already created)

The backend bucket `my-coursework-tfstate-2026` already exists in **eu-north-1 (Stockholm)**, and the backend is configured with the same region. Skip this step unless you need to recreate it in another account:

```powershell
aws s3api create-bucket --bucket my-coursework-tfstate-2026 --region eu-north-1 --create-bucket-configuration LocationConstraint=eu-north-1
aws s3api put-bucket-versioning --bucket my-coursework-tfstate-2026 --versioning-configuration Status=Enabled
```

The website bucket name is a variable; change `bucket_name` in `terraform/variables.tf` if `all-utamu-clubs-coursework-app-2026` is already taken.

## 2. Run locally

```powershell
cd app
npm test
cd ../terraform
terraform fmt -check
terraform init
terraform validate
terraform plan
terraform apply -auto-approve
terraform output -raw website_endpoint
```

The project default region is `eu-north-1`. If you need a different one locally, set `$env:AWS_REGION = "your-region"` before running Terraform, or pass `-var="aws_region=your-region"`. Keep the backend `region` in `terraform/providers.tf` equal to the region of the state bucket.

To upload the site manually (normally CD does this):

```powershell
aws s3 sync ./app "s3://$(terraform -chdir=terraform output -raw bucket_id)" --delete --exclude "tests/*" --exclude "package.json" --exclude "package-lock.json" --exclude "node_modules/*"
```

## 3. GitHub setup

This project is committed to `Marcelofury/All-UTAMU-Clubs` on branch `feat/setup`. The CI/CD workflows are at the **repository root** (`.github/workflows/`) because GitHub does not detect nested workflow files.

Add the three secrets used by the CD workflow in **Settings → Secrets and variables → Actions** (or with `gh` after `gh auth login`; each command prompts for the value):

```powershell
gh secret set AWS_ACCESS_KEY_ID
gh secret set AWS_SECRET_ACCESS_KEY
gh secret set AWS_REGION
```

Use `eu-north-1` for the `AWS_REGION` secret.

## 4. Exercise the pipeline

```powershell
git checkout feat/setup
git push -u origin feat/setup
gh pr create --fill --base main --head feat/setup
```

Screenshot the two green CI checks on the PR (**Test web app**, **Validate Terraform**), merge the PR, then screenshot the green CD workflow (**Deploy to S3**) and the live site.

## 5. Live version update demo

Change every `v1.0.0` in `app/index.html` to `v1.0.1`, commit to `main`, wait ~30 seconds for CD, then hard-refresh (**Ctrl+Shift+R**) the browser. Reset to `v1.0.0` before class. Full step-by-step script: `docs/REPORT_NOTES.md`.

## CI/CD behaviour

| Workflow | Trigger | Jobs |
|---|---|---|
| `ci.yml` | `pull_request` → `main` | `test-app` (`npm test` on Node 20), `validate-terraform` (`fmt -check`, `init -backend=false`, `validate`) |
| `cd.yml` | `push` → `main` | Configure AWS credentials from secrets, `terraform init`, `terraform apply -auto-approve`, read `bucket_id`, `aws s3 sync ./cloud-coursework/app` with test/package files excluded |

CI never needs AWS credentials because `init -backend=false` skips backend access. CD consumes `terraform output -raw bucket_id` instead of duplicating the bucket name, and uses `terraform_wrapper: false` so `-raw` output is not polluted by the setup action.

## Cleanup

```powershell
terraform -chdir=terraform destroy
```

This removes the website bucket, policy and website configuration. The state bucket is deliberately outside the configuration and remains with its state history until the project is permanently retired.

## Limitations / next steps

- The classic S3 website endpoint is HTTP-only; add CloudFront + ACM for HTTPS.
- Replace long-lived access keys with GitHub OIDC federation and a least-privilege IAM role.
- Enable native S3 state locking by upgrading to Terraform 1.10+ and adding `use_lockfile = true`.
