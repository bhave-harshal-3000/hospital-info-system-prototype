"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { labTests, patients } from "@/lib/data"
import { UploadTestResultDialog } from "@/components/upload-test-result-dialog"
import { TestTube, Clock, CheckCircle2, Upload } from "lucide-react"
import type { LabTest } from "@/lib/types"

export function LabTechDashboard() {
  const [selectedTest, setSelectedTest] = useState<LabTest | null>(null)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)

  const pendingTests = labTests.filter((t) => t.status === "Pending")
  const completedTests = labTests.filter((t) => t.status === "Completed")

  const handleUploadResult = (test: LabTest) => {
    setSelectedTest(test)
    setUploadDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Lab Technician Dashboard</h2>
          <p className="text-sm text-muted-foreground">Manage lab test orders and results</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-4 py-2">
            <Clock className="mr-2 h-4 w-4" />
            {pendingTests.length} Pending
          </Badge>
          <Badge variant="outline" className="px-4 py-2">
            <CheckCircle2 className="mr-2 h-4 w-4" />
            {completedTests.length} Completed
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Clock className="h-5 w-5 text-warning" />
            Pending Lab Tests
          </h3>
          {pendingTests.length > 0 ? (
            <div className="space-y-3">
              {pendingTests.map((test) => {
                const patient = patients.find((p) => p.id === test.patientId)
                return (
                  <Card key={test.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base flex items-center gap-2">
                            <TestTube className="h-4 w-4" />
                            {test.testName}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            Patient: {patient?.name} ({patient?.mrn})
                          </CardDescription>
                        </div>
                        <Badge variant="secondary">{test.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-sm text-muted-foreground">
                        <p>Ordered by: {test.orderedBy}</p>
                        <p>Order time: {test.orderedAt}</p>
                      </div>
                      <Button className="w-full" size="sm" onClick={() => handleUploadResult(test)}>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Test Report
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                <TestTube className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No pending lab tests</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-success" />
            Completed Lab Tests
          </h3>
          {completedTests.length > 0 ? (
            <div className="space-y-3">
              {completedTests.map((test) => {
                const patient = patients.find((p) => p.id === test.patientId)
                return (
                  <Card key={test.id} className="border-success/30">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base flex items-center gap-2">
                            <TestTube className="h-4 w-4" />
                            {test.testName}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            Patient: {patient?.name} ({patient?.mrn})
                          </CardDescription>
                        </div>
                        <Badge className="bg-success text-success-foreground">{test.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="text-sm text-muted-foreground">
                        <p>Completed: {test.completedAt}</p>
                      </div>
                      {test.result && (
                        <div className="rounded-md bg-muted p-3 mt-2">
                          <p className="text-xs font-medium text-foreground">{test.result}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                <CheckCircle2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No completed tests yet</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {selectedTest && (
        <UploadTestResultDialog test={selectedTest} open={uploadDialogOpen} onOpenChange={setUploadDialogOpen} />
      )}
    </div>
  )
}
