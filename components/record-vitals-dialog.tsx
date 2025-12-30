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
import { useToast } from "@/hooks/use-toast"
import { Stethoscope } from "lucide-react"
import type { Patient } from "@/lib/types"

interface RecordVitalsDialogProps {
  patient: Patient
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RecordVitalsDialog({ patient, open, onOpenChange }: RecordVitalsDialogProps) {
  const [bloodPressure, setBloodPressure] = useState("")
  const [heartRate, setHeartRate] = useState("")
  const [temperature, setTemperature] = useState("")
  const [oxygenSaturation, setOxygenSaturation] = useState("")
  const { toast } = useToast()

  const handleSubmit = () => {
    if (!bloodPressure || !heartRate || !temperature || !oxygenSaturation) {
      toast({
        title: "Error",
        description: "Please fill in all vital signs",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Vitals Recorded",
      description: `Vital signs have been recorded for ${patient.name}`,
    })

    setBloodPressure("")
    setHeartRate("")
    setTemperature("")
    setOxygenSaturation("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5" />
            Record Vital Signs
          </DialogTitle>
          <DialogDescription>
            Record vitals for {patient.name} (MRN: {patient.mrn})
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bp">Blood Pressure</Label>
              <Input
                id="bp"
                placeholder="e.g., 120/80"
                value={bloodPressure}
                onChange={(e) => setBloodPressure(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hr">Heart Rate (bpm)</Label>
              <Input
                id="hr"
                type="number"
                placeholder="e.g., 72"
                value={heartRate}
                onChange={(e) => setHeartRate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="temp">Temperature (°F)</Label>
              <Input
                id="temp"
                type="number"
                step="0.1"
                placeholder="e.g., 98.6"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="spo2">O2 Saturation (%)</Label>
              <Input
                id="spo2"
                type="number"
                placeholder="e.g., 98"
                value={oxygenSaturation}
                onChange={(e) => setOxygenSaturation(e.target.value)}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Record Vitals</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
