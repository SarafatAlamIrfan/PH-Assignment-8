<div align="center">

# 📚 BookHaven

### Online Book Borrowing Platform

Explore a collection of books, filter by category and borrow your next read digitally.

**🔗 Live Site:** [https://your-live-link.vercel.app](https://your-live-link.vercel.app)

</div>

---

## 🎯 Purpose

BookHaven brings the traditional library experience online. Readers can browse stories, tech guides and science books, search by title, filter by category, and borrow a book with one click after logging in. Authentication is handled securely with **BetterAuth** and user data is stored in **MongoDB**.

## ✨ Key Features

- 🔐 **Authentication with BetterAuth** — Register and login with email and password, or continue with Google. User data is saved in MongoDB.
- 🏠 **Home Page** — Animated banner, scrolling "New Arrivals" marquee, featured books, browse by category and how borrowing works sections.
- 🔎 **All Books Page** — Large search bar to find books by title and a category sidebar to filter Story, Tech and Science books.
- 🔒 **Private Routes** — Book details and My Profile pages are only for logged in users. Logged out users are sent to the login page.
- 📖 **Borrow Books** — Big cover on the left, details on the right, available copies count and a "Borrow This Book" button with a toast message.
- 👤 **My Profile & Update** — See all your account info and update your name and photo.
- 📱 **Fully Responsive** — Works on mobile, tablet and desktop.

## 🧰 Technologies

- Next.js (App Router)
- Tailwind CSS
- DaisyUI
- BetterAuth
- MongoDB

## 📦 NPM Packages Used

| Package | Use |
| --- | --- |
| `next`, `react`, `react-dom` | Framework and UI |
| `tailwindcss`, `daisyui` | Styling and components |
| `better-auth` | Email/password and Google authentication |
| `mongodb` | Database for users and sessions |
| `animate.css` | Banner animations |
| `react-hot-toast` | Toast messages |
| `react-icons` | Icons |
| `@fontsource/poppins`, `@fontsource/playfair-display` | Fonts |

## 🚀 Run Locally

1. Clone the repo and install packages

```bash
npm install
```

2. Create a `.env.local` file in the root folder (see `.env.example`)

```env
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_random_secret_key
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

3. Start the dev server

```bash
npm run dev
```

> For Google login, add `http://localhost:3000/api/auth/callback/google` (and your live URL + `/api/auth/callback/google`) as an authorized redirect URI in Google Cloud Console.
