import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";
import { POST as contact } from "./route";
import { POST as business } from "../business/route";
import { POST as opening } from "../submit-opening/route";
import { sendOpening } from "../../(en)/submit/send-opening";
import { MAX_BODY_BYTES } from "../submit-opening/fields";

const sender = "La Condesa <forms@example.invalid>";
const recipient = "inbox@example.invalid";
const visitor = {
  name: "Test Visitor",
  email: "visitor+qa@example.invalid",
  message: "A test message for the editorial team.",
};
const note = { ...visitor, subject: "Other", newsletter: true };
const listing = {
  ...visitor,
  business: "Sample Bakery",
  profile: "@sample",
  area: "La Condesa",
  kind: "listing",
  language: "es",
};
const news = {
  businessName: listing.business,
  placeType: "Shop",
  address: "Example street 1",
  neighborhood: listing.area,
  description: visitor.message,
  openingSoon: true,
  contactName: visitor.name,
  email: visitor.email,
  consent: true,
};

let ip = 0;
function request(data: object, address = ++ip) {
  const multipart = data instanceof FormData;
  return new Request("http://localhost/", {
    method: "POST",
    headers: {
      "x-real-ip": `192.0.2.${address}`,
      ...(!multipart && { "Content-Type": "application/json" }),
    },
    body: multipart ? data : JSON.stringify(data),
  });
}

type Payload = {
  to: string[];
  from: string;
  reply_to: string;
  text: string;
  subject: string;
  attachments?: { filename: string; content: string }[];
};
const outgoing: Payload[] = [];
const uploads: RequestInit[] = [];
let respond: () => Response;

beforeEach(() => {
  Object.assign(process.env, {
    RESEND_API_KEY: "offline",
    CONTACT_EMAIL: recipient,
    FROM_EMAIL: sender,
  });
  outgoing.length = 0;
  uploads.length = 0;
  respond = () => Response.json({ id: "test-message" });
  // All outbound traffic is captured here, including calls from the Resend SDK.
  mock.method(globalThis, "fetch", async (url: unknown, init: RequestInit) => {
    if (url === "/api/submit-opening") {
      uploads.push(init);
      const req = new Request("http://localhost/api/submit-opening", init);
      req.headers.set("x-real-ip", `192.0.2.${++ip}`);
      return opening(req);
    }
    outgoing.push(JSON.parse(String(init.body)));
    return respond();
  });
});

afterEach(() => mock.restoreAll());

test("contact and bilingual requests are routed only to the configured inbox", async () => {
  const response = await contact(
    request({ ...note, to: "other@example.invalid" }),
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.match(outgoing[0].text, /Interested in newsletter: Yes/);
  for (const kind of ["listing", "content", "news"]) {
    const reply = await business(request({ ...listing, kind }));
    assert.equal(reply.status, 201);
    assert.deepEqual(await reply.json(), { success: true });
    assert.match(outgoing.at(-1)!.text, /Language: es/);
  }
  assert.equal(outgoing.length, 4);
  assert.equal(new Set(outgoing.map((m) => m.subject)).size, 4);
  for (const mail of outgoing) {
    assert.equal(mail.from, sender);
    assert.deepEqual(mail.to, [recipient]);
    assert.equal(mail.reply_to, visitor.email);
    assert(!mail.subject.includes(visitor.name));
    assert(mail.text.includes(visitor.message));
  }
});

test("honeypots, invalid details and extra addresses never reach Resend", async () => {
  const injected = "Bad\r\nBcc: other@example.invalid";
  const invalid = [
    contact(request({ ...note, name: injected })),
    contact(request({ ...note, website: "spam" })),
    contact(request({ ...note, subject: "Custom" })),
    business(request({ ...listing, website: "spam" })),
    business(request({ ...listing, business: injected })),
    business(request({ ...listing, email: "x,y@example.invalid" })),
    business(request({ ...listing, message: "short" })),
    opening(request({ ...news, consent: false })),
    opening(request({ ...news, businessName: injected })),
    opening(request({ ...news, email: injected })),
  ];
  for (const reply of await Promise.all(invalid))
    assert.equal(reply.status, 400);
  assert.equal(outgoing.length, 0);
});

test("missing server configuration cannot report success or send mail", async () => {
  for (const field of ["RESEND_API_KEY", "FROM_EMAIL", "CONTACT_EMAIL"]) {
    const value = process.env[field];
    delete process.env[field];
    assert.equal((await business(request(listing))).status, 503);
    assert.equal((await contact(request(note))).status, 503);
    assert.equal((await opening(request(news))).status, 503);
    process.env[field] = value;
  }
  assert.equal(outgoing.length, 0);
});

test("provider errors stay private, unconfirmed requests can be retried", async () => {
  const same = ++ip;
  const failures = [
    () =>
      Response.json({ message: "sensitive provider error" }, { status: 403 }),
    () => Response.json({}),
    () => {
      throw new Error("sensitive network error");
    },
  ];
  for (const failure of failures) {
    respond = failure;
    for (const response of [
      await opening(request(news, same)),
      await contact(request(note, same)),
      await business(request(listing, same)),
    ]) {
      assert.equal(response.status, 503);
      assert.doesNotMatch(await response.text(), /sensitive|@example|success/);
    }
  }
  respond = () => Response.json({ id: "accepted" });
  assert.equal((await opening(request(news, same))).status, 200);
  assert.equal((await opening(request(news, same))).status, 429);
  assert.equal((await contact(request(note, same))).status, 200);
  assert.equal((await business(request(listing, same))).status, 201);
  assert.equal((await contact(request(note, same))).status, 200);
  assert.equal((await business(request(listing, same))).status, 429);
  assert.equal(outgoing.length, 13);
});

test("only image content is attached, with safe names and unchanged bytes", async () => {
  const png =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
  const data = new FormData();
  for (const [field, value] of Object.entries(news))
    data.set(field, String(value));
  data.set("photo0", new Blob(["invalid"], { type: "image/png" }), "test.png");
  assert.equal((await opening(request(data))).status, 400);
  data.set(
    "photo0",
    new Blob([Buffer.from(png, "base64")], { type: "image/png" }),
    "unsafe-name.exe",
  );
  const response = await opening(request(data));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(outgoing.length, 1);
  assert.deepEqual(outgoing[0].attachments, [
    { filename: "photo-1.png", content: png },
  ]);
});

function openingFields() {
  const form = new FormData();
  for (const [field, value] of Object.entries(news))
    form.set(field, String(value));
  return form;
}

test("client rejects incomplete or oversized uploads without sending any part", async () => {
  const image = (size: number) =>
    new File([new Uint8Array(size)], "test.jpg", { type: "image/jpeg" });
  const missing = openingFields();
  missing.delete("consent");
  assert.equal(await sendOpening(missing, []), "invalid");
  assert.equal(
    await sendOpening(openingFields(), [
      image(1),
      image(1),
      image(1),
      image(1),
    ]),
    "count",
  );
  assert.equal(await sendOpening(openingFields(), [image(0)]), "format");
  assert.equal(
    await sendOpening(openingFields(), [image(2_100_000), image(2_100_000)]),
    "size",
  );
  // Files alone fit. With form fields and the multipart envelope they exceed the cap.
  const form = openingFields();
  assert.equal(await sendOpening(form, [image(MAX_BODY_BYTES - 10)]), "size");
  assert.equal(form.get("description"), visitor.message);
  assert.equal(uploads.length, 0);
  const req = request(form);
  assert.equal(req.headers.has("content-length"), false);
  assert.equal((await opening(req)).status, 413);
  assert.equal(outgoing.length, 0);
});

test("client sends one same-origin request with every selected photo and the canonical fields", async () => {
  const png =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
  const files = [0, 1, 2].map(
    (i) =>
      new File([Buffer.from(png, "base64")], `private-${i}.png`, {
        type: "image/png",
      }),
  );
  const form = openingFields();
  form.set("placeType", "Coffee Shop");
  form.set("neighborhood", "Hipódromo Condesa");
  form.set("openingSoon", "false");
  form.set("openingDate", "2027-03-01");
  assert.equal(await sendOpening(form, files), "sent");
  assert.equal(uploads.length, 1);
  assert.equal(uploads[0].mode, "same-origin");
  assert.equal(uploads[0].redirect, "error");
  assert(
    uploads[0].body instanceof Blob && uploads[0].body.size < MAX_BODY_BYTES,
  );
  assert.equal(outgoing.length, 1);
  const mail = outgoing[0];
  assert.match(mail.text, /Coffee Shop/);
  assert.match(mail.text, /Hipódromo Condesa/);
  assert.match(mail.text, /2027-03-01/);
  assert.deepEqual(
    mail.attachments,
    files.map((_, i) => ({ filename: `photo-${i + 1}.png`, content: png })),
  );
});
