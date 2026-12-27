import {Routes,Route,Link} from 'react-router-dom';
import Layout from './layouts/Layout';import Landing from './pages/Landing';import Dashboard from './pages/Dashboard';
import Analyze from './pages/Analyze';import History from './pages/History';import Learn from './pages/Learn';import About from './pages/About';
export default function App(){return <Routes><Route element={<Layout/>}>
<Route index element={<Landing/>}/><Route path="dashboard" element={<Dashboard/>}/><Route path="analyze" element={<Analyze/>}/>
<Route path="history" element={<History/>}/><Route path="learn" element={<Learn/>}/><Route path="about" element={<About/>}/>
<Route path="*" element={<div className="wrap">Page not found. <Link className="underline" to="/">Go home</Link></div>}/>
</Route></Routes>}
