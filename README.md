# Jira-Style Task Manager

A production-ready task management application with full CI/CD pipeline, containerization, and monitoring.

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Client  │────│  Node.js API    │────│   MongoDB       │
│   (Nginx)       │    │  (Express)      │    │   (Atlas)       │
│   Port 80       │    │  Port 5000      │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   Monitoring    │
                    │ Prometheus +    │
                    │   Grafana       │
                    └─────────────────┘
```

**Components:**
- **Frontend**: React app served by Nginx
- **Backend**: Node.js REST API with JWT authentication
- **Database**: MongoDB Atlas for production, local MongoDB for development
- **Monitoring**: Prometheus metrics + Grafana dashboards
- **Deployment**: Kubernetes with separate containers

## CI/CD Pipeline

```
Push to main → GitHub Actions → Tests → Build Images → Deploy to K8s
     │              │            │           │              │
     │              │            │           │              └─ Health checks
     │              │            │           └─ Push to registry
     │              │            └─ Jest + Supertest
     │              └─ Install dependencies
     └─ Trigger workflow
```

**Pipeline Steps:**
1. **Test**: Run automated tests with Jest
2. **Build**: Create Docker images for frontend/backend
3. **Push**: Upload images to Docker Hub
4. **Deploy**: Update Kubernetes deployment
5. **Monitor**: Verify health and metrics

## Running Locally

**Prerequisites:**
- Node.js 18+
- Docker & Docker Compose

**Quick Start:**
```bash
# Clone and install
git clone <repo-url>
cd jira-task-manager
npm run install-deps

# Copy environment file
cp server/.env.example server/.env.local

# Run with Docker (recommended)
docker-compose -f docker-compose.local.yml up -d

# Or run without Docker
npm run dev
```

**Access:**
- App: http://localhost:80 (Docker) or http://localhost:5173 (local)
- API: http://localhost:5000
- Metrics: http://localhost:5000/metrics

**With Monitoring:**
```bash
docker-compose -f docker-compose.monitoring.yml up -d
```
- Grafana: http://localhost:3000 (admin/admin123)
- Prometheus: http://localhost:9090

## Deployment

**Kubernetes (Production):**
```bash
# Deploy to cluster
./deploy.sh

# Or manually
kubectl apply -f k8s/
```

**Docker Compose (Simple):**
```bash
# Production deployment
docker-compose up -d
```

**Environment Setup:**
- Copy `.env.example` to `.env.production`
- Set MongoDB Atlas connection string
- Configure JWT secret
- Update Docker Hub credentials in GitHub secrets

**GitHub Secrets Required:**
```
DOCKER_USERNAME=your-dockerhub-username
DOCKER_PASSWORD=your-dockerhub-token
KUBE_CONFIG=base64-encoded-kubeconfig
```

## Key Features

- **Authentication**: JWT-based with bcrypt password hashing
- **Task Management**: Create, update, delete tasks with status tracking
- **Containerized**: Separate Docker images for frontend/backend
- **Monitored**: Prometheus metrics and Grafana dashboards
- **Tested**: Automated API tests with Jest and Supertest
- **Secure**: Environment-based configuration, no hardcoded secrets

## Tech Stack

- **Frontend**: React, Vite, Axios
- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB Atlas
- **DevOps**: Docker, Kubernetes, GitHub Actions
- **Monitoring**: Prometheus, Grafana
- **Testing**: Jest, Supertest