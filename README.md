# 💼 Ayush Kumar Singh | Full-Stack Portfolio

This is a premium, full-stack developer portfolio website built for **Ayush Kumar Singh**, a Full-Stack Software Developer with 1+ year of experience. 

It is designed with a sleek, dark-mode developer aesthetic, featuring custom animations, a typewriter role cycles, smooth floating glassmorphic navigation with active section highlights, and responsive layouts for mobile, tablet, and desktop screens.

---

## 📁 Project Structure

```text
portfolio/
├── frontend/        # React Native Web / Expo application
│   ├── src/
│   │   ├── components/
│   │   │   ├── BackgroundMesh.js      # Drifted glowing ambient circles
│   │   │   ├── Typewriter.js          # Role typewriter typing animation
│   │   │   ├── Navbar.js              # Floating header navigation with mobile drawer
│   │   │   ├── ProjectCard.js         # Interactive cards with technology badges
│   │   │   ├── ExperienceTimeline.js  # Vertical career timeline
│   │   │   └── ContactForm.js         # Nodemailer integration & validation
│   │   └── screens/
│   │       └── PortfolioScreen.js     # Master responsive single-page structure
│   ├── App.js                         # Root layout and theme state provider
│   ├── app.json                       # Expo configuration (configured for web Metro)
│   └── package.json
├── backend/         # Node.js + Express API
│   ├── models/
│   │   └── Contact.js                 # Contact schema for database persistence
│   ├── controllers/
│   │   └── contactController.js       # SMTP Nodemailer + MongoDB handler
│   ├── routes/
│   │   └── contact.js                 # API route mapping
│   ├── server.js                      # Core server with CORS, Helmet, and Rate-Limiter
│   ├── .env.example                   # Local configuration template
│   └── package.json
└── README.md
```

---

## ⚙️ Local Development Setup

### Prerequisite
Make sure you have [Node.js](https://nodejs.org/) (v18+) and `npm` installed on your machine.

---

### 1. Backend Server Setup

1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install the server dependencies:
   ```bash
   npm install
   ```
3. Copy the environment variables template and rename it to `.env`:
   ```bash
   copy .env.example .env
   # Or create a .env file based on the keys in .env.example
   ```
4. Update the fields in `.env` with your email and database credentials:
   - `MONGODB_URI`: Your local MongoDB string or remote Atlas connection URI. If omitted, the database logger will automatically bypass and operate in SMTP-only mode.
   - `EMAIL_USER`: Your Gmail account address.
   - `EMAIL_PASS`: Your Gmail [App Password](https://support.google.com/accounts/answer/185833?hl=en) (do NOT use your main account password).
   - `EMAIL_RECEIVER`: The email address where you want to receive inquiries.
5. Start the backend developer server:
   ```bash
   npm run dev
   # Starts server on http://localhost:5000
   ```

---

### 2. Frontend App Setup

1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install the client dependencies:
   ```bash
   npm install
   ```
3. (Optional) Create a `.env` file inside `frontend/` if you want to connect to a different API host (defaults to `http://localhost:5000`):
   ```env
   EXPO_PUBLIC_BACKEND_URL=http://localhost:5000
   ```
4. Spin up the Expo web server:
   ```bash
   npm run web
   # Starts the Metro bundler and opens http://localhost:8081 in your browser
   ```

---

## 🔌 REST API Endpoints

### `GET /api/health`
- **Description**: Inspects server state and database connection integrity.
- **Response**:
  ```json
  {
    "status": "UP",
    "database": "connected", // or "disconnected"
    "timestamp": "2026-05-20T12:00:00.000Z"
  }
  ```

### `POST /api/contact`
- **Description**: Receives contact form payload, validates data, saves logs to the database, and sends notification email.
- **Payload**:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "message": "Hi Ayush, let's schedule a call."
  }
  ```
- **Response (Success)**:
  ```json
  {
    "success": true,
    "message": "Your message has been processed successfully!",
    "details": {
      "databaseSaved": true,
      "emailSent": true,
      "emailError": null
    }
  }
  ```

---

## 🌐 Production Cloud Deployment

### 1. Deploying the Backend on Render
1. Create a free account on [Render](https://render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository and specify:
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Under the **Environment** tab, click **Add Environment Variable** and enter:
   - `PORT`: `5000`
   - `MONGODB_URI`: `mongodb+srv://...` (Atlas Connection)
   - `EMAIL_USER`: `ayushsingh17102000@gmail.com`
   - `EMAIL_PASS`: `...`
   - `EMAIL_RECEIVER`: `ayushsingh17102000@gmail.com`
5. Deploy and copy your new production service URL (e.g., `https://my-portfolio-api.onrender.com`).

### 2. Deploying the Frontend on Vercel
1. Create a free account on [Vercel](https://vercel.com/).
2. Click **Add New** and choose **Project**.
3. Select your GitHub repository and configure:
   - **Framework Preset**: `Other` or `Create React App`
   - **Root Directory**: `frontend`
   - **Build Command**: `npx expo export:web` or `npm run build`
   - **Output Directory**: `dist` (or `web-build` if utilizing custom webpack config)
4. Under **Environment Variables**, add:
   - `EXPO_PUBLIC_BACKEND_URL`: `https://my-portfolio-api.onrender.com` (Your Render URL)
5. Click **Deploy**. Vercel will build the web distribution and host it globally.
