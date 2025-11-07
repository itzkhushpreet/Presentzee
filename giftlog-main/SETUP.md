# GiftLog Setup Guide

This guide will help you set up the GiftLog platform from scratch.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account
- Git

## Step 1: Firebase Setup

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `giftlog` (or your preferred name)
4. Disable Google Analytics (optional)
5. Click "Create Project"

### 1.2 Enable Firebase Services

#### Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Enable **Email/Password** sign-in method
4. Enable **Google** sign-in method
5. Add your domain to authorized domains

#### Enable Firestore Database

1. Go to **Firestore Database**
2. Click "Create Database"
3. Select "Start in production mode"
4. Choose your region
5. Click "Enable"

#### Enable Storage

1. Go to **Storage**
2. Click "Get Started"
3. Keep default security rules for now
4. Click "Done"

#### Enable Functions (Optional for deployment)

1. Go to **Functions**
2. Click "Get Started"
3. Follow the instructions

### 1.3 Get Firebase Configuration

#### For Client (Web App)

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps"
3. Click the web icon `</>`
4. Register app with nickname: "GiftLog Web"
5. Copy the Firebase configuration object

#### For Server (Admin SDK)

1. Go to **Project Settings**
2. Click **Service Accounts** tab
3. Click "Generate new private key"
4. Download the JSON file

## Step 2: Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd giftlog

# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
cd ..
```

## Step 3: Environment Configuration

### 3.1 Client Configuration

Create `client/.env` file:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_API_URL=http://localhost:5000/api
```

Replace the values with your Firebase web app configuration.

### 3.2 Server Configuration

Create `server/.env` file:

```env
PORT=5000
NODE_ENV=development

# From Firebase Service Account JSON
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour\nPrivate\nKey\n-----END PRIVATE KEY-----\n"

CORS_ORIGIN=http://localhost:3000
```

**Important:** When copying the private key, keep the newline characters as `\n`.

## Step 4: Deploy Security Rules

### 4.1 Deploy Firestore Rules

Copy the contents from `firestore.rules` file and paste it in Firebase Console:

1. Go to **Firestore Database** > **Rules**
2. Paste the rules
3. Click "Publish"

### 4.2 Deploy Storage Rules

Copy the contents from `storage.rules` file and paste it in Firebase Console:

1. Go to **Storage** > **Rules**
2. Paste the rules
3. Click "Publish"

### 4.3 Deploy Firestore Indexes

1. Install Firebase CLI if not already installed:

```bash
npm install -g firebase-tools
```

2. Login to Firebase:

```bash
firebase login
```

3. Initialize Firebase in your project:

```bash
firebase init
```

- Select: Firestore, Functions, Hosting, Storage
- Choose your existing project
- Keep default files

4. Deploy indexes:

```bash
firebase deploy --only firestore:indexes
```

## Step 5: Create Admin User

Since the first user won't be an admin by default, you need to manually create one:

1. Run the application and register a new user
2. Go to Firebase Console > **Firestore Database**
3. Find your user document in the `users` collection
4. Edit the document and change `role` field to `"Admin"`

## Step 6: Run the Application

### Development Mode

Open two terminal windows:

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

The application should now be running:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Step 7: Test the Application

1. **Register a new user:**
    - Go to http://localhost:3000/register
    - Create an account as a User or Artist

2. **Test browsing gifts:**
    - Browse the home page
    - Navigate through categories

3. **Test artist features (if you registered as Artist):**
    - Go to Artist Dashboard
    - Submit a new gift listing
    - View analytics

4. **Test admin features (after making a user admin):**
    - Go to Admin Panel
    - Approve/reject gift listings
    - View users and statistics

## Step 8: Production Deployment

### Deploy Frontend to Firebase Hosting

```bash
cd client
npm run build
cd ..
firebase deploy --only hosting
```

### Deploy Backend to Firebase Functions

For Firebase Functions deployment, the server code needs minor modifications:

```bash
firebase deploy --only functions
```

### Alternative Backend Deployment (Render, Heroku, etc.)

1. Push your code to GitHub
2. Connect your repository to your hosting service
3. Set environment variables in the hosting dashboard
4. Deploy

## Troubleshooting

### Issue: "No token provided" error

- Make sure Firebase Auth is properly initialized
- Check that the token is being sent in the Authorization header

### Issue: Firestore permission denied

- Verify security rules are deployed
- Make sure the user is authenticated
- Check that the user document exists in Firestore

### Issue: CORS errors

- Update `CORS_ORIGIN` in server `.env`
- Restart the backend server

### Issue: Images not uploading

- Check Storage rules are deployed
- Verify user is authenticated
- Check file size limits (max 5MB per image)

## Support

For issues and questions:

- Check the [README.md](README.md)
- Review Firebase documentation
- Check console logs for errors

## Next Steps

- Set up Amazon Affiliate account and add your affiliate ID
- Configure SendGrid for email notifications
- Set up Stripe/Razorpay for payment processing
- Add custom domain to Firebase Hosting
- Enable Firebase Analytics
- Set up monitoring and error tracking
