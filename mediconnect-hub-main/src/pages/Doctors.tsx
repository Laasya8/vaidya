import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, MoreHorizontal, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { doctors } from "@/data/mock";

const availabilityStyles: Record<string, string> = {
  Available: "bg-success/10 text-success",
  "On Leave": "bg-destructive/10 text-destructive",
  Busy: "bg-warning/10 text-warning",
};

export default function Doctors() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("all");
  const [status, setStatus] = useState("all");

  const specialties = [...new Set(doctors.map((d) => d.specialty))];

  const filtered = doctors.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchSpecialty = specialty === "all" || d.specialty === specialty;
    const matchStatus = status === "all" || d.availability === status;
    return matchSearch && matchSpecialty && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Doctors</h1>
          <p className="text-sm text-muted-foreground">{doctors.length} registered doctors</p>
        </div>
        <Link to="/doctors/add">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus size={16} className="mr-1" /> Add Doctor
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#3b82f6" }} />
          <Input
            placeholder="Search doctors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 border-border bg-card pl-9 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <Select value={specialty} onValueChange={setSpecialty}>
          <SelectTrigger className="h-9 w-[180px] border-border bg-card text-sm">
            <SelectValue placeholder="Specialization" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Specializations</SelectItem>
            {specialties.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-9 w-[150px] border-border bg-card text-sm">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Available">Available</SelectItem>
            <SelectItem value="On Leave">On Leave</SelectItem>
            <SelectItem value="Busy">Busy</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th className="px-5 py-3 text-left font-medium">Doctor</th>
              <th className="px-5 py-3 text-left font-medium">Specialty</th>
              <th className="px-5 py-3 text-left font-medium">Fee</th>
              <th className="px-5 py-3 text-left font-medium">Rating</th>
              <th className="px-5 py-3 text-left font-medium">Status</th>
              <th className="px-5 py-3 text-right font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((doc) => (
              <tr key={doc.id} className="border-b border-border last:border-0 transition-colors hover:bg-surface-hover">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-medium text-foreground">
                      {doc.name.split(" ").slice(1).map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.qualification}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm text-muted-foreground">{doc.specialty}</td>
                <td className="px-5 py-3 text-sm text-foreground">₹{doc.fee}</td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1 text-sm text-foreground">
                    <Star size={12} className="fill-primary text-primary" /> {doc.rating}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <Badge variant="secondary" className={`text-xs font-normal ${availabilityStyles[doc.availability]}`}>
                    {doc.availability}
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
  );
}
