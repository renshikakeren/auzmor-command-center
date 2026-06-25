"use client";

import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/shared/section-header";
import { KpiRow } from "@/components/dashboard/kpi-row";
import { AiExecutiveSummary } from "@/components/dashboard/ai-executive-summary";
import { ProjectsAtRisk } from "@/components/dashboard/projects-at-risk";
import { DeliveryConfidence } from "@/components/dashboard/delivery-confidence";
import { WorkloadChart } from "@/components/dashboard/workload-chart";
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { MissingUpdates } from "@/components/dashboard/missing-updates";
import { MemberDashboard } from "@/components/dashboard/member-dashboard";
import { useStore } from "@/lib/store";
import { Download } from "lucide-react";

export default function DashboardPage() {
  const viewRole = useStore((s) => s.viewRole);

  if (viewRole === "member") {
    return <MemberDashboard />;
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Executive Command Center"
        title="Operations Dashboard"
        description="Live operational intelligence across every active project. AI-tuned for leadership visibility and delivery confidence."
        action={
          <Button variant="secondary" size="sm">
            <Download className="h-3 w-3" /> Export
          </Button>
        }
      />

      <KpiRow />

      <AiExecutiveSummary />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ProjectsAtRisk />
        </div>
        <DeliveryConfidence />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <WorkloadChart />
        </div>
        <UpcomingDeadlines />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ActivityFeed />
        </div>
        <MissingUpdates />
      </div>
    </div>
  );
}
