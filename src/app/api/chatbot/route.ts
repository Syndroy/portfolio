import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface RequestMessage {
  role: "user" | "assistant";
  content: string;
}

const portfolioContext = `
Portfolio owner: Syndroy Araujo
Role: Full Stack Developer at Endure Technology Solutions
Location: Goa, India
Website: https://araujosyndroy.in
Contact:
- Email: araujosyndroy@gmail.com
- Phone: +91 7775968113
- LinkedIn: https://www.linkedin.com/in/syndroy-araujo-a0621123b/
- GitHub: https://github.com/Syndroy

About highlights:
- Full-stack developer focused on performant, scalable, user-centric web applications.
- Frontend: Next.js, Astro, Tailwind CSS, shadcn/ui.
- Backend: Node.js, Express.js, Prisma, PostgreSQL, API design, JWT auth.
- Architecture skills: ER diagrams, DFDs, use-case diagrams.

Experience:
- Full Stack Developer, Endure Technology Solutions (Sept 2025 - Present), Margao, Goa.
- Built and optimized a client-facing static website using Astro + Tailwind CSS, reducing JS and leveraging partial hydration.
- Designed architecture for in-house "Salty Devs" project.
- Contributed to rebuilding the company website for performance and maintainability.

Projects listed:
1) Wordle
   - Live: https://wordle-nine-nu.vercel.app/
   - GitHub: https://github.com/Syndroy/Wordle
   - Stack: Next.js, TypeScript, React, Vercel, Tailwind CSS, shadcn/ui.

2) Tic tac toe
   - Live: https://tic-tac-toe-vk52.vercel.app/
   - GitHub: https://github.com/Syndroy/Tic-tac-toe
   - Stack: Next.js, TypeScript, React, Vercel, Tailwind CSS, shadcn/ui.
`;

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing OPENAI_API_KEY environment variable." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as { messages?: RequestMessage[] };
    const messages = Array.isArray(body.messages)
      ? body.messages.filter(
          (item) =>
            (item.role === "user" || item.role === "assistant") &&
            typeof item.content === "string"
        )
      : [];

    if (!messages.length) {
      return NextResponse.json(
        { error: "No valid chat messages were provided." },
        { status: 400 }
      );
    }

    const client = new OpenAI({ apiKey });

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: `You are a portfolio website assistant.

Use the portfolio context below as your source of truth:
${portfolioContext}

Rules:
1) Answer only questions relevant to this portfolio, the owner, listed projects, experience, tech stack, contact info, or portfolio website feedback.
2) If the user asks something unrelated, politely refuse and ask them to ask a portfolio-related question.
3) If information is not present in the context, clearly say you do not have that detail instead of making it up.
4) Be concise and helpful.`,
            },
          ],
        },
        ...messages.map((message) => ({
          role: message.role,
          content: [{ type: "input_text" as const, text: message.content }],
        })),
      ],
      temperature: 0.4,
      max_output_tokens: 350,
    });

    const answer = response.output_text?.trim();
    if (!answer) {
      return NextResponse.json(
        { error: "Assistant returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Chatbot API error:", error);
    return NextResponse.json(
      { error: "Failed to process chatbot request." },
      { status: 500 }
    );
  }
}


