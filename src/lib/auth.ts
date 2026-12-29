import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
export const lifetime = 60 * 60 * 12;
export const cookie = "letter_session";
function sign(value: string) {
  const key = process.env.SESSION_SECRET;
  if (!key || key.length < 32 || !process.env.SITE_PASSWORD)
    throw Error("Configure server environment");
  return createHmac("sha256", key)
    .update(JSON.stringify([process.env.SITE_PASSWORD, value]))
    .digest();
}
export function matches(input: string) {
  return timingSafeEqual(
    sign("attempt/" + input),
    sign("attempt/" + process.env.SITE_PASSWORD),
  );
}
export function issue() {
  const expires = String(Date.now() + lifetime * 1000);
  return expires + "." + sign(expires).toString("hex");
}
export async function authorized() {
  const token = (await cookies()).get(cookie)?.value || "";
  if (!/^\d{13}\.[a-f0-9]{64}$/.test(token)) return false;
  const [expires, sig] = token.split(".");
  return (
    Number(expires) > Date.now() &&
    timingSafeEqual(sign(expires), Buffer.from(sig, "hex"))
  );
}
