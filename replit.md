# Leather Brothers E-commerce Website

## Overview

This is a full-stack e-commerce website for "Leather Brothers," a leather goods retailer. The application features a React-based frontend with a modern component library and an Express backend. The site showcases leather products including wallets, bags, belts, and backpacks with a warm, elegant design aesthetic using brown and gold color schemes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with CSS variables for theming
- **Component Library**: shadcn/ui (Radix UI primitives with custom styling)
- **Animations**: Framer Motion for page transitions and interactive effects
- **State Management**: TanStack React Query for server state management
- **Build Tool**: Vite for development and production builds

The frontend follows a component-based architecture with:
- Reusable UI components in `client/src/components/ui/`
- Page components in `client/src/pages/`
- Section components for modular page building in `client/src/pages/sections/`
- Shared utilities, constants, and animation definitions in `client/src/lib/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **HTTP Server**: Node.js native HTTP server
- **API Pattern**: RESTful API with `/api` prefix for all routes
- **Development**: Vite middleware integration for hot module replacement

The backend uses a storage abstraction pattern (`IStorage` interface) that currently implements in-memory storage (`MemStorage`) but is designed to be swapped with database implementations.

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` for shared type definitions
- **Validation**: Zod schemas generated from Drizzle schemas using `drizzle-zod`
- **Database**: PostgreSQL (Neon serverless driver configured)

### Project Structure
```
├── client/           # Frontend React application
│   ├── src/
│   │   ├── components/ui/  # shadcn/ui components
│   │   ├── pages/          # Page and section components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities, constants, animations
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data storage abstraction
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between frontend and backend
│   └── schema.ts     # Database schema and types
└── migrations/       # Drizzle database migrations
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database via Neon serverless driver (`@neondatabase/serverless`)
- **Connection**: Requires `DATABASE_URL` environment variable
- **Session Store**: `connect-pg-simple` for Express session storage

### UI Framework
- **Radix UI**: Complete primitive component library for accessible UI
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migration tools
- `@tanstack/react-query`: Server state management
- `framer-motion`: Animation library
- `wouter`: Lightweight React router
- `zod`: Runtime type validation
- `class-variance-authority`: Component variant styling
- `embla-carousel-react`: Carousel functionality
- `date-fns`: Date utilities
- `vaul`: Drawer component
- `react-day-picker`: Date picker component
- `recharts`: Charting library
- `input-otp`: OTP input component