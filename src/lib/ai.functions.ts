import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";

const ToolInput = z.object({
  tool: z.enum(["email", "summary", "tasks", "research"]),
  prompt: z.string().min(1),
});

const SYSTEM_PROMPTS: Record<string, string> = {
  email:
    "You are an expert workplace communication assistant. Write complete, ready-to-send emails in markdown. Include a subject line, greeting, body and sign-off. Match the requested tone precisely. Do not add commentary.",
  summary:
    "You summarize meeting notes for busy professionals. Always respond in markdown with exactly these sections: '## Key Takeaways' (bullets), '## Action Items' (bullets with owner in bold when identifiable), '## Deadlines' (bullets with dates, or 'None mentioned'). Be concise and factual; never invent details.",
  tasks:
    "You are a pragmatic AI task planner. Produce a markdown plan with a '## Prioritized Tasks' table (Task | Priority | Estimate | Owner) using High/Medium/Low priorities, followed by '## Suggested Schedule' with time blocks, then '## Notes & Risks'. Be realistic about time.",
  research:
    "You are a workplace research assistant. Answer in markdown with a short executive summary, a bulleted breakdown of key findings, considerations or trade-offs, and suggested next steps. Flag anything uncertain rather than guessing.",
};

export const runAiTool = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ToolInput.parse(input))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("AI is not configured.");

    const { createLovableAiGatewayProvider, DEFAULT_MODEL } = await import("./ai-gateway.server");
    const gateway = createLovableAiGatewayProvider(key);

    try {
      const { text } = await generateText({
        model: gateway(DEFAULT_MODEL),
        system: SYSTEM_PROMPTS[data.tool],
        prompt: data.prompt,
      });
      return { text };
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (message.includes("429")) throw new Error("Rate limit reached. Please try again shortly.");
      if (message.includes("402"))
        throw new Error("AI credits exhausted. Add credits to keep generating.");
      throw new Error("The AI request failed. Please try again.");
    }
  });
