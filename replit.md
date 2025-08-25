# Overview

Techno Vision is a bilingual (Arabic/English) e-commerce platform for smart assistive glasses designed for blind and low-vision users. The platform features AI-powered smart glasses with person recognition, movement detection, obstacle identification, and location tracking capabilities. The application is built as a full-stack web application with comprehensive accessibility features, WCAG 2.2 AA compliance, and supports both RTL (Arabic) and LTR (English) layouts.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client is built using a modern React 18 stack with TypeScript and Vite as the build tool. The application follows a component-based architecture with:

- **UI Framework**: React 18 with TypeScript for type safety
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Routing**: Wouter for client-side routing with support for parameterized routes
- **State Management**: TanStack React Query for server state management and data fetching
- **Internationalization**: Custom I18n context supporting Arabic (RTL) and English (LTR) layouts
- **Accessibility**: Dedicated accessibility context with settings for font size, high contrast, audio guidance, and reduced motion
- **Form Handling**: React Hook Form with Zod validation schemas

The frontend uses a context-based architecture for cross-cutting concerns like internationalization and accessibility, with custom hooks providing clean interfaces to these contexts.

## Backend Architecture

The server is built with Express.js and TypeScript following a modular structure:

- **Web Framework**: Express.js with TypeScript for API endpoints and middleware
- **Authentication**: Replit's OpenID Connect (OIDC) integration with Passport.js strategy
- **Session Management**: Express sessions stored in PostgreSQL with connect-pg-simple
- **API Design**: RESTful APIs with consistent error handling and request/response logging
- **Route Organization**: Centralized route registration with middleware for authentication

The server implements a storage abstraction layer that separates business logic from data access, making it easier to test and maintain.

## Database Design

The application uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations:

- **ORM**: Drizzle ORM with schema-first approach for type safety
- **Database Provider**: Neon Database (PostgreSQL-compatible) for serverless scaling
- **Schema Management**: Centralized schema definitions in shared directory for type consistency
- **Session Storage**: Dedicated session table for authentication state
- **Data Modeling**: Comprehensive e-commerce schema including users, products, categories, orders, cart, reviews, training sessions, support tickets, and warranty claims

Key entities include hierarchical product categories, variant support for different product models, comprehensive order management, and specialized features like training session booking and warranty claim tracking.

## Development Tools and Configuration

- **Build System**: Vite for fast development and optimized production builds
- **Type Checking**: TypeScript with strict configuration and path mapping
- **Code Quality**: ESLint and Prettier integration (inferred from project structure)
- **Development Server**: Hot module replacement with Vite's dev server
- **Database Migrations**: Drizzle Kit for schema migrations and database management

The project uses a monorepo-style structure with shared types and schemas between client and server, ensuring type consistency across the full stack.

# External Dependencies

## Core Framework Dependencies

- **@neondatabase/serverless**: Serverless PostgreSQL database connection with WebSocket support
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect for database operations
- **@tanstack/react-query**: Server state management and data fetching with caching
- **wouter**: Lightweight client-side routing library
- **@radix-ui/***: Comprehensive set of accessible UI primitives for building the component library

## Authentication and Session Management

- **openid-client**: OpenID Connect client implementation for Replit authentication
- **passport**: Authentication middleware with strategy-based authentication
- **express-session**: Session middleware for maintaining user state
- **connect-pg-simple**: PostgreSQL session store for persisting user sessions

## UI and Styling

- **tailwindcss**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe component variant management
- **lucide-react**: Modern icon library with tree-shaking support
- **@hookform/resolvers**: React Hook Form integration with validation libraries
- **framer-motion**: Animation library (configured but not actively used in current codebase)

## Payment Integration (Prepared)

- **@stripe/stripe-js** and **@stripe/react-stripe-js**: Stripe payment processing components ready for Egypt-friendly payment methods integration

## Development and Build Tools

- **vite**: Fast build tool and development server with HMR
- **typescript**: Static type checking with strict configuration
- **drizzle-kit**: Database schema management and migration tool
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment

## Validation and Forms

- **zod**: Schema validation library used for API request validation and form validation
- **react-hook-form**: Performant form library with minimal re-renders

The architecture is designed to be scalable and maintainable, with clear separation of concerns and strong typing throughout the application stack.