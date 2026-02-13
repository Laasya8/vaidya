import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bell, ChevronDown, LogOut, Settings, User, Building2, Plus, Shield, LayoutDashboard, Stethoscope, Calendar, Users, List, BarChart3, HeartPulse } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { hospitals } from "@/data/mock";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, color: "#3b82f6" },
  { label: "Doctors", path: "/doctors", icon: Stethoscope, color: "#10b981" },
  { label: "Appointments", path: "/appointments", icon: Calendar, color: "#8b5cf6" },
  { label: "Patients", path: "/patients", icon: Users, color: "#ec4899" },
  { label: "Queue", path: "/queue", icon: List, color: "#f59e0b" },
  { label: "Analytics", path: "/analytics", icon: BarChart3, color: "#06b6d4" },
  { label: "Settings", path: "/settings", icon: Settings, color: "#6b7280" },
];

export default function Navbar() {
  const location = useLocation();
  const [selectedHospital, setSelectedHospital] = useState(hospitals[0]);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-border bg-background">
      <div className="flex h-full items-center justify-between px-6">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-8">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: "#3b82f6" }}>
              <HeartPulse size={20} style={{ color: "#ffffff" }} />
            </div>
            <span className="text-base font-semibold text-foreground">MediConnect</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon size={16} style={{ color: isActive ? item.color : undefined }} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="relative rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
            <Bell size={18} style={{ color: "#f59e0b" }} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full" style={{ backgroundColor: "#ef4444" }} />
          </button>

          {/* Hospital Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-secondary">
              <Building2 size={14} style={{ color: "#3b82f6" }} />
              <span className="max-w-[140px] truncate">{selectedHospital.name}</span>
              <ChevronDown size={14} className="text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {hospitals.map((h) => (
                <DropdownMenuItem
                  key={h.id}
                  onClick={() => setSelectedHospital(h)}
                  className={h.id === selectedHospital.id ? "bg-secondary" : ""}
                >
                  <Building2 size={14} className="mr-2 text-muted-foreground" />
                  <div>
                    <p className="text-sm">{h.name}</p>
                    <p className="text-xs text-muted-foreground">{h.city}</p>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Plus size={14} className="mr-2 text-muted-foreground" />
                Add Hospital
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-medium text-foreground transition-colors hover:bg-accent">
              AK
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem>
                <User size={14} className="mr-2" style={{ color: "#3b82f6" }} />
                My Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings size={14} className="mr-2" style={{ color: "#6b7280" }} />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/super-admin" className="flex items-center">
                  <Shield size={14} className="mr-2" style={{ color: "#8b5cf6" }} />
                  Super Admin
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut size={14} className="mr-2" style={{ color: "#ef4444" }} />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
