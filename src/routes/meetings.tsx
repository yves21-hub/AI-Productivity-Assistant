import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck } from "lucide-react";

import { GenerateButtonLabel, PageHeader, useAiTool } from "@/components/tool-kit";
import { OutputPanel } from "@/components/output-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/meetings")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer — Nexa Assist" },
      {
        name: "description",
        content:
          "Paste raw meeting notes and get key takeaways, owner-tagged action items and deadlines.",
      },
      { property: "og:title", content: "Meeting Notes Summarizer — Nexa Assist" },
      {
        property: "og:description",
        content: "Turn messy meeting notes into takeaways, action items and deadlines.",
      },
    ],
  }),
  component: MeetingsPage,
});

function MeetingsPage() {
  const [title, setTitle] = useState("");
  const [attendees, setAttendees] = useState("");
  const [notes, setNotes] = useState("");
  const { output, setOutput, generate, isPending } = useAiTool("summary");

  const submit = () => {
    generate(
      `Summarize these meeting notes.\nMeeting: ${title || "Untitled meeting"}\nAttendees: ${attendees || "Not specified"}\n\nRaw notes:\n${notes}`,
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageHeader
        title="Meeting Notes Summarizer"
        description="Raw notes in, structured follow-ups out."
        icon={CalendarCheck}
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="surface-card space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Meeting title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Q3 roadmap review"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="attendees">Attendees</Label>
              <Input
                id="attendees"
                value={attendees}
                onChange={(e) => setAttendees(e.target.value)}
                placeholder="Priya, Marcus, Dana"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Raw notes or transcript</Label>
            <Textarea
              id="notes"
              rows={14}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your rough bullet points, chat log or transcript here..."
            />
          </div>

          <Button
            variant="hero"
            className="w-full"
            onClick={submit}
            disabled={isPending || !notes.trim()}
          >
            <GenerateButtonLabel isPending={isPending} label="Summarize notes" />
          </Button>
        </div>

        <OutputPanel
          value={output}
          onChange={setOutput}
          title="Summary, actions & deadlines"
          filename="meeting-summary.md"
        />
      </div>
    </div>
  );
}
