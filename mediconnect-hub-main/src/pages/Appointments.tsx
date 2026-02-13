import { useState } from "react";
import { Search, Calendar as CalendarIcon, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { appointments, doctors, type AppointmentStatus } from "@/data/mock";

const statusStyles: Record<string, string> = {
  Confirmed: "bg-info/10 text-info",
  Waiting: "bg-warning/10 text-warning",
  "In Progress": "bg-primary/10 text-primary",
  Completed: "bg-success/10 text-success",
  Cancelled: "bg-destructive/10 text-destructive",
};

export default function Appointments() {
  const [doctorFilter, setDoctorFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedAppointment, setSelectedAppointment] = useState<typeof appointments[0] | null>(null);

  const filtered = appointments.filter((a) => {
    const matchDoctor = doctorFilter === "all" || a.doctor === doctorFilter;
    const matchStatus = statusFilter === "all" || a.status === statusFilter;
    return matchDoctor && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Appointments</h1>
        <p className="text-sm text-muted-foreground">{filtered.length} appointments found</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-foreground">
          <CalendarIcon size={14} style={{ color: "#8b5cf6" }} />
          <span>Feb 13, 2026</span>
        </div>
        <Select value={doctorFilter} onValueChange={setDoctorFilter}>
          <SelectTrigger className="h-9 w-[200px] border-border bg-card text-sm">
            <SelectValue placeholder="All Doctors" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Doctors</SelectItem>
            {doctors.map((d) => (
              <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="h-9 w-[160px] border-border bg-card text-sm">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Confirmed">Confirmed</SelectItem>
            <SelectItem value="Waiting">Waiting</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
            <SelectItem value="Cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-6">
        {/* Table */}
        <div className="flex-1 rounded-lg border border-border bg-card overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-5 py-3 text-left font-medium">Time</th>
                <th className="px-5 py-3 text-left font-medium">Patient</th>
                <th className="px-5 py-3 text-left font-medium">Doctor</th>
                <th className="px-5 py-3 text-left font-medium">Source</th>
                <th className="px-5 py-3 text-left font-medium">Fee</th>
                <th className="px-5 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((apt) => (
                <tr
                  key={apt.id}
                  onClick={() => setSelectedAppointment(apt)}
                  className={`cursor-pointer border-b border-border last:border-0 transition-colors hover:bg-surface-hover ${selectedAppointment?.id === apt.id ? "bg-surface-hover" : ""}`}
                >
                  <td className="px-5 py-3 text-sm text-foreground">{apt.time}</td>
                  <td className="px-5 py-3 text-sm text-foreground">{apt.patient}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{apt.doctor}</td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{apt.source}</td>
                  <td className="px-5 py-3 text-sm text-foreground">₹{apt.fee}</td>
                  <td className="px-5 py-3">
                    <Badge variant="secondary" className={`text-xs font-normal ${statusStyles[apt.status]}`}>
                      {apt.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Drawer */}
        {selectedAppointment && (
          <div className="hidden w-[360px] animate-slide-in-right rounded-lg border border-border bg-card lg:block">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h3 className="text-sm font-medium text-foreground">Appointment Details</h3>
              <button onClick={() => setSelectedAppointment(null)} className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-5 p-5">
              <div>
                <p className="text-xs text-muted-foreground">Patient</p>
                <p className="text-sm font-medium text-foreground">{selectedAppointment.patient}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Doctor</p>
                <p className="text-sm text-foreground">{selectedAppointment.doctor}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Time</p>
                  <p className="text-sm text-foreground">{selectedAppointment.time}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="text-sm text-foreground">{selectedAppointment.date}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Fee</p>
                  <p className="text-sm text-foreground">₹{selectedAppointment.fee}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Source</p>
                  <p className="text-sm text-foreground">{selectedAppointment.source}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <Badge variant="secondary" className={`mt-1 text-xs font-normal ${statusStyles[selectedAppointment.status]}`}>
                  {selectedAppointment.status}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Notes</p>
                <p className="text-sm text-foreground">{selectedAppointment.notes || "—"}</p>
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                  Reschedule
                </Button>
                <Button size="sm" variant="outline" className="flex-1 border-border text-foreground hover:bg-secondary">
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
