# Project Structure - Role-Based Dashboards

## 📁 Folder Organization

```
shadcn-admin-ui/
├── app/
│   ├── dashboard/              # All dashboards
│   │   ├── (super-admin)/      # Super Admin Dashboard
│   │   │   ├── layout.tsx      # Super admin specific layout
│   │   │   ├── page.tsx        # Dashboard home
│   │   │   ├── users/
│   │   │   │   └── page.tsx    # User management
│   │   │   └── settings/
│   │   │       └── page.tsx    # Settings page
│   │   │
│   │   ├── (admin)/            # Admin Dashboard
│   │   │   ├── layout.tsx      # Admin specific layout
│   │   │   └── page.tsx        # Dashboard home
│   │   │
│   │   ├── (teacher)/          # Teacher Dashboard
│   │   │   ├── layout.tsx      # Teacher specific layout
│   │   │   └── page.tsx        # Dashboard home
│   │   │
│   │   └── (student)/          # Student Dashboard
│   │       ├── layout.tsx      # Student specific layout
│   │       └── page.tsx        # Dashboard home
│   │
│   ├── layout.tsx              # Root layout (theme provider)
│   └── page.tsx                # Role selection page
│
├── components/
│   ├── super-admin/            # Super admin components
│   │   ├── app-sidebar.tsx
│   │   ├── nav-main.tsx
│   │   ├── nav-projects.tsx
│   │   ├── nav-user.tsx
│   │   └── team-switcher.tsx
│   │
│   ├── admin/                  # Admin components
│   ├── teacher/                # Teacher components
│   ├── student/                # Student components
│   │
│   ├── ui/                     # Shared shadcn components
│   ├── navbar.tsx              # Shared navbar
│   ├── breadcrumb-nav.tsx      # Dynamic breadcrumb
│   └── theme-provider.tsx      # Theme provider
│
└── lib/
    ├── constants/              # Role-specific constants
    ├── data.ts                 # Dummy data
    └── utils.ts                # Utilities
```

## 🎯 Route Groups (Parentheses)

Using Next.js route groups `(folder-name)` inside a dashboard folder to organize routes:

- `dashboard/(super-admin)` → URL: `/dashboard/super-admin/*`
- `dashboard/(admin)` → URL: `/dashboard/admin/*`
- `dashboard/(teacher)` → URL: `/dashboard/teacher/*`
- `dashboard/(student)` → URL: `/dashboard/student/*`

## 🔗 Routes

### Landing Page
- `/` - Role selection page

### Super Admin
- `/dashboard/super-admin` - Dashboard
- `/dashboard/super-admin/users` - User management
- `/dashboard/super-admin/settings` - Settings

### Admin
- `/dashboard/admin` - Dashboard (to be implemented)

### Teacher
- `/dashboard/teacher` - Dashboard (to be implemented)

### Student
- `/dashboard/student` - Dashboard (to be implemented)

## 🛠 How to Add a New Role Dashboard

### 1. Create Layout
Create `app/dashboard/(role-name)/layout.tsx`:
```tsx
"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/role-name/app-sidebar"
// ... other imports

export default function RoleLayout({ children }) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          {/* Header with breadcrumb, navbar */}
          <main>{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
```

### 2. Create Sidebar
Create `components/role-name/app-sidebar.tsx` with role-specific navigation.

### 3. Create Pages
Add pages inside `app/dashboard/(role-name)/`:
- `page.tsx` - Dashboard
- `feature/page.tsx` - Feature pages

### 4. Update Landing Page
Add the role card in `app/page.tsx`.

## 🎨 Component Sharing

- **Shared**: UI components in `components/ui/`
- **Role-specific**: Components in `components/role-name/`
- **Common**: `navbar.tsx`, `breadcrumb-nav.tsx`, `theme-provider.tsx`

## 📝 Notes

- Each role has its own isolated layout and sidebar
- Breadcrumb automatically detects role and page
- Theme persists across all roles
- Dummy data is shared in `lib/data.ts`
