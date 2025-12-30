"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { patients, billingItems } from "@/lib/data"
import { DollarSign, FileText, User, Receipt } from "lucide-react"
import { ViewPatientBillDialog } from "@/components/view-patient-bill-dialog"
import type { Patient } from "@/lib/types"

export function BillingAdminDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [billDialogOpen, setBillDialogOpen] = useState(false)

  const handleViewBill = (patient: Patient) => {
    setSelectedPatient(patient)
    setBillDialogOpen(true)
  }

  // Calculate totals for each patient
  const getPatientTotal = (patientId: string) => {
    return billingItems.filter((item) => item.patientId === patientId).reduce((sum, item) => sum + item.amount, 0)
  }

  // Get overall statistics
  const totalRevenue = billingItems.reduce((sum, item) => sum + item.amount, 0)
  const activePatients = patients.filter((p) => p.status === "Active").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Billing / Admin Dashboard</h2>
          <p className="text-sm text-muted-foreground">Manage patient billing and financial records</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-success" />
              <p className="text-2xl font-bold">${totalRevenue.toFixed(2)}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <p className="text-2xl font-bold">{activePatients}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Billing Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-accent" />
              <p className="text-2xl font-bold">{billingItems.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Patient Bills
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {patients
            .filter((p) => p.status === "Active")
            .map((patient) => {
              const patientBillingItems = billingItems.filter((item) => item.patientId === patient.id)
              const total = getPatientTotal(patient.id)

              return (
                <Card key={patient.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base">{patient.name}</CardTitle>
                        <CardDescription className="text-xs">
                          {patient.mrn} • {patient.type}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="font-mono">
                        ${total.toFixed(2)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-1.5">
                      {patientBillingItems.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {item.category}
                            </Badge>
                            <span className="text-muted-foreground">{item.description}</span>
                          </div>
                          <span className="font-medium">${item.amount.toFixed(2)}</span>
                        </div>
                      ))}
                      {patientBillingItems.length > 3 && (
                        <p className="text-xs text-muted-foreground pt-1">
                          +{patientBillingItems.length - 3} more items
                        </p>
                      )}
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between font-semibold">
                      <span>Total Amount</span>
                      <span className="text-lg">${total.toFixed(2)}</span>
                    </div>

                    <Button
                      className="w-full bg-transparent"
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewBill(patient)}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      View Full Bill
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
        </div>
      </div>

      {selectedPatient && (
        <ViewPatientBillDialog patient={selectedPatient} open={billDialogOpen} onOpenChange={setBillDialogOpen} />
      )}
    </div>
  )
}
