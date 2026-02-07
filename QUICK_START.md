# Quick Start Guide

## 🚀 Run the Project

```bash
cd shadcn-admin-ui
npm run dev
```

Open http://localhost:3000

## 📄 Pages

- **/** - Dashboard (stats, chart, recent users)
- **/users** - Users table (sortable, searchable)
- **/settings** - Settings (theme toggle, forms)

## 🎨 Features to Try

1. **Theme Toggle** - Click the sun/moon icon (top right)
2. **Navigation** - Click sidebar menu items
3. **Table Sorting** - Click column headers with arrows
4. **Search** - Type in the search box on Users page
5. **Pagination** - Use Previous/Next buttons

## 🛠 Customize

**Add a menu item:**
```typescript
// components/sidebar.tsx
import { Plus } from "lucide-react"

const menuItems = [
  // ... existing items
  {
    title: "New Page",
    href: "/new-page",
    icon: Plus,
  },
]
```

**Create a new page:**
```bash
# Create app/new-page/page.tsx
mkdir app/new-page
# Add your component
```

**Add shadcn component:**
```bash
npx shadcn@latest add dialog
npx shadcn@latest add toast
```

## 📦 Installed Packages

- next (16.1.6)
- react (19.2.3)
- typescript
- tailwindcss (v4)
- next-themes
- lucide-react
- recharts
- @tanstack/react-table

## 🎯 All Done!

Everything is working perfectly. Enjoy your clean admin dashboard!
