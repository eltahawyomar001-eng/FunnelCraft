<p align="center">
  <img src="public/logo.svg" alt="FunnelCraft Logo" width="80" height="80">
</p>

<h1 align="center">FunnelCraft</h1>

<p align="center">
  <strong>The modern funnel tracking platform for freelancers & agencies</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#project-structure">Project Structure</a> •
  <a href="#api-reference">API Reference</a> •
  <a href="#contributing">Contributing</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=flat-square&logo=tailwind-css" alt="Tailwind">
  <img src="https://img.shields.io/badge/Prisma-5.0-2D3748?style=flat-square&logo=prisma" alt="Prisma">
  <img src="https://img.shields.io/badge/Auth.js-5.0-purple?style=flat-square" alt="Auth.js">
</p>

---

## ✨ Overview

FunnelCraft is a SaaS application designed to help freelancers and agencies track client funnels, manage projects, and visualize conversion metrics. Built with modern web technologies for optimal performance and developer experience.

<p align="center">
  <img src="docs/preview.png" alt="FunnelCraft Preview" width="100%">
</p>

## 🚀 Features

### For Users
- **📊 Funnel Visualization** - Track and visualize conversion funnels with beautiful charts
- **📁 Project Management** - Organize client projects with stages, tasks, and metrics
- **✅ Task Tracking** - Manage project tasks with priorities, due dates, and status
- **📈 Analytics Dashboard** - Real-time metrics and insights at a glance
- **🔐 Secure Authentication** - Email/password and Google OAuth support

### Technical Features
- **⚡ Server Components** - Leveraging Next.js 16 App Router for optimal performance
- **🎨 Modern UI** - Beautiful, responsive design with Tailwind CSS v4
- **🔒 Type Safety** - Full TypeScript coverage with strict mode
- **📱 Responsive** - Mobile-first design that works on all devices
- **🌙 Dark Mode Ready** - Architecture supports theme switching

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Database** | [SQLite](https://www.sqlite.org/) + [Prisma ORM](https://www.prisma.io/) |
| **Authentication** | [Auth.js v5](https://authjs.dev/) (NextAuth) |
| **Deployment** | [Vercel](https://vercel.com/) (recommended) |

## 📦 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/eltahawyomar001-eng/FunnelCraft.git
   cd FunnelCraft
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your values:
   ```env
   AUTH_SECRET="your-secret-key"
   AUTH_GOOGLE_ID="your-google-client-id"
   AUTH_GOOGLE_SECRET="your-google-client-secret"
   ```

4. **Initialize the database**
   ```bash
   npx prisma migrate dev
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 📁 Project Structure

```
funnelcraft/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── dev.db             # SQLite database (dev)
├── public/                # Static assets
├── src/
│   ├── app/
│   │   ├── (marketing)/   # Public pages (landing, pricing)
│   │   ├── api/           # API routes
│   │   │   ├── auth/      # Authentication endpoints
│   │   │   └── projects/  # Projects CRUD API
│   │   ├── app/           # Protected app pages
│   │   │   ├── dashboard/ # Dashboard page
│   │   │   └── projects/  # Projects management
│   │   ├── login/         # Login page
│   │   └── register/      # Registration page
│   ├── components/
│   │   ├── marketing/     # Landing page components
│   │   ├── providers/     # Context providers
│   │   └── ui/            # Reusable UI components
│   ├── lib/
│   │   ├── auth.ts        # Auth.js configuration
│   │   ├── prisma.ts      # Prisma client singleton
│   │   └── api-utils.ts   # API helper functions
│   └── types/             # TypeScript type definitions
├── middleware.ts          # Route protection middleware
└── tailwind.config.ts     # Tailwind configuration
```

## 🔌 API Reference

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/signin` | Sign in user |
| GET | `/api/auth/session` | Get current session |

### Projects

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | List all projects |
| POST | `/api/projects` | Create new project |
| GET | `/api/projects/[id]` | Get single project |
| PATCH | `/api/projects/[id]` | Update project |
| DELETE | `/api/projects/[id]` | Delete project |

### Funnel Stages

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects/[id]/stages` | List project stages |
| POST | `/api/projects/[id]/stages` | Create new stage |
| PATCH | `/api/projects/[id]/stages/[stageId]` | Update stage |
| DELETE | `/api/projects/[id]/stages/[stageId]` | Delete stage |

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects/[id]/tasks` | List project tasks |
| POST | `/api/projects/[id]/tasks` | Create new task |
| PATCH | `/api/projects/[id]/tasks/[taskId]` | Update task |
| DELETE | `/api/projects/[id]/tasks/[taskId]` | Delete task |

## 🧪 Scripts

```bash
# Development
npm run dev          # Start development server

# Building
npm run build        # Build for production
npm run start        # Start production server

# Database
npx prisma studio    # Open Prisma Studio
npx prisma migrate dev    # Run migrations
npx prisma generate  # Generate Prisma client

# Linting
npm run lint         # Run ESLint
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/eltahawyomar001-eng/FunnelCraft)

1. Click the button above or import the project in Vercel
2. Add environment variables in the Vercel dashboard
3. Deploy!

### Manual Deployment

```bash
npm run build
npm run start
```

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Omar Eltahawy**
- GitHub: [@eltahawyomar001-eng](https://github.com/eltahawyomar001-eng)

---

<p align="center">
  Made with ❤️ for freelancers & agencies
</p>
