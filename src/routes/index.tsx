import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, CalendarCheck, ListTodo, Mail, Search, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexa Assist — AI Workplace Productivity Dashboard" },
      {
        name: "description",
        content:
          "One dashboard to draft emails, summarize meetings, plan tasks and research with AI built for professionals.",
      },
      { property: "og:title", content: "Nexa Assist — AI Workplace Productivity Dashboard" },
      {
        property: "og:description",
        content:
          "Draft emails, summarize meetings, plan tasks and research faster with an AI workplace assistant.",
      },
    ],
  }),
  component: Home,
});

const tools = [
  {
    title: "Smart Email Generator",
    description: "Audience, topic and tone in — a polished, ready-to-send draft out.",
    to: "/email",
    icon: Mail,
  },
  {
    title: "Meeting Summarizer",
    description: "Turn messy notes into takeaways, action items and deadlines.",
    to: "/meetings",
    icon: CalendarCheck,
  },
  {
    title: "AI Task Planner",
    description: "Priority-tagged tasks and a realistic schedule for your day or sprint.",
    to: "/tasks",
    icon: ListTodo,
  },
  {
    title: "Research Assistant",
    description: "Fast briefings on tools, processes, markets and best practice.",
    to: "/research",
    icon: Search,
  },
  {
    title: "AI Chatbot",
    description: "Ask anything about your workday and iterate in conversation.",
    to: "/chat",
    icon: Bot,
  },
] as const;

function Home() {
  return (
    <div className="hero-glow">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <section className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" /> Powered by Lovable AI
          </span>
          <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
            Automate the busywork.{" "}
            <span className="text-gradient">Keep the judgement.</span>
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            Nexa Assist gives professionals a single workspace for the writing, summarizing and
            planning that eats the day — with editable outputs you stay in control of.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <Link to="/email">Draft an email</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/chat">Open the chatbot</Link>
            </Button>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Your toolkit
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="surface-card group flex flex-col gap-3 p-5 transition-shadow hover:shadow-[var(--shadow-glow)]"
              >
                <div className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <tool.icon className="size-5" />
                </div>
                <h3 className="text-base font-semibold">{tool.title}</h3>
                <p className="text-sm text-muted-foreground">{tool.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
