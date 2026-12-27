import {createContext,useContext,useState,useCallback} from 'react';
const C=createContext(()=>{});export const useToast=()=>useContext(C);
export function ToastProvider({children}){const [msg,set]=useState('');
const show=useCallback(m=>{set(m);setTimeout(()=>set(''),2500)},[]);
return <C.Provider value={show}>{children}<div role="status" className="fixed bottom-4 right-4 z-50">{msg&&<p className="rounded-lg bg-ink px-4 py-3 text-sm text-white">{msg}</p>}</div></C.Provider>}
