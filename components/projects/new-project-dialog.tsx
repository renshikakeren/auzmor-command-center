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
import type { Project } from "@/lib/types";

export function NewProjectDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const clients = useStore((s) => s.clients);
  const api = useStoreApi();
  const [form, setForm] = React.useState({
    name: "",
    client_id: clients[0]?.id ?? "",
    description: "",
    priority: "Medium" as Project["priority"],
    deadline: "",
  });

  const submit = () => {
    if (!form.name) {
      toast.error("Name is required.");
      return;
    }
    const id = `p-${Date.now()}`;
    api.addProject({
      id,
      name: form.name,
      client_id: form.client_id,
      description: form.description,
      priority: form.priority,
      status: "Not Started",
      health: "green",
      deadline:
        form.deadline ||
        new Date(Date.now() + 30 * 86400000).toISOString(),
      start_date: new Date().toISOString(),
      requested_by: "Internal",
      progress_pct: 0,
      tags: [],
      members: [],
    });
    toast.success("Project created.");
    onOpenChange(false);
    setForm({
      name: "",
      client_id: clients[0]?.id ?? "",
      description: "",
      priority: "Medium",
      deadline: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>New project</DialogTitle>
          <DialogDescription>
            Spin up a new project. You can fill in deliverables and team after.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="np-name">Name</Label>
            <Input
              id="np-name"
              value={form.name}
              placeholder="e.g. Phase 4 — Adaptive Engine"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Client</Label>
            <Select
              value={form.client_id}
              onValueChange={(v) => setForm({ ...form, client_id: v })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {clients.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="np-desc">Description</Label>
            <Textarea
              id="np-desc"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="What's the outcome we're trying to deliver?"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Select
                value={form.priority}
                onValueChange={(v) =>
                  setForm({ ...form, priority: v as Project["priority"] })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="np-deadline">Deadline</Label>
              <Input
                id="np-deadline"
                type="date"
                value={form.deadline.slice(0, 10)}
                onChange={(e) =>
                  setForm({
                    ...form,
                    deadline: new Date(e.target.value).toISOString(),
                  })
                }
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" onClick={submit}>
            Create project
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
