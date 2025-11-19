c# Google OAuth Setup Guide

## Step-by-Step Instructions

### 1. Configure Redirect URIs in Google Cloud Console

Go to your [Google Cloud Console OAuth Client page](https://console.cloud.google.com/auth/clients/1029737644214-qe58lq3blk4ria76tobpvohs0c7carce.apps.googleusercontent.com?project=oauth-test-project-478614)

### 2. Add Authorized Redirect URIs

In the "Authorized redirect URIs" section, add **EXACTLY** these URIs (one per line):

```
http://localhost:5173/auth/callback
http://localhost:8787/auth/callback
```

**Important Notes:**
- Use `http://` (not `https://`) for localhost
- Use `localhost` (not `127.0.0.1`)
- Include the correct port number
- Include the full path `/auth/callback`
- No trailing slashes
- Must match exactly (case-sensitive for the path)

### 3. Add Authorized JavaScript Origins

In the "Authorized JavaScript origins" section, add:

```
http://localhost:5173
http://localhost:8787
```

**Important Notes:**
- Use `http://` (not `https://`) for localhost
- Use `localhost` (not `127.0.0.1`)
- Include the port number
- No trailing slash
- No path (just the origin)

### 4. Run the dev server on a fixed port

`npm run dev` is preconfigured with `vite --port 5173 --strictPort`, so the SPA always runs at `http://localhost:5173`. If Vite reports “Port 5173 is already in use,” stop the other process (or free the port) and run the command again. Do **not** let Vite fall back to random ports; Google will reject any unregistered redirect URI.

### 5. For Production

When you deploy to production, add your production URLs:

**Authorized redirect URIs:**
```
https://your-domain.com/auth/callback
```

**Authorized JavaScript origins:**
```
https://your-domain.com
```

### 6. Save Changes

Click "Save" at the bottom of the page.

### Common Issues

1. **"redirect_uri_mismatch" error**: The redirect URI in your code doesn't match what's in Google Cloud Console
   - Solution: Make sure they match exactly (including http vs https, localhost vs 127.0.0.1, port number, path)

2. **"Invalid origin" error**: The JavaScript origin is not authorized
   - Solution: Add the origin (without path) to "Authorized JavaScript origins"

3. **"Save failed" error**: The format doesn't comply with Google's requirements
   - Solution: Follow the exact format above - no wildcards, exact match required

### Testing

After saving, try clicking "Sign in with Google" again. The redirect URI should now match what Google expects.

