# SVIT Alumni Portal

A complete Alumni Visit Portal for **Sai Vidya Institute of Technology (SVIT)**, Bengaluru.

## Pages Included

| File | Description |
|------|-------------|
| `index.html` | Homepage with hero, features, events preview |
| `pages/login.html` | Alumni login with validation |
| `pages/register.html` | 3-step registration form |
| `pages/dashboard.html` | Personal dashboard (auth-protected) |
| `pages/events.html` | Events listing with filter & registration |
| `pages/directory.html` | Searchable alumni directory |
| `pages/gallery.html` | Campus photo gallery |
| `pages/about.html` | About the alumni portal |

## Features

- ✅ **Login / Logout** — session-based authentication
- ✅ **Registration** — 3-step form with password strength indicator
- ✅ **LocalStorage Database** — all alumni data persisted in browser
- ✅ **Dashboard** — profile view/edit, stats, upcoming events
- ✅ **Events** — filter by type, register per event (per user)
- ✅ **Alumni Directory** — search by name/company/city, filter by batch/dept
- ✅ **Auth Guard** — dashboard protected, redirects to login
- ✅ **Responsive** — works on mobile and desktop
- ✅ **SVIT Branding** — Navy, Gold, matching the official website

## Demo Login

```
Email:    arjun@demo.com
Password: demo1234
```

(6 demo alumni are pre-seeded on first load)

## How to Run in VS Code

### Option 1: Live Server (Recommended)

1. Open VS Code
2. Install the **Live Server** extension (by Ritwick Dey)
3. Open the `svit-alumni` folder in VS Code
4. Right-click `index.html` → **Open with Live Server**
5. Browser opens at `http://127.0.0.1:5500`

### Option 2: Open Directly

Just double-click `index.html` — it works without a server since it's pure HTML/CSS/JS.

> **Note:** All data is stored in `localStorage` (browser storage). Data persists between page reloads but is specific to your browser. Each user's session uses `sessionStorage`.

## File Structure

```
svit-alumni/
├── index.html              # Homepage
├── README.md               # This file
├── css/
│   └── main.css            # All styles
├── js/
│   └── main.js             # DB layer, auth, utilities
└── pages/
    ├── login.html
    ├── register.html
    ├── dashboard.html
    ├── events.html
    ├── directory.html
    ├── gallery.html
    └── about.html
```

## Upgrading to a Real Backend

When you're ready to move from localStorage to a real database:

1. Replace `DB.registerUser()` → POST `/api/register`
2. Replace `DB.loginUser()` → POST `/api/login` (returns JWT)
3. Replace `DB.getSession()` → read JWT from `localStorage` / cookie
4. Use Node.js + Express + MongoDB or Firebase as backend

---

© 2026 Sai Vidya Institute of Technology – Alumni Portal
