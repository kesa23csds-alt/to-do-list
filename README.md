# Library Management System

A full-stack library management application with Node.js/Express backend and React frontend.

## Features

- **Book Management**: Add, view, update, and delete books
- **Member Management**: User registration and authentication
- **Borrowing System**: Track book borrowing and returns
- **Available Books**: Real-time tracking of book availability
- **Responsive UI**: Modern and user-friendly interface

## Project Structure

```
lib/
├── server/                 # Backend (Express.js)
│   ├── models/            # Database schemas
│   ├── routes/            # API routes
│   ├── controllers/       # Business logic
│   ├── middleware/        # Custom middleware
│   ├── server.js          # Main server file
│   └── package.json
├── client/                # Frontend (React)
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── api/          # API client
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v14+)
- MongoDB
- npm or yarn

## Installation

### Backend Setup

1. Navigate to server directory:
```bash
cd server
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB URI and JWT secret

4. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
npm install
```

2. Start the development server:
```bash
npm start
```

The client will open at `http://localhost:3000`

## API Endpoints

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get member by ID
- `POST /api/members/register` - Register new member
- `POST /api/members/login` - Login member
- `PUT /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

### Borrowing
- `POST /api/borrowing/borrow` - Borrow a book
- `POST /api/borrowing/return` - Return a book
- `GET /api/borrowing/history/:memberId` - Get borrowing history
- `GET /api/borrowing/active/:memberId` - Get active borrowings

## Technologies Used

### Backend
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs (password hashing)

### Frontend
- React
- React Router
- Axios
- CSS

## Future Enhancements

- Fine calculation for late returns
- Email notifications
- Advanced search and filtering
- Admin dashboard
- Book reservations
- Payment integration
- User profile management

## License

ISC
