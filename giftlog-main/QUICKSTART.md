# GiftLog Quick Start Guide

Get GiftLog running in 5 minutes!

## 🚀 Prerequisites

- Node.js v16+
- npm or yarn
- Firebase account

## ⚡ Quick Setup

### 1. Clone & Install

```bash
git clone <your-repo>
cd giftlog
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

### 2. Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication (Email/Password + Google)
3. Enable Firestore Database
4. Enable Storage
5. Get your Firebase config

### 3. Environment Variables

**Client** (`client/.env`):

```env
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_API_URL=http://localhost:5000/api
```

**Server** (`server/.env`):

```env
PORT=5000
NODE_ENV=development
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
CORS_ORIGIN=http://localhost:3000
```

### 4. Deploy Security Rules

Copy contents of `firestore.rules` to Firebase Console → Firestore → Rules
Copy contents of `storage.rules` to Firebase Console → Storage → Rules

### 5. Run the App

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

Visit: http://localhost:3000

## 📝 First Steps

1. Register a new account
2. Go to Firebase Console → Firestore → users collection
3. Change your user's `role` to `"Admin"`
4. Refresh the page
5. Access Admin Panel to manage the platform

## 🎯 Key Features to Test

### As User:

- Browse gifts by category
- Search for gifts
- Add to wishlist
- Click affiliate links

### As Artist:

- Go to `/artist/dashboard`
- Submit new gift listing
- View analytics

### As Admin:

- Go to `/admin`
- Approve/reject gift listings
- Manage users

## 📚 Need Help?

- Full Setup Guide: [SETUP.md](SETUP.md)
- README: [README.md](README.md)
- Contributing: [CONTRIBUTING.md](CONTRIBUTING.md)

## 🎁 Sample Data

To add sample gifts:

1. Register as an Artist
2. Go to Artist Dashboard → Add New Gift
3. Fill in details and submit
4. Login as Admin to approve

## 🔧 Troubleshooting

**CORS Error?**

- Update `CORS_ORIGIN` in `server/.env`
- Restart backend server

**Auth Error?**

- Check Firebase config in `client/.env`
- Verify Firebase Auth is enabled

**Database Error?**

- Deploy Firestore rules
- Check user document exists in Firestore

## 🚀 Deploy to Production

```bash
# Build frontend
cd client && npm run build && cd ..

# Deploy to Firebase
firebase deploy
```

---

**Happy coding! 🎉**
