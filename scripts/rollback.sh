#!/bin/bash

# Hello World App Rollback Script

set -e

APP_NAME="hello-world-app"
CONTAINER_NAME="${APP_NAME}-container"
BACKUP_CONTAINER_NAME="${APP_NAME}-backup"

echo "🔄 Starting rollback process..."

# Check if backup container exists
if ! docker ps -a -q -f name=${BACKUP_CONTAINER_NAME} | grep -q .; then
    echo "❌ No backup container found. Cannot rollback."
    exit 1
fi

# Stop current container
if docker ps -q -f name=${CONTAINER_NAME} | grep -q .; then
    echo "🛑 Stopping current container..."
    docker stop ${CONTAINER_NAME}
    docker rm ${CONTAINER_NAME}
fi

# Start backup container
echo "🔄 Starting backup container..."
docker start ${BACKUP_CONTAINER_NAME}
docker rename ${BACKUP_CONTAINER_NAME} ${CONTAINER_NAME}

# Health check
echo "🩺 Performing health check..."
sleep 5
for i in {1..10}; do
    if curl -f http://localhost:8080/health > /dev/null 2>&1; then
        echo "✅ Rollback successful! Application is running."
        exit 0
    fi
    sleep 3
done

echo "❌ Rollback health check failed."
exit 1