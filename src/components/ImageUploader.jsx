import {useEffect,useRef,useState} from 'react';
import {Camera,Upload,X} from 'lucide-react';
import {Button} from './ui';

const TYPES=['image/jpeg','image/png','image/webp'];

export default function ImageUploader({onFile,onError}) {
 const input=useRef(),video=useRef();
 const [stream,setStream]=useState(null),[dragging,setDragging]=useState(false);
 useEffect(()=>{
  if(stream&&video.current)video.current.srcObject=stream;
  return()=>stream?.getTracks().forEach(track=>track.stop());
 },[stream]);
 const pick=file=>{
  if(!file)return;
  if(!TYPES.includes(file.type))return onError('Use a JPG, PNG or WEBP image.');
  if(file.size>10*1024*1024)return onError('The image must be 10 MB or smaller.');
  onError('');
  onFile(file);
 };
 const open=async()=>{
  try{setStream(await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}))}
  catch{onError('Camera unavailable. Allow access or choose a file.')}
 };
 const snap=()=>{
  const source=video.current;
  if(!source?.videoWidth)return;
  const canvas=document.createElement('canvas');
  canvas.width=source.videoWidth;
  canvas.height=source.videoHeight;
  canvas.getContext('2d').drawImage(source,0,0);
  canvas.toBlob(blob=>{
   setStream(null);
   pick(new File([blob],'capture.jpg',{type:'image/jpeg'}));
  },'image/jpeg',.9);
 };
 if(stream)return <div className="overflow-hidden rounded-2xl border border-ink/10 bg-forest p-4">
  <video ref={video} autoPlay playsInline muted className="aspect-video w-full rounded-xl bg-ink object-cover"/>
  <div className="mt-4 flex flex-wrap gap-2"><Button lime onClick={snap}><Camera size={16}/>Take photo</Button><Button alt onClick={()=>setStream(null)}><X size={16}/>Cancel</Button></div>
 </div>;
 return <div onDragEnter={e=>{e.preventDefault();setDragging(true)}} onDragOver={e=>e.preventDefault()} onDragLeave={e=>{e.preventDefault();setDragging(false)}} onDrop={e=>{e.preventDefault();setDragging(false);pick(e.dataTransfer.files[0])}} className={`surface-grid rounded-2xl border-2 border-dashed p-8 text-center transition sm:p-12 ${dragging?'border-leaf bg-mist':'border-leaf/25 bg-white'}`}>
  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-mist text-leaf"><Upload className="h-7 w-7"/></div>
  <h2 className="mt-5 text-xl">Drop one waste item here</h2>
  <p className="mx-auto mt-2 max-w-md text-sm text-muted">Use a bright, focused photo with the item isolated from the background for the clearest result.</p>
  <p className="mt-3 text-xs font-bold uppercase tracking-widest text-muted">JPG, PNG or WEBP · Up to 10 MB</p>
  <input ref={input} type="file" hidden accept={TYPES.join()} onChange={e=>{pick(e.target.files[0]);e.target.value=''}}/>
  <div className="mt-6 flex flex-wrap justify-center gap-3"><Button onClick={()=>input.current.click()}><Upload size={16}/>Browse image</Button><Button alt onClick={open}><Camera size={16}/>Use camera</Button></div>
 </div>;
}
