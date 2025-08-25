#!/bin/bash

# Deployment script for Hello World App
set -e

# Configuration
APP_NAME="hello-world-app"
IMAGE_TAG="${1:-latest}"
PORT="${PORT:-8080}"

echo "🚀 Starting deployment of $APP_NAME..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Build the image
echo "📦 Building Docker image..."
docker build -t $APP_NAME:$IMAGE_TAG .

# Stop and remove existing container if it exists
if docker ps -a --format 'table {{.Names}}' | grep -q "^$APP_NAME$"; then
    echo "🛑 Stopping existing container..."
    docker stop $APP_NAME
    docker rm $APP_NAME
fi

# Run the new container
echo "▶️  Starting new container..."
docker run -d \
    --name $APP_NAME \
    -p $PORT:80 \
    --restart unless-stopped \
    $APP_NAME:$IMAGE_TAG

# Wait for container to be ready
echo "⏳ Waiting for container to be ready..."
sleep 5

# Health check
if curl -f http://localhost:$PORT > /dev/null 2>&1; then
    echo "✅ Deployment successful! App is running on http://localhost:$PORT"
else
    echo "❌ Health check failed. Check container logs:"
    docker logs $APP_NAME
    exit 1
fi

# Clean up old images
echo "🧹 Cleaning up old images..."
docker image prune -f

echo "🎉 Deployment completed successfully!"