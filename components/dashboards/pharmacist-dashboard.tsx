"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { prescriptions, patients } from "@/lib/data"
import { Pill, Clock, CheckCircle2, Package } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function PharmacistDashboard() {
  const { toast } = useToast()

  const pendingPrescriptions = prescriptions.filter((p) => p.status === "Pending")
  const dispensedPrescriptions = prescriptions.filter((p) => p.status === "Dispensed")

  const handleDispense = (prescriptionId: string, medicationName: string, patientName: string) => {
    toast({
      title: "Medicine Dispensed",
      description: `${medicationName} has been dispensed to ${patientName}`,
    })
  }

  // Mock stock status
  const getStockStatus = (medication: string) => {
    const stocks: Record<string, { quantity: number; status: "In Stock" | "Low Stock" | "Out of Stock" }> = {
      Amoxicillin: { quantity: 245, status: "In Stock" },
      Metformin: { quantity: 12, status: "Low Stock" },
      Atorvastatin: { quantity: 156, status: "In Stock" },
      Ibuprofen: { quantity: 0, status: "Out of Stock" },
    }
    return stocks[medication] || { quantity: 100, status: "In Stock" }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Pharmacist Dashboard</h2>
          <p className="text-sm text-muted-foreground">Manage prescriptions and medication inventory</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-4 py-2">
            <Clock className="mr-2 h-4 w-4" />
            {pendingPrescriptions.length} Pending
          </Badge>
          <Badge variant="outline" className="px-4 py-2">
            <CheckCircle2 className="mr-2 h-4 w-4" />
            {dispensedPrescriptions.length} Dispensed
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Clock className="h-5 w-5 text-warning" />
            Pending Prescriptions
          </h3>
          {pendingPrescriptions.length > 0 ? (
            <div className="space-y-3">
              {pendingPrescriptions.map((rx) => {
                const patient = patients.find((p) => p.id === rx.patientId)
                const stock = getStockStatus(rx.medicationName)
                return (
                  <Card key={rx.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-base flex items-center gap-2">
                            <Pill className="h-4 w-4" />
                            {rx.medicationName}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            Patient: {patient?.name} ({patient?.mrn})
                          </CardDescription>
                        </div>
                        <Badge variant="secondary">{rx.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Dosage</p>
                          <p className="font-medium">{rx.dosage}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Frequency</p>
                          <p className="font-medium">{rx.frequency}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Duration</p>
                          <p className="font-medium">{rx.duration}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Stock</p>
                          <div className="flex items-center gap-1">
                            <Package className="h-3 w-3" />
                            <p
                              className={`font-medium text-sm ${
                                stock.status === "Out of Stock"
                                  ? "text-destructive"
                                  : stock.status === "Low Stock"
                                    ? "text-warning"
                                    : "text-success"
                              }`}
                            >
                              {stock.quantity} units
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground pt-2 border-t">
                        <p>Prescribed by: {rx.prescribedBy}</p>
                        <p>Date: {rx.prescribedAt}</p>
                      </div>
                      <Button
                        className="w-full"
                        size="sm"
                        disabled={stock.status === "Out of Stock"}
                        onClick={() => handleDispense(rx.id, rx.medicationName, patient?.name || "")}
                      >
                        {stock.status === "Out of Stock" ? "Out of Stock" : "Dispense Medicine"}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                <Pill className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No pending prescriptions</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-success" />
            Dispensed Prescriptions
          </h3>
          {dispensedPrescriptions.length > 0 ? (
            <div className="space-y-3">
              {dispensedPrescriptions.map((rx) => {
                const patient = patients.find((p) => p.id === rx.patientId)
                return (
                  <Card key={rx.id} className="border-success/30">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-base flex items-center gap-2">
                            <Pill className="h-4 w-4" />
                            {rx.medicationName}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            Patient: {patient?.name} ({patient?.mrn})
                          </CardDescription>
                        </div>
                        <Badge className="bg-success text-success-foreground">{rx.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Dosage</p>
                          <p className="font-medium">{rx.dosage}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Duration</p>
                          <p className="font-medium">{rx.duration}</p>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground pt-2 border-t">
                        <p>Dispensed: {rx.dispensedAt}</p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                <CheckCircle2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No dispensed prescriptions yet</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
