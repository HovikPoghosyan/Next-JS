App Router Features
App Directory Structure - Using the modern app directory
File-based Routing - Pages created via page.jsx files
Dynamic Routes - [id] parameter in users route
Nested Layouts - Root layout and nested contacts layout
Route Groups - Organized API routes in api/ folder
Server & Client Components
Server Components - Default for most pages (users, about, etc.)
Client Components - Using "use client" directive (page.jsx, error.jsx)
Server Actions - Server-side data fetching in components
Data Fetching
Fetch API - Native fetch for external APIs
Cache Control - cache: "no-store" for dynamic data
Force Dynamic Rendering - export const dynamic = "force-dynamic" in postExample
API Routes
Route Handlers - GET and POST handlers in route.js
NextResponse - For API responses
Special Files
error.jsx - Error boundary with reset functionality
loading.jsx - Loading UI with Suspense
not-found.jsx - Custom 404 pages (root and user-specific)
layout.jsx - Shared layouts
Metadata
Static Metadata - export const metadata for SEO
Dynamic Metadata - Per-page title and descriptions
Navigation
Link Component - Client-side navigation with next/link
notFound() Function - Programmatic 404 triggering
Optimization
Font Optimization - next/font/google for Inter font with custom subsets
Image Configuration - Remote patterns in next.config.mjs
React Compiler - Enabled in config
Environment & Config
Environment Variables - process.env.NEXT_URL
Path Aliases - @/ imports using jsconfig.json
Next.js Config - Custom configuration
CSS
Global Styles - globals.css imported in layout
CSS Variables - Font variable --font-inter
