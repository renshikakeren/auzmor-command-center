import { NextResponse } from "next/server";
import {
  AI_EXECUTIVE,
  AI_STANDUP_TODAY,
  AI_OPERATIONS,
  AI_RISKS,
  AI_PROJECT,
} from "@/lib/data/ai-summaries";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const scope = url.searchParams.get("scope") ?? "executive";
  const scope_id = url.searchParams.get("scope_id");

  // simulate AI latency
  await new Promise((r) => setTimeout(r, 600 + Math.random() * 600));

  switch (scope) {
    case "executive":
      return NextResponse.json(AI_EXECUTIVE);
    case "standup":
      return NextResponse.json(AI_STANDUP_TODAY);
    case "operations":
      return NextResponse.json(AI_OPERATIONS);
    case "risk":
      return NextResponse.json(AI_RISKS);
    case "project":
      if (scope_id && AI_PROJECT[scope_id]) {
        return NextResponse.json(AI_PROJECT[scope_id]);
      }
      return NextResponse.json({ error: "not found" }, { status: 404 });
    default:
      return NextResponse.json({ error: "unknown scope" }, { status: 400 });
  }
}
