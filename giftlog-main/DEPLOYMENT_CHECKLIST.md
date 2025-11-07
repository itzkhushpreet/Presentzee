# 🚀 GiftLog Deployment Checklist

Complete these steps to get your GiftLog platform running.

## ✅ Pre-Deployment (Already Done!)

- [x] Firebase project created: `giftlog-9a974`
- [x] Client `.env` configured with Firebase credentials
- [x] Server `.env` configured with service account
- [x] `.firebaserc` configured with project ID
- [x] Security rules files created
- [x] `.gitignore` configured to protect credentials

## 📋 Firebase Console Setup (Required)

### 1. Authentication Setup

**Link:** https://console.firebase.google.com/project/giftlog-9a974/authentication

- [ ] Navigate to Authentication
- [ ] Click "Get Started"
- [ ] Enable "Email/Password" provider
- [ ] Enable "Google" provider
- [ ] Add authorized domain (if deploying to custom domain)

### 2. Firestore Database Setup

**Link:** https://console.firebase.google.com/project/giftlog-9a974/firestore

- [ ] Navigate to Firestore Database
- [ ] Click "Create database"
- [ ] Select "Start in production mode"
- [ ] Choose region (recommend: us-central1)
- [ ] Click "Enable"

### 3. Storage Setup

**Link:** https://console.firebase.google.com/project/giftlog-9a974/storage

- [ ] Navigate to Storage
- [ ] Click "Get started"
- [ ] Accept default security rules
- [ ] Choose same region as Firestore
- [ ] Click "Done"

### 4. Deploy Firestore Security Rules

**Link:** https://console.firebase.google.com/project/giftlog-9a974/firestore/rules

- [ ] Go to Firestore Database → Rules tab
- [ ] Copy entire content of `firestore.rules` file
- [ ] Paste into Firebase Console
- [ ] Click "Publish"
- [ ] Wait for confirmation

### 5. Deploy Storage Security Rules

**Link:** https://console.firebase.google.com/project/giftlog-9a974/storage/rules

- [ ] Go to Storage → Rules tab
- [ ] Copy entire content of `storage.rules` file
- [ ] Paste into Firebase Console
- [ ] Click "Publish"
- [ ] Wait for confirmation

## 💻 Local Development Setup

### 6. Install Dependencies

```bash
# Root dependencies
npm install

# Client dependencies
cd client
npm install

# Server dependencies
cd ../server
npm install

cd ..
```

**Checklist:**

- [ ] Root dependencies installed
- [ ] Client dependencies installed (React, Redux, Firebase SDK)
- [ ] Server dependencies installed (Express, Firebase Admin)

### 7. Deploy Firestore Indexes (Optional but Recommended)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Deploy indexes
firebase deploy --only firestore:indexes
```

**Checklist:**

- [ ] Firebase CLI installed
- [ ] Logged into Firebase
- [ ] Indexes deployed successfully

### 8. Start Development Servers

**Terminal 1 - Backend:**

```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd client
npm start
```

**Checklist:**

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] No console errors
- [ ] Can access home page

## 👤 Initial User Setup

### 9. Create Admin User

1. Register a new account at http://localhost:3000/register
    - [ ] Registration successful
    - [ ] Email/Password works
    - [ ] Google sign-in works (optional)

2. Make user admin in Firestore:
    - [ ] Open: https://console.firebase.google.com/project/giftlog-9a974/firestore
    - [ ] Navigate to `users` collection
    - [ ] Find your user document
    - [ ] Edit document
    - [ ] Change `role` from `"User"` or `"Artist"` to `"Admin"`
    - [ ] Save changes

3. Verify admin access:
    - [ ] Refresh the app
    - [ ] See "Admin Panel" in navigation
    - [ ] Can access `/admin`

## 🧪 Feature Testing

### 10. Test Core Features

**User Features:**

- [ ] Browse home page
- [ ] View different categories
- [ ] Search for gifts
- [ ] Add gift to wishlist (requires login)

**Artist Features:**

- [ ] Access Artist Dashboard
- [ ] Submit new gift listing
- [ ] Upload images (test with 1-5 images)
- [ ] Add categories and tags
- [ ] View analytics (after submission)

**Admin Features:**

- [ ] Access Admin Panel
- [ ] View pending gift submissions
- [ ] Approve a gift
- [ ] Reject a gift
- [ ] View all users
- [ ] View platform statistics

**Analytics:**

- [ ] Click on a gift's "Buy" button
- [ ] Verify click is tracked in Artist Dashboard
- [ ] Check analytics collection in Firestore

## 🌐 Production Deployment (Optional)

### 11. Build for Production

```bash
# Build frontend
cd client
npm run build

# Test production build locally
npm install -g serve
serve -s build

cd ..
```

**Checklist:**

- [ ] Frontend builds without errors
- [ ] Production build works locally

### 12. Deploy to Firebase Hosting

```bash
# Deploy everything
firebase deploy

# Or deploy specific parts:
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
```

**Checklist:**

- [ ] Deployment successful
- [ ] App accessible at: https://giftlog-9a974.web.app
- [ ] All features work in production

### 13. Post-Deployment

- [ ] Update `REACT_APP_API_URL` in client `.env` for production
- [ ] Add production domain to Firebase authorized domains
- [ ] Test all features on production site
- [ ] Set up custom domain (optional)
- [ ] Enable Firebase Analytics
- [ ] Set up monitoring/error tracking

## 🔒 Security Checklist

- [x] `.env` files are in `.gitignore`
- [x] Service account keys are in `.gitignore`
- [ ] Never commit API keys to Git
- [ ] Firestore security rules deployed
- [ ] Storage security rules deployed
- [ ] Only admins can approve gifts
- [ ] Only artists can submit gifts
- [ ] Users can only modify their own data

## �� Performance Checklist

- [ ] Images are optimized (under 5MB)
- [ ] Lazy loading implemented
- [ ] Firestore indexes deployed
- [ ] API calls are efficient
- [ ] No unnecessary re-renders

## 🎯 Final Verification

### Before Going Live:

- [ ] All Firebase services enabled
- [ ] Security rules deployed
- [ ] At least one admin user created
- [ ] Sample gifts added and approved
- [ ] All features tested
- [ ] No console errors
- [ ] Mobile responsive design verified
- [ ] SEO basics implemented
- [ ] Analytics tracking works

### Documentation:

- [ ] README.md reviewed
- [ ] SETUP.md available for developers
- [ ] API documentation available
- [ ] User guide created (optional)

## 🆘 Troubleshooting

If something doesn't work:

1. **Check Firebase Console** for any errors or warnings
2. **Check Browser Console** for JavaScript errors
3. **Check Server Logs** in terminal for backend errors
4. **Review Security Rules** - ensure they're deployed
5. **Verify Environment Variables** - check both `.env` files
6. **Review START_HERE.md** for detailed setup steps

## 📞 Support Resources

- Firebase Console: https://console.firebase.google.com/project/giftlog-9a974
- Firebase Documentation: https://firebase.google.com/docs
- React Documentation: https://react.dev
- Project Documentation: See README.md

---

**Total Estimated Time:** 30-45 minutes for complete setup

**Status:** Ready for deployment! 🚀
