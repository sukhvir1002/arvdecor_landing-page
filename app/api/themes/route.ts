
import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
export const runtime = "nodejs";
const dataPath = path.join(process.cwd(), "data", "themes.json");
async function readData(){ const buf = await fs.readFile(dataPath, "utf-8"); return JSON.parse(buf); }
async function writeData(obj:any){ const json = JSON.stringify(obj, null, 2); await fs.writeFile(dataPath, json, "utf-8"); }
export async function GET(){ try{ const data=await readData(); return NextResponse.json(data, { status: 200, headers: { "Cache-Control": "no-store" } }); }catch(e:any){ return NextResponse.json({ error: e.message }, { status: 500 }); } }
export async function PUT(req: NextRequest){
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  if (!adminPassword || token !== adminPassword) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try{
    const body = await req.json();
    if (body?.action === "replaceAll" && body?.payload){ await writeData(body.payload); return NextResponse.json({ ok: true }); }
    return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
  }catch(e:any){ return NextResponse.json({ error: e.message }, { status: 500 }); }
}
