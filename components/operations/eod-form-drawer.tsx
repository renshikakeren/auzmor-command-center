"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore, useStoreApi } from "@/lib/store";

export function EodFormDrawer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const projects = useStore((s) => s.projects);
  const me = useStore((s) => s.currentUser);
  const api = useStoreApi();
  const [form, setForm] = React.useState({
    project_id: projects[0]?.id ?? "",
    body: "",
    hours: 4,
    next_steps: "",
    blockers_text: "",
  });

  const submit = () => {
    if (!form.body.trim()) {
      toast.error("Please fill in what you did today.");
      return;
    }
    const project = projects.find((p) => p.id === form.project_id);
    // An EOD report is always authored by the current user. Status/priority
    // live on tasks (Kanban), not daily reports — default them so the stored
    // Update stays well-formed and the Operations feed still renders.
    api.addUpdate({
      id: `u-new-${Date.now()}`,
      project_id: form.project_id,
      task_id: null,
      author_id: me.id,
      type: "eod",
      date: new Date().toISOString(),
      body: form.body,
      hours: form.hours,
      next_steps: form.next_steps,
      blockers_text: form.blockers_text,
      status: "In Progress",
      priority: "Medium",
      requested_by: project?.requested_by.split(",")[0] ?? "",
    });
    toast.success("EOD update saved");
    onOpenChange(false);
    setForm({ ...form, body: "", next_steps: "", blockers_text: "" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New EOD update</DialogTitle>
          <DialogDescription>
            Log progress, hours, next steps, and any blockers.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5 col-span-2">
            <Label>Project</Label>
            <Select
              value={form.project_id}
              onValueChange={(v) => setForm({ ...form, project_id: v })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5 col-span-2">
            <Label>Hours</Label>
            <Input
              type="number"
              step="0.5"
              min="0"
              max="24"
              value={form.hours}
              onChange={(e) =>
                setForm({ ...form, hours: parseFloat(e.target.value) || 0 })
              }
            />
          </div>
          <div className="space-y-1.5 col-span-2">
            <Label htmlFor="eod-body">What did you do today</Label>
            <Textarea
              id="eod-body"
              rows={4}
              value={form.body}
              placeholder="What did you ship today? Key wins, decisions, learnings…"
              onChange={(e) => setForm({ ...form, body: e.target.value })}
            />
          </div>
          <div className="space-y-1.5 col-span-2">
            <Label htmlFor="eod-next">Next steps</Label>
            <Textarea
              id="eod-next"
              rows={2}
              value={form.next_steps}
              placeholder="What's the plan for tomorrow?"
              onChange={(e) =>
                setForm({ ...form, next_steps: e.target.value })
              }
            />
          </div>
          <div className="space-y-1.5 col-span-2">
            <Label htmlFor="eod-blockers">Blockers</Label>
            <Textarea
              id="eod-blockers"
              rows={2}
              value={form.blockers_text}
              placeholder="Anything blocking you? (leave blank if none)"
              onChange={(e) =>
                setForm({ ...form, blockers_text: e.target.value })
              }
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" onClick={submit}>
            Save update
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
