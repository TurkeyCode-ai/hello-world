#!/bin/bash

# Development environment setup script
set -e

echo "🔧 Setting up development environment..."

# Create .env from example if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "✏️  Please edit .env file with your configuration"
fi

# Build and start with docker-compose
echo "🐳 Starting development environment with Docker Compose..."
docker-compose down
docker-compose build
docker-compose up -d

# Wait for service to be ready
echo "⏳ Waiting for application to start..."
sleep 3

# Get the port from environment or use default
PORT=$(grep PORT .env 2>/dev/null | cut -d '=' -f2 || echo "8080")

echo "🔍 Checking application health..."
if curl -f http://localhost:${PORT}/health > /dev/null 2>&1; then
    echo "✅ Development environment is ready!"
    echo "🌐 Application URL: http://localhost:${PORT}"
    echo "📊 Container status:"
    docker-compose ps
else
    echo "❌ Application health check failed"
    echo "📋 Logs:"
    docker-compose logs
fi

echo "💡 Useful commands:"
echo "  View logs: docker-compose logs -f"
echo "  Stop:      docker-compose down"
echo "  Restart:   docker-compose restart"