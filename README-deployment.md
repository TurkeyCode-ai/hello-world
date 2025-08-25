# Hello World App - Deployment Guide

## Overview

This guide covers deployment options for the Hello World App, including local development, Docker, and Kubernetes deployments.

## Prerequisites

- Docker installed and running
- Docker Compose (for local development)
- Kubernetes cluster (for K8s deployment)
- Git (for CI/CD)

## Quick Start - Local Development

1. Clone the repository
2. Copy environment file:
   ```bash
   cp .env.example .env
   ```
3. Start the application:
   ```bash
   ./scripts/local-dev.sh
   ```
4. Open http://localhost:8080

## Deployment Options

### 1. Docker Deployment

```bash
# Build and run
docker build -t hello-world-app .
docker run -p 8080:80 hello-world-app
```

### 2. Docker Compose

```bash
docker-compose up --build
```

### 3. Production Deployment

```bash
./scripts/deploy.sh
```

### 4. Kubernetes Deployment

```bash
kubectl apply -f kubernetes/
```

## Configuration

### Environment Variables

- `PORT`: Application port (default: 8080)
- `NODE_ENV`: Environment mode (default: production)
- `APP_NAME`: Application name
- `APP_VERSION`: Application version

### Health Checks

- Health endpoint: `/health`
- Docker health check included
- Kubernetes liveness/readiness probes configured

## CI/CD

GitHub Actions workflow automatically:
- Builds and tests on every push
- Pushes images to GitHub Container Registry
- Supports automated deployments

## Security Features

- Security headers configured in Nginx
- Non-root container execution
- Resource limits in Kubernetes
- HTTPS support via ingress

## Monitoring

```bash
# View logs
docker logs hello-world-app

# Docker Compose logs
docker-compose logs -f

# Kubernetes logs
kubectl logs -l app=hello-world-app
```

## Troubleshooting

### Container won't start
- Check Docker daemon is running
- Verify port availability
- Check container logs

### Health check fails
- Verify application is responding on port 80
- Check nginx configuration
- Ensure all files are properly copied

### Kubernetes issues
- Check pod status: `kubectl get pods`
- View events: `kubectl get events`
- Check ingress: `kubectl get ingress`

## Performance

- Nginx gzip compression enabled
- Static asset caching configured
- Resource limits set for Kubernetes
- Multi-replica deployment for high availability