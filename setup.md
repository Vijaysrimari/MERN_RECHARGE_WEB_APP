# Mobile Recharge App - Setup Guide

## Backend Setup

1. **Install MongoDB** (if not already installed)
   - Download from https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud)

2. **Start MongoDB** (if using local installation)
   ```bash
   mongod
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Seed the Database with Plans**
   ```bash
   npm run seed
   ```

5. **Start Backend Server**
   ```bash
   npm run dev
   ```
   Backend will run on http://localhost:5000

## Frontend Setup

1. **Install Frontend Dependencies**
   ```bash
   cd mobile-recharge
   npm install
   ```

2. **Start Frontend Development Server**
   ```bash
   npm run dev
   ```
   Frontend will run on http://localhost:5173

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Recharges
- GET `/api/recharges/plans` - Get all available plans
- POST `/api/recharges/create` - Create new recharge (requires auth)
- GET `/api/recharges/user` - Get user's recharges (requires auth)

## Usage Flow

1. **Register/Login** - Create account or login
2. **Browse Plans** - View available recharge plans
3. **Purchase Plan** - Select and purchase a plan
4. **View Dashboard** - Check active recharges and remaining days

## Database Collections

- **users** - User accounts
- **plans** - Available recharge plans
- **recharges** - User purchase history

## Environment Variables

Backend `.env` file:
```
PORT=5000
MONGO_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/rechargex?retryWrites=true&w=majority
JWT_SECRET=supersecretkey
NODE_ENV=development
```

Frontend `.env` file:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Deployment on Render

### Backend Deployment

1. **Create a new Web Service** on Render
2. **Connect your GitHub repository**
3. **Configure the service:**
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Root Directory:** `backend`
4. **Set Environment Variables:**
   - `MONGO_URI`: Your MongoDB connection string (use MongoDB Atlas for production)
   - `JWT_SECRET`: A secure random string
   - `NODE_ENV`: `production`
5. **Deploy**

### Frontend Deployment

1. **Create a new Static Site** on Render
2. **Connect your GitHub repository**
3. **Configure the site:**
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
   - **Root Directory:** `mobile-recharge`
4. **Set Environment Variables:**
   - `VITE_API_BASE_URL`: The URL of your deployed backend (e.g., `https://your-backend.onrender.com/api`)
5. **Deploy**

### Post-Deployment Steps

1. **Update Frontend Environment Variable:** After deploying the backend, update the `VITE_API_BASE_URL` in the frontend static site settings to point to the live backend URL.
2. **Redeploy Frontend:** Trigger a new deployment for the frontend to use the updated API URL.
3. **Test the Application:** Ensure both frontend and backend are working correctly in production.