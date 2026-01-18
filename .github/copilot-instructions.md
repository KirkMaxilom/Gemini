# Capstone Dashboard - AI Agent Guidelines

## Project Overview
Rice/agriculture admin dashboard built as a single-page application. Currently a static HTML prototype displaying sales metrics, inventory, and transactions for a rice trading/supply management system.

## Architecture & Structure
- **Dashboard.html**: Complete dashboard application with embedded CSS and vanilla JavaScript
- **DBRDstyle.css**: Empty file (styling is inline in Dashboard.html)
- Responsive grid layout (3-column on desktop, 1-column on mobile)
- Sidebar navigation with icon-based menu system

## Key Design Patterns

### Layout System
- **Flexbox sidebar** (80px width) with icon navigation
- **CSS Grid dashboard** with responsive breakpoints:
  - 3-column grid at 1200px+ (cards: Total Revenue, Stock Level, Quick Actions)
  - 2-column grid at 768px-1200px
  - 1-column grid below 768px
- **Content sections** use side-by-side grid for Products and Transactions

### Color Scheme
- Primary accent: `#5B4FFF` (purple)
- Neutral gray: `#86868b` (text), `#f5f5f7` (background)
- Status colors: `#34C759` (green/positive), `#FFF3CD` (pending yellow)
- Card backgrounds: white with subtle shadows (0 2px 20px rgba(0,0,0,0.06))

### Interactive Elements
- Smooth transitions: `0.2s` for hover effects
- Active nav state managed via `.active` class toggle
- Button hover state: slight translateY(-2px) + shadow expansion

## Current Limitations & Next Steps
- No backend integration (data is hardcoded)
- Navigation is UI-only (no page routing implemented)
- No form functionality (Quick Actions button shows alert only)
- Static dashboard metrics need database connection

## Development Notes
- Avoid external CSS framework; maintain inline styling for simplicity during prototyping
- When adding new cards or sections, follow existing `.card` and `.product-item` patterns
- Keep SVG icons inline with viewBox="0 0 24 24" for consistency
- Test responsive breakpoints: 1200px and 768px viewport widths
