# DevSquad Sandbox Dockerfile
FROM python:3.11-slim

# Install Node.js for JavaScript execution
RUN apt-get update && apt-get install -y --no-install-recommends \
    nodejs \
    npm \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Create unprivileged runner user
RUN useradd -u 1001 -m -s /bin/bash runner

# Copy and install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy source code
COPY . .

# Run as non-root user
USER runner

EXPOSE 8001

CMD ["uvicorn", "sandbox.src.main:app", "--host", "0.0.0.0", "--port", "8001"]
