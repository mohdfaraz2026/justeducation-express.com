# Environment Variables Guide - Admin Panel

This document explains how to configure environment variables for the admin panel application.

## Setup Instructions

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file** with your actual configuration values

3. **Never commit `.env`** - It's already in `.gitignore` to prevent accidental commits

## Available Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |
| `VITE_ENV` | Environment name | `development`, `staging`, `production` |

## Usage in Code

### Accessing Environment Variables

```javascript
// In any JavaScript/JSX file
const apiUrl = import.meta.env.VITE_API_URL;
const isDevelopment = import.meta.env.VITE_ENV === 'development';
```

### Important Notes

1. **Prefix Required**: All environment variables must be prefixed with `VITE_` to be exposed to the client-side code
2. **Build Time**: Environment variables are embedded at build time, not runtime
3. **Restart Required**: After changing `.env` file, restart the dev server for changes to take effect

## Environment-Specific Configuration

### Development
```env
VITE_API_URL=http://localhost:5000/api
VITE_ENV=development
```

### Staging
```env
VITE_API_URL=https://staging-api.justeducation.com/api
VITE_ENV=staging
```

### Production
```env
VITE_API_URL=https://api.justeducation.com/api
VITE_ENV=production
```

## Troubleshooting

### Variables not loading?
1. Make sure variable names start with `VITE_`
2. Restart the dev server after changing `.env`
3. Check that `.env` file is in the root of the admin directory

### Build issues?
1. Verify all required variables are set
2. Check for typos in variable names
3. Ensure no spaces around `=` in `.env` file

## Security Best Practices

✅ **DO:**
- Use environment variables for configuration
- Keep `.env` in `.gitignore`
- Use different values for different environments
- Document all required variables

❌ **DON'T:**
- Commit `.env` files to version control
- Store sensitive backend secrets in frontend env vars
- Use the same credentials across environments
- Hardcode URLs or API keys in source code
