import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  const base = process.env.OLLAMA_BASE_URL;
  const model = process.env.OLLAMA_MODEL || "gemma4:e2b";
  if (!base) return NextResponse.json({ error: "AI backend is not connected yet. Configure OLLAMA_BASE_URL on Vercel to your secured Ollama API endpoint." }, { status: 503 });
  try {
    const body = await req.json();
    const response = await fetch(new URL("/api/chat", base), {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, messages: body.messages, stream: false }),
      signal: AbortSignal.timeout(120000)
    });
    if (!response.ok) return NextResponse.json({ error: "Ollama returned " + response.status }, { status: 502 });
    const data = await response.json();
    return NextResponse.json({ message: data.message?.content || "No response from model." });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not reach AI backend" }, { status: 502 });
  }
}