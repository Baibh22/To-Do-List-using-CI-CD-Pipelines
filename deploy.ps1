#!/usr/bin/env pwsh

Write-Host "🚀 Deploying Jira Task Manager to Kubernetes..." -ForegroundColor Green

# Apply all Kubernetes manifests
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/ingress.yaml

# Wait for deployments to be ready
Write-Host "⏳ Waiting for deployments..." -ForegroundColor Yellow
kubectl wait --for=condition=available --timeout=300s deployment/backend -n jira-task-manager
kubectl wait --for=condition=available --timeout=300s deployment/frontend -n jira-task-manager

# Get service info
Write-Host "✅ Deployment complete!" -ForegroundColor Green
kubectl get services -n jira-task-manager
kubectl get ingress -n jira-task-manager

Write-Host "🌐 Application available at: http://jira-task-manager.local" -ForegroundColor Cyan