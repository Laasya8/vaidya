import { Calendar, Users, CheckCircle, XCircle, IndianRupee, TrendingUp, TrendingDown, Clock, MoreHorizontal, ArrowRight } from "lucide-react";
import { appointments, queueData } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const kpis = [
  { label: "Appointments Today", value: "24", trend: "+12%", trendUp: true, icon: Calendar, color: "#3b82f6" },
  { label: "Waiting", value: "5", trend: "avg 18min", trendUp: false, icon: Clock, color: "#f59e0b" },
  { label: "Completed", value: "14", trend: "+8%", trendUp: true, icon: CheckCircle, color: "#10b981" },
  { label: "Cancelled", value: "2", trend: "-3%", trendUp: true, icon: XCircle, color: "#ef4444" },
  { label: "Revenue", value: "₹1,84,200", trend: "+15%", trendUp: true, icon: IndianRupee, color: "#8b5cf6" },
];

const statusStyles: Record<string, string> = {
  Confirmed: "bg-info/10 text-info",
  Waiting: "bg-warning/10 text-warning",
  "In Progress": "bg-primary/10 text-primary",
  Completed: "bg-success/10 text-success",
  Cancelled: "bg-destructive/10 text-destructive",
};

export default function Dashboard() {
  const todayAppointments = appointments.filter((a) => a.date === "2026-02-13");
  const currentQueue = queueData.find((q) => q.status === "Current");
  const nextInQueue = queueData.find((q) => q.status === "Waiting");
  const waitingCount = queueData.filter((q) => q.status === "Waiting").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Thursday, February 13, 2026 · Apollo Hospital, Hyderabad</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-surface-hover"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: `${kpi.color}15` }}>
                <kpi.icon size={18} style={{ color: kpi.color }} />
              </div>
              <span className={`flex items-center gap-1 text-xs ${kpi.trendUp ? "text-success" : "text-muted-foreground"}`}>
                {kpi.trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {kpi.trend}
              </span>
            </div>
            <p className="text-2xl font-semibold text-foreground">{kpi.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Today's Appointments */}
        <div className="rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="text-sm font-medium text-foreground">Today's Appointments</h2>
            <Link to="/appointments" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="px-5 py-3 text-left font-medium">Time</th>
                  <th className="px-5 py-3 text-left font-medium">Patient</th>
                  <th className="px-5 py-3 text-left font-medium">Doctor</th>
                  <th className="px-5 py-3 text-left font-medium">Source</th>
                  <th className="px-5 py-3 text-left font-medium">Status</th>
                  <th className="px-5 py-3 text-right font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {todayAppointments.map((apt) => (
                  <tr key={apt.id} className="border-b border-border last:border-0 transition-colors hover:bg-surface-hover">
                    <td className="px-5 py-3 text-sm text-foreground">{apt.time}</td>
                    <td className="px-5 py-3 text-sm text-foreground">{apt.patient}</td>
                    <td className="px-5 py-3 text-sm text-muted-foreground">{apt.doctor}</td>
                    <td className="px-5 py-3">
                      <span className="text-xs text-muted-foreground">{apt.source}</span>
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant="secondary" className={`text-xs font-normal ${statusStyles[apt.status]}`}>
                        {apt.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <MoreHorizontal size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Queue Overview */}
        <div className="rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="text-sm font-medium text-foreground">Queue Overview</h2>
            <Link to="/queue" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              Open queue <ArrowRight size={12} />
            </Link>
          </div>
          <div className="p-5 space-y-5">
            {/* Current */}
            {currentQueue && (
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                <p className="mb-1 text-xs font-medium text-primary">NOW SERVING</p>
                <p className="text-base font-semibold text-foreground">{currentQueue.patient}</p>
                <p className="text-xs text-muted-foreground">{currentQueue.doctor} · Token {currentQueue.tokenNo}</p>
              </div>
            )}

            {/* Next */}
            {nextInQueue && (
              <div className="rounded-lg border border-border p-4">
                <p className="mb-1 text-xs font-medium text-muted-foreground">NEXT</p>
                <p className="text-sm font-medium text-foreground">{nextInQueue.patient}</p>
                <p className="text-xs text-muted-foreground">{nextInQueue.doctor} · Token {nextInQueue.tokenNo}</p>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border p-3 text-center">
                <p className="text-xl font-semibold text-foreground">{waitingCount}</p>
                <p className="text-xs text-muted-foreground">Waiting</p>
              </div>
              <div className="rounded-lg border border-border p-3 text-center">
                <p className="text-xl font-semibold text-foreground">~18m</p>
                <p className="text-xs text-muted-foreground">Avg. Delay</p>
              </div>
            </div>

            <Button className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Call Next Patient
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
