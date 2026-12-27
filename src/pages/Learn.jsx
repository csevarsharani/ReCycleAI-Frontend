import {useMemo,useState} from 'react';
import {Wine,Box,FileText,Leaf,Search,ShieldAlert,Trash2,Utensils} from 'lucide-react';
import {categories,waste} from '../data/waste';
import {Card,EmptyState} from '../components/ui';

const icons={plastic:Wine,paper:FileText,cardboard:Box,glass:Wine,metal:ShieldAlert,organic:Utensils,trash:Trash2};
const colors={plastic:'bg-sky-50 text-sky-700',paper:'bg-amber-50 text-amber-700',cardboard:'bg-orange-50 text-orange-700',glass:'bg-cyan-50 text-cyan-700',metal:'bg-slate-100 text-slate-700',organic:'bg-emerald-50 text-emerald-700',trash:'bg-stone-100 text-stone-700'};

export default function Learn(){
 const [query,setQuery]=useState('');
 const filtered=useMemo(()=>categories.filter(c=>waste[c].name.toLower.includes(query.toLowerCase())||waste[c].about.toLower.includes(query.toLowerCase())),[query]);
 return <div className="wrap">
  <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-10 text-white sm:px-10 lg:px-14"><div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[45px] border-lime/10"/><div className="relative max-w-2xl"><p className="eyebrow text-lime">Waste education</p><h1 className="mt-4 text-4xl text-white sm:text-5xl">Sort smarter. Recycle better.</h1><p className="mt-4 text-base text-white/70">A practical guide to preparing common waste streams. Acceptance rules still vary, so confirm details with your local collector.</p></div></div>
  <div className="mt-8 flex items-center gap-3 rounded-2xl border border-ink/10 bg-white p-4"><Search className="h-5 w-5 text-muted"/><label className="sr-only" htmlFor="learn-search">Search waste categories</label><input id="learn-search" className="w-full outline-none" placeholder="Search plastic, paper, glass..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
  {!filtered.length?<div className="mt-6"><EmptyState icon={Search}>No category matches that search.</EmptyState></div>:<div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map(category=>{
   const item=waste[category],Icon=icons[category];
   return <Card key={category} className="card-hover p-6"><div className={`grid h-12 w-12 place-items-center rounded-2xl ${colors[category]}`}><Icon className="h-6 w-6"/></div><h2 className="mt-5 text-2xl">{item.name}</h2><p className="mt-2 text-sm text-muted">{item.about}</p><div className="mt-5"><p className="text-xs font-extrabold uppercase tracking-wider text-leaf">Prepare</p><ul className="mt-2 space-y-2">{item.steps.map(step=><li key={step} className="flex gap-2 text-sm text-muted"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-leaf"/>{step}</li>)}</ul></div><div className="mt-5 rounded-xl bg-mist p-4"><p className="text-xs font-extrabold uppercase tracking-wider text-leaf">Disposal</p><p className="mt-2 text-sm text-forest">{item.disposal}</p></div><details className="mt-5 border-t border-ink/10 pt-4"><summary className="cursor-pointer text-sm font-bold text-forest">Common mistake & impact</summary><p className="mt-3 text-sm text-muted"><b>Avoid:</b> {item.mistake}</p><p className="mt-2 text-sm text-muted"><b>Why it matters:</b> {item.impact}</p></details></Card>;
  })}</div>}
  <div className="mt-10 grid gap-5 md:grid-cols-3"><Card><Leaf className="h-6 w-6 text-leaf"/><h2 className="mt-4 text-xl">Reduce first</h2><p className="mt-2 text-sm text-muted">Choose reusable items and avoid unnecessary packaging before considering recycling.</p></Card><Card><ShieldAlert className="h-6 w-6 text-leaf"/><h2 className="mt-4 text-xl">Keep hazards separate</h2><p className="mt-2 text-sm text-muted">Batteries, medicines, chemicals and electronics need dedicated handling.</p></Card><Card><Search className="h-6 w-6 text-leaf"/><h2 className="mt-4 text-xl">Check local rules</h2><p className="mt-2 text-sm text-muted">Accepted materials and preparation steps differ between cities and collectors.</p></Card></div>
 </div>;
}
