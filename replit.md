# CareerPath AI - AI-Powered Career Guidance Platform

## Overview

CareerPath AI is a web-based career guidance platform that helps users discover their ideal career path through a three-step process: finding interests, acquiring relevant skills, and matching with suitable job positions. The application uses an AI-guided interface to create a personalized, interactive journey that adapts to user inputs and preferences.

The platform is built as a single-page application (SPA) with a step-based workflow, featuring Material Design-inspired UI components with Linear minimalism. Users progress through discovery phases without requiring authentication, making career exploration accessible and friction-free.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Client-side navigation managed through local state (`currentStep` state variable in `App.tsx`) rather than URL-based routing. The application renders different page components based on the current step:
- `Landing` - Initial marketing/onboarding page
- `StepOne` - Interest discovery through category selection and free-form input
- `StepTwo` - Skill acquisition recommendations based on selected interests
- `StepThree` - Position matching with job opportunities

**Rationale**: This approach simplifies the user flow by avoiding URL complexity and browser history management, creating a more focused, linear experience appropriate for a guided workflow.

**State Management**: Local component state with prop drilling for data flow between steps. Interest data from Step 1 is passed to Step 2, and skill selections from Step 2 are passed to Step 3.

**UI Component Library**: shadcn/ui (Radix UI primitives) with Tailwind CSS for styling. The design system implements a custom theme with Material Design principles and Linear-inspired minimalism, featuring warm neutral tones and clear visual hierarchy.

**Design Tokens**: Custom CSS variables defined in `client/src/index.css` for consistent theming across light and dark modes, including primary colors (purple-blue at 250° hue), surface colors, and semantic color scales.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**Current Implementation**: Minimal backend with placeholder routes in `server/routes.ts`. The application currently operates primarily as a static frontend with mock data embedded in components.

**Storage Interface**: Abstract storage interface (`IStorage` in `server/storage.ts`) with an in-memory implementation (`MemStorage`). Currently supports user CRUD operations (getUser, getUserByUsername, createUser) but authentication is not implemented.

**API Design**: RESTful API pattern with `/api` prefix for all backend routes. Logging middleware captures request/response details for debugging.

**Development Server**: Vite development server with middleware mode integration, providing HMR (Hot Module Replacement) and error overlay for rapid iteration.

### Data Architecture

**Database**: PostgreSQL configured via Drizzle ORM, though the connection setup suggests Neon serverless Postgres (`@neondatabase/serverless` package).

**Schema Definition**: Drizzle schema in `shared/schema.ts` defining a `users` table with UUID primary keys, username, and password fields. Schema uses Zod for runtime validation through `drizzle-zod` integration.

**Migration Strategy**: Schema changes managed via Drizzle Kit with migrations output to `./migrations` directory.

**Current Data Flow**: Mock data is hardcoded in page components (`StepTwo.tsx`, `StepThree.tsx`) for interest categories, skill resources, and job positions. This suggests the database is not yet actively used for core application features.

**Rationale**: The abstract storage interface allows easy migration from in-memory storage to database persistence without changing application logic. The separation of concerns keeps data modeling (`shared/schema.ts`) independent of storage implementation.

### Styling and Theme System

**CSS Framework**: Tailwind CSS with custom configuration extending the default theme.

**Component Styling**: Class Variance Authority (CVA) for type-safe variant-based component styling, combined with `clsx` and `tailwind-merge` utilities for conditional class composition.

**Theme Management**: Custom `ThemeProvider` component managing light/dark mode with localStorage persistence. Theme state is toggled via `ThemeToggle` button component.

**Typography**: Inter font family from Google Fonts for all text, with weights 400-700 for different hierarchy levels.

**Design System**: Documented in `design_guidelines.md` with specific color palettes, spacing primitives, and component patterns aligned with Material Design and Linear aesthetics.

### Key Architectural Decisions

**Single-Page Application Without Routing**: The application uses state-based navigation instead of URL routing, trading SEO and deep-linking capabilities for a simpler, more controlled user flow. This is appropriate for a wizard-like workflow where users should complete steps sequentially.

**Pros**: Simpler implementation, no routing library needed, enforced sequential progression.

**Cons**: No browser back/forward support, no deep linking, difficult to share specific steps.

**Mock Data in Components**: Skill resources and job positions are currently hardcoded arrays within page components rather than fetched from the backend.

**Rationale**: Enables rapid frontend development and UI/UX iteration without backend dependencies. Allows design validation before implementing backend services.

**Future Migration Path**: Replace mock data with API calls to backend endpoints that query the database or integrate with external career/learning APIs.

**Abstract Storage Interface**: The storage layer is abstracted behind an `IStorage` interface with an in-memory implementation.

**Rationale**: Provides flexibility to switch storage backends (in-memory → PostgreSQL → other databases) without changing business logic. Facilitates testing with mock storage implementations.

**Shadcn/UI Component Architecture**: Uses Radix UI primitives wrapped in custom styled components rather than a complete UI framework.

**Rationale**: Provides accessibility, keyboard navigation, and ARIA attributes out-of-the-box while maintaining full styling control. Components are copied into the project (not installed as dependencies), allowing customization without forking.

**Monorepo Structure with Shared Types**: TypeScript types and schemas are shared between client and server via the `shared/` directory.

**Rationale**: Ensures type safety across the full stack, reducing runtime errors from API contract mismatches. Zod schemas serve both as runtime validators and TypeScript type sources.

## External Dependencies

### UI and Component Libraries

- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives (@radix-ui/* packages) for dialogs, dropdowns, accordions, tooltips, and other interactive components
- **shadcn/ui**: Component collection built on Radix UI with Tailwind CSS styling
- **Lucide React**: Icon library for consistent, customizable icons throughout the interface
- **Embla Carousel**: Carousel/slider component for potential image galleries or step indicators

### Styling and Design

- **Tailwind CSS**: Utility-first CSS framework for component styling
- **Class Variance Authority**: Type-safe variant management for component styling patterns
- **Inter Font** (Google Fonts): Primary typeface for the application

### State Management and Data Fetching

- **TanStack Query** (React Query): Server state management, caching, and data synchronization
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation library for runtime type checking

### Backend and Database

- **Express.js**: Web server framework
- **Drizzle ORM**: TypeScript ORM for PostgreSQL database interactions
- **Neon Serverless Postgres**: PostgreSQL database provider optimized for serverless environments
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Development Tools

- **Vite**: Build tool and development server with fast HMR
- **TypeScript**: Type safety across frontend and backend
- **esbuild**: Fast JavaScript bundler for production builds
- **Replit Plugins**: Development environment integration (@replit/vite-plugin-*)

### Potential Future Integrations

Based on the application architecture, likely future integrations include:

- **AI/LLM API**: For personalized career recommendations and conversational guidance (possibly OpenAI, Anthropic, or similar)
- **Job Board APIs**: For real-time position data (LinkedIn, Indeed, Glassdoor)
- **Learning Platform APIs**: For course recommendations (Coursera, Udemy, edX)
- **Authentication Provider**: For user accounts and progress tracking (Auth0, Clerk, or custom JWT)