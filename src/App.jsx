import {lazy,Suspense} from 'react';
import {Routes,Route,Link} from 'react-router-dom';
import Layout from './layouts/Layout';
import {Spinner} from './components/ui';

const Landing=lazy(()=>import('./pages/Landing'));
const Dashboard=lazy(()=>import('./pages/Dashboard'));
const Analyze=lazy(()=>import('./pages/Analyze'));
const History=lazy(()=>import('./pages/History'));
const HistoryDetail=lazy(()=>import('./pages/HistoryDetail'));
const Learn=lazy(()=>import('./pages/Learn'));
const About=lazy(()=>import('./pages/About'));

const loading=<div className="grid h-[60vh] place-items-center"><Spinner/></div>;

export default function App(){return <Suspense fallback={loading}><Routes><Route element={<Layout/>}>
<Route index element={<Landing/>}/><Route path="dashboard" element={<Dashboard/>}/><Route path="analyze" element={<Analyze/>}/>
<Route path="history" element={<History/>}/><Route path="history/:id" element={<HistoryDetail/>}/><Route path="learn" element={<Learn/>}/><Route path="about" element={<About/>}/>
<Route path="*" element={<div className="wrap">Page not found. <Link className="underline" to="/">Go home</Link></div>}/>
</Route></Routes></Suspense>}
