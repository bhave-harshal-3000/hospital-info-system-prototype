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
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Upload } from "lucide-react"
import type { LabTest } from "@/lib/types"

interface UploadTestResultDialogProps {
  test: LabTest
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UploadTestResultDialog({ test, open, onOpenChange }: UploadTestResultDialogProps) {
  const [result, setResult] = useState("")
  const { toast } = useToast()

  const handleSubmit = () => {
    if (!result.trim()) {
      toast({
        title: "Error",
        description: "Please enter test results",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Test Results Uploaded",
      description: `Results for ${test.testName} have been uploaded successfully`,
    })

    setResult("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Test Results
          </DialogTitle>
          <DialogDescription>
            Upload results for {test.testName}
            <br />
            Ordered by: {test.orderedBy}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="result">Test Results</Label>
            <Textarea
              id="result"
              placeholder="Enter test results, findings, and any relevant notes..."
              className="min-h-[120px]"
              value={result}
              onChange={(e) => setResult(e.target.value)}
            />
          </div>

          <div className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
            <Upload className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>Mock file upload area</p>
            <p className="text-xs">(In production, this would allow PDF/image uploads)</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Upload Results</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
