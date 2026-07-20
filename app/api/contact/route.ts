import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, name, email, businessName, message, website, elapsedMs } =
      body as {
        type: "general" | "wholesale";
        name: string;
        email: string;
        businessName?: string;
        message: string;
        website?: string;
        elapsedMs?: number;
      };

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Spam guards: a filled honeypot, or a submission faster than any human
    // could type (or missing the timing field entirely), gets a fake success
    // so bots don't learn they were filtered.
    if (website || typeof elapsedMs !== "number" || elapsedMs < 3000) {
      return NextResponse.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !to) {
      throw new Error(
        "Email env vars are not set. Add RESEND_API_KEY and CONTACT_TO_EMAIL."
      );
    }

    const isWholesale = type === "wholesale";
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      ...(isWholesale ? [`Business: ${businessName ?? "(not given)"}`] : []),
      "",
      message,
    ];

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Until a domain is verified in Resend, only the onboarding sender works.
        // `||` (not `??`) so an empty env var also falls back to the default.
        from:
          process.env.CONTACT_FROM_EMAIL ||
          "King Mauri Honey <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: isWholesale
          ? `Wholesale inquiry from ${businessName ?? name}`
          : `Contact form message from ${name}`,
        text: lines.join("\n"),
      }),
    });

    if (!res.ok) {
      throw new Error(`Resend error ${res.status}: ${await res.text()}`);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
