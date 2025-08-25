#!/bin/bash

# Local development script
set -e

echo "🔧 Starting Hello World App in development mode..."

# Load environment variables if .env exists
if [ -f .env ]; then
    echo "📋 Loading environment variables from .env file..."
    export $(cat .env | xargs)
else
    echo "⚠️  No .env file found. Using default values."
    echo "💡 Copy .env.example to .env to customize settings."
fi

# Start with docker-compose
echo "🐳 Starting services with Docker Compose..."
docker-compose up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 5

# Health check
PORT=${PORT:-8080}
if curl -f http://localhost:$PORT > /dev/null 2>&1; then
    echo "✅ Hello World App is running!"
    echo "🌐 Open http://localhost:$PORT in your browser"
    echo "📋 View logs: docker-compose logs -f"
    echo "🛑 Stop services: docker-compose down"
else
    echo "❌ Health check failed. Checking logs..."
    docker-compose logs
    exit 1
fi