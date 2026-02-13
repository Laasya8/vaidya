import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, HeartPulse } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Brand Panel */}
      <div className="hidden flex-1 flex-col justify-between border-r border-border bg-card p-12 lg:flex">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "#3b82f6" }}>
              <HeartPulse size={24} style={{ color: "#ffffff" }} />
            </div>
            <span className="text-xl font-semibold text-foreground">MediConnect</span>
          </div>
        </div>
        <div className="max-w-md">
          <h1 className="mb-4 text-3xl font-semibold leading-tight text-foreground">
            Hospital operations,<br />simplified.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Manage appointments, doctors, patients, and queues from a single dashboard. Built for hospitals that move fast.
          </p>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 MediConnect Health Systems Pvt. Ltd.</p>
      </div>

      {/* Right Login Form */}
      <div className="flex flex-1 items-center justify-center bg-background p-8">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <div className="mb-6 flex items-center gap-2 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: "#3b82f6" }}>
                <HeartPulse size={20} style={{ color: "#ffffff" }} />
              </div>
              <span className="text-base font-semibold text-foreground">MediConnect</span>
            </div>
            <h2 className="text-xl font-semibold text-foreground">Sign in</h2>
            <p className="mt-1 text-sm text-muted-foreground">Enter your credentials to access the dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm text-secondary-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@hospital.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm text-secondary-foreground">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 border-border bg-card pr-10 text-foreground placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <Button type="submit" className="h-10 w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Forgot password? Contact your hospital admin.
          </p>
        </div>
      </div>
    </div>
  );
}
