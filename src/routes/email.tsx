import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";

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

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator — Nexa Assist" },
      {
        name: "description",
        content:
          "Generate professional emails by audience, topic and tone — formal, friendly or persuasive.",
      },
      { property: "og:title", content: "Smart Email Generator — Nexa Assist" },
      {
        property: "og:description",
        content: "Draft polished workplace emails in seconds and edit before sending.",
      },
    ],
  }),
  component: EmailPage,
});

const TONES = ["Formal", "Friendly", "Persuasive"] as const;
const LENGTHS = ["Short", "Medium", "Detailed"] as const;

function EmailPage() {
  const [audience, setAudience] = useState("");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<string>("Formal");
  const [length, setLength] = useState<string>("Medium");
  const { output, setOutput, generate, isPending } = useAiTool("email");

  const submit = () => {
    generate(
      `Write a ${tone.toLowerCase()} email.\nAudience: ${audience || "a colleague"}\nTopic / key points: ${topic}\nDesired length: ${length}.`,
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageHeader
        title="Smart Email Generator"
        description="Give the assistant your audience, topic and tone."
        icon={Mail}
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="surface-card space-y-4 p-5">
          <div className="space-y-2">
            <Label htmlFor="audience">Audience</Label>
            <Input
              id="audience"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g. Head of Procurement at a new client"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="topic">Topic & key points</Label>
            <Textarea
              id="topic"
              rows={7}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Follow up on the pricing proposal, confirm the pilot start date, ask for a decision by Friday."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Tone</Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TONES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Length</Label>
              <Select value={length} onValueChange={setLength}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LENGTHS.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            variant="hero"
            className="w-full"
            onClick={submit}
            disabled={isPending || !topic.trim()}
          >
            <GenerateButtonLabel isPending={isPending} label="Generate email" />
          </Button>
        </div>

        <OutputPanel
          value={output}
          onChange={setOutput}
          title="Email draft"
          filename="email-draft.md"
        />
      </div>
    </div>
  );
}
