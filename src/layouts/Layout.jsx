import {useState} from 'react';import {NavLink,Link,Outlet} from 'react-router-dom';import {Recycle,Menu} from 'lucide-react';
const links=[['dashboard','Dashboard'],['analyze','Analyze'],['history','History'],['learn','Learn'],['about','About']];
function Navbar(){const [open,set]=useState(false);return <header className="border-b border-ink/10 bg-white"><nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
<Link to="/" className="flex items-center gap-2 font-extrabold"><Recycle className="text-leaf"/>ReCycleAI</Link>
<button type="button" className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>set(!open)}><Menu/></button>
<div className={`${open?'flex':'hidden'} w-full flex-col gap-1 md:flex md:w-auto md:flex-row`}>{links.map(([to,t])=><NavLink key={to} to={'/'+to} onClick={()=>set(false)} className={({isActive})=>`rounded-lg px-3 py-2 text-sm font-semibold ${isActive?'bg-mint text-leaf':'hover:bg-paper'}`}>{t}</NavLink>)}</div></nav></header>}
const Footer=()=><footer className="bg-ink px-5 py-8 text-center text-sm text-white/80">ReCycleAI, a portfolio project. Check local rules before disposing of waste.</footer>;
export default function Layout(){return <div className="flex min-h-screen flex-col"><Navbar/><main className="flex-1"><Outlet/></main><Footer/></div>}
