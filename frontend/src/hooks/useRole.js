import {useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
import useAuth from './useAuth';
// Role from profiles.role, cached so navbar never flashes the wrong tabs.
export default function useRole(){
 const {user,loading}=useAuth();
 const [role,setRole]=useState(()=>localStorage.getItem('aasra-role')||null);
 useEffect(()=>{
  if(loading)return;
  if(!user){setRole(null);localStorage.removeItem('aasra-role');return;}
  supabase.from('profiles').select('role').eq('id',user.id).maybeSingle().then(({data})=>{
   const r=data?.role||user.user_metadata?.role||'senior';
   setRole(r);localStorage.setItem('aasra-role',r);
  });
 },[user?.id,loading]);
 return {role,loading,user};
}
export const badgeForHours=h=>h>=100?{name:'Legend of Kindness',next:null}:h>=50?{name:'Aasra Guardian',next:100}:h>=10?{name:'Care Champion',next:50}:{name:'Seva Star',next:10};
