#!/bin/bash

# Check npm version
if [[ $(npm -v | cut -d. -f1) -lt 8 ]]; then
  echo "Error: npm version 8+ is required for workspaces."
  exit 1
fi

# Check if infrastructure directory exists
if [ ! -d "infrastructure" ]; then
  mkdir -p infrastructure
fi

# Create .env from example if it doesn't exist
if [ ! -f ".env" ]; then
  if [ -f "infrastructure/.env.example" ]; then
    cp infrastructure/.env.example .env
    echo "Created .env file from example"
  else
    echo "Warning: infrastructure/.env.example not found"
  fi
fi

# Install dependencies in root
echo "Installing dependencies..."
npm install

# Run docker
echo "Starting Docker containers..."
docker-compose up --build