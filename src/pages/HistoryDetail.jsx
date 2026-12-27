import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft,Calendar,CheckCircle2,Leaf,ShieldCheck} from 'lucide-react';
import {api} from '../services/api';
import {waste} from '../data/waste';
import {Badge,Card,ErrorMessage,Spinner} from '../components/ui';

export default function HistoryDetail(){
 const {id}=useParams(),[item,setItem]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState('');
 useEffect(()=>{let active=true;api.historyItem(id).then(response=>{if(active)setItem(response.item)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[id]);
 if(loading)return <div className="wrap grid h-80 place-items-center"><Spinner/></div>;
 if(error)return <div className="wrap"><ErrorMessage>{error}</ErrorMessage></div>;
 if(!item)return <div className="wrap"><ErrorMessage>Analysis record not found.</ErrorMessage></div>;
 const category=item.predicted_category||item.category,info=waste[category]||waste.trash,pct=Math.round(item.confidence*100);
 return <div className="wrap">
  <Link className="inline-flex items-center gap-2 text-sm font-bold text-leaf hover:text-forest" to="/history"><ArrowLeft className="h-4 w-4"/>Back to history</Link>
  <div className="mt-6 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
   <Card className="bg-forest p-7 text-white"><Badge c={category}/><h1 className="mt-5 text-4xl text-white">{info.name}</h1><p className="mt-3 text-sm text-white/70">{info.about}</p><div className="mt-8 flex items-end justify-between"><p className="text-sm text-white/70">Model confidence</p><p className="text-4xl font-extrabold text-lime">{pct}%</p></div><div className="mt-3 h-2 rounded-full bg-white/15"><div className="h-full rounded-full bg-lime" style={{width:`${pct}%`}}/></div></Card>
   <div className="space-y-5"><Card><div className="flex items-center gap-3"><Calendar className="h-5 w-5 text-leaf"/><div><p className="text-xs font-bold uppercase tracking-wider text-muted">Saved timestamp</p><p className="mt-1 font-bold">{new Date(item.timestamp).toLocaleString()}</p></div></div><p className="mt-4 text-sm text-muted">Original filename: <b className="text-ink">{item.original_filename}</b></p></Card>
    <Card><div className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-leaf"><CheckCircle2/></div><h2 className="mt-4 text-xl">Recycling instructions</h2><ul className="mt-3 space-y-2">{(item.recycling_instructions||[]).map(step=><li key={step} className="flex gap-2 text-sm text-muted"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-leaf"/>{step}</li>)}</ul></Card>
    <Card><div className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-leaf"><Leaf/></div><h2 className="mt-4 text-xl">Disposal & impact</h2><p className="mt-3 text-sm text-muted"><b className="text-ink">Disposal:</b> {item.disposal_recommendation}</p><p className="mt-3 text-sm text-muted"><b className="text-ink">Impact:</b> {item.environmental_impact}</p></Card>
   </div>
  </div>
  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-leaf/15 bg-mist p-4 text-xs text-forest"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0"/><p>Rules vary by location. Confirm accepted materials with your local collector.</p></div>
 </div>;
}
