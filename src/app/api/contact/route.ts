import { Resend } from "resend";
import { ContactEmail } from "@/emails/ContactEmail";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const attempts = new Map<string, number[]>();

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return Response.json(
        {
          error:
            "You've reached the maximum of 5 messages per 10 minutes. Please wait a few minutes or reach out directly at s.akash.be@gmail.com.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = clean(body.name, 80);
    const email = clean(body.email, 160).toLowerCase();
    const message = clean(body.message, 4000);
    const website = clean(body.website, 200);

    // Honeypot fields are invisible to people but commonly filled by basic bots.
    if (website) return Response.json({ ok: true });
    if (name.length < 2) {
      return Response.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }
    if (!isEmail(email)) {
      return Response.json(
        { error: "Please enter a valid email address (e.g., name@company.com)." },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return Response.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !to) {
      console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
      return Response.json({ error: "Email delivery is not configured yet." }, { status: 503 });
    }

    const resend = new Resend(apiKey);
    const defaultFrom = "Akash Portfolio <onboarding@resend.dev>";
    const rawFrom = (process.env.CONTACT_FROM_EMAIL ?? "").trim().replace(/^["']|["']$/g, "");
    const isValidFrom =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawFrom) ||
      /^[^<>]+<[^\s@]+@[^\s@]+\.[^\s@]+>$/.test(rawFrom);
    const from = isValidFrom ? rawFrom : defaultFrom;
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      react: ContactEmail({ name, email, message, submittedAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }) }),
      text: `New portfolio inquiry\n\nName: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      console.error("Resend delivery failed", error);
      const errObj = error as { statusCode?: number; name?: string; message?: string };
      const msgLower = (errObj.message ?? "").toLowerCase();
      const isQuotaOrLimit =
        errObj.statusCode === 429 ||
        errObj.name === "daily_quota_exceeded" ||
        errObj.name === "monthly_quota_exceeded" ||
        errObj.name === "rate_limit_exceeded" ||
        msgLower.includes("quota") ||
        msgLower.includes("limit");

      return Response.json(
        {
          error: isQuotaOrLimit
            ? "The email sending limit has been reached for now. Please contact Akash directly at s.akash.be@gmail.com or +91 7339442964."
            : "Unable to deliver your message right now. Please try again or email s.akash.be@gmail.com directly.",
        },
        { status: isQuotaOrLimit ? 429 : 502 }
      );
    }
    return Response.json({ ok: true, emailId: data?.id });
  } catch (error) {
    console.error("Contact route failed", error);
    const detail = error instanceof Error ? error.message : "Unknown server error";
    return Response.json(
      {
        error:
          process.env.NODE_ENV === "development"
            ? `Unable to process the message: ${detail}`
            : "Unable to process the message.",
      },
      { status: 500 }
    );
  }
}
