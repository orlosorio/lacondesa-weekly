import { receiveInquiry } from "@/lib/inbox";
import { isMailbox, singleLine } from "@/lib/email";

const SUBJECT_OPTIONS = [
  "Feedback or comment",
  "Editorial proposal",
  "Partnership or sponsorship",
  "Correction or error",
  "Other",
];

const invalid = () =>
  Response.json(
    { error: "Please check your contact details and message." },
    { status: 400 },
  );

export async function POST(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0] !== "application/json" ||
    Number(request.headers.get("content-length")) > 16000
  )
    return invalid();

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 16000) return invalid();
    body = JSON.parse(raw);
  } catch {
    return invalid();
  }
  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body) ||
    (body.website !== undefined && body.website !== "")
  )
    return invalid();

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const subject = body.subject;
  if (
    name.length < 2 ||
    name.length > 100 ||
    !singleLine(name) ||
    !isMailbox(email) ||
    typeof subject !== "string" ||
    !SUBJECT_OPTIONS.includes(subject) ||
    message.length < 20 ||
    message.length > 1000
  )
    return invalid();

  const result = await receiveInquiry(request, {
    kind: "contact",
    language: "en",
    subject,
    name,
    email,
    message,
    newsletter: body.newsletter === true,
  });
  if (result === "limit")
    return Response.json(
      { error: "You’ve sent several messages. Please try again later." },
      { status: 429 },
    );
  if (result !== "sent")
    return Response.json(
      {
        error:
          "We couldn’t confirm delivery. Your message is still here. Please try again.",
      },
      { status: 503 },
    );

  return Response.json({ success: true });
}
