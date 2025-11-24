# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the app
RUN npm run build

# Stage 2: Serve
FROM node:20-alpine AS runner

WORKDIR /app

# Install serve globally (or use npx)
RUN npm install -g serve

# Copy built assets from builder stage
COPY --from=builder /app/dist ./dist

# Expose port 3005
EXPOSE 3005

# Start the server
CMD ["serve", "-s", "dist", "-l", "3005"]
