"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { labTests, prescriptions } from "@/lib/data"
import { TestTube, Pill } from "lucide-react"
import type { Patient } from "@/lib/types"

interface ViewOrdersDialogProps {
  patient: Patient
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ViewOrdersDialog({ patient, open, onOpenChange }: ViewOrdersDialogProps) {
  const patientLabTests = labTests.filter((l) => l.patientId === patient.id)
  const patientPrescriptions = prescriptions.filter((p) => p.patientId === patient.id)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Doctor Orders</DialogTitle>
          <DialogDescription>
            Active orders for {patient.name} (MRN: {patient.mrn})
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div>
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <TestTube className="h-4 w-4" />
              Lab Tests ({patientLabTests.length})
            </h4>
            {patientLabTests.length > 0 ? (
              <div className="space-y-2">
                {patientLabTests.map((test) => (
                  <Card key={test.id}>
                    <CardContent className="py-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{test.testName}</p>
                          <p className="text-xs text-muted-foreground">
                            Ordered by {test.orderedBy} • {test.orderedAt}
                          </p>
                        </div>
                        <Badge variant={test.status === "Completed" ? "default" : "secondary"}>{test.status}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No lab tests ordered</p>
            )}
          </div>

          <Separator />

          <div>
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Pill className="h-4 w-4" />
              Prescriptions ({patientPrescriptions.length})
            </h4>
            {patientPrescriptions.length > 0 ? (
              <div className="space-y-2">
                {patientPrescriptions.map((rx) => (
                  <Card key={rx.id}>
                    <CardContent className="py-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{rx.medicationName}</p>
                          <p className="text-xs text-muted-foreground">
                            {rx.dosage} • {rx.frequency} • {rx.duration}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">Prescribed by {rx.prescribedBy}</p>
                        </div>
                        <Badge variant={rx.status === "Dispensed" ? "default" : "secondary"}>{rx.status}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No prescriptions</p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
