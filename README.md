# Bivek Chaudhary – Portfolio

```
Portfolio/
├── frontend/             ← Static HTML/CSS/JS (open with Live Server)
│   ├── index.html
│   ├── style.css
│   └── script.js         ← Calls backend at http://localhost:3000/api
│
├── backend/              ← Node.js + Express API
│   ├── server.js         ← Entry point
│   ├── package.json
│   ├── .env              ← Add your Gmail App Password here
│   └── routes/
│       ├── contact.js    ← POST /api/contact
│       └── portfolio.js  ← GET  /api/portfolio
│
└── README.md
```

## Running the Project

### 1. Start the Backend
```bash
cd backend
npm install
npm start          # runs on http://localhost:3000
# or for dev:
npm run dev        # auto-restarts with nodemon
```

### 2. Open the Frontend
Open `frontend/index.html` with **VS Code Live Server** (right-click → Open with Live Server).
It runs on `http://127.0.0.1:5500` by default and calls the backend on port 3000.

## API Endpoints

| Method | Endpoint         | Description              |
|--------|-----------------|--------------------------|
| GET    | /api/portfolio  | Returns portfolio JSON   |
| POST   | /api/contact    | Sends contact form email |
| GET    | /api/health     | Server health check      |

## Email Setup
In `backend/.env`, replace `your_app_password_here` with a Gmail App Password:
1. Go to https://myaccount.google.com/apppasswords
2. Generate a password for "Mail"
3. Paste it as `EMAIL_PASS`
