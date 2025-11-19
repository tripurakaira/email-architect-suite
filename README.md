## Email Architect Suite

A powerful email sequence builder with visual flow editor and AI-powered content generation.

## Features

- ✨ AI-powered email content generation
- 🎯 Visual drag-and-drop flow builder
- 📊 Export to major email platforms
- 🔄 Advanced branching logic
- 👥 Local authentication system
- 🔐 Admin dashboard

## Setup Instructions

### 1. Install Dependencies

```bash
npm install --legacy-peer-deps
npm audit fix --force

```

### 2. Configure Environment Variables

Copy the example environment file and configure your credentials:

```bash
cp .dev.vars.example .dev.vars
```

Edit `.dev.vars` with your own values:

```env
# Admin Credentials (for admin dashboard)
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_password_here

# OpenAI API Key (required for AI content generation)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Mocha Users Service (Optional - only if using OAuth)
# Leave these empty if using local authentication only
MOCHA_USERS_SERVICE_API_URL=
MOCHA_USERS_SERVICE_API_KEY=

# JWT Secret (for local authentication tokens)
# Generate a random secret: openssl rand -base64 32
JWT_SECRET=your-jwt-secret-key-here

# Session Secret (for session tokens)
# Generate a random secret: openssl rand -base64 32
SESSION_SECRET=your-session-secret-key-here
```

**Important Notes:**
- **ADMIN_EMAIL** and **ADMIN_PASSWORD**: Set these for admin dashboard access at `/admin/login`
- **OPENAI_API_KEY**: Required for AI content generation features. Get one from [OpenAI](https://platform.openai.com/api-keys)
- **MOCHA_USERS_SERVICE_***: Only needed if you want to use OAuth (Google sign-in). Leave empty to use local authentication only.
- **JWT_SECRET** and **SESSION_SECRET**: Generate secure random strings for production use.

### 3. Run Database Migrations

The app uses Cloudflare D1 database. Migrations are automatically applied when you deploy, but for local development:

```bash
# Apply migrations (if using Wrangler CLI)
wrangler d1 migrations apply <database-name>
```

### 4. Run Development Server

```bash
npm run dev
```

This command now pins Vite to `http://localhost:5173` (with `--strictPort`). If Vite reports “Port 5173 is already in use,” run these commands to free the port, then run `npm run dev` again:

```powershell
netstat -ano | findstr :5173
taskkill /PID <PID> /F   # replace <PID> with the number from the previous command
```

> **Important:** Only run the dev server via `npm run dev` so it stays on the registered port. If you run Vite manually (without `--strictPort`), it may jump to a random port and Google will reject the redirect URI.

## Authentication

The app supports two authentication methods:

### Local Authentication (Default)

Users can register and login with email/password:
- **Register**: Click "Create Account" on the home page
- **Login**: Click "Sign In" on the home page
- Passwords are hashed using SHA-256

### OAuth Authentication (Optional)

If you configure `MOCHA_USERS_SERVICE_API_URL` and `MOCHA_USERS_SERVICE_API_KEY`, users can also sign in with Google OAuth.

## Admin Dashboard

Access the admin dashboard at `/admin/login` using the credentials set in `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

## Deployment

### Deploy to Cloudflare Workers

1. Set environment variables in Cloudflare Dashboard:
   - Go to your Worker → Settings → Variables and Secrets
   - Add all variables from `.dev.vars`

2. Deploy:
```bash
npm run build
wrangler deploy
```

## Project Structure

```
├── src/
│   ├── react-app/          # Frontend React application
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   └── hooks/          # Custom React hooks
│   ├── worker/             # Cloudflare Worker backend
│   │   └── index.ts        # Main API routes
│   └── shared/             # Shared types
├── migrations/              # Database migrations
└── wrangler.json           # Cloudflare Workers config
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/users/me` - Get current user

### Admin
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout

### Sequences
- `GET /api/sequences` - Get all sequences
- `POST /api/sequences` - Create sequence
- `GET /api/sequences/:id` - Get sequence details
- `PUT /api/sequences/:id` - Update sequence
- `DELETE /api/sequences/:id` - Delete sequence

### AI Content
- `POST /api/ai/generate-content` - Generate AI content
- `POST /api/ai/rewrite-content` - Rewrite content with different tone

## Troubleshooting

### Login not working?
- Check that environment variables are set correctly
- Ensure database migrations have been applied
- Check browser console for errors

### AI features not working?
- Verify `OPENAI_API_KEY` is set correctly
- Check that you have credits in your OpenAI account

## License

This project was created using [Mocha](https://getmocha.com).
Need help or want to join the community? Join our [Discord](https://discord.gg/shDEGBSe2d).
