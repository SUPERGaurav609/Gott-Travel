import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const webhookKey = process.env.SKIPCASH_WEBHOOK_KEY;
    const rawBody = await req.text();
    const authHeader = req.headers.get("authorization") || "";

    if (webhookKey && authHeader) {
      const expectedHex = crypto
        .createHmac("sha256", webhookKey)
        .update(rawBody)
        .digest("hex");
      const expectedBase64 = crypto
        .createHmac("sha256", webhookKey)
        .update(rawBody)
        .digest("base64");

      if (authHeader !== expectedHex && authHeader !== expectedBase64) {
        return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
      }
    }

    const payload = rawBody ? JSON.parse(rawBody) : {};
    console.log("SkipCash webhook received:", {
      paymentId: payload?.PaymentId,
      transactionId: payload?.TransactionId,
      statusId: payload?.StatusId,
      amount: payload?.Amount,
    });

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("SkipCash webhook error:", error);
    return NextResponse.json({ error: "Webhook processing error" }, { status: 400 });
  }
}
