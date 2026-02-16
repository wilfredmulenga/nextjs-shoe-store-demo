import { Cart } from "@/types";
import { v4 as uuidv4 } from "uuid";

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "";
  const match = document.cookie.match(/(?:^|; )session_id=([^;]*)/);
  let sessionId = match ? match[1] : "";
  if (!sessionId) {
    sessionId = uuidv4();
    document.cookie = `session_id=${sessionId}; path=/;`;
  }
  return sessionId;
}

export async function fetchCart() {
  const res = await fetch("/api/cart", { credentials: "include" });
  if (!res.ok) return [];
  const data = await res.json();
  return data.cart || [];
}

export async function saveCart(cart: Cart) {
  await fetch("/api/cart/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ cart }),
  });
}
