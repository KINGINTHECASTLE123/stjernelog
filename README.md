# Stjernelog

Stjernelog is a web app for astronomy enthusiasts. The long-term goal is to help users record observations of the night sky and find good conditions for stargazing.

This hand-in focuses on authentication and authorization. Users can create an account, log in and out, and access a protected page.

## Tech stack

- **Frontend:** Svelte 5 and Vite
- **Backend:** Node.js and Express
- **Database:** SQLite using Node's built-in `node:sqlite`
- **Authentication:** Sessions with `express-session`; passwords hashed with `bcrypt`
- **Security:** `helmet` for security headers and `express-rate-limit` on login and signup
- **Email:** Nodemailer and Ethereal for welcome email previews

## Requirements

Node.js 22.13 or newer is required for the built-in `node:sqlite` module.

## Getting started

Run all commands from the project root.

1. Install the dependencies in both folders:

   ```bash
   cd server && npm install
   cd ../client && npm install
   cd ..
   ```

2. Create `server/.env` from the example file and set `SESSION_KEY`:

   ```bash
   cp server/.env.example server/.env
   ```

3. Start the backend in one terminal:

   ```bash
   cd server
   npm run start-dev
   ```

4. Start the frontend in another terminal:

   ```bash
   cd client
   npm run dev
   ```

5. Open http://localhost:5173. The SQLite database and `users` table are created automatically when the server starts.

The Vite development server forwards `/api` requests to the backend at http://localhost:9090, so the browser only talks to one origin and CORS is not needed.

## Try the app

1. Create an account with an email address and password.
2. Find the Ethereal email preview link in the server terminal and open it. Ethereal simulates delivery; it does not send mail to a real inbox.
3. Log in and visit the protected front page.
4. Log out, then try opening http://localhost:5173/ again. You should be sent to the login page.

## Project structure

```
stjernelog/
├── server/
│   ├── app.js           Express setup, middleware and routers
│   ├── routers/         API routes (authRouter.js)
│   ├── middleware/      isLoggedIn for protected routes
│   ├── database/        SQLite connection and table setup
│   └── util/            Password hashing and welcome email
└── client/
    ├── index.html
    ├── vite.config.js   Svelte plugin and /api proxy
    └── src/
        ├── pages/       Login and Signup
        ├── components/  PrivateRoute
        └── stores/      User store
```

## API endpoints

| Method | Endpoint       | Description                                           |
| ------ | -------------- | ----------------------------------------------------- |
| POST   | `/api/signup`  | Creates an account and sends a welcome email preview. |
| POST   | `/api/login`   | Checks the credentials and starts a session.          |
| POST   | `/api/logout`  | Ends the current session.                             |
| GET    | `/api/profile` | Returns the logged-in user's profile; requires login. |

Login and signup are limited to 5 requests per 15 minutes per IP.

## Planned features

- Record observations, including notes and optional photos.
- Browse astronomical targets such as planets, stars, and deep-sky objects.
- Check weather and cloud cover to find suitable nights for stargazing.
- Add optional email notifications when clear skies are forecast.
