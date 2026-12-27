import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {ChevronLeft,ChevronRight,Search,Trash2} from 'lucide-react';
import {api} from '../services/api';
import {categories,waste} from '../data/waste';
import {Badge,Button,Card,EmptyState,ErrorMessage,Modal,Spinner} from '../components/ui';
import {useToast} from '../context/Toast';

const normalize=item=>({id:item.id,category:item.predicted_category||item.category,name:item.original_filename||item.name||'Uploaded image',confidence:item.confidence,date:item.timestamp||item.date});
const formatDate=value=>new Date(value).toLocaleString([], {dateStyle:'medium',timeStyle:'short'});

export default function History() {
 const [rows,setRows]=useState([]),[query,setQuery]=useState(''),[category,setCategory]=useState(''),[page,setPage]=useState(1),[total,setTotal]=useState(0),[loading,setLoading]=useState(true),[error,setError]=useState(''),[deleting,setDeleting]=useState(null);
 const toast=useToast();
 const limit=12;
 useEffect(()=>{
  let active=true;
  const timer=setTimeout(()=>{
   setLoading(true);setError('');
   api.history({page,limit,category:category||undefined,search:query||undefined}).then(response=>{
    if(active){setRows((response.items||[]).map(normalize));setTotal(response.total||0)}
   }).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});
  },query?300:0);
  return()=>{active=false;clearTimeout(timer)};
 },[page,category,query]);
 const remove=async()=>{
  try{
   await api.remove(deleting);
   setRows(rows.filter(row=>row.id!==deleting));
   setTotal(value=>Math.max(0,value-1));
   setDeleting(null);toast('Analysis deleted');
  }catch(e){setError(e.message);setDeleting(null)}
 };
 const pages=Math.max(1,Math.ceil(total/limit));
 return <div className="wrap">
  <div className="max-w-2xl animate-enter"><p className="eyebrow">Saved analysis records</p><h1 className="mt-3 text-4xl sm:text-5xl">Analysis history</h1><p className="mt-4 text-base text-muted">Browse real records saved by the backend. Demo previews are kept separately and are never presented as model detections.</p></div>
  <div className="mt-8 grid gap-3 rounded-2xl border border-ink/10 bg-white p-4 sm:grid-cols-[1fr_220px]"><label className="relative"><span className="sr-only">Search by filename</span><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"/><input className="field pl-11" placeholder="Search filename" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}}/></label><label><span className="sr-only">Filter category</span><select className="field" value={category} onChange={e=>{setCategory(e.target.value);setPage(1)}}><option value="">All categories</option>{categories.map(c=><option key={c} value={c}>{waste[c].name}</option>)}</select></label></div>
  {error&&<div className="mt-5"><ErrorMessage>{error}</ErrorMessage></div>}
  {loading?<div className="grid h-64 place-items-center"><Spinner/></div>:!rows.length?<div className="mt-6"><EmptyState icon={Search}>No saved analyses match these filters. Analyze a clear image to create a real backend record.</EmptyState></div>:<>
   <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{rows.map(row=><Card key={row.id} className="card-hover flex min-h-48 flex-col justify-between p-6">
    <div><div className="flex items-center justify-between gap-3"><Badge c={row.category}/><span className="text-lg font-extrabold text-leaf">{Math.round(row.confidence*100)}%</span></div><h2 className="mt-5 truncate text-lg">{row.name}</h2><p className="mt-2 text-xs text-muted">{formatDate(row.date)}</p></div>
    <div className="mt-6 flex items-center justify-between gap-3"><Link className="text-sm font-bold text-leaf hover:text-forest" to={`/history/${row.id}`}>View details <ChevronRight className="inline h-4 w-4"/></Link><Button alt className="px-3 py-2" aria-label={`Delete ${row.name}`} onClick={()=>setDeleting(row.id)}><Trash2 className="h-4 w-4"/></Button></div>
   </Card>)}</div>
   <div className="mt-8 flex items-center justify-between gap-3"><p className="text-sm text-muted">{total} total records</p><div className="flex gap-2"><Button alt disabled={page<=1} onClick={()=>setPage(page-1)}><ChevronLeft className="h-4 w-4"/>Previous</Button><span className="grid min-w-20 place-items-center text-sm font-bold">{page} / {pages}</span><Button alt disabled={page>=pages} onClick={()=>setPage(page+1)}>Next<ChevronRight className="h-4 w-4"/></Button></div></div>
  </>}
  {deleting&&<Modal title="Delete this analysis?" onCancel={()=>setDeleting(null)} onConfirm={remove}/>}
 </div>;
}
