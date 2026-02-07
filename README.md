# Admin Dashboard

A clean and simple admin dashboard built with Next.js, TypeScript, and shadcn/ui.

## Features

- ✨ Clean, minimal design following official shadcn/ui styling
- 🎨 Dark/Light/System theme support
- 📊 Dashboard with stats cards and charts
- 👥 User management with sortable table
- ⚙️ Settings page with theme toggle
- 📱 Responsive layout
- 🎯 TypeScript for type safety
- 🎭 Dummy data only (no backend)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui + Radix UI
- **Icons:** Hugeicons
- **Charts:** Recharts
- **Table:** TanStack Table
- **Theme:** next-themes

## Project Structure

```
shadcn-admin-ui/
├── app/
│   ├── layout.tsx          # Root layout with sidebar and navbar
│   ├── page.tsx            # Dashboard page
│   ├── users/
│   │   └── page.tsx        # Users table page
│   └── settings/
│       └── page.tsx        # Settings page
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── sidebar.tsx         # Sidebar navigation
│   ├── navbar.tsx          # Top navbar with theme toggle
│   ├── theme-provider.tsx  # Theme provider wrapper
│   └── data-table.tsx      # Reusable data table component
└── lib/
    ├── data.ts             # Dummy data
    └── utils.ts            # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation & Running

1. Navigate to the project directory:
```bash
cd shadcn-admin-ui
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Pages

### Dashboard (`/`)
- 4 stat cards showing key metrics
- Bar chart visualization
- Recent users table
- All data is static/dummy

### Users (`/users`)
- Sortable table with all users
- Search/filter by email
- Pagination support
- Status badges

### Settings (`/settings`)
- Theme selection (Light/Dark/System)
- Profile form
- Notification toggles
- No actual form submission (UI only)

## Design Philosophy

This project follows the official shadcn/ui design philosophy:

- **Simple & Clean:** No over-designed SaaS UI
- **Default Styling:** Uses default shadcn components
- **Neutral Colors:** Neutral color palette
- **Minimal Shadows:** Clean, flat design
- **Default Spacing:** Standard Tailwind spacing
- **Clean Typography:** Inter font family

## Theme System

The dashboard includes a complete theme system:

- **Light Mode:** Clean white background
- **Dark Mode:** Dark gray background
- **System Mode:** Follows OS preference
- **Persistent:** Theme choice is saved in localStorage

## Notes

- This is a **UI-only** project
- No backend integration
- No API calls
- No database
- No authentication
- All data is static/dummy data
- Forms don't submit anywhere

## Customization

To customize the dashboard:

1. **Add more dummy data:** Edit `lib/data.ts`
2. **Add new pages:** Create files in `app/` directory
3. **Add sidebar items:** Edit `components/sidebar.tsx`
4. **Change theme colors:** Edit `app/globals.css`
5. **Add components:** Use `npx shadcn@latest add [component]`

## License

MIT
