import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { analyticsData } from "@/data/mock";
import { TrendingUp, Users, IndianRupee, Calendar } from "lucide-react";

const PIE_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ec4899"];

const kpis = [
  { label: "Total Appointments", value: "271", icon: Calendar, trend: "+12% vs last week", color: "#3b82f6" },
  { label: "Total Patients", value: "189", icon: Users, trend: "+8% vs last week", color: "#ec4899" },
  { label: "Revenue", value: "₹3,31,000", icon: IndianRupee, trend: "+15% vs last week", color: "#10b981" },
  { label: "Avg. per Day", value: "38.7", icon: TrendingUp, trend: "+5% vs last week", color: "#8b5cf6" },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground">Weekly performance overview</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-lg border border-border bg-card p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: `${kpi.color}15` }}>
                <kpi.icon size={18} style={{ color: kpi.color }} />
              </div>
            </div>
            <p className="text-2xl font-semibold text-foreground">{kpi.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{kpi.label}</p>
            <p className="mt-0.5 text-xs text-success">{kpi.trend}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Appointments Trend */}
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-medium text-foreground">Appointments Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={analyticsData.appointmentsTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 16.5%)" />
              <XAxis dataKey="date" tick={{ fill: "hsl(0 0% 54.1%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(0 0% 54.1%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "hsl(0 0% 8.6%)", border: "1px solid hsl(0 0% 16.5%)", borderRadius: 8, color: "white", fontSize: 12 }}
              />
              <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue */}
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-medium text-foreground">Revenue (₹)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={analyticsData.revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 16.5%)" />
              <XAxis dataKey="date" tick={{ fill: "hsl(0 0% 54.1%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(0 0% 54.1%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "hsl(0 0% 8.6%)", border: "1px solid hsl(0 0% 16.5%)", borderRadius: 8, color: "white", fontSize: 12 }}
                formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]}
              />
              <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Booking Sources */}
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-medium text-foreground">Booking Sources</h3>
          <div className="flex items-center justify-center gap-8">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={analyticsData.bookingSources} dataKey="value" nameKey="source" cx="50%" cy="50%" outerRadius={80} innerRadius={50}>
                  {analyticsData.bookingSources.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {analyticsData.bookingSources.map((item, i) => (
                <div key={item.source} className="flex items-center gap-2 text-sm">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-muted-foreground">{item.source}</span>
                  <span className="font-medium text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Doctors */}
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-medium text-foreground">Top Doctors</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="pb-2 text-left font-medium">Doctor</th>
                  <th className="pb-2 text-left font-medium">Patients</th>
                  <th className="pb-2 text-left font-medium">Revenue</th>
                  <th className="pb-2 text-left font-medium">Rating</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.topDoctors.map((doc) => (
                  <tr key={doc.name} className="border-b border-border last:border-0">
                    <td className="py-2.5 text-sm text-foreground">{doc.name}</td>
                    <td className="py-2.5 text-sm text-muted-foreground">{doc.patients}</td>
                    <td className="py-2.5 text-sm text-foreground">₹{doc.revenue.toLocaleString()}</td>
                    <td className="py-2.5 text-sm text-foreground">{doc.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
