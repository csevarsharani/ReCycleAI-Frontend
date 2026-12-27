import {useEffect,useState} from 'react';
import {ImagePlus,ScanLine,ShieldCheck,Sparkles} from 'lucide-react';
import ImageUploader from '../components/ImageUploader';
import ResultCard from '../components/ResultCard';
import {Button,ErrorMessage,InfoMessage,Spinner} from '../components/ui';
import {api} from '../services/api';
import useHistory from '../hooks/useHistory';
import {useToast} from '../context/Toast';

export default function Analyze() {
 const [file,setFile]=useState(null),[url,setUrl]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[result,setResult]=useState(null),[demo,setDemo]=useState(false);
 const [rows,update]=useHistory(),toast=useToast();
 useEffect(()=>{
  if(!file)return setUrl('');
  const objectUrl=URL.createObjectURL(file);
  setUrl(objectUrl);
  return()=>URL.revokeObjectURL(objectUrl);
 },[file]);
 const reset=()=>{setFile(null);setResult(null);setError('')};
 const run=async()=>{
  setBusy(true);setError('');
  try{
   let response;
   if(demo){
    await new Promise(resolve=>setTimeout(resolve,800));
    response={demo:true,success:true,prediction:{category:'plastic',confidence:.96},recycling:{instructions:['Empty and rinse','Check local resin-code acceptance'],disposal:'Use a local accepted plastic stream.',environmental_impact:'Recycling suitable plastic can conserve resources.'}};
   }else{
    response=await api.analyze(file);
    if(!response?.success||!response.prediction)throw new Error('The server returned an invalid response.');
   }
   setResult(response);
   update([{id:response.analysis_id||String(Date.now()),name:file.name,date:new Date().toISOString(),demo:!!response.demo,...response.prediction},...rows]);
   toast(response.demo?'Demo preview saved':'Analysis result saved');
  }catch(e){setError(e.message)}
  finally{setBusy(false)}
 };
 return <div className="wrap">
  <div className="mx-auto max-w-3xl text-center animate-enter"><p className="eyebrow">AI waste scanner</p><h1 className="mt-3 text-4xl sm:text-5xl">Know where it belongs.</h1><p className="mx-auto mt-4 max-w-2xl text-base text-muted">Upload a clear photo and receive a category prediction, confidence score, and locally aware recycling guidance.</p></div>
  {result?<div className="mt-10"><ResultCard result={result} image={url}/><div className="mt-7 flex justify-center"><Button alt onClick={reset}><ImagePlus className="h-4 w-4"/>Analyze another image</Button></div></div>:<div className="mx-auto mt-10 max-w-5xl">
   <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white p-4"><label className="flex items-center gap-3 text-sm font-bold text-forest"><input type="checkbox" checked={demo} disabled={busy} onChange={e=>{setDemo(e.target.checked);setError('')}} className="h-4 w-4 accent-leaf"/>Demo preview mode</label><p className="text-xs text-muted">Demo uses a fixed sample and does not analyze your image.</p></div>
   {error&&<div className="mb-5"><ErrorMessage>{error} {!demo&&file&&' You can enable demo preview to inspect the interface.'}</ErrorMessage></div>}
   {!file?<ImageUploader onFile={setFile} onError={setError}/>:<div className="grid gap-5 lg:grid-cols-[1fr_.8fr]">
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-forest p-3"><img src={url} alt="Preview of selected waste item" className="max-h-[32rem] w-full rounded-xl object-contain"/><p className="px-2 py-3 text-center text-xs font-bold text-white/70">{file.name}</p></div>
    <div className="card flex flex-col justify-between p-6"><div><div className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-leaf"><ScanLine/></div><h2 className="mt-5 text-2xl">Ready to analyze</h2><p className="mt-2 text-sm text-muted">The image is validated locally, sent to the API, and classified by the configured model.</p><div className="mt-5 space-y-3">{[['Image validation','JPG, PNG or WEBP'],['Model output','Category and confidence'],['Guidance','Recycling and disposal steps']].map(([title,detail])=><div key={title} className="flex items-start gap-3 rounded-xl bg-mist p-3"><ShieldCheck className="mt-0.5 h-4 w-4 text-leaf"/><div><p className="text-sm font-bold">{title}</p><p className="text-xs text-muted">{detail}</p></div></div>)}</div></div>
     <div className="mt-6 flex flex-wrap gap-3"><Button disabled={busy} onClick={run}>{busy?<Spinner/>:<Sparkles className="h-4 w-4"/>}<span>{busy?'Analyzing image':'Analyze image'}</span></Button><Button alt disabled={busy} onClick={reset}>Replace image</Button></div></div>
   </div>}
   {busy&&<div className="mt-5"><InfoMessage>Processing image: validating pixels, preparing the model input, and generating recycling guidance.</InfoMessage></div>}
  </div>}
 </div>;
}
