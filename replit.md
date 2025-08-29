# Patient Monitoring Dashboard

## Overview

A real-time healthcare monitoring application that provides comprehensive patient management and IoT device monitoring capabilities. The system features a modern React frontend with a Node.js/Express backend, designed to track patient health metrics, manage medical devices, and provide critical alerts for healthcare professionals.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **UI Library**: Radix UI components with shadcn/ui for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful API with structured route handling
- **Data Layer**: In-memory storage implementation with interface-based design for future database integration
- **Middleware**: Custom logging, JSON parsing, and error handling

### Database Schema Design
- **Patients**: Core patient information with health metrics (heart rate, blood pressure, temperature, oxygen levels)
- **Alerts**: System-generated notifications with severity levels and read status
- **IoT Devices**: Medical device management with status tracking and patient associations
- **Health Metrics**: Time-series data for tracking patient vitals over time
- **ORM**: Drizzle ORM configured for PostgreSQL with Zod schema validation

### Real-time Features
- **Data Updates**: Simulated real-time data refresh every 30 seconds
- **Visual Indicators**: Pulsing animations and live health indicators
- **Alert System**: Critical, warning, and info level notifications with visual feedback

### Component Architecture
- **Modular Design**: Reusable UI components with consistent styling
- **Dashboard Layout**: Sidebar navigation with main content area
- **Data Visualization**: Custom chart components with animated data representation
- **Responsive Design**: Mobile-first approach with adaptive layouts

## External Dependencies

### Database & ORM
- **Neon Database**: Serverless PostgreSQL database (configured but using in-memory storage)
- **Drizzle ORM**: Type-safe database operations with schema migration support
- **drizzle-zod**: Schema validation integration

### UI & Styling
- **Radix UI**: Primitive components for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library
- **class-variance-authority**: Component variant management

### Development Tools
- **TypeScript**: Static type checking across frontend and backend
- **Vite**: Build tool with development server and hot module replacement
- **esbuild**: Fast bundling for production builds
- **Replit Integration**: Development environment optimizations

### Fonts & Assets
- **Google Fonts**: Inter, Architects Daughter, DM Sans, Fira Code, and Geist Mono
- **Unsplash**: Sample patient avatar images

### Form & Validation
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation and schema definitions

The application follows a modern full-stack architecture with clear separation of concerns, type safety throughout, and a focus on healthcare-specific requirements like real-time monitoring and critical alert systems.