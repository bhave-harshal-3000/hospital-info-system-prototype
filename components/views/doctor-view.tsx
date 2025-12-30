"use client"

import * as React from "react"
import { patients, type Patient } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, TestTube2, History, Activity } from "lucide-react"
import { Input } from "@/components/ui/input"

export function DoctorView() {
  const [selectedPatient, setSelectedPatient] = React.useState<Patient | null>(null)

  return (
    <div className="space-y-6">
      {!selectedPatient ? (
        <>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Patient Directory</h1>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search patients..." className="pl-9 w-64" />
              </div>
              <Button>Add New OPD</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map((p) => (
              <Card
                key={p.id}
                className="hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer"
                onClick={() => setSelectedPatient(p)}
              >
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant={p.status === "IPD" ? "destructive" : "secondary"}>{p.status}</Badge>
                    <span className="text-xs text-muted-foreground">ID: {p.id}</span>
                  </div>
                  <CardTitle className="text-xl">{p.name}</CardTitle>
                  <CardDescription>
                    {p.age} Yrs • {p.gender} • Room {p.room}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between pt-2 border-t text-sm">
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-[10px] uppercase">Vitals</span>
                      <span className="font-medium">
                        {p.vitals.temp} / {p.vitals.bp}
                      </span>
                    </div>
                    <Button variant="ghost" size="sm">
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setSelectedPatient(null)}>
              ← Back
            </Button>
            <h1 className="text-2xl font-bold">
              {selectedPatient.name} <span className="text-muted-foreground font-normal">({selectedPatient.id})</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <Tabs defaultValue="clinical">
                <CardHeader className="pb-0">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="clinical">Clinical Notes</TabsTrigger>
                    <TabsTrigger value="vitals">Vitals History</TabsTrigger>
                    <TabsTrigger value="labs">Lab Orders</TabsTrigger>
                    <TabsTrigger value="pharmacy">Prescriptions</TabsTrigger>
                  </TabsList>
                </CardHeader>
                <CardContent className="pt-6">
                  <TabsContent value="clinical" className="mt-0">
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-muted/50 border space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-primary uppercase">Chief Complaint</span>
                          <span className="text-[10px] text-muted-foreground">Updated 2h ago</span>
                        </div>
                        <p className="text-sm">
                          Patient reports persistent dry cough and mild fever for 3 days. No history of travel or known
                          exposure.
                        </p>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">New Examination Note</label>
                        <textarea
                          className="w-full min-h-[150px] p-3 rounded-md border text-sm bg-background"
                          placeholder="Enter findings, assessment, and plan..."
                        />
                        <div className="flex justify-end gap-2">
                          <Button variant="outline">Save Draft</Button>
                          <Button>Sign & Save</Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="labs" className="mt-0 space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-semibold">Active Lab Orders</h3>
                      <Button size="sm">
                        <TestTube2 className="w-4 h-4 mr-2" /> New Test
                      </Button>
                    </div>
                    <div className="border rounded-md overflow-hidden">
                      <table className="w-full text-sm">
                        <thead className="bg-muted">
                          <tr>
                            <th className="px-4 py-2 text-left font-medium">Test Name</th>
                            <th className="px-4 py-2 text-left font-medium">Ordered By</th>
                            <th className="px-4 py-2 text-left font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedPatient.orders.labs.map((lab, i) => (
                            <tr key={i} className="border-t">
                              <td className="px-4 py-3">{lab}</td>
                              <td className="px-4 py-3 text-muted-foreground">Dr. Roberts</td>
                              <td className="px-4 py-3">
                                <Badge variant="outline">Pending</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Activity className="w-4 h-4 text-primary" /> Current Vitals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Temperature</span>
                    <span className="text-sm font-medium">{selectedPatient.vitals.temp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Blood Pressure</span>
                    <span className="text-sm font-medium text-destructive">{selectedPatient.vitals.bp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Heart Rate</span>
                    <span className="text-sm font-medium">{selectedPatient.vitals.heartRate}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <History className="w-4 h-4 text-primary" /> Recent History
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs font-medium">Follow-up Consultation</p>
                      <p className="text-[10px] text-muted-foreground">Oct 12, 2024</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-muted mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs font-medium">Lab: CBC Completed</p>
                      <p className="text-[10px] text-muted-foreground">Oct 10, 2024</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
