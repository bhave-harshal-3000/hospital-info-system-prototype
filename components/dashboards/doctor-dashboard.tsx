"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { patients } from "@/lib/data"
import { PatientProfileDialog } from "@/components/patient-profile-dialog"
import { User, Calendar, Activity } from "lucide-react"
import type { Patient } from "@/lib/types"

export function DoctorDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const handlePatientClick = (patient: Patient) => {
    setSelectedPatient(patient)
    setIsProfileOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Doctor Dashboard</h2>
          <p className="text-sm text-muted-foreground">Manage your patients and medical records</p>
        </div>
        <Badge variant="outline" className="px-4 py-2">
          <Activity className="mr-2 h-4 w-4" />
          {patients.length} Active Patients
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {patients.map((patient) => (
          <Card
            key={patient.id}
            className="cursor-pointer transition-all hover:shadow-md hover:border-primary"
            onClick={() => handlePatientClick(patient)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{patient.name}</CardTitle>
                    <CardDescription className="text-xs">{patient.mrn}</CardDescription>
                  </div>
                </div>
                <Badge variant={patient.type === "IPD" ? "default" : "secondary"}>{patient.type}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>
                  {patient.age} yrs, {patient.gender}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Admitted: {patient.admissionDate}</span>
              </div>
              <div className="mt-3 rounded-md bg-muted p-2">
                <p className="text-xs font-medium text-foreground">{patient.condition}</p>
              </div>
              <Button className="w-full mt-3 bg-transparent" size="sm" variant="outline">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedPatient && (
        <PatientProfileDialog patient={selectedPatient} open={isProfileOpen} onOpenChange={setIsProfileOpen} />
      )}
    </div>
  )
}
