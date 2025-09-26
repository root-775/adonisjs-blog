
# 📝 Blog

A full-stack blog application built with **AdonisJS v6**, **Inertia.js**, **React 19**, **Lucid ORM**, and **TailwindCSS**.
This project supports role-based access control (**Admin, Editor, Reader**), blog posts with categories, tags, SEO fields, and WYSIWYG editor integration (CKEditor5).

---

## 🚀 Features

* 🔑 Authentication (AdonisJS Auth) with roles:

  * **Admin** – Full access (manage users, blogs, categories, tags)
  * **Editor** – Create & manage blogs
  * **Reader** – Can only read blogs

* 📝 Blog Management

  * Create, edit, delete blogs
  * Categories & tags support
  * SEO fields (meta title, description, excerpt)
  * Featured image upload
  * Publish/unpublish toggle

* 🏷 Tagging system (many-to-many relationship between blogs & tags)

* 🎨 Frontend

  * Built with **React 19 + Inertia.js**
  * Styled using **TailwindCSS**
  * Rich text editor with **CKEditor5**

---

## 📂 Project Structure

```
mini-blog/
├── app/
│   ├── controllers/    # Controllers
│   ├── models/         # Lucid ORM Models
│   ├── validators/     # Request validators
│   ├── middleware/     # Middleware
│   └── services/       # Custom services
├── database/
│   ├── migrations/     # Database schema
│   └── seeders/        # Sample data
├── start/              # App bootstrap files
├── public/             # Public assets
├── resources/          # React frontend (Inertia)
├── package.json
└── README.md
```

---

## 🛠 Tech Stack

* **Backend**: [AdonisJS 6](https://adonisjs.com)
* **Frontend**: [React 19](https://react.dev) + [Inertia.js](https://inertiajs.com)
* **Database**: Lucid ORM with **SQLite** (default, can switch to MySQL/PostgreSQL)
* **Styling**: TailwindCSS
* **Editor**: CKEditor5

---

## ⚙️ Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/your-username/mini-blog.git
cd mini-blog
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Configure environment

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Set up your database (SQLite, MySQL, or PostgreSQL). Example for SQLite:

```env
DB_CONNECTION=sqlite
DB_DATABASE=./tmp/db.sqlite3
```

### 4️⃣ Run migrations & seeders

```bash
node ace migration:run
node ace db:seed
```

### 5️⃣ Start the development server

```bash
npm run dev
```

App will be available at **[http://localhost:3333](http://localhost:3333)** 🎉

---

## 📊 Database Schema

### Users Table

* id
* full_name
* email (unique)
* role (`admin`, `editor`, `reader`)
* password
* timestamps

### Blogs Table

* id
* title
* content (long text)
* featured_image (optional)
* published (boolean)
* category_id (FK → categories)
* excerpt, meta_title, meta_description
* timestamps

### Tags Table

* id
* name (unique)
* slug (unique)
* timestamps

### Blog_Tags Table (Pivot)

* id
* blog_id (FK → blogs)
* tag_id (FK → tags)
* timestamps

---

## 🧑‍💻 Scripts

```bash
npm run dev       # Start development server with HMR
npm run build     # Build project
npm run start     # Start production server
npm run lint      # Run ESLint
npm run format    # Format code with Prettier
npm run typecheck # TypeScript type checking
```

---

## 🔐 Authentication & Roles

* **Admin** → Manage everything
* **Editor** → Manage blogs only
* **Reader** → Read-only access

Middleware can be applied to protect routes:

```ts
Route.group(() => {
  Route.resource('blogs', 'BlogsController')
}).middleware(['auth', 'role:editor,admin'])
```

---

## 🎯 Roadmap

* ✅ User roles & permissions
* ✅ Blog CRUD with categories & tags
* ✅ SEO fields & excerpt
* 🔲 Image upload & media library
* 🔲 Comments system
* 🔲 API endpoints for mobile

---

## 📜 License

This project is **UNLICENSED** (for internal or learning use only).
