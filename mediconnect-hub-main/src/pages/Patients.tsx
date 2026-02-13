import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { patients } from "@/data/mock";

export default function Patients() {
  const [search, setSearch] = useState("");

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Patients</h1>
        <p className="text-sm text-muted-foreground">{patients.length} registered patients</p>
      </div>

      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#ec4899" }} />
        <Input
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10 border-border bg-card pl-9 text-sm text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="rounded-lg border border-border bg-card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th className="px-5 py-3 text-left font-medium">Patient</th>
              <th className="px-5 py-3 text-left font-medium">Phone</th>
              <th className="px-5 py-3 text-left font-medium">Last Visit</th>
              <th className="px-5 py-3 text-left font-medium">Visits</th>
              <th className="px-5 py-3 text-left font-medium">Upcoming</th>
              <th className="px-5 py-3 text-right font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((pt) => (
              <tr key={pt.id} className="border-b border-border last:border-0 transition-colors hover:bg-surface-hover">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-medium text-foreground">
                      {pt.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{pt.name}</p>
                      <p className="text-xs text-muted-foreground">{pt.age}y · {pt.gender} · {pt.blood}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm text-muted-foreground">{pt.phone}</td>
                <td className="px-5 py-3 text-sm text-muted-foreground">{pt.lastVisit}</td>
                <td className="px-5 py-3 text-sm text-foreground">{pt.visits}</td>
                <td className="px-5 py-3 text-sm text-foreground">{pt.upcoming || "—"}</td>
                <td className="px-5 py-3 text-right">
                  <Link to={`/patients/${pt.id}`} className="rounded p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground inline-flex">
                    <ArrowRight size={14} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
