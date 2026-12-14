import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/adminAuth";
import { addContact, listContacts } from "@/lib/contactStore";

export async function GET(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const contacts = await listContacts();
  const stats = {
    total: contacts.length,
    newCount: contacts.filter((c) => c.status === "new").length,
    contactedCount: contacts.filter((c) => c.status === "contacted").length,
    resolvedCount: contacts.filter((c) => c.status === "resolved").length,
  };

  return NextResponse.json({ success: true, data: contacts, stats });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      reason?: string;
      firstName?: string;
      lastName?: string;
      email?: string;
      phone?: string;
      message?: string;
    };

    if (!body.firstName?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "First name, email, and message are required." },
        { status: 400 }
      );
    }

    const created = await addContact({
      reason: body.reason,
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      message: body.message,
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/contacts error:", error);
    return NextResponse.json(
      { error: "Failed to submit contact request." },
      { status: 500 }
    );
  }
}
