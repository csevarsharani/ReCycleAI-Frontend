import {useEffect,useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {Camera,ChevronRight,Layers3,Recycle,Search,ShieldCheck} from 'lucide-react';
import {Bar,BarChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts';
import {api} from '../services/api';
import {categories,waste} from '../data/waste';
import {Badge,Card,ChartCard,ErrorMessage,Spinner,StatCard} from '../components/ui';

const formatDate=value=>new Date(value).toLocaleString([], {dateStyle:'medium',timeStyle:'short'});
const normalize=item=>({id:item.id,category:item.predicted_category||item.category,name:item.original_filename||item.name||'Uploaded image',confidence:item.confidence,date:item.timestamp||item.date});

export default function Dashboard(){
 const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
 useEffect(()=>{let active=true;api.history({page:1,limit:100}).then(res=>{if(active)setRows((res.items||[]).map(normalize))}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[]);
 const categoryData=useMemo(()=>categories.map(c=>({name:waste[c].name,value:rows.filter(r=>r.category===c).length})),[rows]);
 const weekData=useMemo(()=>{const result=[];for(let i=6;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);const label=d.toLocaleDateString([],{weekday:'short'});result.push({day:label,value:rows.filter(r=>{const t=new Date(r.date);return t.toDateString()===d.toDateString()}).length})}return result},[rows]);
 const recyclable=rows.filter(r=>!['trash','organic'].includes(r.category)).length;
 const diversity=new Set(rows.map(r=>r.category)).size;
 const tooltip=({active,payload,label})=>active&&payload?.length?<div className="rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs shadow-soft"><b>{label}</b><p className="text-muted">{payload[0].value} analyses</p></div>:null;
 return <div className="wrap space-y-8">
  <section className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-10 text-white shadow-lift sm:px-10 lg:px-14 lg:py-14">
   <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[55px] border-lime/10"/>
   <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_.55fr]">
    <div className="max-w-2xl animate-enter"><p className="eyebrow text-lime">Your eco intelligence workspace</p><h1 className="mt-4 text-4xl leading-tight text-white sm:text-5xl">Make every disposal decision clearer.</h1><p className="mt-5 max-w-xl text-base text-white/70">Review real analysis activity, understand category patterns, and move from uncertain waste to responsible sorting.</p><div className="mt-7 flex flex-wrap gap-3"><Link className="btn btn-lime" to="/analyze"><Camera className="h-4 w-4"/>Analyze waste</Link><Link className="btn border border-white/20 bg-white/10 text-white hover:bg-white hover:text-forest" to="/learn">Explore guide</Link></div></div>
    <div className="hidden justify-end lg:flex"><div className="grid h-52 w-52 place-items-center rounded-full border border-white/15 bg-white/10"><div className="grid h-36 w-36 place-items-center rounded-full border border-lime/30 bg-lime/10"><Recycle className="h-16 w-16 text-lime"/></div></div></div>
   </div>
  </section>
  {error&&<ErrorMessage>{error}</ErrorMessage>}
  {loading?<div className="grid h-40 place-items-center"><Spinner/></div>:<>
   <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <StatCard label="Total analyses" value={rows.length} icon={Camera} detail="Saved backend analyses"/>
    <StatCard label="Recyclable categories" value={recyclable} icon={Recycle} detail="Items outside trash and organic"/>
    <StatCard label="Category diversity" value={`${diversity}/7`} icon={Layers3} detail="Distinct waste categories detected"/>
   </div>
   <div className="grid gap-5 lg:grid-cols-2">
    <ChartCard title="Category distribution" subtitle="Actual saved analyses by waste category"><ResponsiveContainer width="100%" height="100%"><BarChart data={categoryData} margin={{top:8,right:8,left:-24,bottom:0}}><CartesianGrid stroke="#EAF1EB" vertical={false}/><XAxis dataKey="name" tick={{fontSize:11,fill:'#718078'}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{fontSize:11,fill:'#718078'}} axisLine={false} tickLine={false}/><Tooltip content={tooltip}/><Bar dataKey="value" fill="#1F6B45" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></ChartCard>
    <ChartCard title="7-day activity" subtitle="Analyses saved during the current week"><ResponsiveContainer width="100%" height="100%"><BarChart data={weekData} margin={{top:8,right:8,left:-24,bottom:0}}><CartesianGrid stroke="#EAF1EB" vertical={false}/><XAxis dataKey="day" tick={{fontSize:11,fill:'#718078'}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{fontSize:11,fill:'#718078'}} axisLine={false} tickLine={false}/><Tooltip content={tooltip}/><Bar dataKey="value" fill="#B8E986" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></ChartCard>
   </div>
   <Card className="p-6 sm:p-7"><div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="text-xl">Recent analyses</h2><p className="mt-1 text-sm text-muted">Latest saved results from the backend.</p></div><Link className="text-sm font-bold text-leaf hover:text-forest" to="/history">View history <ChevronRight className="inline h-4 w-4"/></Link></div>
    {!rows.length?<div className="rounded-2xl bg-mist p-8 text-center"><Search className="mx-auto h-6 w-6 text-leaf"/><p className="mt-3 font-bold">No saved analyses yet</p><p className="mt-1 text-sm text-muted">Your real backend results will appear here after an image is analyzed.</p></div>:<div className="divide-y divide-ink/10">{rows.slice(0,5).map(r=><Link key={r.id} to={`/history/${r.id}`} className="flex flex-wrap items-center justify-between gap-3 py-4 transition hover:px-2"><div><p className="font-bold">{r.name}</p><p className="mt-1 text-xs text-muted">{formatDate(r.date)}</p></div><div className="flex items-center gap-3"><Badge c={r.category}/><span className="text-sm font-extrabold">{Math.round(r.confidence*100)}%</span><ChevronRight className="h-4 w-4 text-muted"/></div></Link>)}</div>}
   </Card>
   <div className="flex items-start gap-3 rounded-2xl border border-leaf/15 bg-mist/70 p-5 text-sm text-forest"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0"/><p><b>Data transparency:</b> Dashboard metrics come from saved backend analyses. No seeded samples or invented environmental impact calculations are used.</p></div>
  </>}
 </div>
}
