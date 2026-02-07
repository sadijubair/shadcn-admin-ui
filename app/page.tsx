import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, UserCog, GraduationCap, BookOpen } from "lucide-react"

export default function HomePage() {
  const roles = [
    {
      title: "Super Admin",
      description: "Full system access and management",
      icon: Shield,
      href: "/dashboard/super-admin",
      color: "text-red-500",
    },
    {
      title: "Admin",
      description: "Administrative dashboard access",
      icon: UserCog,
      href: "/dashboard/admin",
      color: "text-blue-500",
    },
    {
      title: "Teacher",
      description: "Manage courses and students",
      icon: GraduationCap,
      href: "/dashboard/teacher",
      color: "text-green-500",
    },
    {
      title: "Student",
      description: "Access learning materials",
      icon: BookOpen,
      href: "/dashboard/student",
      color: "text-purple-500",
    },
  ]

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-6xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Select your role to continue
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <Card key={role.href} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Icon className={`h-12 w-12 mb-2 ${role.color}`} />
                  <CardTitle>{role.title}</CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={role.href}>Access Dashboard</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
