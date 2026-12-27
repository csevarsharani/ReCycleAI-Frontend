import {waste} from '../data/waste';
export default function Learn(){return <div className="wrap"><h1 className="text-3xl">Learn and recycle</h1><p className="my-3">Keep items clean and dry, reduce and reuse first, and check what your local collector accepts.</p>
{Object.values(waste).map(w=><details key={w.name} className="card mb-2"><summary className="cursor-pointer font-bold">{w.name}</summary><p className="mt-2">{w.steps.join('. ')}.</p><p><b>Disposal:</b> {w.disposal}</p><p><b>Common mistake:</b> {w.mistake}</p><p><b>Why it matters:</b> {w.impact}</p></details>)}</div>}
