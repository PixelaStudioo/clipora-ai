import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
const validHttp = (value:string) => { try { const u=new URL(value); return u.protocol==="https:" || u.protocol==="http:"; } catch { return false; } };
export async function POST(req:NextRequest) {
  try {
    const body=await req.json();
    const url=String(body.url||"").trim();
    if(!validHttp(url)) return NextResponse.json({error:"Masukkan URL HTTP/HTTPS yang valid."},{status:400});
    const worker=process.env.WORKER_URL;
    const secret=process.env.WORKER_SECRET;
    if(!worker || !secret) return NextResponse.json({error:"Backend video worker belum dikonfigurasi. Website sudah menerima URL, tetapi pemrosesan video belum aktif. Deploy worker Python dan isi WORKER_URL serta WORKER_SECRET di Vercel."},{status:503});
    const response=await fetch(`${worker.replace(/\/$/,"")}/analyze`,{
      method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${secret}`},
      body:JSON.stringify({url}),cache:"no-store"
    });
    const data=await response.json().catch(()=>({}));
    if(!response.ok) return NextResponse.json({error:data.detail||"Worker gagal memproses video."},{status:response.status});
    return NextResponse.json(data);
  } catch(e) {
    return NextResponse.json({error:e instanceof Error?e.message:"Kesalahan server."},{status:500});
  }
}