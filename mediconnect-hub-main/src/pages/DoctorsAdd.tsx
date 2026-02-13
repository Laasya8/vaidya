import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";

export default function DoctorsAdd() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/doctors")} className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-foreground">Add Doctor</h1>
          <p className="text-sm text-muted-foreground">Register a new doctor to the hospital</p>
        </div>
      </div>

      <form className="max-w-2xl space-y-8" onSubmit={(e) => { e.preventDefault(); navigate("/doctors"); }}>
        {/* Basic Info */}
        <section className="space-y-4">
          <h2 className="text-sm font-medium text-foreground">Basic Information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Full Name</Label>
              <Input placeholder="Dr. Full Name" className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Email</Label>
              <Input type="email" placeholder="doctor@hospital.in" className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Phone</Label>
              <Input placeholder="+91 00000 00000" className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Gender</Label>
              <Select>
                <SelectTrigger className="h-10 border-border bg-card"><SelectValue placeholder="Select gender" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Professional Info */}
        <section className="space-y-4">
          <h2 className="text-sm font-medium text-foreground">Professional Information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Specialization</Label>
              <Select>
                <SelectTrigger className="h-10 border-border bg-card"><SelectValue placeholder="Select specialization" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="cardiologist">Cardiologist</SelectItem>
                  <SelectItem value="dermatologist">Dermatologist</SelectItem>
                  <SelectItem value="orthopedic">Orthopedic</SelectItem>
                  <SelectItem value="gynecologist">Gynecologist</SelectItem>
                  <SelectItem value="neurologist">Neurologist</SelectItem>
                  <SelectItem value="pediatrician">Pediatrician</SelectItem>
                  <SelectItem value="ent">ENT</SelectItem>
                  <SelectItem value="ophthalmologist">Ophthalmologist</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Qualification</Label>
              <Input placeholder="e.g. MD, DM Cardiology" className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Experience (years)</Label>
              <Input type="number" placeholder="0" className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Consultation Fee (₹)</Label>
              <Input type="number" placeholder="0" className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground" />
            </div>
          </div>
        </section>

        {/* Schedule */}
        <section className="space-y-4">
          <h2 className="text-sm font-medium text-foreground">Schedule</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Working Days</Label>
              <Input placeholder="Mon - Sat" className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Working Hours</Label>
              <Input placeholder="09:00 AM - 05:00 PM" className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground" />
            </div>
          </div>
        </section>

        <div className="flex gap-3">
          <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">Save Doctor</Button>
          <Button type="button" variant="outline" onClick={() => navigate("/doctors")} className="border-border text-foreground hover:bg-secondary">Cancel</Button>
        </div>
      </form>
    </div>
  );
}
