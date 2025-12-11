# Library Management System - Copilot Instructions

## Project Overview

This is a full-stack library management system with:
- **Backend**: Node.js/Express REST API with MongoDB
- **Frontend**: React single-page application
- **Features**: Book management, member registration, borrowing system

## Getting Started

### Required Setup Steps

1. **Backend Installation**
   - `cd server && npm install`
   - Create `.env` file with MongoDB connection string
   - `npm run dev` to start the server on port 5000

2. **Frontend Installation**
   - `cd client && npm install`
   - `npm start` to launch React dev server on port 3000

3. **Database Setup**
   - Ensure MongoDB is running locally or update connection string in `.env`
   - Database will auto-create collections on first use

## Development Guidelines

- **Backend Port**: 5000
- **Frontend Port**: 3000
- **API Base URL**: `http://localhost:5000/api`
- **Database**: MongoDB (local or remote)

## Key Files

- `server/server.js` - Main server entry point
- `server/models/` - Mongoose schemas (Book, Member, Borrowing)
- `server/routes/` - API route handlers
- `server/controllers/` - Business logic
- `client/src/App.js` - React app root
- `client/src/api/api.js` - API client configuration

## Common Commands

```bash
# Backend
cd server && npm run dev      # Start development server
cd server && npm start        # Start production server

# Frontend
cd client && npm start        # Start development server
cd client && npm build        # Build for production
```

## API Documentation

See main README.md for complete API endpoint documentation.

## Troubleshooting

- **MongoDB connection fails**: Check if MongoDB is running and connection string in `.env`
- **Port already in use**: Change PORT in `.env` or kill the process using the port
- **CORS errors**: Verify proxy setting in `client/package.json`
