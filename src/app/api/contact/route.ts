import { NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/validators";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = leadFormSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form submission", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    const lead = parsed.data;

    console.info("[Agentic Lead]", {
      name: lead.name,
      email: lead.email,
      company: lead.company,
      phone: lead.phone,
      volume: lead.volume,
    });

    await new Promise((resolve) => setTimeout(resolve, 350));

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[Agentic Lead] submission failed", error);
    return NextResponse.json(
      {
        error:
          "We could not process your request right now. Please retry or email partners@agentic.ai.",
      },
      { status: 500 },
    );
  }
}
