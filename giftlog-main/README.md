# GiftLog

A smart gifting and creator monetization platform where users can explore and categorize gifts based
on age, gender, relationship, and occasion.

## 🎁 Features

### For Users

- Browse gifts by category (age, gender, relationship, occasion)
- Search and filter gifts
- Add gifts to wishlist
- Follow artists/creators
- Purchase through affiliate redirects (Amazon, Instagram Shops)

### For Creators/Artists

- Create and manage gift listings
- Add redirect links (Amazon, Insta Shop, etc.)
- Track clicks and revenue
- Monetize products via affiliate or direct sales

### For Admins

- Approve or reject product listings
- Manage users, creators, and categories
- Access dashboard analytics
- Monitor revenue and engagement

## 🛠️ Tech Stack

### Frontend

- **Framework**: React.js
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **API Handling**: Axios
- **Hosting**: Firebase Hosting

### Backend

- **Framework**: Express.js
- **Runtime**: Node.js
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth (Email/Password, Google OAuth)
- **Storage**: Firebase Storage
- **Server Hosting**: Firebase Functions

### Integration

- Amazon Affiliate API
- Instagram Shop Links
- Stripe/Razorpay for payments
- SendGrid for email notifications

## 📦 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd giftlog
```

2. Install dependencies:

```bash
npm run install:all
```

3. Set up Firebase:
    - Create a Firebase project at https://console.firebase.google.com
    - Enable Firestore, Authentication, Storage, and Functions
    - Download your Firebase config

4. Configure environment variables:
    - Copy `.env.example` to `.env` in both `client` and `server` folders
    - Add your Firebase credentials and API keys

5. Run the development servers:

```bash
# Terminal 1 - Frontend
npm run dev:client

# Terminal 2 - Backend
npm run dev:server
```

## 🚀 Deployment

```bash
# Build frontend
npm run build:client

# Deploy to Firebase
npm run deploy
```

## 📁 Project Structure

```
giftlog/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store
│   │   ├── services/      # API services
│   │   └── utils/         # Utility functions
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Custom middleware
│   │   └── config/        # Configuration files
│   └── package.json
└── firebase.json          # Firebase configuration
```

## 🔐 User Roles

- **User**: Browse, search, wishlist, and purchase gifts
- **Artist/Creator**: List products and earn through affiliates
- **Admin**: Manage platform, approve listings, view analytics

## 📊 Gift Categories

- **Age-based**: Kids, Teens, Adults, Seniors
- **Gender-based**: Male, Female, Non-binary
- **Relationship-based**: Friends, Parents, Partner, Colleagues
- **Occasion-based**: Birthday, Anniversary, Valentine, Festival

## 💰 Monetization

- Affiliate earnings (Amazon, Instagram)
- Platform commission on redirects
- Optional creator subscription plans
- Sponsored gift listings

## 📄 License

MIT License - see LICENSE file for details
