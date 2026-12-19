import { receiveInquiry } from "@/lib/inbox";
import { checkContactLimit } from "@/lib/rate-limit";

const invalid = () => Response.json({ error: "invalid" }, { status: 400 });

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return invalid();
  if (Number(request.headers.get("content-length")) > 24000) return invalid();

  let data;
  try {
    const raw = await request.text();
    if (raw.length > 24000) return invalid();
    data = JSON.parse(raw);
  } catch {
    return invalid();
  }
  if (!data || typeof data !== "object" || Array.isArray(data) || data.website)
    return invalid();

  const { kind, language } = data;
  const read = (key: string) =>
    typeof data[key] === "string" ? data[key].trim() : "";
  const name = read("name");
  const email = read("email");
  const business = read("business");
  const area = read("area");
  const profile = read("profile");
  const message = read("message");
  if (
    (kind !== "listing" && kind !== "content" && kind !== "news") ||
    (language !== "es" && language !== "en") ||
    !name ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !business ||
    business.length > 140 ||
    !area ||
    area.length > 120 ||
    profile.length > 350 ||
    message.length < 10 ||
    message.length > 3000
  )
    return invalid();
  if (!checkContactLimit(request))
    return Response.json({ error: "limit" }, { status: 429 });
  try {
    await receiveInquiry({
      kind,
      language,
      name,
      email,
      business,
      area,
      profile,
      message,
    });
    return Response.json({ success: true }, { status: 201 });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
