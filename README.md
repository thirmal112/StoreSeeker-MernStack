# StoreSeeker

StoreSeeker is a mall discovery and shopping application. It brings mall and store browsing, product search, a shopping cart, and checkout into one React interface, with accessibility and voice-guided navigation features.

## Features

- Browse malls, stores, and products; search and filter the listings.
- Manage a cart, wishlist, and shopping flow with checkout and order confirmation.
- Use voice-guided navigation and an icon-based accessibility mode.
- Explore additional shopping tools such as offers, events, rewards, and recommendations.
- Connect to a Node.js API backed by MongoDB for user, mall, cart, and order data.

## Technology

- React 18 and Create React App
- Node.js API with Express
- MongoDB with Mongoose
- Socket.IO for real-time features

## Run the frontend

You need Node.js and npm. From the repository root:

```bash
cd store-seker/app/Mall
npm install
npm start
```

The development app runs at [http://localhost:3000](http://localhost:3000). Available frontend commands:

```bash
npm test
npm run build
```

## Backend and database

The backend source is in `store-seker/app/Mall/src/backend/`. It connects to MongoDB at `mongodb://localhost:27017/data` and listens on port `5000` by default (`PORT` can override the port).

The backend currently has no dedicated package manifest or start script. Its server imports Express, `body-parser`, and Socket.IO, which are not all declared as backend dependencies in the repository. Configure those dependencies before starting the API. MongoDB must also be running locally, or the connection configuration must be updated for your environment.

## Repository layout

```text
store-seker/
├── app/
│   └── Mall/
│       ├── src/                 React application
│       ├── src/backend/         API, MongoDB models, and data
│       ├── package.json         Frontend scripts and dependencies
│       └── README.md            More application documentation
├── ACCESSIBILITY_FEATURES_README.md
└── package.json                 Root-level dependencies
```

## Notes

- The frontend expects the API on `localhost:5000` for features that use backend data.
- Payment options are part of the checkout interface; configure a payment provider before using the app for real transactions.
- Keep credentials and environment-specific configuration out of commits.
