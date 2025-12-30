"use client"

import type * as React from "react"
import type { Role } from "@/lib/data"
import {
  Stethoscope,
  UserCircle,
  FlaskConical,
  Pill,
  ReceiptIndianRupee,
  ChevronRight,
  LogOut,
  Settings,
  Bell,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const roleIcons = {
  Doctor: <Stethoscope className="w-5 h-5" />,
  Nurse: <UserCircle className="w-5 h-5" />,
  Lab: <FlaskConical className="w-5 h-5" />,
  Pharmacist: <Pill className="w-5 h-5" />,
  Admin: <ReceiptIndianRupee className="w-5 h-5" />,
}

export function DashboardLayout({
  children,
  currentRole,
  setRole,
}: {
  children: React.ReactNode
  currentRole: Role
  setRole: (role: Role) => void
}) {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Stethoscope className="text-primary-foreground w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">MediFlow</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
            Switch Role
          </div>
          {(Object.keys(roleIcons) as Role[]).map((role) => (
            <button
              key={role}
              onClick={() => setRole(role)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                currentRole === role
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {roleIcons[role]}
              {role}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t space-y-4">
          <div className="flex items-center gap-3 px-2">
            <Avatar className="h-9 w-9 border">
              <AvatarImage src="/hospital-staff.jpg" />
              <AvatarFallback>ST</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">Dr. Roberts</span>
              <span className="text-xs text-muted-foreground capitalize">{currentRole}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" className="w-full bg-transparent">
              <Settings className="w-4 h-4 mr-2" /> Settings
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-destructive hover:text-destructive bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" /> Exit
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b bg-card flex items-center justify-between px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Dashboard</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium">{currentRole} View</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="h-8 w-[1px] bg-border mx-2" />
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              Department: Cardiology
            </Badge>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8">{children}</div>
      </main>
    </div>
  )
}
