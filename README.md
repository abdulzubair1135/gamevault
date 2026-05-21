# 👾 GameVault: Premium Gaming Affiliate Marketplace

GameVault is a premium gaming discovery ecosystem designed to combine the dark futuristic layouts of Steam, Epic Games, Netflix, and SaaS analytical dashboards. Users can search and filter AAA gaming deals, redirecting to external stores (Steam, Play Store, etc.) via trackable affiliate links that record click conversions, geo devices, and UTM referrals in real-time.

---

## 🚀 Key Platform Features

- **Public discovery website:** Cinematic hero slider with video trailers, reviews, and infinite grid filters.
- **Enterprise admin panel:** Real-time visitor logs, Recharts analytics timelines, user bans, ads script overrides, and meta description tools.
- **Click Redirection Tracking:** Generating dynamic custom `clickId` values and registering UTM campaign attributes before navigating safely.
- **High-fidelity hybrid sandbox fallbacks:** Seamless offline memory datasets active if PostgreSQL is not connected yet, guaranteeing 100% immediate local evaluation.
- **Enterprise-grade security:** Helmets headers, Express rate limits, custom query input sanitizers to guard against XSS/SQLi vectors.

---

## 📂 System Folder Structure

```
gamevault/
├── backend/
│   ├── src/
│   │   ├── middleware/        # JWT auth, role restrictors, inputs sanitizer
│   │   ├── routes/            # REST endpoint controllers (games, blogs, ads, analytics)
│   │   ├── types/             # TS declarations
│   │   └── app.ts             # Express engine configuration
│   ├── prisma/
│   │   └── schema.prisma      # DB entities
│   ├── src/seed.ts            # DB populator (20 entries)
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── app/               # App Router pages (landing, details, dashboard, admin, blog)
│   │   ├── store/             # Zustand tracking & redirections store
│   │   └── globals.css        # Neon gradients, RGB flow keyframes
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## ⚡ Setup & Local Running

You can spin up the complete infrastructure in one step using Docker Compose:

```bash
# 1. Clone/Navigate to workspace
cd gamevault

# 2. Build and launch all containers
docker-compose up --build
```

This starts:
- **Next.js Web client:** `http://localhost:3000`
- **Express API server:** `http://localhost:5000`
- **PostgreSQL Database:** `localhost:5432`

---

## 🛠️ Prisma Database CLI Commands (Manual execution)

If running the application locally outside containers:

```bash
# 1. Navigate to backend folder
cd backend

# 2. Synchronize DB schema migrations
npx prisma migrate dev

# 3. Seed database with 20+ AAA Games catalog
npm run prisma:seed
```

---

## 🛡️ Sandbox Credentials for Testing

To decrypt the Admin panel and access Recharts timelines out of the box, use:

- **Gamer Username:** `admin@gamevault.com`
- **Security Decryption Key:** `admin123`
