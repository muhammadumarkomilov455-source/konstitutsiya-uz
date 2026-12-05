"use client";

import { useState } from "react";
import { Check, RotateCcw, Award } from "lucide-react";
import { quizQuestions } from "@/data/constitution";

export default function KnowledgeCheck(){
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const [done,setDone]=useState(false);
  const score=quizQuestions.filter((q,i)=>answers[i]===q.answer).length;
  const reset=()=>{setAnswers({});setDone(false)};
  return <section className="knowledge section-shell" id="knowledge">
    <div className="section-head"><div><span className="eyebrow">BILIMNI MUSTAHKAMLASH</span><h2>Qanchalik <i>bilasiz?</i></h2><p>Konstitutsiya bo‘yicha qisqa bilim sinovi.</p></div><div className="knowledge-icon"><Award/></div></div>
    <div className="quiz-panel">
      <div className="quiz-status"><span>{Object.keys(answers).length} / {quizQuestions.length} SAVOL</span><div><i style={{width:`${Object.keys(answers).length/quizQuestions.length*100}%`}}/></div></div>
      {quizQuestions.map((q,i)=><div className="quiz-question" key={q.question}>
        <div className="q-title"><span>{String(i+1).padStart(2,"0")}</span><h3>{q.question}</h3></div>
        <div className="answers">{q.options.map((opt,j)=><button key={opt} disabled={done} onClick={()=>setAnswers(v=>({...v,[i]:j}))} className={`${answers[i]===j?"chosen":""} ${done&&q.answer===j?"right":""} ${done&&answers[i]===j&&answers[i]!==q.answer?"incorrect":""}`}><span>{String.fromCharCode(65+j)}</span>{opt}{done&&q.answer===j&&<Check size={16}/>}</button>)}</div>
        {done&&<p className="explanation">{q.explanation}</p>}
      </div>)}
      {!done?<button className="button button-dark" disabled={Object.keys(answers).length!==quizQuestions.length} onClick={()=>setDone(true)}>Natijani ko‘rish <span>→</span></button>:<div className="result-panel"><div><small>TEST NATIJASI</small><strong>{score}/{quizQuestions.length}</strong></div><p>{score===5?"Barcha savollarga to‘g‘ri javob berdingiz.": "Javoblarni ko‘rib chiqing va bilimingizni yana sinang."}</p><button onClick={reset}><RotateCcw size={15}/> Qayta ishlash</button></div>}
    </div>
  </section>
}
