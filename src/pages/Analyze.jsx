import {useState,useEffect} from 'react';
import ImageUploader from '../components/ImageUploader';import ResultCard from '../components/ResultCard';import {Button,Spinner,ErrorMessage} from '../components/ui';
import {api} from '../services/api';import useHistory from '../hooks/useHistory';import {useToast} from '../context/Toast';
export default function Analyze(){const [file,setFile]=useState(null),[url,setUrl]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[result,setResult]=useState(null),[demo,setDemo]=useState(false);
const [rows,update]=useHistory(),toast=useToast();
useEffect(()=>{if(!file)return setUrl('');const u=URL.createObjectURL(file);setUrl(u);return()=>URL.revokeObjectURL(u)},[file]);
const reset=()=>{setFile(null);setResult(null);setError('')};
const run=async()=>{setBusy(true);setError('');try{let res;
 if(demo){await new Promise(r=>setTimeout(r,800));res={demo:true,success:true,prediction:{category:'plastic',confidence:.96},recycling:{instructions:[],disposal:'',environmental_impact:''}}}
 else{res=await api.analyze(file);if(!res?.success||!res.prediction)throw new Error('The server returned an invalid response.')}
 setResult(res);update([{id:String(Date.now()),name:file.name,date:new Date().toISOString(),demo:!!res.demo,...res.prediction},...rows]);toast(res.demo?'Demo result saved':'Result saved')
}catch(e){setError(e.message)}finally{setBusy(false)}};
return <div className="wrap space-y-4"><h1 className="text-3xl">Analyze waste</h1>
{result?<><ResultCard result={result} image={url}/><Button onClick={reset}>Analyze another image</Button></>:<>
<label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={demo} disabled={busy} onChange={e=>{setDemo(e.target.checked);setError('')}}/>Demo mode (shows a fixed sample result, no AI)</label>
{error&&<ErrorMessage>{error} {!demo&&file&&'You can turn on demo mode to preview the interface.'}</ErrorMessage>}
{!file?<ImageUploader onFile={setFile} onError={setError}/>:<div className="card"><img src={url} alt="Preview" className="mx-auto max-h-80"/><p className="my-3 text-center text-sm">{file.name}</p><div className="flex justify-center gap-2"><Button disabled={busy} onClick={run}>{busy&&<Spinner/>}{busy?'Analyzing':'Analyze'}</Button><Button alt disabled={busy} onClick={reset}>Remove or replace</Button></div></div>}</>}</div>}
