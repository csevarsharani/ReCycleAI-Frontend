import {useRef,useState,useEffect} from 'react';import {Upload,Camera} from 'lucide-react';import {Button} from './ui';
const TYPES=['image/jpeg','image/png','image/webp'];
export default function ImageUploader({onFile,onError}){const input=useRef(),video=useRef();const [stream,setStream]=useState(null);
useEffect(()=>{if(stream&&video.current)video.current.srcObject=stream;return()=>stream?.getTracks().forEach(t=>t.stop())},[stream]);
const pick=f=>{if(!f)return;if(!TYPES.includes(f.type))return onError('Use a JPG, PNG or WEBP image.');if(f.size>10*1024*1024)return onError('The image must be 10 MB or smaller.');onError('');onFile(f)};
const open=async()=>{try{setStream(await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}))}catch{onError('Camera unavailable. Allow access or choose a file.')}};
const snap=()=>{const v=video.current;if(!v.videoWidth)return;const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);c.toBlob(b=>{setStream(null);pick(new File([b],'capture.jpg',{type:'image/jpeg'}))},'image/jpeg',.9)};
if(stream)return <div className="card"><video ref={video} autoPlay playsInline muted className="w-full rounded-lg"/><div className="mt-3 flex gap-2"><Button onClick={snap}>Take photo</Button><Button alt onClick={()=>setStream(null)}>Cancel</Button></div></div>;
return <div onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();pick(e.dataTransfer.files[0])}} className="rounded-xl border-2 border-dashed border-leaf/40 bg-white p-12 text-center">
<Upload className="mx-auto mb-3 text-leaf"/><h2 className="text-xl">Drop a photo of one item</h2><p className="mb-5 text-sm text-ink/60">JPG, PNG or WEBP, up to 10 MB</p>
<input ref={input} type="file" hidden accept={TYPES.join()} onChange={e=>{pick(e.target.files[0]);e.target.value=''}}/>
<div className="flex justify-center gap-2"><Button onClick={()=>input.current.click()}>Choose file</Button><Button alt onClick={open}><Camera size={16}/>Use camera</Button></div></div>}
