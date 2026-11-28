# All UTAMU Clubs — Cloud Engineering Portfolio

This repository contains two related deliverables:

1. **UTAMU Tech Clubs Hub** — a React + TypeScript single-page application deployed to AWS ECS Fargate behind an Application Load Balancer.
2. **Cloud DevOps Coursework** — a static “Student Task & Course Tracker” delivered with Terraform, GitHub Actions and Amazon S3, demonstrating Infrastructure as Code and CI/CD.

| Project | Stack | Live endpoint |
|---|---|---|
| UTAMU Tech Clubs Hub | React 19, Vite 6, Tailwind CSS 4, Docker, nginx, ECS Fargate, ALB | http://allutamuclubs-alb-1945687312.eu-north-1.elb.amazonaws.com |
| Cloud DevOps Coursework | Static HTML/CSS/JS, Terraform, GitHub Actions, S3 website hosting | http://all-utamu-clubs-coursework-app-2026.s3-website.eu-north-1.amazonaws.com |

## Repository map

```
.
├── app/, src/, aws/, Dockerfile, nginx.conf   # UTAMU Tech Clubs Hub (ECS deployment)
├── docs/DEPLOYMENT_REPORT.md                  # ECS deployment write-up
└── cloud-coursework/                          # Task 1–4 coursework deliverable
    ├── app/                                   # Static web app + node:test tests
    ├── terraform/                             # S3 website + S3 remote backend
    ├── docs/REPORT.md                         # Final group report + screenshot areas
    ├── docs/REPORT_NOTES.md                   # Task 1 and Task 3 supporting notes
    ├── docs/*.docx                            # Word versions of the report and notes
    └── README.md                              # Coursework setup and demo instructions
├── .github/workflows/ci.yml                   # PR: npm test + terraform validate
└── .github/workflows/cd.yml                   # main: terraform apply + aws s3 sync
```

## Coursework highlights

- **Application:** three interactive sections (live dashboard, localStorage task manager, deployment info), responsive layout, version badges in header and footer.
- **Tests:** `cd cloud-coursework/app && npm test` — 11 tests with Node’s built-in runner, zero external dependencies.
- **Infrastructure:** S3 website bucket, website configuration, public access block and public read-only bucket policy. Remote state in `s3://my-coursework-tfstate-2026/coursework/terraform.tfstate` (`eu-north-1`).
- **CI:** pull requests run `npm test`, `terraform fmt -check`, `terraform init -backend=false` and `terraform validate`.
- **CD:** pushes to `main` run `terraform apply -auto-approve`, read `bucket_id` from Terraform output and `aws s3 sync` the `app/` folder.
- **Live update proof:** changing `v1.0.0` to `v1.0.1` in `cloud-coursework/app/index.html` and pushing to `main` redeploy automatically; verified live.

## Group members

1. Butera Marcel
2. Mubbala Paul
3. Kiretwa Nicodem
4. Otim Michael
5. Tinkamanyire Gilbert

## Documentation

- [Final group report (Markdown)](cloud-coursework/docs/REPORT.md)
- [Final group report (Word)](cloud-coursework/docs/Cloud_DevOps_Coursework_Report.docx)
- [Report notes (Markdown)](cloud-coursework/docs/REPORT_NOTES.md)
- [Report notes (Word)](cloud-coursework/docs/Report_Notes.docx)
- [Coursework README](cloud-coursework/README.md)
- [Architecture diagram (PlantUML)](cloud-coursework/docs/architecture.puml)
- [ECS deployment report](docs/DEPLOYMENT_REPORT.md)

## GitHub Actions secrets

The CD workflow expects these repository secrets:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION` = `eu-north-1`

Use rotated keys only; never commit credentials or paste them into reports/screenshots.

## Quick start (coursework)

```powershell
cd cloud-coursework/app
npm test
cd ../terraform
terraform fmt -check
terraform init
terraform validate
terraform plan
terraform apply -auto-approve
terraform output -raw website_endpoint
```

See [cloud-coursework/README.md](cloud-coursework/README.md) for CloudShell instructions, the live version-update demo and cleanup.
