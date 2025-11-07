# Firebase Setup for GiftLog (giftlog-9a974)

Your Firebase project is already configured! Follow these steps to complete the setup.

## ✅ What's Already Done

- ✅ Firebase project created: `giftlog-9a974`
- ✅ Client configuration added to `client/.env`
- ✅ Project ID set in `.firebaserc`

## 🔧 Steps to Complete Setup

### Step 1: Enable Firebase Services

Go to [Firebase Console](https://console.firebase.google.com/project/giftlog-9a974)

#### 1.1 Enable Authentication

1. Click **Authentication** in the left sidebar
2. Click **Get Started**
3. Enable **Email/Password**:
    - Click "Email/Password"
    - Toggle "Enable"
    - Click "Save"
4. Enable **Google** Sign-in:
    - Click "Google"
    - Toggle "Enable"
    - Select support email
    - Click "Save"

#### 1.2 Enable Firestore Database

1. Click **Firestore Database** in the left sidebar
2. Click **Create database**
3. Select **Start in production mode**
4. Choose a location (e.g., `us-central1`)
5. Click **Enable**

#### 1.3 Enable Storage

1. Click **Storage** in the left sidebar
2. Click **Get started**
3. Click **Next** (use default rules)
4. Choose same location as Firestore
5. Click **Done**

### Step 2: Deploy Security Rules

#### 2.1 Firestore Rules

1. Go to **Firestore Database** > **Rules** tab
2. Replace the rules with the contents of `firestore.rules` file from your project
3. Click **Publish**

#### 2.2 Storage Rules

1. Go to **Storage** > **Rules** tab
2. Replace the rules with the contents of `storage.rules` file from your project
3. Click **Publish**

### Step 3: Set Up Server Credentials

#### 3.1 Download Service Account Key

1. Go to **Project Settings** (gear icon) > **Service Accounts**
2. Click **Generate new private key**
3. Click **Generate key** - this downloads a JSON file

#### 3.2 Update Server Environment

Open the downloaded JSON file and copy these values to `server/.env`:

```env
FIREBASE_PROJECT_ID=giftlog-9a974
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@giftlog-9a974.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_ACTUAL_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
```

**Important:** Keep the `\n` characters in the private key as-is!

### Step 4: Deploy Firestore Indexes

```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy indexes
firebase deploy --only firestore:indexes
```

### Step 5: Test the Setup

1. Start the backend:
   ```bash
   cd server
   npm run dev
   ```

2. Start the frontend:
   ```bash
   cd client
   npm start
   ```

3. Visit http://localhost:3000
4. Try registering a new user

## 📋 Quick Checklist

- [ ] Authentication enabled (Email/Password + Google)
- [ ] Firestore Database created
- [ ] Storage enabled
- [ ] Firestore rules deployed
- [ ] Storage rules deployed
- [ ] Service account key downloaded
- [ ] Server `.env` file updated with credentials
- [ ] Firestore indexes deployed
- [ ] Application running successfully

## 🔍 Verify Setup

### Check Authentication

```bash
# In Firebase Console > Authentication
# You should see your authentication providers enabled
```

### Check Firestore

```bash
# In Firebase Console > Firestore Database
# You should see an empty database ready to use
```

### Check Storage

```bash
# In Firebase Console > Storage
# You should see an empty storage bucket
```

## 🎯 Create First Admin User

1. Register a new user in your app
2. Go to Firebase Console > **Firestore Database**
3. Find the `users` collection
4. Locate your user document
5. Click to edit
6. Change `role` field from `"User"` to `"Admin"`
7. Save

Now you can access the Admin Panel!

## 🚨 Security Notes

⚠️ **NEVER commit these files:**

- `server/.env` (contains private key)
- Service account JSON file
- Any file with credentials

✅ **These are already in `.gitignore`:**

- `.env` files
- `firebase-debug.log`
- Service account keys

## 🆘 Troubleshooting

### "Permission denied" errors

- Make sure security rules are deployed
- Verify user is authenticated
- Check user document exists in Firestore

### "Invalid API key" errors

- Verify `.env` file has correct values
- Restart the development server
- Check no extra spaces in `.env` values

### CORS errors

- Update `CORS_ORIGIN` in `server/.env`
- Restart backend server

## 📚 Additional Resources

- [Firebase Console](https://console.firebase.google.com/project/giftlog-9a974)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)

---

**Your Firebase project is ready! 🚀**
