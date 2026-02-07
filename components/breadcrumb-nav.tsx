"use client"

import { usePathname } from "next/navigation"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function DynamicBreadcrumb() {
  const pathname = usePathname()
  
  const getPageInfo = () => {
    // Extract role and page from pathname
    const parts = pathname.split('/').filter(Boolean)
    
    if (parts.length === 0) return { role: null, page: "Home" }
    
    // Skip 'dashboard' prefix if present
    const startIndex = parts[0] === 'dashboard' ? 1 : 0
    const role = parts[startIndex] // super-admin, admin, teacher, student
    const page = parts[startIndex + 1] || "Dashboard"
    
    return {
      role: role ? role.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : null,
      page: page.charAt(0).toUpperCase() + page.slice(1),
    }
  }

  const { role, page } = getPageInfo()

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        {role && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={`/dashboard/${pathname.split('/').filter(Boolean)[1]}`}>
                {role}
              </BreadcrumbLink>
            </BreadcrumbItem>
          </>
        )}
        {page && page !== "Dashboard" && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{page}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
