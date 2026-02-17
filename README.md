# GoHighLevel OAuth Integration

Multi-tenant Node.js backend for GoHighLevel OAuth integration.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`:
```
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
CLIENT_ID="your-highlevel-client-id"
CLIENT_SECRET="your-highlevel-client-secret"
REDIRECT_URI="http://localhost:3000/oauth/callback"
```

3. Generate Prisma client:
```bash
npx prisma generate
```

4. Run database migrations:
```bash
npx prisma migrate dev --name init
```

5. Start the server:
```bash
npm run dev
```

## API Endpoints

- `GET /authorize` - Initiate OAuth flow
- `GET /oauth/callback` - OAuth callback handler
- `GET /demo/contacts/:locationId` - Fetch contacts for a location
- `POST /webhooks/ghl` - Webhook handler for install/uninstall events
- `GET /health` - Health check

## Database Schema

The `GhlToken` model stores OAuth tokens with:
- `entityId` - locationId or companyId
- `userType` - Location or Company enum
- `accessToken` - OAuth access token
- `refreshToken` - OAuth refresh token
- `companyId` - Company ID (nullable)
- `locationId` - Location ID (nullable)
# node-server-template
