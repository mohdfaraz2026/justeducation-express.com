# Environment Variables Guide

This document explains how to configure environment variables for the frontend application.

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
| `VITE_ADMIN_URL` | Admin panel URL | `http://localhost:5174` |
| `VITE_ENV` | Environment name | `development`, `staging`, `production` |

### Optional Variables

#### Analytics & Tracking
- `VITE_GOOGLE_ANALYTICS_ID` - Google Analytics tracking ID
- `VITE_GOOGLE_TAG_MANAGER_ID` - Google Tag Manager ID

#### Firebase (if using)
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

#### Maps & Location
- `VITE_GOOGLE_MAPS_API_KEY` - For Google Maps integration
- `VITE_MAPBOX_ACCESS_TOKEN` - For Mapbox integration

#### Payment Gateways
- `VITE_RAZORPAY_KEY_ID` - Razorpay public key
- `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key

#### Social Media
- `VITE_FACEBOOK_APP_ID`
- `VITE_TWITTER_API_KEY`

#### CDN & Storage
- `VITE_CDN_URL` - CDN base URL for static assets
- `VITE_CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `VITE_CLOUDINARY_UPLOAD_PRESET` - Cloudinary upload preset

#### Feature Flags
- `VITE_ENABLE_ANALYTICS` - Enable/disable analytics (`true`/`false`)
- `VITE_ENABLE_CHAT_SUPPORT` - Enable/disable chat support
- `VITE_ENABLE_NOTIFICATIONS` - Enable/disable notifications

## Usage in Code

### Accessing Environment Variables

```javascript
// In any JavaScript/JSX file
const apiUrl = import.meta.env.VITE_API_URL;
const adminUrl = import.meta.env.VITE_ADMIN_URL;
const isDevelopment = import.meta.env.VITE_ENV === 'development';
```

### Important Notes

1. **Prefix Required**: All environment variables must be prefixed with `VITE_` to be exposed to the client-side code
2. **Build Time**: Environment variables are embedded at build time, not runtime
3. **Security**: Never store sensitive secrets (like API keys with write access) in frontend environment variables - they are visible to users
4. **Restart Required**: After changing `.env` file, restart the dev server for changes to take effect

## Environment-Specific Configuration

### Development
```env
VITE_API_URL=http://localhost:5000/api
VITE_ADMIN_URL=http://localhost:5174
VITE_ENV=development
```

### Staging
```env
VITE_API_URL=https://staging-api.justeducation.com/api
VITE_ADMIN_URL=https://staging-admin.justeducation.com
VITE_ENV=staging
```

### Production
```env
VITE_API_URL=https://api.justeducation.com/api
VITE_ADMIN_URL=https://admin.justeducation.com
VITE_ENV=production
```

## Troubleshooting

### Variables not loading?
1. Make sure variable names start with `VITE_`
2. Restart the dev server after changing `.env`
3. Check that `.env` file is in the root of the frontend directory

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
