import {Link} from 'react-router-dom';import {ResponsiveContainer,BarChart,Bar,XAxis,YAxis,Tooltip} from 'recharts';
import useHistory from '../hooks/useHistory';import {StatCard,ChartCard,Card,Badge} from '../components/ui';import {categories,waste} from '../data/waste';
const week=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>({d,n:[2,4,3,6,5,8,4][i]}));
export default function Dashboard(){const [rows]=useHistory();const dist=categories.map(c=>({d:waste[c].name,n:rows.filter(r=>r.category===c).length}));
const chart=data=><ResponsiveContainer><BarChart data={data}><XAxis dataKey="d" fontSize={11}/><YAxis allowDecimals={false} width={24}/><Tooltip/><Bar dataKey="n" name="Items" fill="#0f6b4b"/></BarChart></ResponsiveContainer>;
return <div className="wrap space-y-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-3xl">Welcome back</h1><p className="text-sm text-amber-800">Demo data: seeded samples and demo runs, not real detections.</p></div><Link className="btn" to="/analyze">Upload an image</Link></div>
<div className="grid gap-4 sm:grid-cols-2"><StatCard label="Images analyzed" value={rows.length}/><StatCard label="Recyclable items" value={rows.filter(r=>!['trash','organic'].includes(r.category)).length}/></div>
<div className="grid gap-4 lg:grid-cols-2"><ChartCard title="Category distribution">{chart(dist)}</ChartCard><ChartCard title="Weekly activity (sample)">{chart(week)}</ChartCard></div>
<Card><h2>Recent analyses</h2>{rows.length?rows.slice(0,4).map(r=><p key={r.id} className="flex justify-between border-t py-2 text-sm">{r.name}<Badge c={r.category}/></p>):<p>No analyses yet.</p>}</Card></div>}
