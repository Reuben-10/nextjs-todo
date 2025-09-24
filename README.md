# Next.js ToDo Application

A modern, full-stack ToDo application built with Next.js 15, featuring authentication, real-time updates, and a beautiful UI. This project demonstrates modern React patterns, TypeScript best practices, and full-stack development with Prisma and PostgreSQL.

## 🚀 Features

- ✅ **Full CRUD Operations** - Create, read, update, and delete todos
- 🔐 **Authentication** - Secure user authentication with Better Auth
- 📱 **Responsive Design** - Beautiful UI built with Tailwind CSS and shadcn/ui
- 🔄 **Real-time Updates** - Optimistic updates with TanStack Query
- 🗄️ **Database Integration** - PostgreSQL with Prisma ORM
- 🎨 **Modern UI Components** - Custom components with Radix UI primitives
- 🔒 **Protected Routes** - Route-level authentication protection
- 📊 **State Management** - Zustand for client-side state
- 🚀 **Performance Optimized** - Next.js App Router with Turbopack

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/) + [Iconify](https://iconify.design/)
- **Animations**: [tw-animate-css](https://github.com/jjranalli/tw-animate-css)

### Backend & Database
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via Supabase)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Authentication**: [Better Auth](https://www.better-auth.com/)

### State Management & Data Fetching
- **Client State**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Server State**: [TanStack Query](https://tanstack.com/query)
- **HTTP Client**: [Axios](https://axios-http.com/)

### Development Tools
- **Build Tool**: [Turbopack](https://turbo.build/pack)
- **Linting**: [ESLint](https://eslint.org/)
- **Package Manager**: [pnpm](https://pnpm.io/)

## 📁 Project Structure

```
NextJS ToDo/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                    # Static assets
├── src/
│   ├── api/
│   │   └── todo.ts           # API client functions
│   ├── app/
│   │   ├── api/auth/         # Authentication API routes
│   │   ├── auth/             # Auth pages
│   │   ├── todos/[id]/       # Dynamic todo routes
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   ├── components/
│   │   ├── auth/             # Authentication components
│   │   ├── ui/               # Reusable UI components
│   │   └── TodoListClient.tsx # Main todo component
│   ├── lib/
│   │   ├── generated/prisma/ # Generated Prisma client
│   │   ├── auth-client.ts    # Auth configuration
│   │   └── utils.ts          # Utility functions
│   ├── store/
│   │   └── useTodoStore.ts   # Zustand store
│   └── types/                # TypeScript type definitions
├── .env                      # Environment variables
├── components.json           # shadcn/ui configuration
├── package.json              # Dependencies and scripts
├── prisma.schema             # Prisma schema file
└── tsconfig.json            # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- [Node.js 18+](https://nodejs.org/)
- [pnpm](https://pnpm.io/) (recommended) or npm
- [PostgreSQL database](https://www.postgresql.org/) (Supabase recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "NextJS ToDo"
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/todoapp"
   
   # Better Auth
   BETTER_AUTH_URL=http://localhost:3000
   NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
   
   # OAuth Providers (optional)
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   
   GITHUB_CLIENT_ID=your_github_client_id
   GITHUB_CLIENT_SECRET=your_github_client_secret
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   pnpm dlx prisma generate
   
   # Push the schema to your database
   pnpm dlx prisma db push
   
   # Optional: Open Prisma Studio to view your data
   pnpm dlx prisma studio
   ```

5. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🔧 Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build the application for production
- `pnpm start` - Start the production server
- `pnpm lint` - Run ESLint
- `pnpm dlx prisma studio` - Open Prisma Studio
- `pnpm dlx prisma db push` - Push schema changes to database
- `pnpm dlx prisma generate` - Generate Prisma client

## 🔐 Authentication Setup

This app uses [Better Auth](https://www.better-auth.com/) for authentication with support for:

- **Email/Password** authentication
- **Google** OAuth
- **GitHub** OAuth

### OAuth Setup

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Add client ID and secret to `.env`

#### GitHub OAuth
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Add client ID and secret to `.env`

## 📊 Database Schema

The application uses the following main models:

- **User**: Stores user information and authentication data
- **Session**: Manages user sessions
- **Account**: Links users to OAuth providers
- **Verification**: Handles email verification tokens

## 🗄️ Database Management

### Reset Database (Development)
```bash
# PostgreSQL - Reset and reapply schema
pnpm dlx prisma db push --force-reset

# Alternative: Reset with migrations
pnpm dlx prisma migrate reset --force
```

### View Database
```bash
# Open Prisma Studio
pnpm dlx prisma studio
```

## 🎨 Styling and Components

- **Design System**: Built with shadcn/ui components
- **Styling**: Utility-first with Tailwind CSS 4
- **Theme**: Customizable via CSS variables
- **Components**: Located in `src/components/ui/`

### Adding New Components
```bash
# Add shadcn/ui components
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card
```

## 🚀 Deployment

### Environment Variables for Production
```env
BETTER_AUTH_URL=https://your-domain.vercel.app
NEXT_PUBLIC_BETTER_AUTH_URL=https://your-domain.vercel.app
DATABASE_URL="your-production-database-url"
```

## 🧪 Development Tips

- Use `pnpm dev` for fastest development with Turbopack
- Check `prisma/schema.prisma` for database structure
- Use Prisma Studio to inspect your data
- Components are organized by feature in `src/components/`
- API routes follow Next.js App Router conventions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

