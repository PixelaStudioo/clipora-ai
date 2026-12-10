 "use client";
import { useState } from "react";

type Clip = { title:string; start:number; end:number; score:number; reason:string; hook:string; caption:string };
type Result = { jobId:string; status:string; message:string; clips?:Clip[]; transcript?:string; sourceTitle?:string };

export default function Home() {
  const [url,setUrl]=useState("");
  const [busy,setBusy]=useState(false);
  const [result,setResult]=useState<Result|null>(null);
  const [error,setError]=useState("");
  async function analyze(e:React.FormEvent) {
    e.preventDefault(); setError(""); setResult(null); setBusy(true);
    try {
      const r=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url})});
      const data=await r.json();
      if(!r.ok) throw new Error(data.error || "Analisis gagal.");
      setResult(data);
    } catch(err) { setError(err instanceof Error?err.message:"Terjadi kesalahan."); }
    finally { setBusy(false); }
  }
  const fmt=(n:number)=>`${Math.floor(n/60).toString().padStart(2,"0")}:${Math.floor(n%60).toString().padStart(2,"0")}`;
  return <main className="shell">
    <nav className="nav"><a className="brand" href="#"><span className="brandIcon">C</span> CLIPORA<span className="ai">AI</span></a><span className="navTag">SMART VIDEO STUDIO</span></nav>
    <section className="hero">
      <div className="eyebrow"><span className="pulse"/> AI-POWERED VIDEO REPURPOSING</div>
      <h1>Long videos.<br/><em>Short-form magic.</em></h1>
      <p className="sub">Ubah video panjang menjadi klip vertikal yang siap dibagikan. AI membantu menemukan momen menarik, menyusun hook, dan memberi estimasi potensi performa.</p>
      <form className="urlBox" onSubmit={analyze}>
        <label htmlFor="videoUrl">VIDEO SOURCE URL</label>
        <div className="inputRow"><span className="linkIcon">↗</span><input id="videoUrl" type="url" required placeholder="https://example.com/video.mp4" value={url} onChange={e=>setUrl(e.target.value)}/><button disabled={busy}>{busy?<><span className="spinner"/> Menganalisis</>:<>✦ Generate Clips</>}</button></div>
        <small>Gunakan tautan file video langsung yang dapat diakses dan kamu berhak memprosesnya.</small>
      </form>
      {error&&<div className="error">{error}</div>}
      {busy&&<div className="loading"><span className="spinner"/> Mengirim pekerjaan ke AI. Video panjang mungkin membutuhkan worker pemrosesan terpisah.</div>}
    </section>
    {result&&<section className="results">
      <div className="sectionHead"><div><div className="eyebrow">ANALYSIS RESULT</div><h2>{result.sourceTitle||"Video analysis"}</h2></div><span className="status">{result.status}</span></div>
      <p className="resultMsg">{result.message}</p>
      {result.clips?.length?<div className="clipGrid">{result.clips.map((c,i)=><article className="clipCard" key={i}><div className="clipVisual"><span>CLIP {String(i+1).padStart(2,"0")}</span><b>▶</b><small>{fmt(c.start)} — {fmt(c.end)}</small></div><div className="clipBody"><div className="clipTitle">{c.title}</div><div className="scoreLine"><span>ESTIMATED VIRAL SCORE</span><strong>{c.score}/100</strong></div><div className="meter"><i style={{width:`${c.score}%`}}/></div><p>{c.reason}</p><div className="hook">“{c.hook}”</div><small className="caption">{c.caption}</small></div></article>)}</div>:null}
      {result.transcript&&<details><summary>Lihat transkrip (ringkasan)</summary><p>{result.transcript}</p></details>}
    </section>}
    <section className="features"><div className="feature"><span>01</span><h3>AI Highlight Detection</h3><p>Temukan kandidat momen menarik dari transkrip dan konteks.</p></div><div className="feature"><span>02</span><h3>Viral Potential Score</h3><p>Skor heuristik, bukan jaminan viral atau prediksi performa pasti.</p></div><div className="feature"><span>03</span><h3>Shorts Ready</h3><p>Rancang output vertikal 9:16 dengan subtitle dan hook.</p></div></section>
    <footer>CLIPORA AI <span>Built for creators · Processing requires configured AI worker</span></footer>
  </main>;
}