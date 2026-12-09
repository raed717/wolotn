import { z } from "zod";

/**
 * Used by the contact form in the browser. public/api/contact.php repeats the
 * same rules on the server: change both together.
 * Error messages are keys of `dict.contact.errors`, translated at display time.
 */
export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, "firstName").max(80, "firstName"),
  lastName: z.string().trim().min(1, "lastName").max(80, "lastName"),
  email: z.string().trim().email("email").max(160, "email"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ().-]{8,20}$/, "phone"),
  subject: z.string().trim().min(2, "subject").max(160, "subject"),
  message: z.string().trim().min(20, "message").max(5000, "message"),
  /** Honeypot: real visitors never see or fill this field. */
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactErrorKey = "firstName" | "lastName" | "email" | "phone" | "subject" | "message" | "cvType" | "cvSize";

export function checkCv(file: File | null | undefined): ContactErrorKey | null {
  if (!file || file.size === 0) return null;
  if (!CV_TYPES.includes(file.type)) return "cvType";
  if (file.size > CV_MAX_BYTES) return "cvSize";
  return null;
}
