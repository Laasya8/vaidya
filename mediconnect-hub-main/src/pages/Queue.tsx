import { queueData } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

const rowStyles: Record<string, string> = {
  Completed: "opacity-50",
  Current: "border-primary/40 bg-primary/5",
  Waiting: "",
};

const badgeStyles: Record<string, string> = {
  Completed: "bg-success/10 text-success",
  Current: "bg-primary/10 text-primary",
  Waiting: "bg-secondary text-secondary-foreground",
};

export default function Queue() {
  const currentIndex = queueData.findIndex((q) => q.status === "Current");
  const waitingCount = queueData.filter((q) => q.status === "Waiting").length;
  const completedCount = queueData.filter((q) => q.status === "Completed").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Patient Queue</h1>
          <p className="text-sm text-muted-foreground">Real-time queue management · {queueData.length} tokens issued today</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-6 rounded-lg border border-border bg-card px-5 py-3">
            <div className="text-center">
              <p className="text-2xl font-semibold text-success">{completedCount}</p>
              <p className="text-xs text-muted-foreground">Done</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="text-center">
              <p className="text-2xl font-semibold text-primary">1</p>
              <p className="text-xs text-muted-foreground">Current</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="text-center">
              <p className="text-2xl font-semibold text-foreground">{waitingCount}</p>
              <p className="text-xs text-muted-foreground">Waiting</p>
            </div>
          </div>
        </div>
      </div>

      {/* Queue Table */}
      <div className="rounded-lg border border-border bg-card">
        <div className="space-y-0">
          {queueData.map((item) => (
            <div
              key={item.tokenNo}
              className={`flex items-center justify-between border-b border-border px-6 py-4 last:border-0 transition-colors ${rowStyles[item.status]}`}
            >
              <div className="flex items-center gap-5">
                <span className="w-12 text-center text-lg font-semibold text-foreground">{item.tokenNo}</span>
                <div>
                  <p className="text-sm font-medium text-foreground">{item.patient}</p>
                  <p className="text-xs text-muted-foreground">{item.doctor}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock size={12} style={{ color: "#f59e0b" }} /> {item.checkedInAt}
                </span>
                <Badge variant="secondary" className={`text-xs font-normal ${badgeStyles[item.status]}`}>
                  {item.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <Button className="h-12 px-10 text-base bg-primary text-primary-foreground hover:bg-primary/90">
          Call Next Patient
        </Button>
      </div>
    </div>
  );
}
