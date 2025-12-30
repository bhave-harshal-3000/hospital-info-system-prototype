"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { patients, nursingTasks } from "@/lib/data"
import { RecordVitalsDialog } from "@/components/record-vitals-dialog"
import { ViewOrdersDialog } from "@/components/view-orders-dialog"
import { User, Activity, ClipboardCheck, Stethoscope } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Patient } from "@/lib/types"

export function NurseDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [vitalsDialogOpen, setVitalsDialogOpen] = useState(false)
  const [ordersDialogOpen, setOrdersDialogOpen] = useState(false)
  const { toast } = useToast()

  // Get only IPD patients with assigned nurses
  const assignedPatients = patients.filter((p) => p.type === "IPD" && p.assignedNurse)

  const handleRecordVitals = (patient: Patient) => {
    setSelectedPatient(patient)
    setVitalsDialogOpen(true)
  }

  const handleViewOrders = (patient: Patient) => {
    setSelectedPatient(patient)
    setOrdersDialogOpen(true)
  }

  const handleCompleteTask = (taskId: string) => {
    toast({
      title: "Task Completed",
      description: "Nursing task has been marked as completed",
    })
  }

  const pendingTasks = nursingTasks.filter((t) => t.status === "Pending")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Nurse Dashboard</h2>
          <p className="text-sm text-muted-foreground">Manage patient care and nursing tasks</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-4 py-2">
            <User className="mr-2 h-4 w-4" />
            {assignedPatients.length} Assigned Patients
          </Badge>
          <Badge variant="outline" className="px-4 py-2">
            <ClipboardCheck className="mr-2 h-4 w-4" />
            {pendingTasks.length} Pending Tasks
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <User className="h-5 w-5" />
            Assigned Patients
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {assignedPatients.map((patient) => (
              <Card key={patient.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{patient.name}</CardTitle>
                      <CardDescription className="text-xs">{patient.mrn}</CardDescription>
                    </div>
                    <Badge>{patient.type}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="rounded-md bg-muted p-2">
                    <p className="text-xs font-medium text-foreground">{patient.condition}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" onClick={() => handleRecordVitals(patient)}>
                      <Stethoscope className="mr-2 h-3 w-3" />
                      Record Vitals
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => handleViewOrders(patient)}
                    >
                      <Activity className="mr-2 h-3 w-3" />
                      View Orders
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5" />
            Nursing Tasks
          </h3>
          <div className="space-y-3">
            {nursingTasks.map((task) => {
              const patient = patients.find((p) => p.id === task.patientId)
              return (
                <Card key={task.id}>
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{task.task}</p>
                        <p className="text-xs text-muted-foreground mt-1">{patient?.name}</p>
                        <p className="text-xs text-muted-foreground">By: {task.assignedBy}</p>
                      </div>
                      <Badge variant={task.status === "Completed" ? "default" : "secondary"}>{task.status}</Badge>
                    </div>
                    {task.status === "Pending" && (
                      <Button size="sm" className="w-full" onClick={() => handleCompleteTask(task.id)}>
                        Mark Complete
                      </Button>
                    )}
                    {task.status === "Completed" && task.completedAt && (
                      <p className="text-xs text-muted-foreground">Completed: {task.completedAt}</p>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>

      {selectedPatient && (
        <>
          <RecordVitalsDialog patient={selectedPatient} open={vitalsDialogOpen} onOpenChange={setVitalsDialogOpen} />
          <ViewOrdersDialog patient={selectedPatient} open={ordersDialogOpen} onOpenChange={setOrdersDialogOpen} />
        </>
      )}
    </div>
  )
}
