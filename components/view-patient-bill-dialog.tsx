"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { billingItems } from "@/lib/data"
import { Receipt, Printer } from "lucide-react"
import type { Patient } from "@/lib/types"

interface ViewPatientBillDialogProps {
  patient: Patient
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ViewPatientBillDialog({ patient, open, onOpenChange }: ViewPatientBillDialogProps) {
  const patientBillingItems = billingItems.filter((item) => item.patientId === patient.id)
  const total = patientBillingItems.reduce((sum, item) => sum + item.amount, 0)

  // Group by category
  const itemsByCategory = patientBillingItems.reduce(
    (acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = []
      }
      acc[item.category].push(item)
      return acc
    },
    {} as Record<string, typeof patientBillingItems>,
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Patient Bill Summary
          </DialogTitle>
          <DialogDescription>
            Detailed billing statement for {patient.name} (MRN: {patient.mrn})
          </DialogDescription>
        </DialogHeader>

        <Card className="mt-4">
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Patient Name</p>
                <p className="font-semibold">{patient.name}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Medical Record No.</p>
                <p className="font-semibold">{patient.mrn}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Admission Date</p>
                <p className="font-semibold">{patient.admissionDate}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Patient Type</p>
                <Badge>{patient.type}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4 mt-6">
          <h4 className="font-semibold">Billing Details</h4>

          {Object.entries(itemsByCategory).map(([category, items]) => {
            const categoryTotal = items.reduce((sum, item) => sum + item.amount, 0)
            return (
              <div key={category} className="space-y-2">
                <div className="flex items-center justify-between bg-muted p-2 rounded-md">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{category}</Badge>
                    <span className="text-sm text-muted-foreground">({items.length} items)</span>
                  </div>
                  <span className="font-semibold">${categoryTotal.toFixed(2)}</span>
                </div>

                <div className="space-y-1.5 pl-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm py-1.5">
                      <div>
                        <p className="font-medium">{item.description}</p>
                        <p className="text-xs text-muted-foreground">{item.date}</p>
                      </div>
                      <span className="font-mono">${item.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <Separator className="my-4" />

        <div className="bg-primary/5 p-4 rounded-lg">
          <div className="flex items-center justify-between text-lg font-bold">
            <span>Total Amount</span>
            <span className="text-2xl">${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <Button className="flex-1 bg-transparent" variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            Print Bill
          </Button>
          <Button className="flex-1">Generate Invoice</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
