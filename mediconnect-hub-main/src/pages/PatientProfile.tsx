import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, Mail } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { patients, appointments } from "@/data/mock";

export default function PatientProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const patient = patients.find((p) => p.id === Number(id));

  if (!patient) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-muted-foreground">Patient not found.</p>
      </div>
    );
  }

  const patientAppointments = appointments.filter((a) => a.patientId === patient.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/patients")} className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-xl font-semibold text-foreground">Patient Profile</h1>
      </div>

      {/* Profile Card */}
      <div className="rounded-lg border border-border bg-card p-6">
        <div className="flex flex-wrap items-start gap-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-lg font-semibold text-foreground">
            {patient.name.split(" ").map(n => n[0]).join("")}
          </div>
          <div className="flex-1 space-y-1">
            <h2 className="text-lg font-semibold text-foreground">{patient.name}</h2>
            <p className="text-sm text-muted-foreground">{patient.age} years · {patient.gender} · Blood Group: {patient.blood}</p>
            <div className="flex flex-wrap gap-4 pt-2">
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Phone size={14} /> {patient.phone}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Mail size={14} /> {patient.email}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-xl font-semibold text-foreground">{patient.visits}</p>
              <p className="text-xs text-muted-foreground">Total Visits</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-foreground">{patient.lastVisit}</p>
              <p className="text-xs text-muted-foreground">Last Visit</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-foreground">{patient.upcoming || "—"}</p>
              <p className="text-xs text-muted-foreground">Next Appt</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList className="border-b border-border bg-transparent rounded-none p-0 h-auto">
          {["Overview", "Visits", "Appointments", "Medical Records"].map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab.toLowerCase().replace(" ", "-")}
              className="rounded-none border-b-2 border-transparent px-4 py-2.5 text-sm text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-4">
          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="mb-3 text-sm font-medium text-foreground">Recent Activity</h3>
            <div className="space-y-3">
              {patientAppointments.slice(0, 3).map((apt) => (
                <div key={apt.id} className="flex items-center justify-between rounded-md border border-border p-3">
                  <div>
                    <p className="text-sm text-foreground">{apt.doctor}</p>
                    <p className="text-xs text-muted-foreground">{apt.date} · {apt.time}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs font-normal">{apt.status}</Badge>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="visits" className="mt-6">
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Visit history will be populated from medical records.</p>
          </div>
        </TabsContent>

        <TabsContent value="appointments" className="mt-6">
          <div className="rounded-lg border border-border bg-card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="px-5 py-3 text-left font-medium">Date</th>
                  <th className="px-5 py-3 text-left font-medium">Time</th>
                  <th className="px-5 py-3 text-left font-medium">Doctor</th>
                  <th className="px-5 py-3 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {patientAppointments.map((apt) => (
                  <tr key={apt.id} className="border-b border-border last:border-0">
                    <td className="px-5 py-3 text-sm text-foreground">{apt.date}</td>
                    <td className="px-5 py-3 text-sm text-foreground">{apt.time}</td>
                    <td className="px-5 py-3 text-sm text-muted-foreground">{apt.doctor}</td>
                    <td className="px-5 py-3">
                      <Badge variant="secondary" className="text-xs font-normal">{apt.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="medical-records" className="mt-6">
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Medical records and documents will appear here.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
