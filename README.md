# BlogSphere 🌐

A modern full-stack blogging platform built with the MERN stack. Create, share, and discover stories.

![BlogSphere](https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80)

---

## Features

- **User Authentication** — Register, login, JWT-protected routes
- **Blog Posts** — Create, edit, delete, view with pagination
- **Comments** — Add and delete comments on posts
- **Search & Filter** — Search by title/content, filter by category
- **Like & Bookmark** — Interact with posts
- **Dashboard** — Manage your posts and profile
- **Dark Mode** — Full dark mode support
- **Responsive** — Mobile-first design with Tailwind CSS

---

## Tech Stack

| Layer      | Technology                      |
|------------|---------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS    |
| Backend    | Node.js, Express.js             |
| Database   | MongoDB Atlas, Mongoose         |
| Auth       | JWT, bcryptjs                   |
| HTTP       | Axios                           |
| Deployment | Vercel (client), Render (server)|

---

## Folder Structure

```
blogsphere/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/        # Reusable UI components
│   │   │   └── layout/        # Navbar, Footer
│   │   ├── context/           # AuthContext, ThemeContext
│   │   ├── pages/             # All page components
│   │   ├── services/          # Axios API calls
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── server/                    # Express backend
    ├── controllers/           # Route handlers
    ├── models/                # Mongoose schemas
    ├── routes/                # Express routers
    ├── middleware/            # JWT auth middleware
    ├── utils/                 # Token generator
    └── server.js
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier works)

---

### 1. Clone / unzip the project

```bash
cd blogsphere
```

---

### 2. Backend Setup

```bash
cd server
npm install
```

Create `.env` from the example:

```bash
cp .env.example .env
```

Edit `.env`:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/blogsphere?retryWrites=true&w=majority
JWT_SECRET=pick_a_long_random_secret_string
PORT=5000
CLIENT_URL=http://localhost:5173
```

**Getting your MongoDB URI:**
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Click **Connect → Drivers**
4. Copy the connection string and replace `<password>` with your DB password

Start the server:

```bash
npm run dev
```

Server runs at `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd ../client
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## API Endpoints

### Authentication
| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | /api/auth/register    | Register user      |
| POST   | /api/auth/login       | Login user         |

### Posts
| Method | Endpoint              | Auth | Description          |
|--------|-----------------------|------|----------------------|
| GET    | /api/posts            | No   | Get all posts        |
| GET    | /api/posts/:id        | No   | Get single post      |
| POST   | /api/posts            | Yes  | Create post          |
| PUT    | /api/posts/:id        | Yes  | Update post (author) |
| DELETE | /api/posts/:id        | Yes  | Delete post (author) |
| POST   | /api/posts/:id/like   | Yes  | Toggle like          |
| POST   | /api/posts/:id/bookmark | Yes | Toggle bookmark    |

### Comments
| Method | Endpoint                  | Auth | Description           |
|--------|---------------------------|------|-----------------------|
| GET    | /api/comments/:postId     | No   | Get post comments     |
| POST   | /api/comments/:postId     | Yes  | Add comment           |
| DELETE | /api/comments/:commentId  | Yes  | Delete own comment    |

### Users
| Method | Endpoint          | Auth | Description        |
|--------|-------------------|------|--------------------|
| GET    | /api/users/profile | Yes | Get profile        |
| PUT    | /api/users/profile | Yes | Update profile     |
| GET    | /api/users/posts   | Yes | Get my posts       |
| GET    | /api/users/bookmarks | Yes | Get bookmarks    |

---

## Deployment

### Deploy Backend to Render

1. Push your code to GitHub
2. Go to [Render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repo
4. Configure:
   - **Root directory:** `server`
   - **Build command:** `npm install`
   - **Start command:** `npm start`
5. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` → your Vercel URL (set after deploying frontend)
6. Deploy and copy the service URL

### Deploy Frontend to Vercel

1. Go to [Vercel.com](https://vercel.com) → **New Project**
2. Import your GitHub repo
3. Configure:
   - **Root directory:** `client`
   - **Framework preset:** Vite
4. Add environment variables:
   - `VITE_API_URL` → your Render backend URL + `/api`
5. In `client/src/services/api.js`, update baseURL:
   ```js
   baseURL: import.meta.env.VITE_API_URL || '/api'
   ```
6. Deploy

---

## Environment Variables Summary

### Server `.env`
```
MONGODB_URI=...
JWT_SECRET=...
PORT=5000
CLIENT_URL=https://your-app.vercel.app
```

### Client `.env` (production)
```
VITE_API_URL=https://your-server.onrender.com/api
```

---

## Categories

Posts can be tagged with: `Technology`, `Education`, `Travel`, `Lifestyle`, `Sports`, `Programming`

---

## License

MIT — free to use and modify.
