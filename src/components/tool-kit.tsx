import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { runAiTool } from "@/lib/ai.functions";

type Tool = "email" | "summary" | "tasks" | "research";

export function useAiTool(tool: Tool) {
  const [output, setOutput] = useState("");
  const run = useServerFn(runAiTool);

  const mutation = useMutation({
    mutationFn: (prompt: string) => run({ data: { tool, prompt } }),
    onSuccess: (result) => setOutput(result.text),
    onError: (error: Error) => toast.error(error.message || "Something went wrong"),
  });

  return { output, setOutput, generate: mutation.mutate, isPending: mutation.isPending };
}

export function GenerateButtonLabel({
  isPending,
  label,
}: {
  isPending: boolean;
  label: string;
}) {
  return isPending ? (
    <>
      <Loader2 className="animate-spin" /> Generating...
    </>
  ) : (
    <>
      <Sparkles /> {label}
    </>
  );
}

export function PageHeader({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <header className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
          <Icon className="size-5" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold sm:text-2xl">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </header>
  );
}
