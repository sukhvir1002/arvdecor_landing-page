
import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
export const runtime = "nodejs";
export async function GET(){
  try{
    const dir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(dir, { recursive: true });
    const entries = await fs.readdir(dir);
    const files = entries.map(e => `/uploads/${e}`);
    return NextResponse.json({ files }, { status: 200, headers: { "Cache-Control": "no-store" } });
  }catch(e:any){
    return NextResponse.json({ files: [], error: e.message }, { status: 200 });
  }
}
