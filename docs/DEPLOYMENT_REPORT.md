# Deployment Report — UTAMU Tech Clubs Hub on AWS ECS Fargate

| Field | Value |
|---|---|
| Project | UTAMU Tech Clubs Hub (static single-page application) |
| Date deployed | 5 October 2026 |
| AWS Account | 945072150155 |
| AWS Region | eu-north-1 (Stockholm) |
| Container service | Amazon ECS on AWS Fargate |
| Live URL | http://allutamuclubs-alb-1945687312.eu-north-1.elb.amazonaws.com |
| Deployment method | AWS CLI from AWS CloudShell (manual, 7 steps) |

---

## 1. The Application

The **UTAMU Tech Clubs Hub** is a unified portal for Universal Technology and Management University's tech and development communities. It showcases five campus clubs — Google Developer Group (GDG UTAMU), UTAMU Innovation Club, Indabax UTAMU, Black Python Devs and WordPress UTAMU — with searchable/filterable club cards, detail modals, a WhatsApp community hub, an events & hackathons section, a hero slideshow, and a "desk monitor" presentation mode.

**Technology stack:**

| Layer | Technology |
|---|---|
| UI framework | React 19 + TypeScript ~5.8 |
| Build tooling | Vite 6 (`vite build` → static `dist/`) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), Inter + JetBrains Mono fonts |
| Icons / motion | lucide-react, motion |
| Runtime | None — purely static; no server-side code and no runtime API keys |

Because the app compiles to static files, it is an ideal fit for a containerized web server: build once, serve forever, no secrets to inject at start-up. Source lives in `src/` (components, data, styles) and is compiled by Vite during the Docker build.

## 2. Docker Configuration

The repository's `Dockerfile` uses a **multi-stage build** so that development tooling (Node.js, npm packages) never reaches production:

**Stage 1 — build (`node:22-alpine`)**
- Copies `package.json` + `package-lock.json` first (cached layer), runs `npm ci` for reproducible installs
- Copies source (`index.html`, `src/`, `vite.config.ts`, `tsconfig.json`) and runs `npm run build` → `dist/`

**Stage 2 — runtime (`nginx:1.27-alpine`)**
- Replaces stock config with the repo's `nginx.conf`
- Copies **only** `/app/dist` from stage 1 → `/usr/share/nginx/html`
- `EXPOSE 80` — nginx listens on port 80 inside the container (the port the ECS task definition and ALB target group use)
- `HEALTHCHECK` against `http://127.0.0.1/healthz` using busybox `wget`
- `CMD ["nginx", "-g", "daemon off;"]` keeps nginx in the foreground so ECS can supervise it

**`nginx.conf` behaviour:** gzip compression; `server_tokens off`; permanent caching for fingerprinted `/assets/*` files; `no-cache` on `index.html` so redeploys take effect immediately; SPA fallback (`try_files $uri $uri/ /index.html`) so deep-link refreshes never 404; and a dedicated `location = /healthz` returning `200 "ok"` that serves as the load-balancer health check.

**Result:** final image **48.6 MB** (vs roughly 700 MB for a naive single-stage image containing Node) — the multi-stage build discards the ~600 MB of build tooling. `.dockerignore` excludes `node_modules` and `dist` from the build context.

Build and push evidence:

```
$ docker build -t $REPO:latest .
 => [build 9/9] RUN npm run build                                                                   13.5s
 => [runtime 3/3] COPY --from=build /app/dist /usr/share/nginx/html                                   1.7s
 => naming to docker.io/library/allutamuclubs:latest

$ docker push $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/$REPO:latest
latest: digest: sha256:332cdc8b523f4d87ec9901bdb5c0d9e82490a7d8cd65f06b6dd29c7398bf1031 size: 2406

$ docker images
REPOSITORY                                         TAG      SIZE
945072150155.dkr.ecr.eu-north-1.amazonaws.com/     latest   48.6MB
allutamuclubs                                      latest   48.6MB
```

## 3. Deployment Procedure (summary)

All infrastructure was created manually with the AWS CLI in CloudShell, in seven ordered steps:

1. **ECR** — `docker login` to ECR, build the image, tag it with the ECR URI, `docker push`.
2. **Prerequisites** — CloudWatch Logs group `/ecs/allutamuclubs`; IAM execution role `ecsTaskExecutionRole` with `AmazonECSTaskExecutionRolePolicy`.
3. **Networking** — default VPC, two public subnets; security group for the ALB (port 80 open to `0.0.0.0/0`) and a separate security group for tasks (port 80 open only from the ALB security group). All variables persisted to `~/utamu-ecs-vars.sh`.
4. **Task definition** — Fargate `awsvpc` blueprint (256 CPU / 512 MB, container port 80, `/healthz` health check, `awslogs` driver); registered as `allutamuclubs:1`.
5. **Load balancer** — internet-facing ALB across both subnets, target group with `/healthz` health check, HTTP:80 listener forwarding to the target group.
6. **Cluster + service** — `create-cluster`, then `create-service` with `launch-type FARGATE`, `desired-count 1`, `assignPublicIp=ENABLED`, and the ALB attached.
7. **Verify** — wait for the service to stabilize, confirm target health, `curl` the public URL.

## 4. AWS Resources Used

| Service | Resource | Identifier / value |
|---|---|---|
| ECR | Container registry | Repository `allutamuclubs`, image `:latest`, 48.6 MB, digest `sha256:332cdc8b…1031` |
| ECS | Cluster | `allutamuclubs-cluster` (ACTIVE) |
| ECS | Service | `allutamuclubs-service` — Fargate, desired 1, running 1, health-check grace 60 s |
| ECS | Task definition | `allutamuclubs:1` — 256 CPU / 512 MB, awsvpc, port 80, `/healthz` health check (copy: `aws/task-definition.json`) |
| Fargate | Running task | 1 task, public IP in public subnet; target `172.31.1.108` |
| ELB | Application Load Balancer | `allutamuclubs-alb` — internet-facing, ARN `…/app/allutamuclubs-alb/f1351422fc494bf1`, DNS `allutamuclubs-alb-1945687312.eu-north-1.elb.amazonaws.com` |
| ELB | Target group + listener | `allutamuclubs-tg` (`bf67f67c71b0c0e6`), HTTP:80 listener → forwards to TG, health check `GET /healthz` |
| EC2/VPC | VPC + subnets | Default VPC `vpc-0d47a7fd561757a4f`; subnets `subnet-0b5161b2124e42dba`, `subnet-09e31c89cbbad1e58` |
| EC2 | Security groups | `allutamuclubs-alb-sg` (`sg-0884f0cbdf82c2ea3`, ingress TCP 80 from 0.0.0.0/0); `allutamuclubs-ecs-sg` (`sg-0b9b8645323170547`, ingress TCP 80 from ALB SG only) |
| IAM | Execution role | `ecsTaskExecutionRole` + `AmazonECSTaskExecutionRolePolicy` (ECR pull + CloudWatch logs) |
| IAM | Service-linked role | `AWSServiceRoleForECS` (ECS-managed) |
| CloudWatch | Log group | `/ecs/allutamuclubs` |
| CloudShell | Shell state | `~/utamu-ecs-vars.sh` persists deployment variables; `~/task-def.json` source of the task definition |

## 5. Architecture Diagram

Flow from the application/container to AWS and out to the end user:

```mermaid
flowchart LR
  subgraph DEV["Build environment (developer PC / CloudShell)"]
    SRC["Source code<br/>React 19 + TypeScript + Vite"]
    BUILD["docker build<br/>Stage 1: node:22-alpine<br/>(npm ci + vite build)<br/>Stage 2: nginx:1.27-alpine"]
    SRC --> BUILD
  end

  BUILD -->|docker push| ECR[("ECR repository<br/>allutamuclubs:latest<br/>48.6 MB")]

  subgraph AWS["AWS account 945072150155 — eu-north-1 (Stockholm)"]
    ECR -->|pull image| TASK["ECS Fargate task<br/>allutamuclubs-service · allutamuclubs:1<br/>nginx serves SPA on :80 · /healthz"]
    TASK -->|awslogs| CW[("CloudWatch Logs<br/>/ecs/allutamuclubs")]
    ALB["Internet-facing Application Load Balancer<br/>allutamuclubs-alb — listener :80<br/>target group health check: GET /healthz"]
    ALB -->|awsvpc, public subnets<br/>SG: task:80 from ALB only| TASK
    IAM["IAM: ecsTaskExecutionRole<br/>+ AWSServiceRoleForECS"] -.-> TASK
  end

  USER["End user browser<br/>(anywhere on the internet)"] -->|"http://allutamuclubs-alb-1945687312<br/>.eu-north-1.elb.amazonaws.com"| ALB
  ALB -->|HTTP 200 — HTML/CSS/JS| USER
```

Plain-text fallback of the same diagram:

```
 Developer / AWS CloudShell                        AWS (eu-north-1)                                  End user
┌─────────────────────────────┐  docker push  ┌──────────────────────┐         ┌──────────────────────────────────────────┐
│ src (React 19 + Vite + TS)  │ ─────────────► │ ECR repository       │  pull   │ ECS Fargate task (1 ×, awsvpc, public    │
│ Dockerfile (2-stage)        │               │ allutamuclubs:latest │ ──────► │ subnet) — nginx:80 serving built SPA     │
│ node build → nginx runtime  │               │ 48.6 MB              │  image  │ health check GET /healthz                │
└─────────────────────────────┘               └──────────────────────┘         │ logs ─────────────► CloudWatch Logs     │
                                                                               └──────────────────▲───────────────────────┘
 Internet-facing ALB  (listener :80 → target group, health check /healthz)     │ SG: port 80 only from ALB SG
┌──────────────────────────────────────────────┐  awsvpc / public subnets      │
│ End user  ──HTTP :80──►  allutamuclubs-alb   │ ─────────────────────────────►│
│ End user  ◄──200 HTML──  .elb.amazonaws.com  │                              │
└──────────────────────────────────────────────┘        SG: port 80 open to 0.0.0.0/0
   IAM: ecsTaskExecutionRole (ECR pull + logs) · AWSServiceRoleForECS (ECS-managed)
```

Security posture: tasks are **never directly reachable from the internet** — traffic must pass through the ALB, and the task security group only accepts port 80 from the ALB's security group. The ALB itself is the only public entry point.

## 6. Screenshots & Evidence

### 6.1 Verification exhibits (captured terminal output)

**Exhibit A — image registered in ECR**

```
$ docker images
REPOSITORY                                         TAG      SIZE
945072150155.dkr.ecr.eu-north-1.amazonaws.com/     latest   48.6MB

$ docker push …/allutamuclubs:latest
latest: digest: sha256:332cdc8b523f4d87ec9901bdb5c0d9e82490a7d8cd65f06b6dd29c7398bf1031 size: 2406
```

**Exhibit B — cluster and service created**

```
$ aws ecs describe-clusters --clusters allutamuclubs-cluster
+------------------------+----------+
|          name          | status   |
+------------------------+----------+
|  allutamuclubs-cluster |  ACTIVE  |
+------------------------+----------+

$ aws ecs create-service …
+---------+---------+----------+-------------------------------------+
| pending | running | status   | taskDef                             |
+---------+---------+----------+-------------------------------------+
|    0    |    0    |  ACTIVE  | ...:task-definition/allutamuclubs:1 |
+---------+---------+----------+-------------------------------------+
```

**Exhibit C — steady state: 1/1 running and target healthy**

```
--- 1. Service status ---          --- 2. Target health ---
+---------+---------+----------+   +---------------+-----------+
| desired | running | status   |   |      Target   |  State    |
+---------+---------+----------+   +---------------+-----------+
|    1    |    1    |  ACTIVE  |   |  172.31.1.108 |  healthy  |
+---------+---------+----------+   +---------------+-----------+
```

**Exhibit D — site reachable from the public internet**

```
$ curl -sI http://$ALB_DNS | head -3
HTTP/1.1 200 OK
Date: Mon, 05 Oct 2026 12:52:48 GMT
Content-Type: text/html; charset=utf-8

$ curl -s http://$ALB_DNS/healthz
ok

$ curl -s http://$ALB_DNS | grep -i "<title>"
    <title>UTAMU Tech Clubs Hub</title>
```

### 6.2 Console screenshots to capture

| # | Screenshot | Where |
|---|---|---|
| 1 | Image list in ECR | ECR → Repositories → `allutamuclubs` → Images |
| 2 | Cluster overview (1 service) | ECS → Clusters → `allutamuclubs-cluster` |
| 3 | Task running 1/1 | ECS → Service → `allutamuclubs-service` → Tasks tab |
| 4 | Target group health `healthy` | EC2 console → Target Groups → `allutamuclubs-tg` → Targets |
| 5 | Live site in a browser | Open the ALB DNS URL |
| 6 | Container logs | CloudWatch → Log groups → `/ecs/allutamuclubs` |

Deep links (account 945072150155, region eu-north-1):

- ECS tasks: `https://eu-north-1.console.aws.amazon.com/ecs/v2/clusters/allutamuclubs-cluster/services/allutamuclubs-service/tasks?region=eu-north-1`
- Target health: `https://eu-north-1.console.aws.amazon.com/ec2/home?region=eu-north-1#TargetGroups:search=allutamuclubs-tg`
- Logs: `https://eu-north-1.console.aws.amazon.com/cloudwatch/home?region=eu-north-1#logsV2:log-groups/log-group/%2Fecs%2Fallutamuclubs`

## 7. Challenges Encountered & Resolutions

| # | Challenge | Resolution |
|---|---|---|
| 1 | **CloudShell variables silently lost** — `create-log-group` failed with `ParamValidation: --region: expected one argument` because `$REGION` was empty in a new session. | Re-pasted the variables and persisted all of them to `~/utamu-ecs-vars.sh`, sourced at the start of every later step so a session restart can't break a command. |
| 2 | **Terminal appeared to swallow output** — even `echo` printed nothing; accidentally pasted prose produced `bash: … command not found` noise. | Refreshed the CloudShell terminal (`echo hello` test confirmed output back); only command blocks are pasted into the shell, never explanatory text. |
| 3 | **CLI queries returned all-`None` tables** for `register-task-definition` and `create-cluster`. | The API nests responses under `taskDefinition` / `cluster`; the query read the wrong level. Re-verified with `describe-task-definition` / `describe-clusters` — both were `ACTIVE`. |
| 4 | **Typo `describe-task-definitions`** → `invalid choice`. | The operation is singular: `aws ecs describe-task-definition`. |
| 5 | **`create-service` failed: `Unable to assume the service-linked role`** — account had never run an ECS service. | Ran `aws iam create-service-linked-role --aws-service-name ecs.amazonaws.com` (returned "name taken", confirming existence), waited ~15 s for IAM propagation, retried `create-service` — succeeded. |
| 6 | **Known ECR pitfall checked:** `no basic auth credentials` if login used a different region than the push. | Login, build and push all ran against `eu-north-1` in one session → `Login Succeeded`, clean push (`digest: sha256:332cdc8b…`). |
| 7 | **Image size expectation** (≈700 MB vs ≈50 MB). | Multi-stage build verified working: `docker images` shows **48.6 MB** — only nginx + compiled assets ship. |

## 8. Final Outcome

The application is **deployed and publicly accessible**.

- **Live URL:** http://allutamuclubs-alb-1945687312.eu-north-1.elb.amazonaws.com
- **HTTP status:** `200 OK` with correct `Content-Type`
- **Health endpoint:** `/healthz` → `ok`
- **Page title:** `UTAMU Tech Clubs Hub`
- **ECS service:** `ACTIVE`, `running 1/1`, target `172.31.1.108` → `healthy`
- **Verified:** 5 October 2026, 12:52 UTC

Self-healing chain: *user → ALB:80 → target group (`GET /healthz` every 15 s) → Fargate task (container health check every 30 s) → CloudWatch logs*. If the container fails its health check, the ALB stops routing to it and ECS replaces the task automatically.

## 9. Cost, Operations & Teardown

- **Running cost:** ≈ **$26/month** (internet-facing ALB ≈ $17 + one Fargate task 0.25 vCPU / 0.5 GB ≈ $9). Charges accrue while running, 24/7.
- **Stop billing (keep resources):**
  `aws ecs update-service --cluster allutamuclubs-cluster --service allutamuclubs-service --desired-count 0 --region eu-north-1`
- **Redeploy after code changes:** rebuild → `docker push` (same `:latest` tag) →
  `aws ecs update-service --cluster allutamuclubs-cluster --service allutamuclubs-service --force-new-deployment --region eu-north-1`
- **View logs:** `aws logs tail /ecs/allutamuclubs --follow --region eu-north-1`
- **Full teardown:** scale service to 0 → `delete-service` → `delete-load-balancer` → `delete-target-group` → `delete-cluster` → delete both security groups → `delete-log-group` (the ECR image is kept).

## 10. Conclusion

A static React/Vite application was containerized with a hardened two-stage Dockerfile — a 48.6 MB nginx image with a `/healthz` health check, gzip, SPA fallback and cache control — and deployed to **Amazon ECS on Fargate** behind an **internet-facing Application Load Balancer**, making it reachable by anyone on the internet at the ALB's public DNS name. Tasks stay private behind layered security groups, all container logs ship to CloudWatch, and no EC2 servers require management. The complete deployment took seven AWS CLI steps executed manually from AWS CloudShell.

*Supporting files: `aws/task-definition.json` (exact registered task definition) · `Dockerfile` and `nginx.conf` in the repository root (container configuration).*
