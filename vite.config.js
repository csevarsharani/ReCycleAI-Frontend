import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
 plugins:[react()],
 server:{
  proxy:{
   '/api/v1':{
    target:'https://recycleai-backend-1.onrender.com',
    changeOrigin:true,
    secure:true,
   },
  },
 },
 preview:{
  proxy:{
   '/api/v1':{
    target:'https://recycleai-backend-1.onrender.com',
    changeOrigin:true,
    secure:true,
   },
  },
 },
 build:{
  rollupOptions:{
   output:{
    manualChunks:{
     react:['react','react-dom','react-router-dom'],
     charts:['recharts'],
     icons:['lucide-react'],
    },
   },
  },
 },
});
