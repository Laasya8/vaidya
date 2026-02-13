import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Hospital configuration and preferences</p>
      </div>

      <form className="max-w-2xl space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div className="rounded-lg border border-border bg-card p-6 space-y-4">
          <h2 className="text-sm font-medium text-foreground">Hospital Information</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Hospital Name</Label>
              <Input defaultValue="Apollo Hospital" className="h-10 border-border bg-background text-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Phone</Label>
              <Input defaultValue="+91 40 2360 7777" className="h-10 border-border bg-background text-foreground" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label className="text-sm text-secondary-foreground">Email</Label>
              <Input defaultValue="admin@apollohospitals.in" className="h-10 border-border bg-background text-foreground" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label className="text-sm text-secondary-foreground">Address</Label>
              <Textarea
                defaultValue="Jubilee Hills, Road No. 72, Hyderabad, Telangana 500033"
                className="min-h-[80px] border-border bg-background text-foreground resize-none"
              />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6 space-y-4">
          <h2 className="text-sm font-medium text-foreground">Operational Hours</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Opening Time</Label>
              <Input defaultValue="08:00 AM" className="h-10 border-border bg-background text-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-secondary-foreground">Closing Time</Label>
              <Input defaultValue="10:00 PM" className="h-10 border-border bg-background text-foreground" />
            </div>
          </div>
        </div>

        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          Save Changes
        </Button>
      </form>
    </div>
  );
}
