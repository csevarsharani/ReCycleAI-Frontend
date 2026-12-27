import {useState} from 'react';
import {Bot,CheckCircle2,Leaf,Lightbulb,MessageCircle,Send,ShieldCheck} from 'lucide-react';
import {api} from '../services/api';
import {waste} from '../data/waste';
import {Badge,Button,Card,ErrorMessage,Spinner} from './ui';

export default function ResultCard({result,image}) {
 const {category,confidence}=result.prediction;
 const info=waste[category]||waste.trash;
 const recycling=result.recycling;
 const pct=Math.round(confidence*100);
 const [question,setQuestion]=useState(''),[answer,setAnswer]=useState(''),[loading,setLoading]=useState(false),[error,setError]=useState('');
 const ask=async()=>{
  if(!question.trim())return;
  setLoading(true);setError('');
  try{
   const response=await api.assistant({category,question:question.trim(),context:{prediction:result.prediction,recycling}});
   setAnswer(response.answer||'');
  }catch(e){setError(e.message)}
  finally{setLoading(false)}
 };
 return <div className="grid gap-5 lg:grid-cols-[.85fr_1.15fr]">
  {result.demo&&<div className="col-span-full rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900">Demo preview: this fixed sample was not analyzed by the AI model.</div>}
  <div className="overflow-hidden rounded-2xl border border-ink/10 bg-forest p-3">
   <img src={image} alt="Uploaded waste item" className="max-h-[34rem] w-full rounded-xl object-contain"/>
   <div className="flex items-center justify-between px-2 py-3 text-xs font-bold text-white/70"><span>Uploaded item</span>{result.analysis_id&&<span>Analysis {result.analysis_id.slice(-6)}</span>}</div>
  </div>
  <div className="space-y-5">
   <Card className="overflow-hidden p-0">
    <div className="bg-forest p-6 text-white"><div className="flex items-center justify-between gap-3"><Badge c={category}/><span className="text-xs font-bold uppercase tracking-wider text-lime">{result.demo?'Sample result':'Model result'}</span></div><h2 className="mt-5 text-4xl text-white">{info.name}</h2><p className="mt-2 text-sm text-white/70">{info.about}</p></div>
    <div className="p-6"><div className="flex items-end justify-between"><p className="text-sm font-bold">Confidence</p><p className="text-3xl font-extrabold text-leaf">{pct}%</p></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full rounded-full bg-leaf transition-all duration-700" style={{width:`${pct}%`}}/></div>{pct<60&&<p className="mt-3 text-xs text-muted">Low confidence. Try a brighter, closer photo with one item.</p>}</div>
   </Card>
   <div className="grid gap-5 sm:grid-cols-2">
    <Card><div className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-leaf"><CheckCircle2/></div><h3 className="mt-4 text-lg">Recycling steps</h3><ul className="mt-3 space-y-2">{(recycling.instructions?.length?recycling.instructions:info.steps).map(step=><li key={step} className="flex gap-2 text-sm text-muted"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf"/>{step}</li>)}</ul></Card>
    <Card><div className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-leaf"><Leaf/></div><h3 className="mt-4 text-lg">Disposal & impact</h3><p className="mt-3 text-sm text-muted"><b className="text-ink">Disposal:</b> {recycling.disposal||info.disposal}</p><p className="mt-3 text-sm text-muted"><b className="text-ink">Impact:</b> {recycling.environmental_impact||info.impact}</p></Card>
   </div>
  </div>
  <Card className="col-span-full p-6 sm:p-7">
   <div className="flex items-start gap-4"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest text-lime"><Bot/></div><div><p className="eyebrow">Recycling assistant</p><h3 className="mt-2 text-2xl">Ask about this result</h3><p className="mt-2 text-sm text-muted">The assistant receives the actual prediction and recycling context. It cannot change the classifier result.</p></div></div>
   <div className="mt-5 flex flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="assistant-question">Your recycling question</label><input id="assistant-question" className="field" value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>e.key==='Enter'&&ask()} placeholder="How should I prepare this item?"/><Button disabled={loading||!question.trim()} onClick={ask}>{loading?<Spinner/>:<Send className="h-4 w-4"/>}{loading?'Asking':'Ask assistant'}</Button></div>
   {error&&<div className="mt-4"><ErrorMessage>{error}</ErrorMessage></div>}
   {answer&&<div className="mt-5 rounded-2xl bg-mist p-5"><div className="flex items-start gap-3"><MessageCircle className="mt-0.5 h-5 w-5 text-leaf"/><p className="text-sm text-forest">{answer}</p></div></div>}
   {!answer&&!loading&&<div className="mt-4 flex items-center gap-2 text-xs text-muted"><Lightbulb className="h-4 w-4"/><span>Try: “What common mistakes should I avoid?”</span></div>}
  </Card>
  <div className="col-span-full flex items-start gap-3 rounded-2xl border border-leaf/15 bg-mist p-4 text-xs text-forest"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0"/><p>Recycling rules vary by location. Confirm accepted materials and preparation steps with your local collector.</p></div>
 </div>;
}
