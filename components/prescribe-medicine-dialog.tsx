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
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Pill } from "lucide-react"
import type { Patient } from "@/lib/types"

interface PrescribeMedicineDialogProps {
  patient: Patient
  open: boolean
  onOpenChange: (open: boolean) => void
}

const medicineOptions = [
  "Amoxicillin",
  "Metformin",
  "Atorvastatin",
  "Lisinopril",
  "Omeprazole",
  "Ibuprofen",
  "Paracetamol",
  "Azithromycin",
]

export function PrescribeMedicineDialog({ patient, open, onOpenChange }: PrescribeMedicineDialogProps) {
  const [medicine, setMedicine] = useState("")
  const [dosage, setDosage] = useState("")
  const [frequency, setFrequency] = useState("")
  const [duration, setDuration] = useState("")
  const { toast } = useToast()

  const handleSubmit = () => {
    if (!medicine || !dosage || !frequency || !duration) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Prescription Created",
      description: `${medicine} has been prescribed for ${patient.name}`,
    })

    setMedicine("")
    setDosage("")
    setFrequency("")
    setDuration("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pill className="h-5 w-5" />
            Prescribe Medicine
          </DialogTitle>
          <DialogDescription>
            Create a prescription for {patient.name} (MRN: {patient.mrn})
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="medicine">Medicine</Label>
            <Select value={medicine} onValueChange={setMedicine}>
              <SelectTrigger id="medicine">
                <SelectValue placeholder="Select medicine..." />
              </SelectTrigger>
              <SelectContent>
                {medicineOptions.map((med) => (
                  <SelectItem key={med} value={med}>
                    {med}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dosage">Dosage</Label>
            <Input id="dosage" placeholder="e.g., 500mg" value={dosage} onChange={(e) => setDosage(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Frequency</Label>
            <Select value={frequency} onValueChange={setFrequency}>
              <SelectTrigger id="frequency">
                <SelectValue placeholder="Select frequency..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Once daily">Once daily</SelectItem>
                <SelectItem value="Twice daily">Twice daily</SelectItem>
                <SelectItem value="Three times daily">Three times daily</SelectItem>
                <SelectItem value="Four times daily">Four times daily</SelectItem>
                <SelectItem value="As needed">As needed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <Input
              id="duration"
              placeholder="e.g., 7 days"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Prescribe</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
