import {Card,Badge} from './ui';import {waste} from '../data/waste';
export default function ResultCard({result,image}){const {category,confidence}=result.prediction,info=waste[category]||waste.trash,r=result.recycling,pct=Math.round(confidence*100);
return <div className="grid gap-4 md:grid-cols-2">
{result.demo&&<p className="rounded-lg bg-amber-100 p-3 text-sm font-semibold text-amber-900 md:col-span-2">Demo mode: this is a sample result. Your image was not analyzed.</p>}
<img src={image} alt="Uploaded item" className="max-h-96 w-full rounded-xl object-contain bg-ink"/>
<Card><Badge c={category}/><h2 className="mt-3 text-4xl">{info.name}</h2><p className="my-2">{info.about}</p>
<label className="text-sm font-semibold">{result.demo?'Sample confidence':'Confidence'}: {pct}%<progress className="block w-full accent-leaf" max="100" value={pct}/></label>
{pct<60&&<p className="text-sm">Low confidence. Try a clearer photo.</p>}</Card>
<Card><h2>Recycling steps</h2><ul className="list-disc pl-5">{(r.instructions.length?r.instructions:info.steps).map(s=><li key={s}>{s}</li>)}</ul></Card>
<Card><h2>Disposal</h2><p>{r.disposal||info.disposal}</p><h2 className="mt-3">Environmental impact</h2><p>{r.environmental_impact||info.impact}</p></Card>
<Card className="md:col-span-2"><h2>AI explanation</h2><p className="text-ink/70">Not available yet. The Gemini assistant has not been connected.</p></Card></div>}
