# Firebase Authentication Setup Guide

## Production Deployment Checklist

### 1. Firebase Console Configuration

#### Add Authorized Domains
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `gen-lang-client-0436140681`
3. Navigate to **Authentication** → **Settings** → **Authorized Domains**
4. Add the following domains:
   - `localhost` (for development)
   - `heitamzansi.netlify.app` (production)
   - Any custom domain you're using

#### Enable Authentication Providers
1. Go to **Authentication** → **Sign-in method**
2. Enable the following providers:
   - **Google**: Enable and add your authorized domains
   - **Email/Password**: Enable for email-based authentication

#### Verify Firebase Configuration
Ensure these values in `firebase-applet-config.json` match your Firebase project:
```json
{
  "projectId": "gen-lang-client-0436140681",
  "appId": "1:153644797305:web:a08e83e0c322387f6333a8",
  "apiKey": "AIzaSyAA5RDLQjFwdpitORxLapjDWrzG-z3Z7TM",
  "authDomain": "gen-lang-client-0436140681.firebaseapp.com",
  "firestoreDatabaseId": "ai-studio-486f234e-a1e0-410a-bf67-6fd591c66bef",
  "storageBucket": "gen-lang-client-0436140681.firebasestorage.app",
  "messagingSenderId": "153644797305"
}
```

### 2. Deploy Firestore Rules

```bash
# Install Firebase CLI if not already installed
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy Firestore rules
firebase deploy --only firestore:rules
```

### 3. Netlify Deployment

#### Environment Variables (if needed)
In Netlify Dashboard → Site Settings → Environment Variables:
- No additional environment variables needed for Firebase (config is in `firebase-applet-config.json`)

#### Deploy Steps
1. Connect your repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. After first deploy, add the Netlify domain to Firebase Authorized Domains

### 4. Testing Authentication

#### Local Development
```bash
npm run dev
```
Visit `http://localhost:3000/login` and test:
- Google Sign-In
- Email/Password Sign-Up
- Email/Password Login

#### Production Testing
After deploying to Netlify:
1. Visit `https://heitamzansi.netlify.app/login`
2. Test all authentication flows
3. Verify session persistence after page refresh

### 5. Troubleshooting

#### `auth/unauthorized-domain` Error
**Cause**: Domain not added to Firebase Authorized Domains

**Solution**:
1. Go to Firebase Console → Authentication → Settings → Authorized Domains
2. Add your domain (e.g., `heitamzansi.netlify.app`)
3. Wait a few minutes for changes to propagate
4. Clear browser cache and try again

#### `auth/popup-blocked` Error
**Cause**: Browser blocking popup window

**Solution**:
- Allow popups for your site in browser settings
- The error message now guides users to enable popups

#### `auth/network-request-failed` Error
**Cause**: Network connectivity issues

**Solution**:
- Check internet connection
- Verify Firebase service status
- Retry after connection is restored

### 6. Security Best Practices

✅ **Implemented**:
- Session persistence with `browserLocalPersistence`
- Firestore security rules requiring authentication
- User-specific data access controls
- Input validation for email and password
- Protected routes (redirect unauthenticated users)

🔒 **Recommended Additional Steps**:
- Enable Firebase App Check for production
- Set up Cloud Functions for server-side validation
- Implement rate limiting for authentication attempts
- Add reCAPTCHA for suspicious activity
- Regular security audits of Firestore rules

### 7. Features Implemented

| Feature | Status |
|---------|--------|
| Google Sign-In | ✅ |
| Email/Password Login | ✅ |
| Email/Password Sign-Up | ✅ |
| Session Persistence | ✅ |
| Loading States | ✅ |
| Error Handling | ✅ |
| Success Messages | ✅ |
| Form Validation | ✅ |
| Accessibility (ARIA) | ✅ |
| Mobile Responsive | ✅ |
| Keyboard Navigation | ✅ |
| Password Visibility Toggle | ✅ |
| Auto-redirect on Success | ✅ |

### 8. File Structure

```
src/
├── firebase.ts              # Firebase initialization & auth helpers
├── context/
│   └── AuthContext.tsx      # Auth state management
├── pages/
│   └── Auth.tsx             # Login/Signup page
├── components/
│   ├── Alert.tsx            # Reusable alert component
│   └── LoadingSpinner.tsx   # Loading indicator
└── ...
```

### 9. API Reference

#### AuthContext Methods
```typescript
// Login with email/password
await login(email: string, password: string): Promise<void>

// Sign up with email/password
await signup(email: string, password: string, displayName: string): Promise<void>

// Sign out
await logout(): Promise<void>

// Google Sign-In
await signInWithGoogle(): Promise<void>
```

#### Auth State
```typescript
const { user, userData, loading, subscriptionTier } = useAuth();
```

---

**Last Updated**: March 2026
**Version**: 1.0.0
