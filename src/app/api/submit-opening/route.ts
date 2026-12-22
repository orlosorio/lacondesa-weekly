import sharp from "sharp";
import { isMailbox, sendEmail, singleLine } from "@/lib/email";

import {
  MAX_BODY_BYTES,
  MAX_FILES,
  NEIGHBORHOODS,
  PLACE_TYPES,
  checkPhotos,
} from "./fields";

const MAX_TEXT_SIZE = 24_000;

const tooLarge = () =>
  Response.json(
    { error: "The form and photos together must be 4 MB or less." },
    { status: 413 },
  );

const invalid = (
  error = "Please check your contact details and opening information.",
) => Response.json({ error }, { status: 400 });

async function photo(file: File, index: number) {
  const png = file.type === "image/png";
  const content = Buffer.from(await file.arrayBuffer());
  const { format } = await sharp(content).metadata();
  if (format !== (png ? "png" : "jpeg")) return null;
  // Use a fixed filename so user-controlled file names never reach mail headers.
  return {
    filename: `photo-${index}.${png ? "png" : "jpg"}`,
    content: content.toString("base64"),
  };
}

export async function POST(request: Request) {
  const type = request.headers.get("content-type")?.split(";")[0];
  const multipart = type === "multipart/form-data";
  const maxSize = multipart ? MAX_BODY_BYTES : MAX_TEXT_SIZE;
  if (Number(request.headers.get("content-length")) > maxSize)
    return tooLarge();
  if (!request.body) return invalid();

  let body: Record<string, unknown> = Object.create(null);
  const files: File[] = [];
  try {
    // Count the actual wire body, including multipart headers, even without Content-Length.
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let received = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      received += value.byteLength;
      if (received > maxSize) {
        await reader.cancel();
        return tooLarge();
      }
      chunks.push(value);
    }
    const payload = Buffer.concat(chunks);
    if (multipart) {
      const form = await new Response(payload, {
        headers: request.headers,
      }).formData();
      let textSize = 0;
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") {
          textSize += key.length + value.length;
          if (textSize > MAX_TEXT_SIZE || Object.hasOwn(body, key))
            return invalid();
          body[key] = value;
        } else {
          if (!/^photo[0-2]$/.test(key) || files.length >= MAX_FILES)
            return invalid("Please include at most three photos.");
          files.push(value);
        }
      }
    } else if (type === "application/json") {
      body = JSON.parse(payload.toString("utf8"));
    } else return invalid();
  } catch {
    return invalid();
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return invalid();

  const read = (key: string) =>
    typeof body[key] === "string" ? body[key].trim() : "";
  const business = read("businessName");
  const placeType = read("placeType");
  const address = read("address");
  const area = read("neighborhood");
  const openingSoon = body.openingSoon === true || body.openingSoon === "true";
  const date = read("openingDate");
  const description = read("description");
  const name = read("contactName");
  const email = read("email");
  const phone = read("phone");
  const instagram = read("instagram");
  const website = read("website");
  const extra = read("extra");
  if (
    business.length < 2 ||
    business.length > 140 ||
    !PLACE_TYPES.includes(placeType) ||
    address.length < 5 ||
    address.length > 350 ||
    !NEIGHBORHOODS.includes(area) ||
    (!openingSoon && !/^\d{4}-\d{2}-\d{2}$/.test(date)) ||
    description.length < 20 ||
    description.length > 300 ||
    name.length < 2 ||
    name.length > 100 ||
    !isMailbox(email) ||
    phone.length > 50 ||
    instagram.length > 120 ||
    website.length > 500 ||
    ![business, address, name, phone, instagram, website].every(singleLine) ||
    extra.length > 500 ||
    (body.consent !== true && body.consent !== "true")
  )
    return invalid();

  if (checkPhotos(files))
    return invalid("Please include up to three valid JPG or PNG photos.");
  const attachments = [];
  try {
    for (const file of files) {
      const image = await photo(file, attachments.length + 1);
      if (!image) return invalid("Please choose a valid JPG or PNG photo.");
      attachments.push(image);
    }
  } catch {
    return invalid(
      "We couldn’t read one of the photos. Please choose another.",
    );
  }

  const result = await sendEmail(request, "opening", {
    subject: "La Condesa — New opening",
    replyTo: email,
    text: [
      `Business: ${business}`,
      `Type: ${placeType}`,
      `Address: ${address}`,
      `Neighborhood: ${area}`,
      `Opening: ${openingSoon ? "Coming soon" : date}`,
      `Contact: ${name}`,
      `Email: ${email}`,
      phone && `Phone / WhatsApp: ${phone}`,
      instagram && `Instagram: ${instagram}`,
      website && `Website: ${website}`,
      "Directory publication consent: Yes",
      `Description: ${description}`,
      extra && `Additional information: ${extra}`,
    ]
      .filter(Boolean)
      .join("\n"),
    attachments: attachments.length ? attachments : undefined,
  });
  if (result === "limit")
    return Response.json(
      { error: "Please wait ten minutes between openings." },
      { status: 429 },
    );
  if (result !== "sent")
    return Response.json(
      {
        error:
          "We couldn’t confirm delivery. Your submission is still here. Please try again.",
      },
      { status: 503 },
    );

  return Response.json({ success: true });
}
