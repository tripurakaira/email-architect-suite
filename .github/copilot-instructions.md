# AI Coding Agent Instructions

Welcome to the Email Architect Suite codebase! This document provides essential guidance for AI coding agents to be productive in this project. Follow these instructions to understand the architecture, workflows, and conventions.

## Project Overview

Email Architect Suite is a powerful email sequence builder with:
- **AI-powered content generation** (via OpenAI API).
- **Visual flow editor** for drag-and-drop email sequence creation.
- **Cloudflare Workers backend** for API handling.
- **React-based frontend** for user interaction.

### Key Components
- **Frontend**: Located in `src/react-app/`, built with React and Vite.
  - `components/`: Reusable UI components.
  - `pages/`: Page-level components.
  - `hooks/`: Custom React hooks.
- **Backend**: Cloudflare Worker in `src/worker/index.ts`.
- **Database**: Cloudflare D1 with migrations in `migrations/`.
- **Shared Types**: Defined in `src/shared/types.ts`.

## Developer Workflows

### Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.dev.vars` (see `README.md` for details).
3. Apply database migrations:
   ```bash
   wrangler d1 migrations apply <database-name>
   ```

### Development
- Start the development server:
  ```bash
  npm run dev
  ```
  This pins Vite to `http://localhost:5173`.
- If port 5173 is in use, free it:
  ```powershell
  netstat -ano | findstr :5173
  taskkill /PID <PID> /F
  ```

### Deployment
- Build and deploy to Cloudflare Workers:
  ```bash
  npm run build
  wrangler deploy
  ```

## Conventions and Patterns

### API Design
- RESTful endpoints are defined in `src/worker/index.ts`.
- Example endpoints:
  - `POST /api/auth/register`: Register new user.
  - `POST /api/ai/generate-content`: Generate AI-powered content.

### React Patterns
- Use functional components with hooks.
- State management is local to components or lifted to the nearest parent.
- Example: `useUndoRedo.ts` in `hooks/` manages undo/redo functionality.

### Styling
- Tailwind CSS is used for styling. Configuration in `tailwind.config.js`.
- Global styles in `src/react-app/index.css`.

### AI Integration
- OpenAI API is used for content generation.
- Ensure `OPENAI_API_KEY` is set in `.dev.vars`.

### Authentication
- Local authentication (default): Email/password with SHA-256 hashing.
- OAuth (optional): Google sign-in via Mocha Users Service.

## Key Files
- `src/react-app/components/`: Core UI components.
- `src/worker/index.ts`: Backend API routes.
- `migrations/`: Database migration scripts.
- `tailwind.config.js`: Tailwind CSS configuration.
- `vite.config.ts`: Vite configuration for the frontend.

## Troubleshooting

### Common Issues
- **Login not working?**
  - Verify environment variables.
  - Ensure migrations are applied.
- **AI features not working?**
  - Check `OPENAI_API_KEY`.
  - Ensure OpenAI account has sufficient credits.

## Notes
- Always follow the project structure and conventions.
- Refer to `README.md` for additional setup and usage details.