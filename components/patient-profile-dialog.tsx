"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { OrderLabTestDialog } from "@/components/order-lab-test-dialog"
import { PrescribeMedicineDialog } from "@/components/prescribe-medicine-dialog"
import { vitals, medicalNotes, labTests, prescriptions } from "@/lib/data"
import { User, Activity, FileText, TestTube, Pill, Heart, Thermometer, Droplets, ClipboardList } from "lucide-react"
import type { Patient } from "@/lib/types"

interface PatientProfileDialogProps {
  patient: Patient
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PatientProfileDialog({ patient, open, onOpenChange }: PatientProfileDialogProps) {
  const [labTestDialogOpen, setLabTestDialogOpen] = useState(false)
  const [prescriptionDialogOpen, setPrescriptionDialogOpen] = useState(false)

  const patientVitals = vitals.filter((v) => v.patientId === patient.id)
  const patientNotes = medicalNotes.filter((n) => n.patientId === patient.id)
  const patientLabTests = labTests.filter((l) => l.patientId === patient.id)
  const patientPrescriptions = prescriptions.filter((p) => p.patientId === patient.id)

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
          <div className="bg-primary p-6 text-primary-foreground">
            <DialogHeader>
              <div className="flex items-start justify-between">
                <div>
                  <DialogTitle className="text-3xl font-bold">{patient.name}</DialogTitle>
                  <DialogDescription className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-primary-foreground/90">
                    <span className="flex items-center gap-1.5">
                      <ClipboardList className="h-4 w-4" />
                      MRN: {patient.mrn}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User className="h-4 w-4" />
                      {patient.age} years, {patient.gender}
                    </span>
                    <Badge className="bg-white/20 text-white border-none">{patient.type}</Badge>
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
          </div>

          <div className="p-6">
            <div className="flex gap-3 mb-6">
              <Button onClick={() => setLabTestDialogOpen(true)} className="flex-1">
                <TestTube className="mr-2 h-4 w-4" />
                Order Lab Test
              </Button>
              <Button onClick={() => setPrescriptionDialogOpen(true)} variant="secondary" className="flex-1">
                <Pill className="mr-2 h-4 w-4" />
                Prescribe Medicine
              </Button>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4 h-12">
                <TabsTrigger value="overview" className="data-[state=active]:text-primary">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="vitals" className="data-[state=active]:text-primary">
                  Vitals
                </TabsTrigger>
                <TabsTrigger value="history" className="data-[state=active]:text-primary">
                  History
                </TabsTrigger>
                <TabsTrigger value="orders" className="data-[state=active]:text-primary">
                  Orders
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-none shadow-sm bg-muted/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <User className="h-4 w-4 text-primary" />
                        Patient Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                      <div>
                        <p className="text-muted-foreground text-xs uppercase tracking-wider">Admission Date</p>
                        <p className="font-medium mt-0.5">{patient.admissionDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs uppercase tracking-wider">Status</p>
                        <Badge variant="outline" className="mt-0.5">
                          {patient.status}
                        </Badge>
                      </div>
                      <div className="col-span-2">
                        <p className="text-muted-foreground text-xs uppercase tracking-wider">Condition</p>
                        <p className="font-medium mt-0.5">{patient.condition}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs uppercase tracking-wider">Assigned Doctor</p>
                        <p className="font-medium mt-0.5">{patient.assignedDoctor || "N/A"}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs uppercase tracking-wider">Assigned Nurse</p>
                        <p className="font-medium mt-0.5">{patient.assignedNurse || "N/A"}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm bg-muted/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Activity className="h-4 w-4 text-primary" />
                        Latest Vitals
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {patientVitals.length > 0 ? (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-red-100 rounded-lg text-red-600">
                              <Heart className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Blood Pressure</p>
                              <p className="font-bold">{patientVitals[0].bloodPressure}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                              <Activity className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Heart Rate</p>
                              <p className="font-bold">{patientVitals[0].heartRate} bpm</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                              <Thermometer className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Temperature</p>
                              <p className="font-bold">{patientVitals[0].temperature}°F</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
                              <Droplets className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">SpO2</p>
                              <p className="font-bold">{patientVitals[0].oxygenSaturation}%</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground italic">No vitals recorded</p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="vitals" className="space-y-4">
                {patientVitals.length > 0 ? (
                  patientVitals.map((vital) => (
                    <Card key={vital.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">{vital.timestamp}</CardTitle>
                          <Badge variant="outline">{vital.recordedBy}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="grid grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">BP</p>
                          <p className="font-semibold">{vital.bloodPressure}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">HR</p>
                          <p className="font-semibold">{vital.heartRate} bpm</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Temp</p>
                          <p className="font-semibold">{vital.temperature}°F</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">SpO2</p>
                          <p className="font-semibold">{vital.oxygenSaturation}%</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardContent className="py-8 text-center text-muted-foreground">
                      No vitals recorded for this patient
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="history" className="space-y-4">
                {patientNotes.length > 0 ? (
                  patientNotes.map((note) => (
                    <Card key={note.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            {note.date}
                          </CardTitle>
                          <Badge>{note.type}</Badge>
                        </div>
                        <CardDescription>{note.author}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed">{note.note}</p>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardContent className="py-8 text-center text-muted-foreground">
                      No medical history available
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="orders" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                      <TestTube className="h-4 w-4" />
                      Lab Tests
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
                                <Badge variant={test.status === "Completed" ? "default" : "secondary"}>
                                  {test.status}
                                </Badge>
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
                      Prescriptions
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
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>

      <OrderLabTestDialog patient={patient} open={labTestDialogOpen} onOpenChange={setLabTestDialogOpen} />

      <PrescribeMedicineDialog
        patient={patient}
        open={prescriptionDialogOpen}
        onOpenChange={setPrescriptionDialogOpen}
      />
    </>
  )
}
