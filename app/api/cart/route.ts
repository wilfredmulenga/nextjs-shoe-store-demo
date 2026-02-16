import { NextRequest, NextResponse } from "next/server";
import { getCart } from "../../../utils/cartPersistence";

export async function GET(req: NextRequest) {
  const sessionId = req.cookies.get("session_id")?.value;
  if (!sessionId) {
    return NextResponse.json({ cart: [] });
  }
  const cart = await getCart(sessionId);
  return NextResponse.json({ cart });
}
