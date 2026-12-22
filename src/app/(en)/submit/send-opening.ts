import { checkPhotos, MAX_BODY_BYTES } from "@/app/api/submit-opening/fields";

export async function sendOpening(form: FormData, photos: File[]) {
  if (form.get("consent") !== "true") return "invalid";
  const issue = checkPhotos(photos);
  if (issue) return issue;
  photos.forEach((file, index) => {
    const extension = file.type === "image/png" ? "png" : "jpg";
    form.set(`photo${index}`, file, `photo-${index + 1}.${extension}`);
  });

  try {
    // Serialize once. The limit includes text, filenames and multipart boundaries.
    const encoded = new Response(form);
    const body = await encoded.blob();
    if (body.size > MAX_BODY_BYTES) return "size";
    const response = await fetch("/api/submit-opening", {
      method: "POST",
      mode: "same-origin",
      redirect: "error",
      headers: encoded.headers,
      body,
    });
    if (response.status === 413) return "size";
    if (response.status === 429) return "limit";
    if (response.status === 400) return "invalid";
    if (response.ok && (await response.json())?.success === true) return "sent";
  } catch {
    // Preserve the original fields and attachments for another attempt.
  }
  return "unavailable";
}
