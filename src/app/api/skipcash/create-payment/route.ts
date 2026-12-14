import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const SKIPCASH_URL = process.env.SKIPCASH_URL || "https://api.skipcash.app";

const SIGNATURE_FIELDS = [
  "Uid",
  "KeyId",
  "Amount",
  "FirstName",
  "LastName",
  "Phone",
  "Email",
  "Street",
  "City",
  "State",
  "Country",
  "PostalCode",
  "TransactionId",
  "Custom1",
] as const;

export async function POST(req: NextRequest) {
  try {
    const keyId = process.env.SKIPCASH_KEY_ID;
    const keySecret = process.env.SKIPCASH_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "SkipCash credentials are not configured on the server." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { fullName, email, phone, hotelPickup, amountQar } = body as {
      fullName?: string;
      email?: string;
      phone?: string;
      hotelPickup?: string;
      amountQar?: number;
    };

    const numericAmount = Number(amountQar);
    if (!fullName || !email || !phone || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      return NextResponse.json(
        { error: "Missing required traveler or payment amount details." },
        { status: 400 }
      );
    }

    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || "Guest";
    const lastName = nameParts.slice(1).join(" ") || "Traveler";
    const transactionId = `GOTT-${Date.now()}`;
    const uid = crypto.randomUUID();

    const paymentData: Record<string, string> = {
      Uid: uid,
      KeyId: keyId,
      Amount: numericAmount.toFixed(2),
      FirstName: firstName,
      LastName: lastName,
      Phone: phone.replace(/[\s()-]/g, "").trim(),
      Email: email.trim(),
      Street: (hotelPickup || "Doha").trim().slice(0, 100),
      City: "Doha",
      State: "QA",
      Country: "QA",
      PostalCode: "00000",
      TransactionId: transactionId,
      Custom1: "GottQatar Booking",
    };

    const queryParts: string[] = [];
    for (const field of SIGNATURE_FIELDS) {
      const value = paymentData[field];
      if (value !== undefined && value !== null && value !== "") {
        queryParts.push(`${field}=${value}`);
      }
    }

    const signatureString = queryParts.join(",");
    const authorization = crypto
      .createHmac("sha256", keySecret)
      .update(signatureString)
      .digest("base64");

    const response = await fetch(`${SKIPCASH_URL}/api/v1/payments`, {
      method: "POST",
      headers: {
        Authorization: authorization,
        "Content-Type": "application/json;charset=UTF-8",
      },
      body: JSON.stringify(paymentData),
    });

    const data = await response.json();

    if (!response.ok || !data?.resultObj?.payUrl) {
      return NextResponse.json(
        {
          error: data?.errorMessage || data?.message || "Failed to initialize SkipCash payment.",
          details: data,
        },
        { status: response.status >= 400 ? response.status : 502 }
      );
    }

    return NextResponse.json({
      payUrl: data.resultObj.payUrl,
      paymentId: data.resultObj.id,
      transactionId,
    });
  } catch (error) {
    console.error("SkipCash create-payment error:", error);
    return NextResponse.json(
      { error: "Unable to process payment request right now." },
      { status: 500 }
    );
  }
}
