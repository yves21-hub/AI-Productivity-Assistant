import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ListTodo, Plus, X } from "lucide-react";

import { GenerateButtonLabel, PageHeader, useAiTool } from "@/components/tool-kit";
import { OutputPanel } from "@/components/output-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "AI Task Planner — Nexa Assist" },
      {
        name: "description",
        content:
          "Tag tasks High, Medium or Low priority and generate a realistic AI-built schedule.",
      },
      { property: "og:title", content: "AI Task Planner — Nexa Assist" },
      {
        property: "og:description",
        content: "Prioritize your workload and get an AI-generated schedule you can edit.",
      },
    ],
  }),
  component: TasksPage,
});

type Priority = "High" | "Medium" | "Low";
type Task = { id: string; title: string; priority: Priority };

const PRIORITY_CLASS: Record<Priority, string> = {
  High: "bg-destructive/12 text-destructive border-destructive/30",
  Medium: "bg-warning/15 text-warning border-warning/30",
  Low: "bg-success/12 text-success border-success/30",
};

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draft, setDraft] = useState("");
  const [priority, setPriority] = useState<Priority>("High");
  const [horizon, setHorizon] = useState("Today (8 hour workday)");
  const { output, setOutput, generate, isPending } = useAiTool("tasks");

  const addTask = () => {
    if (!draft.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: draft.trim(), priority },
    ]);
    setDraft("");
  };

  const submit = () => {
    const list = tasks.map((t) => `- [${t.priority}] ${t.title}`).join("\n");
    generate(`Plan and schedule the following tasks.\nTime horizon: ${horizon}\n\nTasks:\n${list}`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageHeader
        title="AI Task Planner"
        description="Capture tasks, tag priority, get a workable schedule."
        icon={ListTodo}
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="surface-card space-y-4 p-5">
          <div className="space-y-2">
            <Label htmlFor="task">Add a task</Label>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 sm:grid-cols-[minmax(0,1fr)_9rem_auto]">
              <Input
                id="task"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTask()}
                placeholder="Prepare board deck"
              />
              <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
                <SelectTrigger className="col-span-1 max-sm:col-start-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(["High", "Medium", "Low"] as Priority[]).map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button size="icon" onClick={addTask} aria-label="Add task">
                <Plus />
              </Button>
            </div>
          </div>

          <ul className="space-y-2">
            {tasks.length === 0 && (
              <li className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
                No tasks yet — add a few and generate your schedule.
              </li>
            )}
            {tasks.map((task) => (
              <li
                key={task.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border bg-muted/40 px-3 py-2"
              >
                <span className="truncate text-sm">{task.title}</span>
                <span className="flex shrink-0 items-center gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${PRIORITY_CLASS[task.priority]}`}
                  >
                    {task.priority}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Remove task"
                    onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                  >
                    <X />
                  </Button>
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-2">
            <Label htmlFor="horizon">Time horizon</Label>
            <Input
              id="horizon"
              value={horizon}
              onChange={(e) => setHorizon(e.target.value)}
              placeholder="This week, 4 focused hours per day"
            />
          </div>

          <Button
            variant="hero"
            className="w-full"
            onClick={submit}
            disabled={isPending || tasks.length === 0}
          >
            <GenerateButtonLabel isPending={isPending} label="Generate schedule" />
          </Button>
        </div>

        <OutputPanel
          value={output}
          onChange={setOutput}
          title="Prioritized plan"
          filename="task-plan.md"
        />
      </div>
    </div>
  );
}
