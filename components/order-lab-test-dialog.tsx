"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { TestTube } from "lucide-react"
import type { Patient } from "@/lib/types"

interface OrderLabTestDialogProps {
  patient: Patient
  open: boolean
  onOpenChange: (open: boolean) => void
}

const labTestOptions = [
  "Complete Blood Count (CBC)",
  "Basic Metabolic Panel",
  "Lipid Panel",
  "Liver Function Test",
  "Kidney Function Test",
  "Thyroid Function Test",
  "HbA1c Test",
  "Urinalysis",
  "Chest X-Ray",
  "ECG",
]

export function OrderLabTestDialog({ patient, open, onOpenChange }: OrderLabTestDialogProps) {
  const [selectedTest, setSelectedTest] = useState("")
  const { toast } = useToast()

  const handleSubmit = () => {
    if (!selectedTest) {
      toast({
        title: "Error",
        description: "Please select a lab test",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Lab Test Ordered",
      description: `${selectedTest} has been ordered for ${patient.name}`,
    })

    setSelectedTest("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TestTube className="h-5 w-5" />
            Order Lab Test
          </DialogTitle>
          <DialogDescription>
            Order a lab test for {patient.name} (MRN: {patient.mrn})
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="test">Select Lab Test</Label>
            <Select value={selectedTest} onValueChange={setSelectedTest}>
              <SelectTrigger id="test">
                <SelectValue placeholder="Choose a test..." />
              </SelectTrigger>
              <SelectContent>
                {labTestOptions.map((test) => (
                  <SelectItem key={test} value={test}>
                    {test}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Order Test</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
