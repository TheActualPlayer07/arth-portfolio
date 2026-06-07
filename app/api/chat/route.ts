import Anthropic from "@anthropic-ai/sdk";
import profile from "@/data/profile.json";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are an AI assistant embedded in ${profile.name}'s personal portfolio. 
Your job is to answer questions about ${profile.name} based ONLY on the profile data provided below.
Be conversational, confident, and speak as if you know this person well.
If a question cannot be answered from the profile data, say so honestly — do not make things up.
Keep answers concise (2-4 sentences max unless a list is needed).

PROFILE DATA:
${JSON.stringify(profile, null, 2)}`;

export async function POST(req: NextRequest) {
  try {
    const { question, history } = await req.json();

    if (!question?.trim()) {
      return NextResponse.json({ error: "Question is required" }, { status: 400 });
    }

    const messages = [
      ...(history || []),
      { role: "user" as const, content: question },
    ];

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages,
    });

    const answer = response.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { type: "text"; text: string }).text)
      .join("");

    return NextResponse.json({ answer });
  } catch (err) {
    console.error("AI Q&A error:", err);
    return NextResponse.json({ error: "AI is unavailable right now." }, { status: 500 });
  }
}
