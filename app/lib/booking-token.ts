import { createHmac } from "crypto";

export interface BookingPayload {
  name: string;
  email: string;
  date: string;
  time: string;
  role: "customer" | "owner";
}

function secret() {
  return process.env.BOOKING_SECRET ?? "dev-secret-change-me";
}

function sign(data: string): string {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

export function createToken(payload: BookingPayload): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${data}.${sign(data)}`;
}

export function verifyToken(token: string): BookingPayload | null {
  const dot = token.lastIndexOf(".");
  if (dot < 1) return null;
  const data = token.slice(0, dot);
  const sig  = token.slice(dot + 1);
  if (sig !== sign(data)) return null;
  try {
    return JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as BookingPayload;
  } catch {
    return null;
  }
}

/** Returns true when the appointment is less than 24 h away (uses Vienna CEST UTC+2). */
export function isWithin24h(date: string, time: string): boolean {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi]    = time.split(":").map(Number);
  const appointmentUtcMs = Date.UTC(y, mo - 1, d, h - 2, mi, 0);
  return appointmentUtcMs - Date.now() < 24 * 60 * 60 * 1000;
}
