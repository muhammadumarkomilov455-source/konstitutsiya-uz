"use client";

import { useMemo, useState } from "react";
import { Search, ArrowUpRight, ExternalLink, BookOpen } from "lucide-react";
import { articles, officialUrl, sections } from "@/data/constitution";

export default function ArticleLibrary() {
  const [query,setQuery]=useState("");
  const [section,setSection]=useState("all");
  const [selected,setSelected]=useState(1);
  const list=useMemo(()=>articles.filter(a=>{
    const group=sections.find(s=>a.number>=s.start && a.number<=s.end);
    return `${a.number} ${a.title} ${a.text} ${a.explanation??""}`.toLowerCase().includes(query.toLowerCase()) && (section==="all" || group?.id===section);
  }),[query,section]);
  const current=articles.find(a=>a.number===selected)!;

  return <section className="library section-shell" id="articles">
    <div className="section-head">
      <div><span className="eyebrow">HUQUQIY MANBA</span><h2>Moddalar <i>kutubxonasi</i></h2><p>Konstitutsiyaning tuzilishi bo‘yicha izlang va kerakli moddani o‘qing.</p></div>
      <div className="library-total"><strong>155</strong><span>MODDA</span></div>
    </div>
    <div className="library-tools">
      <label className="search-field"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Modda raqami yoki mavzu bo‘yicha izlash"/></label>
      <select value={section} onChange={e=>setSection(e.target.value)} aria-label="Bo‘limni tanlang"><option value="all">Barcha bo‘limlar</option>{sections.map(s=><option key={s.id} value={s.id}>{s.id}. {s.title}</option>)}</select>
    </div>
    <div className="reader">
      <aside className="article-index">
        <div className="index-head"><span>MODDALAR</span><span>{list.length} / 155</span></div>
        <div className="index-list">{list.map(a=><button key={a.number} onClick={()=>setSelected(a.number)} className={selected===a.number?"selected":""}><span>{String(a.number).padStart(3,"0")}</span><b>{a.title}</b><ArrowUpRight size={14}/></button>)}{!list.length&&<p className="no-results">Mos modda topilmadi.</p>}</div>
      </aside>
      <article className="article-reading">
        <div className="reading-meta"><span>{current.section}</span><span className="source-mark"><i/> HUQUQIY MATN</span></div>
        <div className="article-number">MODDA <strong>{String(current.number).padStart(2,"0")}</strong></div>
        <h3>{current.title}</h3>
        {current.text ? <>
          <div className="legal-copy"><span className="micro-label">KONSTITUTSIYADAGI MATN</span>{current.text.split("\n\n").map((p,i)=><p key={i}>{p}</p>)}</div>
          {current.explanation&&<div className="plain-language"><span className="micro-label">SODDA TUSHUNTIRISH</span><p>{current.explanation}</p></div>}
        </>:<div className="source-notice"><BookOpen size={22}/><h4>Rasmiy matnni tekshiring</h4><p>Ushbu moddaning to‘liq matni va izohi hali platformaga kiritilmagan. Noto‘g‘ri huquqiy ma’lumot bermaslik uchun rasmiy manbaga murojaat qiling.</p><a href={officialUrl} target="_blank" rel="noreferrer">Konstitutsiya portalini ochish <ExternalLink size={14}/></a></div>}
        <div className="reading-footer"><span>Manba: O‘zbekiston Respublikasi Konstitutsiyasi</span><a href={officialUrl} target="_blank" rel="noreferrer">Rasmiy manba <ExternalLink size={13}/></a></div>
      </article>
    </div>
  </section>;
}
