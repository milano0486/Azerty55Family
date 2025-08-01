# Azerty Family Gaming Community

## Overview

Azerty Family is a gaming community website built as a modern full-stack web application. The project showcases a professional gaming community platform with sections for member information, events, community features, and contact details. It serves as a landing page and information hub for the Azerty Family gaming community, featuring a sleek dark theme design with animated elements and responsive layouts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using React with TypeScript, implementing a modern component-based architecture:

**UI Framework**: Uses shadcn/ui components built on top of Radix UI primitives for consistent, accessible components
- **Styling**: Tailwind CSS with a custom dark theme design system using CSS variables
- **Animations**: Framer Motion for smooth animations and transitions throughout the interface
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod schema validation via @hookform/resolvers

**Component Structure**: 
- Modular section-based components (HeroSection, AboutSection, CommunitySection, etc.)
- Reusable UI components in the ui/ directory following shadcn/ui patterns
- Custom hooks for mobile detection and toast notifications

**Design System**:
- Consistent color scheme using CSS custom properties
- Responsive design with mobile-first approach
- Gaming-themed visual elements with gradients and animations

### Backend Architecture
The backend follows a minimal Express.js architecture with TypeScript:

**Server Framework**: Express.js with middleware for JSON parsing, URL encoding, and request logging
- **Development Setup**: Vite integration for hot module replacement and development server
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage class)
- **API Structure**: RESTful API design with /api prefix for all endpoints
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

**Development Workflow**:
- TypeScript compilation with strict mode enabled
- Hot reloading in development via Vite middleware
- Build process using esbuild for production bundling

### Data Storage Solutions
The application uses a flexible storage architecture:

**Database Setup**: Configured for PostgreSQL using Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Current Implementation**: In-memory storage for development with interface-based design for easy database integration
- **Data Models**: User entity with username/password fields, extensible schema design

**Storage Interface**:
- Abstract IStorage interface defining CRUD operations
- Pluggable storage implementations (currently MemStorage for development)
- UUID-based primary keys with PostgreSQL gen_random_uuid() function

### External Dependencies

**Database & ORM**:
- Neon Database serverless PostgreSQL driver (@neondatabase/serverless)
- Drizzle ORM for type-safe database queries and schema management
- Drizzle Zod for runtime schema validation

**UI & Animation Libraries**:
- Radix UI primitives for accessible component foundations
- Framer Motion for animations and gesture handling
- Lucide React for consistent iconography
- Embla Carousel for interactive carousel components

**Development & Build Tools**:
- Vite for fast development and building
- TypeScript for type safety across the entire stack
- ESBuild for production server bundling
- Tailwind CSS for utility-first styling

**Form & Validation**:
- React Hook Form for performant form management
- Zod for schema validation and type inference
- Date-fns for date manipulation and formatting

**Session Management**:
- Connect PG Simple for PostgreSQL session store integration
- Express session handling capabilities

The architecture emphasizes type safety, developer experience, and scalability while maintaining a clean separation between frontend and backend concerns. The design allows for easy extension and modification of both UI components and server functionality.