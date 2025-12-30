"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { DoctorDashboard } from "@/components/dashboards/doctor-dashboard"
import { NurseDashboard } from "@/components/dashboards/nurse-dashboard"
import { LabTechDashboard } from "@/components/dashboards/lab-tech-dashboard"
import { PharmacistDashboard } from "@/components/dashboards/pharmacist-dashboard"
import { BillingAdminDashboard } from "@/components/dashboards/billing-admin-dashboard"
import type { Role } from "@/lib/types"

export default function HomePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [currentRole, setCurrentRole] = useState<Role>("doctor")

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    } else if (user) {
      setCurrentRole(user.role)
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header currentRole={currentRole} onRoleChange={setCurrentRole} />

      <main className="container py-6 px-4">
        {currentRole === "doctor" && <DoctorDashboard />}
        {currentRole === "nurse" && <NurseDashboard />}
        {currentRole === "lab-tech" && <LabTechDashboard />}
        {currentRole === "pharmacist" && <PharmacistDashboard />}
        {currentRole === "billing-admin" && <BillingAdminDashboard />}
      </main>
    </div>
  )
}
