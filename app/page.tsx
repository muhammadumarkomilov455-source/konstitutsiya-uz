"use client";

import { useState } from "react";
import { ArrowRight, ArrowDown, ArrowUpRight, Menu, X, ExternalLink, Landmark, ShieldCheck, Scale, BookOpen, ChevronRight } from "lucide-react";
import ArticleLibrary from "@/components/ArticleLibrary";
import KnowledgeCheck from "@/components/KnowledgeCheck";
import { officialUrl, sections } from "@/data/constitution";

export default function Home(){
  const [menu,setMenu]=useState(false);
  const [open,setOpen]=useState(false);
  const begin=()=>{setOpen(true);document.getElementById("articles")?.scrollIntoView({behavior:"smooth"})};
  return <main>
    <div className="utility-bar"><span>O‘ZBEKISTON RESPUBLIKASI</span><span>YANGI TAHRIR · 2023</span><span>HUQUQIY BILIM PLATFORMASI</span></div>
    <header className="header">
      <a className="identity" href="#"><span className="identity-mark">K<span>.</span></span><span><b>KONSTITUTSIYA</b><small>O‘ZBEKISTON RESPUBLIKASI</small></span></a>
      <button className="mobile-toggle" onClick={()=>setMenu(!menu)} aria-label="Menyuni ochish">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?"nav visible":"nav"}><a href="#overview" onClick={()=>setMenu(false)}>Konstitutsiya</a><a href="#structure" onClick={()=>setMenu(false)}>Tuzilishi</a><a href="#articles" onClick={()=>setMenu(false)}>Moddalar</a><a href="#knowledge" onClick={()=>setMenu(false)}>Bilim sinovi</a><a href="#author" onClick={()=>setMenu(false)}>Muallif</a></nav>
      <a className="official-link" href={officialUrl} target="_blank" rel="noreferrer">Rasmiy manba <ArrowUpRight size={14}/></a>
    </header>

    <section className="hero" id="overview">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="overline"><span/> ASOSIY QONUN · HUQUQIY DAVLAT</div>
          <h1>Huquqning<br/><i>poydevori.</i><br/>Davlatning asosiy<br/>qadriyati.</h1>
          <p className="hero-description">O‘zbekiston Respublikasi Konstitutsiyasi — inson huquqlari, davlat tuzilishi va jamiyat hayotining asosiy huquqiy mezoni. Uni tushuning. Huquqlaringizni biling.</p>
          <div className="hero-buttons"><button className="button button-light" onClick={begin}>Konstitutsiyani o‘rganish <ArrowRight size={16}/></button><a href="#structure" className="subtle-link">Tuzilishini ko‘rish <ArrowDown size={14}/></a></div>
          <div className="hero-facts"><div><b>06</b><span>BO‘LIM</span></div><i/><div><b>27</b><span>BOB</span></div><i/><div><b>155</b><span>MODDA</span></div></div>
        </div>
        <div className="hero-art">
          <div className="art-caption"><span>01 / ASOSIY HUJJAT</span><span>O‘ZBEKISTON</span></div>
          <div className="book-object">
            <div className="book-spine"></div>
            <div className="book-cover">
              <div className="cover-top"><span>O‘ZBEKISTON RESPUBLIKASI</span><span>1992 — 2023</span></div>
              <div className="cover-emblem"><Landmark size={42} strokeWidth={1}/></div>
              <div className="cover-title">KONSTITUTSIYA</div>
              <div className="cover-subtitle">YANGI TAHRIR</div>
              <div className="cover-rule"></div>
              <div className="cover-bottom"><span>ASOSIY QONUN</span><span>TOSHKENT · 2023</span></div>
            </div>
          </div>
          <div className="art-note"><span className="note-index">01</span><span><b>Oliy yuridik kuch</b><small>Mamlakatning asosiy qonuni</small></span></div>
          <div className="art-coordinate">41°18′N&nbsp; 69°16′E</div>
        </div>
      </div>
      <div className="hero-foot"><span>HUQUQNI BILISH — MAS’ULIYATDIR</span><span className="foot-line"></span><span>PASTGA SURING ↓</span></div>
    </section>

    <section className="intro section-shell">
      <div className="intro-label"><span>01</span><i/> KONSTITUTSIYA HAQIDA</div>
      <div className="intro-content"><h2>Davlatning asosiy qonuni.<br/><i>Har bir insonning huquqiy tayanchi.</i></h2><div><p>Konstitutsiya davlatning huquqiy poydevorini belgilaydi. Unda davlat hokimiyatining tashkil etilishi, inson va fuqaroning asosiy huquqlari, erkinliklari hamda burchlari mustahkamlanadi.</p><a href={officialUrl} target="_blank" rel="noreferrer">Rasmiy matn bilan tanishish <ArrowUpRight size={15}/></a></div></div>
    </section>

    <section className="structure section-shell" id="structure">
      <div className="section-topline"><span>02 / KONSTITUTSIYA TUZILISHI</span><span>6 BO‘LIM · 27 BOB · 155 MODDA</span></div>
      <div className="section-heading"><h2>Yagona huquqiy asos,<br/><i>olti tarkibiy bo‘lim.</i></h2><p>Konstitutsiya davlat va jamiyat hayotining asosiy yo‘nalishlarini izchil tartibga soladi. Bo‘limlar orqali uning mazmunini tizimli o‘rganing.</p></div>
      <div className="structure-list">{sections.map((s,i)=><button className="structure-row" key={s.id} onClick={()=>{setOpen(true);document.getElementById("articles")?.scrollIntoView({behavior:"smooth"})}}><span className="structure-no">{s.id}</span><span className="structure-main"><small>{s.tag}</small><b>{s.title}</b><em>{s.summary}</em></span><span className="structure-range">{s.range}-moddalar</span><ChevronRight size={19}/></button>)}</div>
    </section>

    <div className="library-band"><span>03 / MODDALAR BILAN ISHLASH</span><span>QIDIRUV · O‘QISH · TUSHUNISH</span></div>
    <ArticleLibrary/>
    <KnowledgeCheck/>

    <section className="principles section-shell">
      <div className="section-topline"><span>04 / KONSTITUTSIYAVIY QADRIYATLAR</span><span>ASOSIY TAMOYILLAR</span></div>
      <h2>Huquqiy davlatning<br/><i>mustahkam mezonlari.</i></h2>
      <div className="principle-row"><div><span>01</span><Scale/><b>Qonun ustuvorligi</b><p>Konstitutsiya va qonunlarning oliy yuridik kuchi.</p></div><div><span>02</span><ShieldCheck/><b>Inson qadri</b><p>Inson, uning hayoti va erkinliklari oliy qadriyat.</p></div><div><span>03</span><Landmark/><b>Xalq hokimiyatchiligi</b><p>Xalq davlat hokimiyatining birdan-bir manbai.</p></div><div><span>04</span><BookOpen/><b>Tenglik</b><p>Barcha fuqarolar qonun oldida tengdir.</p></div></div>
    </section>

    <section className="author" id="author"><div className="author-inner"><div className="author-label">LOYIHA MUALLIFI <span>— 05</span></div><div className="author-monogram">KM</div><div className="author-copy"><span>MUALLIF VA ISHLAB CHIQUVCHI</span><h2>Komilov<br/><i>Muhammadumar.</i></h2><p>Ushbu loyiha O‘zbekiston Respublikasi Konstitutsiyasini keng jamoatchilikka, ayniqsa yosh avlodga sodda, tushunarli va zamonaviy shaklda yetkazish maqsadida yaratildi.</p><div className="author-credit">CONCEPT · DESIGN · DEVELOPMENT <b>KOMILOV MUHAMMADUMAR</b></div></div></div></section>

    <footer className="footer"><div className="footer-top"><a className="identity footer-identity" href="#"><span className="identity-mark">K<span>.</span></span><span><b>KONSTITUTSIYA</b><small>O‘ZBEKISTON RESPUBLIKASI</small></span></a><p>Huquqni bilish — o‘z huquqingni himoya qilishdir.</p><a href={officialUrl} target="_blank" rel="noreferrer">Rasmiy Konstitutsiya portali <ExternalLink size={14}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Komilov Muhammadumar. Ta’limiy loyiha.</span><span>Rasmiy matn: constitution.gov.uz · lex.uz</span></div></footer>
  </main>
}
