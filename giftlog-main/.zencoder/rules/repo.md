---
description: Repository Information Overview
alwaysApply: true
---

# Repository Information Overview

## Repository Summary
GiftLog is a smart gifting and creator monetization platform that allows users to browse and categorize gifts by age, gender, relationship, and occasion. Creators can list products and monetize through affiliate links, while admins manage the platform.

## Repository Structure
The repository is organized as a monorepo with separate client and server directories, managed via npm workspaces. Firebase configuration files handle deployment and database setup.

### Main Repository Components
- **Client**: React-based frontend application for user interactions, gift browsing, and creator dashboards
- **Server**: Express.js backend API handling business logic, Firebase integration, and serverless functions

## Projects

### Client (React Frontend)
**Configuration File**: client/package.json

#### Language & Runtime
**Language**: JavaScript
**Version**: Node.js (compatible with React 18)
**Build System**: Create React App
**Package Manager**: npm

#### Dependencies
**Main Dependencies**:
- react: ^18.2.0
- react-dom: ^18.2.0
- @reduxjs/toolkit: ^2.0.1
- axios: ^1.6.2
- firebase: ^10.7.1
- react-router-dom: ^6.21.0
- react-icons: ^4.12.0
- react-toastify: ^9.1.3
- chart.js: ^4.4.1
- react-chartjs-2: ^5.2.0

**Development Dependencies**:
- @types/react: ^18.2.45
- @types/react-dom: ^18.2.18
- autoprefixer: ^10.4.16
- postcss: ^8.4.32
- tailwindcss: ^3.4.0
- react-scripts: 5.0.1

#### Build & Installation
```bash
cd client
npm install
npm start  # Development server
npm run build  # Production build
```

### Server (Express Backend)
**Configuration File**: server/package.json

#### Language & Runtime
**Language**: JavaScript
**Version**: Node.js
**Build System**: None (Firebase Functions)
**Package Manager**: npm

#### Dependencies
**Main Dependencies**:
- express: ^4.21.2
- cors: ^2.8.5
- dotenv: ^16.6.1
- firebase-admin: ^12.7.0
- firebase-functions: ^4.9.0

**Development Dependencies**:
- nodemon: ^3.0.2

#### Build & Installation
```bash
cd server
npm install
npm run dev  # Development with nodemon
npm start  # Production
```

#### Main Entry Points
- Client: client/src/index.js (React app entry)
- Server: server/src/index.js (Express server entry)
