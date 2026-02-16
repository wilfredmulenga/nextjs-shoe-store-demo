import { db } from "@/db";
import { Cart } from "@/types";
import { sessions } from "@/types/sessions";
import { eq } from "drizzle-orm";

export async function getCart(sessionId: string) {
  const result = await db
    .select()
    .from(sessions)
    .where(eq(sessions.session_id, sessionId));
  if (result.length > 0 && result[0].cart) {
    return JSON.parse(result[0].cart);
  }
  return [];
}

export async function setCart(sessionId: string, cart: Cart) {
  const now = Date.now();
  await db
    .insert(sessions)
    .values({
      session_id: sessionId,
      cart: JSON.stringify(cart),
      created_at: now,
      updated_at: now,
    })
    .onConflictDoUpdate({
      target: sessions.session_id,
      set: {
        cart: JSON.stringify(cart),
        updated_at: now,
      },
    });
}
