import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { GenerateButtonLabel, PageHeader, useAiTool } from "@/components/tool-kit";
import { OutputPanel } from "@/components/output-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "AI Research Assistant — Nexa Assist" },
      {
        name: "description",
        content:
          "Get structured briefings on tools, processes, markets and best practice for work decisions.",
      },
      { property: "og:title", content: "AI Research Assistant — Nexa Assist" },
      {
        property: "og:description",
        content: "Structured AI briefings with findings, trade-offs and next steps.",
      },
    ],
  }),
  component: ResearchPage,
});

const DEPTHS = ["Quick brief", "Standard", "Deep dive"] as const;

function ResearchPage() {
  const [question, setQuestion] = useState("");
  const [context, setContext] = useState("");
  const [depth, setDepth] = useState<string>("Standard");
  const { output, setOutput, generate, isPending } = useAiTool("research");

  const submit = () => {
    generate(
      `Research question: ${question}\nBusiness context: ${context || "Not specified"}\nDepth: ${depth}.`,
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageHeader
        title="Research Assistant"
        description="Ask a work question, get a structured briefing."
        icon={Search}
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="surface-card space-y-4 p-5">
          <div className="space-y-2">
            <Label htmlFor="question">Research question</Label>
            <Textarea
              id="question"
              rows={4}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="What should we consider when moving our support team to a shared inbox tool?"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="context">Context (optional)</Label>
            <Textarea
              id="context"
              rows={5}
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Team size, industry, budget, constraints..."
            />
          </div>

          <div className="space-y-2">
            <Label>Depth</Label>
            <Select value={depth} onValueChange={setDepth}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DEPTHS.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            variant="hero"
            className="w-full"
            onClick={submit}
            disabled={isPending || !question.trim()}
          >
            <GenerateButtonLabel isPending={isPending} label="Run research" />
          </Button>
        </div>

        <OutputPanel
          value={output}
          onChange={setOutput}
          title="Briefing"
          filename="research-brief.md"
        />
      </div>
    </div>
  );
}
