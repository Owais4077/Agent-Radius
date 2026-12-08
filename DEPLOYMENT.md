# Agent Radius — Production Deployment & DevOps Architecture

This guide outlines deployment options for running the **Agent Radius** platform in production, optimized for AWS cloud infrastructure or containerized environments.

---

## 1. Environment Variables Configuration

Create a `.env.production` file:

```env
# Application
NODE_ENV=production
PORT=3000
NEXT_PUBLIC_APP_URL=https://agentradius.com

# Database (PostgreSQL / AWS RDS)
DATABASE_URL=postgresql://agentradius_user:SECURE_DB_PASSWORD@rds-endpoint.us-east-1.rds.amazonaws.com:5432/agentradius_db?sslmode=require

# Authentication & Session Security
NEXTAUTH_SECRET=generate-a-cryptographically-secure-random-32-byte-secret
NEXTAUTH_URL=https://agentradius.com

# Telephony & Warm Transfers (Twilio or equivalent)
TWILIO_ACCOUNT_SID=ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_CALLER_ID=+18005550199

# Transactional Email (Amazon SES)
AWS_SES_REGION=us-east-1
AWS_ACCESS_KEY_ID=AKIAXXXXXXXXXXXXXXXX
AWS_SECRET_ACCESS_KEY=your_secret_access_key
EMAIL_FROM_ADDRESS=support@agentradius.com

# Payment Processing (Stripe)
STRIPE_SECRET_KEY=<set-in-your-hosted-secret-manager>
STRIPE_WEBHOOK_SECRET=whsec_XXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_XXXXXXXXXXXXXXXXXXXXXXXX
```

---

## 2. Docker Containerization

### Dockerfile
```dockerfile
# Stage 1: Build dependencies
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Production runner
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Non-root user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs

EXPOSE 3000

CMD ["npm", "start"]
```

### Docker Compose
```yaml
version: '3.8'

services:
  agent-radius-web:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env.production
    restart: always
    depends_on:
      - postgres

  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: agentradius_user
      POSTGRES_PASSWORD: SECURE_DB_PASSWORD
      POSTGRES_DB: agentradius_db
    volumes:
      - pgdata:/var/lib/postgresql/data
    restart: always

volumes:
  pgdata:
```

---

## 3. Recommended AWS Deployment Architecture

```
Internet
   │
[AWS Route 53] (DNS & Health Checks)
   │
[AWS CloudFront] (Global CDN, SSL termination, DDoS shield)
   │
[Application Load Balancer (ALB)]
   │
[AWS ECS / Fargate] (Next.js 14 Docker Containers across multi-AZ)
   │
┌──┴────────────────────────┐
│                           │
[Amazon Aurora PostgreSQL]  [Amazon ElastiCache Redis]
(Encrypted Multi-AZ DB)     (Rate limits & queue state)
```

---

## 4. CI/CD Pipeline (GitHub Actions Example)

```yaml
name: Agent Radius CI/CD

on:
  push:
    branches: [main]

jobs:
  test-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Run Integration Tests
        run: npm test

      - name: Production Build
        run: npm run build

      - name: Deploy to AWS ECS
        if: success()
        run: |
          echo "Triggering AWS ECS deployment task..."
```
