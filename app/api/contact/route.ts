import { contactData } from "@/data/contactData";
import { validateContactFields } from "@/lib/contactValidation";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_HUMAN_SUBMIT_MS = 800;

const globalRateLimit = globalThis as typeof globalThis & {
  __contactRateLimitMap?: Map<string, number[]>;
};

function getRateLimitMap(): Map<string, number[]> {
  if (!globalRateLimit.__contactRateLimitMap) {
    globalRateLimit.__contactRateLimitMap = new Map();
  }
  return globalRateLimit.__contactRateLimitMap;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const map = getRateLimitMap();

  // Opportunistic cleanup to keep memory bounded
  if (map.size > 500) {
    for (const [key, timestamps] of map.entries()) {
      const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) {
        map.delete(key);
      } else {
        map.set(key, active);
      }
    }
  }

  const recent = (map.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    map.set(ip, recent);
    return true;
  }

  recent.push(now);
  map.set(ip, recent);
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return Response.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;

  // Honeypot anti-spam check
  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return Response.json(
      { success: false, error: "Unable to process submission." },
      { status: 400 }
    );
  }

  // Optional form timing check to deter automated instant posts
  if (typeof record.formStartedAt === "number" && Number.isFinite(record.formStartedAt)) {
    const elapsed = Date.now() - record.formStartedAt;
    if (elapsed >= 0 && elapsed < MIN_HUMAN_SUBMIT_MS) {
      return Response.json(
        {
          success: false,
          error: "Submission was sent too quickly. Please wait a moment and try again.",
        },
        { status: 429 }
      );
    }
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return Response.json(
      {
        success: false,
        error: "Too many messages sent recently. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const { valid, errors, sanitized } = validateContactFields({
    name: record.name,
    email: record.email,
    topic: record.topic,
    subject: record.subject,
    message: record.message,
  });

  if (!valid) {
    return Response.json(
      {
        success: false,
        error: "Please fix the highlighted form fields.",
        fieldErrors: errors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || contactData.email;

  if (!resendApiKey || !fromEmail) {
    return Response.json(
      {
        success: false,
        error: `Email delivery is not configured on the server yet. Please email ${contactData.email} directly.`,
      },
      { status: 503 }
    );
  }

  const submittedAt = new Date().toISOString();
  const emailSubject = `[Portfolio] ${sanitized.subject}`;

  const textBody = [
    "New portfolio contact enquiry",
    "",
    `Name: ${sanitized.name}`,
    `Email: ${sanitized.email}`,
    `Topic: ${sanitized.topic}`,
    `Subject: ${sanitized.subject}`,
    `Submitted At (UTC): ${submittedAt}`,
    "",
    "Message:",
    sanitized.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #18181b; background: #ffffff;">
      <h2 style="margin: 0 0 16px; font-size: 20px; color: #09090b;">New Portfolio Contact Enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; font-weight: 600; color: #52525b; width: 120px;">Name</td>
          <td style="padding: 8px 0; color: #18181b;">${escapeHtml(sanitized.name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600; color: #52525b;">Email</td>
          <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(sanitized.email)}" style="color: #0284c7;">${escapeHtml(sanitized.email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600; color: #52525b;">Topic</td>
          <td style="padding: 8px 0; color: #18181b;">${escapeHtml(sanitized.topic)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600; color: #52525b;">Subject</td>
          <td style="padding: 8px 0; color: #18181b;">${escapeHtml(sanitized.subject)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600; color: #52525b;">Time (UTC)</td>
          <td style="padding: 8px 0; color: #52525b;">${escapeHtml(submittedAt)}</td>
        </tr>
      </table>
      <div style="padding: 16px; border-radius: 8px; background: #f4f4f5; border: 1px solid #e4e4e7;">
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #52525b;">Message</p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #18181b;">${escapeHtml(sanitized.message)}</p>
      </div>
    </div>
  `.trim();

  let resendResponse: Response;
  try {
    resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: sanitized.email,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return Response.json(
      {
        success: false,
        error: `Unable to reach the email delivery service right now. Please try again or email ${contactData.email} directly.`,
      },
      { status: 503 }
    );
  }

  let resendData: { id?: string; message?: string } = {};
  try {
    resendData = (await resendResponse.json()) as { id?: string; message?: string };
  } catch {
    // Ignore non-JSON body on error
  }

  if (!resendResponse.ok || !resendData.id) {
    console.error("Resend API error:", resendResponse.status, resendData.message || "Unknown");
    return Response.json(
      {
        success: false,
        error: `Email delivery failed. Please try again later or email ${contactData.email} directly.`,
      },
      { status: 502 }
    );
  }

  return Response.json({
    success: true,
    message: "Your enquiry has been sent successfully.",
  });
}
