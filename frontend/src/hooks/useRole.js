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
export const BADGES=[{name:'Little Spark',hours:10},{name:'Gentle Soul',hours:60},{name:'Guiding Light',hours:100},{name:'Radiant Spirit',hours:160},{name:'Eternal Star',hours:250}];
export const badgeForHours=(h=0)=>{const hours=Number(h)||0;const earned=[...BADGES].reverse().find(b=>hours>=b.hours);const next=BADGES.find(b=>hours<b.hours);return{name:earned?earned.name:'On the way to Little Spark',next:next?next.hours:null,nextName:next?next.name:null,progress:next?`${hours} / ${next.hours} hours to ${next.name}`:'Highest badge earned'};};
