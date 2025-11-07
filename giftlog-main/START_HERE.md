# 🎁 GiftLog - Start Here!

Your Firebase project is **fully configured** and ready to run!

## ✅ What's Already Done

- ✅ Firebase project created: `giftlog-9a974`
- ✅ Client configuration: `client/.env` (with all API keys)
- ✅ Server configuration: `server/.env` (with service account)
- ✅ Project files configured: `.firebaserc`
- ✅ Security rules created: `firestore.rules`, `storage.rules`

## 🚀 Quick Start (4 Steps)

### Step 1: Enable Firebase Services

Go to: https://console.firebase.google.com/project/giftlog-9a974

**Enable these services:**

#### Authentication

1. Click **Authentication** → **Get Started**
2. Enable **Email/Password** provider
3. Enable **Google** provider (select your support email)

#### Firestore Database

1. Click **Firestore Database** → **Create database**
2. Select **"Start in production mode"**
3. Choose location: **us-central (Iowa)** or your preferred region
4. Click **Enable**

#### Storage

1. Click **Storage** → **Get started**
2. Click **Next** through the default rules
3. Choose the **same location** as Firestore
4. Click **Done**

### Step 2: Deploy Security Rules

#### Firestore Rules

1. Go to **Firestore Database** → **Rules** tab
2. Copy ALL contents from `firestore.rules` file
3. Paste into the Firebase Console
4. Click **Publish**

#### Storage Rules

1. Go to **Storage** → **Rules** tab
2. Copy ALL contents from `storage.rules` file
3. Paste into the Firebase Console
4. Click **Publish**

### Step 3: Install Dependencies

```bash
# Install all dependencies
cd client
npm install

cd ../server
npm install

cd ..
```

### Step 4: Run the Application

Open **two terminal windows**:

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

The app will open at: **http://localhost:3000**

## 🎯 First Login

### Register Your Account

1. Click **"Sign Up"**
2. Fill in your details
3. Choose role: **"Creator/Artist"** (so you can test all features)
4. Register

### Make Yourself Admin

1. Go to: https://console.firebase.google.com/project/giftlog-9a974/firestore
2. Open the **`users`** collection
3. Find your user document (click on the document ID)
4. Click **Edit document**
5. Change `role` field from `"Artist"` to `"Admin"`
6. Click **Update**
7. Refresh your app browser

**Now you have full access to all features!**

## 🎨 Features to Test

### As Regular User

- ✅ Browse gifts by category
- ✅ Search for gifts
- ✅ Add gifts to wishlist
- ✅ Click affiliate links

### As Artist/Creator

- ✅ Go to `/artist/dashboard`
- ✅ Click **"Add New Gift"**
- ✅ Upload images, set categories
- ✅ View analytics (clicks, views, revenue)

### As Admin

- ✅ Go to `/admin`
- ✅ Approve/reject gift listings
- ✅ View all users
- ✅ Monitor platform statistics

## 📝 Quick Tips

### Add Your First Gift

1. Login as Artist
2. Go to **Artist Dashboard**
3. Click **"Add New Gift"**
4. Upload images (max 5, up to 5MB each)
5. Add details and categories
6. Submit for approval
7. Switch to Admin view to approve it

### Test Affiliate Links

1. Any Amazon or Instagram link you add will be tracked
2. Click counts are recorded in real-time
3. View analytics in Artist Dashboard

## 🔧 Troubleshooting

### "Permission denied" error

- Make sure you deployed the Firestore rules
- Check that you're logged in
- Verify your user document exists in Firestore

### CORS error

- Backend should be running on port 5000
- Frontend should be running on port 3000
- Check `server/.env` has `CORS_ORIGIN=http://localhost:3000`

### Images not uploading

- Check Storage rules are deployed
- Make sure images are under 5MB
- Check file format is JPG, PNG, or WebP

### Backend won't start

- Verify `server/.env` file exists
- Check the private key has proper `\n` characters
- Try running: `cd server && npm install` again

## 📚 Documentation

- **FIREBASE_SETUP.md** - Detailed Firebase setup guide
- **SETUP.md** - Complete platform setup
- **QUICKSTART.md** - 5-minute quick start
- **README.md** - Project overview
- **CONTRIBUTING.md** - How to contribute

## 🎉 You're All Set!

Your GiftLog platform is ready to use. Start by:

1. Enabling Firebase services (5 minutes)
2. Deploying security rules (2 minutes)
3. Installing dependencies (3 minutes)
4. Running the app

**Total setup time: ~10 minutes**

---

### 🆘 Need Help?

- Check the Firebase Console for errors
- Review browser console for frontend errors
- Check terminal output for backend errors
- All credentials are already configured!

**Happy gifting! 🎁✨**
