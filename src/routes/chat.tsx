import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Bot, Copy } from "lucide-react";
import { toast } from "sonner";

import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageAction,
  MessageActions,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chatbot — Nexa Assist" },
      {
        name: "description",
        content:
          "Chat with an AI workplace assistant about emails, meetings, planning and process questions.",
      },
      { property: "og:title", content: "AI Chatbot — Nexa Assist" },
      {
        property: "og:description",
        content: "Ask an AI assistant anything about your workday.",
      },
    ],
  }),
  component: ChatPage,
});

const SUGGESTIONS = [
  "How do I politely decline a meeting invite?",
  "Draft an agenda for a 30-minute project kickoff.",
  "How should I prioritise conflicting deadlines?",
];

function ChatPage() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: (error) => toast.error(error.message || "The assistant is unavailable right now"),
  });

  const isLoading = status === "submitted" || status === "streaming";

  const send = (text: string) => {
    if (!text.trim() || isLoading) return;
    sendMessage({ text: text.trim() });
    setInput("");
  };

  const textOf = (parts: Array<{ type: string; text?: string }>) =>
    parts.map((p) => (p.type === "text" ? (p.text ?? "") : "")).join("");


  return (
    <div className="mx-auto flex h-[calc(100vh-9.5rem)] max-w-3xl flex-col px-4 py-6">
      <Conversation className="min-h-0 flex-1">
        <ConversationContent>
          {messages.length === 0 ? (
            <ConversationEmptyState>
              <div className="grid size-12 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-glow)]">
                <Bot className="size-6" />
              </div>
              <h1 className="mt-4 text-lg font-semibold">Ask Nexa anything about work</h1>
              <p className="max-w-sm text-sm text-muted-foreground">
                Emails, meetings, prioritisation, difficult conversations — start with a prompt
                below.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.map((s) => (
                  <Button key={s} variant="outline" size="sm" onClick={() => send(s)}>
                    {s}
                  </Button>
                ))}
              </div>
            </ConversationEmptyState>

          ) : (
            messages.map((message) => {
              const text = textOf(message.parts as { type: string }[]);
              return (
                <Message key={message.id} from={message.role}>
                  <MessageContent>
                    <MessageResponse>{text}</MessageResponse>
                    {message.role === "assistant" && text && (
                      <MessageActions>
                        <MessageAction
                          label="Copy"
                          onClick={() => {
                            navigator.clipboard.writeText(text);
                            toast.success("Copied to clipboard");
                          }}
                        >
                          <Copy className="size-3.5" />
                        </MessageAction>
                      </MessageActions>
                    )}
                  </MessageContent>
                </Message>
              );
            })
          )}

          {status === "submitted" && <Shimmer className="text-sm">Thinking...</Shimmer>}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <PromptInput
        className="mt-4"
        onSubmit={(_message, event) => {
          event.preventDefault();
          send(input);
        }}
      >
        <PromptInputTextarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about emails, meetings, planning or workplace processes..."
        />
        <PromptInputFooter className="justify-end">
          <PromptInputSubmit status={status} disabled={!input.trim() && !isLoading} onStop={stop} />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}
