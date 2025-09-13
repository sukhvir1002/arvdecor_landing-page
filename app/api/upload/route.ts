
import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
export const runtime = "nodejs";
const STORAGE = process.env.STORAGE_TARGET || "local";
async function saveLocal(file: File){
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  const safe = (file.name || "upload").replace(/[^a-zA-Z0-9._-]/g, "_");
  const ts = Date.now();
  const finalName = `${ts}_${safe}`;
  const buf = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadsDir, finalName), buf);
  return `/uploads/${finalName}`;
}
export async function POST(req: NextRequest){
  const auth=req.headers.get("authorization")||"";
  const token=auth.startsWith("Bearer ")?auth.slice(7):"";
  const adminPassword=process.env.ADMIN_PASSWORD||"";
  if(!adminPassword||token!==adminPassword) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if(!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
  const url = await saveLocal(file);
  return NextResponse.json({ ok: true, url });
}
