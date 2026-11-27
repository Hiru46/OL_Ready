# 🚀 OL Ready - Complete Deployment Guide

This project is fully configured for **100% Free Cloud Hosting** and can be accessed anywhere in the world on desktop, tablet, and mobile.

The GitHub repository is already initialized and pushed to:
👉 **[https://github.com/Hiru46/OL_Ready](https://github.com/Hiru46/OL_Ready)**

---

## ⚡ Option 1: Vercel (Recommended - Fastest & 100% Free Forever)

Vercel provides free global edge hosting with instant SSL, zero cold starts, and seamless support for both the React frontend and the Express API.

### Steps to Deploy (Takes < 1 minute):

1. Go to **[vercel.com/new](https://vercel.com/new)** (Log in with your GitHub account).
2. Under "Import Git Repository", find **`OL_Ready`** and click **Import**.
3. In the configuration screen:
   - **Project Name**: `ol-ready` (or your choice)
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (leave default)
   - **Build Command**: `cd frontend && npm install && npm run build` (configured automatically via `vercel.json`)
   - **Output Directory**: `frontend/dist`
4. Click **Deploy**.
5. 🎉 Your project is now live! Vercel will give you a public URL such as:
   `https://ol-ready.vercel.app`

> **Note**: The repository already includes `vercel.json` and `api/index.js`. Both the frontend and backend API (`/api/subjects`, `/api/papers`, `/api/questions`, etc.) run under the same domain without CORS issues!

---

## 🌐 Option 2: Render.com (Alternative Free Web Service)

Render allows you to host the unified fullstack Express + React application on a single free web service.

### Steps to Deploy:

1. Sign up or log in at **[render.com](https://render.com/)**.
2. Click **New +** and select **Web Service**.
3. Connect your GitHub account and choose **`Hiru46/OL_Ready`**.
4. Configure the settings:
   - **Name**: `ol-ready`
   - **Region**: Singapore or Frankfurt (closest to Sri Lanka)
   - **Branch**: `main`
   - **Runtime**: `Node`
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free ($0/month)
5. Click **Create Web Service**.
6. Render will build the React frontend and start the backend server. Your public URL will be:
   `https://ol-ready.onrender.com`

---

## 🗄️ Optional: MongoDB Atlas (Free Cloud Database)

The backend includes a **resilient in-memory database store** with complete seed data (all 6 subjects, 12 past papers, 60+ questions, and scoring logic). The application works out of the box with **zero configuration**!

If you want persistent cloud storage across deployments:
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free **M0 Sandbox** cluster.
3. In "Network Access", add `0.0.0.0/0` (allow access from anywhere).
4. In "Database Access", create a database user (e.g. `olready_admin`).
5. Copy your connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.mongodb.net/ol_ready?retryWrites=true&w=majority
   ```
6. In Vercel or Render settings, add an Environment Variable:
   - **Key**: `MONGODB_URI`
   - **Value**: Your connection string

---

## 💻 Running Locally

### Start Backend:
```bash
cd backend
npm start
# Server runs on http://localhost:5001
# Health check: http://localhost:5001/api/health
```

### Start Frontend (Development mode):
```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

### Run Fullstack Unified (Production mode):
```bash
npm run build
npm start
# Visit http://localhost:5001 to view the full application
```
