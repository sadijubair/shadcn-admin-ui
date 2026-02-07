"use client"

import * as React from "react"
import {
  Users,
  Settings,
  LayoutDashboard,
  FileText,
  PieChart,
  BarChart3,
  Monitor,
} from "lucide-react"

import { NavMain } from "@/components/super-admin/nav-main"
import { NavProjects } from "@/components/super-admin/nav-projects"
import { NavUser } from "@/components/super-admin/nav-user"
import { TeamSwitcher } from "@/components/super-admin/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatars/user.jpg",
  },
  teams: [
    {
      name: "Admin Dashboard",
      logo: LayoutDashboard,
      plan: "Enterprise",
    },
    {
      name: "Analytics Portal",
      logo: BarChart3,
      plan: "Pro",
    },
    {
      name: "Reports Center",
      logo: FileText,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard/super-admin",
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: "Human Resources",
      url: "/dashboard/super-admin/human-resources",
      icon: Users,
      items: [
        {
          title: "Teachers",
          url: "/dashboard/super-admin/teachers",
        },
        {
          title: "Staffs",
          url: "/dashboard/super-admin/staffs",
        },
      ],
    },
    {
      title: "Frontend Content",
      url: "/dashboard/frontend-content",
      icon: Monitor,
      items: [
        {
          title: "Announcement",
          url: "/dashboard/frontend-content/announcement",
        },
        {
          title: "Events",
          url: "/dashboard/frontend-content/events",
        },
        {
          title: "News",
          url: "/dashboard/frontend-content/news",
        },
        {
          title: "Notice",
          url: "/dashboard/frontend-content/notice",
        },
      ],
    },
    {
      title: "Settings",
      url: "/dashboard/super-admin/settings",
      icon: Settings,
      items: [
        {
          title: "General",
          url: "/dashboard/super-admin/settings",
        },
        {
          title: "Institute Setup",
          url: "/dashboard/super-admin/institute-setup",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Notifications",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Reports",
      url: "#",
      icon: FileText,
    },
    {
      name: "Analytics",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Charts",
      url: "#",
      icon: BarChart3,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
