import "server-only";
import { Resend } from "resend";
import { reserveContact, reserveOpening } from "./rate-limit";

export function singleLine(value: string) {
  return !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(value);
}

// Require one plain mailbox for the destination and the visitor's Reply-To.
export function isMailbox(value: string) {
  if (!singleLine(value) || value.length > 254 || value.includes(".."))
    return false;
  const [local, domain, ...extra] = value.split("@");
  return (
    extra.length === 0 &&
    !!domain &&
    local.length <= 64 &&
    !local.startsWith(".") &&
    !local.endsWith(".") &&
    /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local) &&
    domain.includes(".") &&
    domain
      .split(".")
      .every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
  );
}

function config() {
  const key = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_EMAIL?.trim();
  const from = process.env.FROM_EMAIL?.trim();
  if (!key || !to || !from || !isMailbox(to) || !singleLine(from)) return null;
  const address = from.match(/^[^<>,;@]+<([^<>]+)>$/)?.[1] ?? from;
  return isMailbox(address) ? { key, from, to } : null;
}

export function isEmailConfigured() {
  return config() !== null;
}

type Email = {
  subject: string;
  text: string;
  replyTo: string;
  attachments?: { filename: string; content: string }[];
};

export async function sendEmail(
  request: Request,
  channel: "inquiry" | "opening",
  message: Email,
): Promise<"sent" | "limit" | "unavailable"> {
  const settings = config();
  if (!settings || !singleLine(message.subject) || !isMailbox(message.replyTo))
    return "unavailable";

  const release =
    channel === "opening" ? reserveOpening(request) : reserveContact(request);
  if (!release) return "limit";
  try {
    const { data, error } = await new Resend(settings.key).emails.send({
      from: settings.from,
      to: [settings.to],
      subject: message.subject,
      text: message.text,
      replyTo: message.replyTo,
      attachments: message.attachments,
    });
    if (!error && data?.id) return "sent";
  } catch {
    // SDK errors may include credentials or submission details. Never echo them.
  }
  release();
  return "unavailable";
}
