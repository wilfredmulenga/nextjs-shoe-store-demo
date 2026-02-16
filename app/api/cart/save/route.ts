import { NextRequest, NextResponse } from "next/server";
import { setCart } from "@/utils/cartPersistence";

export async function POST(req: NextRequest) {
  const sessionId = req.cookies.get("session_id")?.value;
  if (!sessionId) {
    return NextResponse.json({ error: "No session_id" }, { status: 400 });
  }
  const { cart } = await req.json();
  await setCart(sessionId, cart);
  return NextResponse.json({ success: true });
}
