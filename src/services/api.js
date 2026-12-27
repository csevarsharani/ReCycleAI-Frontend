import axios from 'axios';
const http=axios.create({baseURL:import.meta.env.VITE_API_BASE_URL||'http://localhost:8000/api/v1',timeout:30000});
http.interceptors.response.use(r=>r.data,e=>Promise.reject(new Error(e.response?.data?.error?.message||'Cannot reach the analysis server.')));
export const api={
 health:()=>http.get('/health'),
 analyze:file=>{const f=new FormData();f.append('image',file);return http.post('/analyze',f)},
 history:params=>http.get('/history',{params}),
 historyItem:id=>http.get(`/history/${id}`),
 remove:id=>http.delete(`/history/${id}`),
 assistant:body=>http.post('/assistant',body)};
