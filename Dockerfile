# Use a lightweight, stable Node.js 20 slim image (matches .nvmrc v20.14.0)
FROM node:20-bookworm-slim

# Set the working directory inside the container
WORKDIR /app

# Install system dependencies (curl for healthchecks, shared libs for @sparticuz/chromium PDF generation)
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    fonts-liberation \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libcairo2 \
    libcups2 \
    libdbus-1-3 \
    libdrm2 \
    libgbm1 \
    libnspr4 \
    libnss3 \
    libpango-1.0-0 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxkbcommon0 \
    libxrandr2 \
    && rm -rf /var/lib/apt/lists/*

# Copy package manifests first to leverage Docker layer caching
COPY package.json package-lock.json ./

# Install dependencies (includes devDependencies needed to build TypeScript and run Sequelize CLI migrations)
RUN npm ci

# Copy the rest of the application code into the container
COPY . .

# Compile TypeScript and copy EJS/CSS templates to dist/ (replaces npx copyfiles, which is not in package.json)
RUN npx ttsc && mkdir -p dist/utils && cp -r src/utils/templates dist/utils/templates

# Default runtime configuration
ENV NODE_ENV=production
ENV PORT=4000

# Expose the port the app runs on
EXPOSE 4000

# Command to run the compiled Node.js server
CMD ["node", "./dist/api/server.js"]
