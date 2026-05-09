# Real-Time Expert Session Booking System

A premium, full-stack expert booking platform built with the MERN stack (MongoDB, Express, React, Node.js) and Socket.io for real-time updates.

## 🚀 Features

- **Expert Listing**: Browse professionals with search, category filtering, and pagination.
- **Real-Time Slots**: Time slots update instantly across all connected users when a booking occurs.
- **Double Booking Prevention**: Robust race-condition handling using MongoDB unique compound indexes.
- **Premium UI**: Glassmorphism design system with smooth animations (Framer Motion) and responsive layouts.
- **My Bookings**: Manage session history by email with status tracking (Pending/Confirmed/Completed).

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Framer Motion, Lucide Icons, Socket.io-client, Axios.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Socket.io.
- **Styling**: Vanilla CSS with modern Design Tokens.

## 📦 Setup & Installation

Follow these steps to restore and run the project:

### 1. Install Dependencies
Run `npm install` in both the frontend and backend directories:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Configuration
Create a `.env` file in the `backend/` directory and add your MongoDB connection string:
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

### 3. Seed Data (Optional)
To populate the database with initial expert data:
```bash
cd backend
node seed.js
```

### 4. Running the Application
Start the backend and frontend separately:

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run dev
```


## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/experts` | Get experts with pagination/filters |
| `GET` | `/api/experts/:id` | Get expert details + booked slots |
| `POST` | `/api/bookings` | Create a new booking |
| `GET` | `/api/bookings?email=...` | Get user bookings by email |
| `PATCH` | `/api/bookings/:id/status` | Update booking status |

## 🛡️ Double Booking Prevention
The system uses a compound unique index in MongoDB:
`bookingSchema.index({ expertId: 1, date: 1, timeSlot: 1 }, { unique: true });`
This ensures that even if two requests hit the server at the exact same millisecond, only one will succeed, and the other will receive a meaningful error.
