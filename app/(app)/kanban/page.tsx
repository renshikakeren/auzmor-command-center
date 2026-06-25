"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { MemberAvatar } from "@/components/shared/member-avatar";
import { PriorityPill } from "@/components/shared/priority-pill";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore, useStoreApi } from "@/lib/store";
import { STATUSES, type Status } from "@/lib/constants";
import { deadlineLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Task } from "@/lib/types";

function KanbanCard({ task, dragging }: { task: Task; dragging?: boolean }) {
  const users = useStore((s) => s.users);
  const projects = useStore((s) => s.projects);
  const assignee = users.find((u) => u.id === task.assignee_id);
  const project = projects.find((p) => p.id === task.project_id);

  return (
    <div
      className={cn(
        "rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 select-none transition-shadow",
        dragging && "shadow-2xl ring-1 ring-emerald-500/30 rotate-1"
      )}
    >
      <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
        {project?.name}
      </div>
      <div className="text-xs font-medium text-zinc-100 leading-snug mb-3">
        {task.title}
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <PriorityPill priority={task.priority} size="sm" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-zinc-500 tabular-nums">
            {deadlineLabel(task.due_date)}
          </span>
          {assignee && <MemberAvatar name={assignee.full_name} size="xs" />}
        </div>
      </div>
    </div>
  );
}

function DraggableCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
  });
  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={cn("touch-none cursor-grab", isDragging && "opacity-30")}
    >
      <KanbanCard task={task} />
    </div>
  );
}

function Column({
  status,
  tasks,
}: {
  status: Status;
  tasks: Task[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex flex-col rounded-[var(--radius-card)] glass p-3 min-w-[280px] flex-1 transition-colors",
        isOver && "ring-1 ring-emerald-500/40 bg-emerald-500/[0.03]"
      )}
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-100">
            {status}
          </span>
          <span className="text-[10px] text-zinc-500 tabular-nums">
            {tasks.length}
          </span>
        </div>
      </div>
      <div className="space-y-2 overflow-y-auto no-scrollbar min-h-[40px]">
        {tasks.map((t) => (
          <DraggableCard key={t.id} task={t} />
        ))}
      </div>
    </div>
  );
}

export default function KanbanPage() {
  const projects = useStore((s) => s.projects);
  const tasks = useStore((s) => s.tasks);
  const api = useStoreApi();
  const [projectFilter, setProjectFilter] = React.useState<string>("all");
  const [activeTask, setActiveTask] = React.useState<Task | null>(null);

  const filtered =
    projectFilter === "all"
      ? tasks
      : tasks.filter((t) => t.project_id === projectFilter);

  const grouped = STATUSES.reduce<Record<Status, Task[]>>((acc, status) => {
    acc[status] = filtered.filter((t) => t.status === status);
    return acc;
  }, {} as Record<Status, Task[]>);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const handleDragStart = (e: DragStartEvent) => {
    const task = tasks.find((t) => t.id === e.active.id);
    if (task) setActiveTask(task);
  };

  const handleDragEnd = (e: DragEndEvent) => {
    setActiveTask(null);
    if (!e.over) return;
    const taskId = e.active.id as string;
    const newStatus = e.over.id as Status;
    const task = tasks.find((t) => t.id === taskId);
    if (task && task.status !== newStatus) {
      api.setTaskStatus(taskId, newStatus);
      toast.success(`Moved to ${newStatus}`);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Kanban"
        title="Task Board"
        description="Drag tasks across columns. Updates persist."
        action={
          <Select value={projectFilter} onValueChange={setProjectFilter}>
            <SelectTrigger className="w-[220px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All projects</SelectItem>
              {projects.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex gap-3 overflow-x-auto pb-4"
        >
          {STATUSES.map((status) => (
            <Column key={status} status={status} tasks={grouped[status]} />
          ))}
        </motion.div>
        <DragOverlay>
          {activeTask && <KanbanCard task={activeTask} dragging />}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
