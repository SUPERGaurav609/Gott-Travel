import fs from "fs/promises";
import path from "path";

export type ContactStatus = "new" | "contacted" | "resolved";

export interface ContactSubmission {
  id: string;
  reason: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
}

const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KV_KEY = "gottqatar:contacts";

function getLocalFilePath(): string {
  if (process.env.VERCEL) {
    return "/tmp/gottqatar_contacts.json";
  }
  return path.join(process.cwd(), ".data", "contacts.json");
}

async function readFromKv(): Promise<ContactSubmission[] | null> {
  if (!KV_URL || !KV_TOKEN) return null;
  const res = await fetch(`${KV_URL}/get/${KV_KEY}`, {
    headers: { Authorization: `Bearer ${KV_TOKEN}` },
    cache: "no-store",
  });
  if (!res.ok) return [];
  const json = (await res.json()) as { result?: string | null };
  if (!json.result) return [];
  try {
    const parsed = JSON.parse(json.result);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeToKv(items: ContactSubmission[]): Promise<boolean> {
  if (!KV_URL || !KV_TOKEN) return false;
  const res = await fetch(`${KV_URL}/set/${KV_KEY}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${KV_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(JSON.stringify(items)),
  });
  return res.ok;
}

async function readAll(): Promise<ContactSubmission[]> {
  if (KV_URL && KV_TOKEN) {
    const kvData = await readFromKv();
    if (kvData !== null) return kvData;
  }

  const filePath = getLocalFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAll(items: ContactSubmission[]): Promise<void> {
  if (KV_URL && KV_TOKEN) {
    const ok = await writeToKv(items);
    if (ok) return;
  }

  const filePath = getLocalFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(items, null, 2), "utf-8");
}

export async function listContacts(): Promise<ContactSubmission[]> {
  const items = await readAll();
  return items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function addContact(input: {
  reason?: string;
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  message: string;
}): Promise<ContactSubmission> {
  const items = await readAll();
  const entry: ContactSubmission = {
    id: `CNT-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
    reason: (input.reason || "General Inquiry").trim(),
    firstName: input.firstName.trim(),
    lastName: (input.lastName || "").trim(),
    email: input.email.trim(),
    phone: (input.phone || "").trim(),
    message: input.message.trim(),
    status: "new",
    createdAt: new Date().toISOString(),
  };
  items.unshift(entry);
  await writeAll(items);
  return entry;
}

export async function updateContactStatus(
  id: string,
  status: ContactStatus
): Promise<ContactSubmission | null> {
  const items = await readAll();
  const idx = items.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], status };
  await writeAll(items);
  return items[idx];
}

export async function deleteContact(id: string): Promise<boolean> {
  const items = await readAll();
  const next = items.filter((c) => c.id !== id);
  if (next.length === items.length) return false;
  await writeAll(next);
  return true;
}
