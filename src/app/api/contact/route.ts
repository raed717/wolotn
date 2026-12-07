import nodemailer from "nodemailer";
import { company } from "@/data/company";
import { checkCv, contactSchema } from "@/lib/contact-schema";

/**
 * Receives the contact form (multipart, optional CV) and forwards it by email.
 * Configure in .env.local: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD,
 * and optionally CONTACT_TO (defaults to the company address).
 */
export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "server" }, { status: 400 });
  }

  const fields = Object.fromEntries(
    ["firstName", "lastName", "email", "phone", "subject", "message", "company"].map((k) => [k, String(form.get(k) ?? "")]),
  );
  const parsed = contactSchema.safeParse(fields);
  const cv = form.get("cv");
  const cvFile = cv instanceof File && cv.size > 0 ? cv : null;
  const cvError = checkCv(cvFile);
  if (!parsed.success || cvError) {
    const fieldErrors = parsed.success ? {} : Object.fromEntries(parsed.error.issues.map((i) => [i.path[0], i.message]));
    return Response.json({ error: "validation", fields: { ...fieldErrors, ...(cvError ? { cv: cvError } : {}) } }, { status: 422 });
  }

  const data = parsed.data;
  // Honeypot filled: answer as if it worked, send nothing.
  if (data.company) return Response.json({ ok: true });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    console.warn("[contact] SMTP is not configured; message not sent.");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });

  const text = [
    `Nom / Name: ${data.firstName} ${data.lastName}`,
    `E-mail: ${data.email}`,
    `Téléphone / Phone: ${data.phone}`,
    `Sujet / Subject: ${data.subject}`,
    "",
    data.message,
  ].join("\n");

  try {
    await transporter.sendMail({
      from: `"WOLO site web" <${SMTP_USER}>`,
      to: CONTACT_TO || company.email,
      replyTo: { name: `${data.firstName} ${data.lastName}`, address: data.email },
      subject: `[wolo.tn] ${data.subject}`,
      text,
      attachments: cvFile
        ? [{ filename: cvFile.name, content: Buffer.from(await cvFile.arrayBuffer()), contentType: cvFile.type }]
        : undefined,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[contact] sendMail failed", error);
    return Response.json({ error: "server" }, { status: 502 });
  }
}
