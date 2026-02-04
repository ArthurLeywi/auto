# AutoChats - WhatsApp Marketing Platform

A modern WhatsApp marketing platform built with Next.js 16, TypeScript, and shadcn/ui.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **State Management**: Zustand (client state)
- **Server State**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **API Client**: Axios

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

## Project Structure

```
auto-chats/
├── app/
│   ├── (auth)/              # Auth pages (login, register)
│   ├── (marketing)/         # Landing pages (home, pricing)
│   ├── (dashboard)/         # Protected app pages
│   ├── layout.tsx           # Root layout
│   └── providers.tsx        # Query + Theme providers
│
├── components/
│   ├── ui/                  # shadcn components
│   └── layout/              # Header, Sidebar, Footer
│
├── hooks/                   # TanStack Query hooks
│   ├── use-contacts.ts
│   ├── use-templates.ts
│   ├── use-broadcasts.ts
│   ├── use-chats.ts
│   ├── use-drip.ts
│   ├── use-flows.ts
│   ├── use-groups.ts
│   └── use-tags.ts
│
├── stores/                  # Zustand stores
│   ├── auth-store.ts
│   ├── ui-store.ts
│   ├── chat-store.ts
│   └── broadcast-store.ts
│
├── services/                # API service functions
│   ├── auth-service.ts
│   ├── contact-service.ts
│   ├── template-service.ts
│   ├── broadcast-service.ts
│   ├── chat-service.ts
│   ├── drip-service.ts
│   ├── flow-service.ts
│   ├── group-service.ts
│   └── tag-service.ts
│
├── lib/
│   ├── api.ts               # Axios instance
│   ├── endpoints.ts         # API endpoints
│   ├── utils.ts             # Utility functions
│   └── validations/         # Zod schemas
│
├── types/                   # TypeScript types
│
└── config/                  # App configuration
```

## State Management

### Zustand (Client State)
Used for UI state, auth, and form wizards:
- `useAuthStore` - User authentication
- `useUIStore` - Sidebar, modals
- `useChatStore` - Active conversation
- `useBroadcastStore` - Campaign form wizard

### TanStack Query (Server State)
Used for API data with caching:
- `useContacts()` - Fetch contacts
- `useTemplates()` - Fetch templates
- `useBroadcasts()` - Fetch campaigns
- Mutations auto-invalidate related queries

## Routes

### Public (Marketing)
- `/` - Landing page
- `/pricing` - Pricing plans
- `/features` - Features page

### Auth
- `/login` - Login page
- `/register` - Registration page

### Dashboard (Protected)
- `/dashboard` - Overview
- `/contacts` - Contact management
- `/chats` - Chat interface
- `/broadcast` - Campaigns
- `/templates` - Message templates
- `/flow` - Flow builder
- `/sequences` - Drip campaigns
- `/tags` - Tag management
- `/settings` - App settings

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production
npm run lint     # Run Biome linter
npm run format   # Format code
```
