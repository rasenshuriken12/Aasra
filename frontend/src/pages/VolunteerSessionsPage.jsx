import React,{useCallback,useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
import {PageShell,card,btn,btnDark} from '../components/AppNavbar';
import {MapPin,Clock,Phone,User,Siren,CheckCircle,XCircle} from 'lucide-react';
const fmt=d=>d?new Date(d).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'Flexible';
export default function VolunteerSessionsPage(){
 const [tab,setTab]=useState('requested');
 const [requested,setRequested]=useState([]);const [accepted,setAccepted]=useState([]);
 const [user,setUser]=useState(null);const [busy,setBusy]=useState(null);const [loading,setLoading]=useState(true);
 const rejected=()=>{try{return JSON.parse(localStorage.getItem('aasra-rejected-requests')||'[]')}catch{return[]}};
 const load=useCallback(async()=>{
  const {data:{user:u}}=await supabase.auth.getUser();if(!u){setLoading(false);return;}setUser(u);
  const {data:req}=await supabase.from('service_requests').select('*').eq('status','pending').order('scheduled_at',{ascending:true});
  const {data:sess}=await supabase.from('sessions').select('*').eq('volunteer_id',u.id).eq('status','confirmed').order('start_time',{ascending:true});
  const ids=[...new Set([...(req||[]).map(r=>r.user_id),...(sess||[]).map(s=>s.senior_id)].filter(Boolean))];
  let map={};
  if(ids.length){const {data:ps}=await supabase.from('profiles').select('*').in('id',ids);(ps||[]).forEach(p=>map[p.id]=p);}
  const rej=rejected();
  setRequested((req||[]).filter(r=>!rej.includes(r.id)).map(r=>({...r,senior:map[r.user_id]})));
  setAccepted((sess||[]).map(s=>({...s,senior:map[s.senior_id]})));
  setLoading(false);
 },[]);
 useEffect(()=>{load();
  const ch=supabase.channel('volunteer-sessions-feed').on('postgres_changes',{event:'*',schema:'public',table:'service_requests'},load).subscribe();
  return ()=>supabase.removeChannel(ch);
 },[load]);
 const accept=async r=>{setBusy(r.id);
  const {error}=await supabase.from('service_requests').update({status:'accepted'}).eq('id',r.id).eq('status','pending');
  if(error){alert('Could not accept: '+error.message);setBusy(null);return;}
  const {error:e2}=await supabase.from('sessions').insert({senior_id:r.user_id,volunteer_id:user.id,start_time:r.scheduled_at||new Date().toISOString(),duration_hours:r.duration_hours||1,status:'confirmed'});
  if(e2)alert('Accepted, but session record failed: '+e2.message);else alert('Request accepted. Senior contact is now in Accepted tab.');
  setBusy(null);setTab('accepted');load();};
 const reject=r=>{const rej=[...rejected(),r.id];localStorage.setItem('aasra-rejected-requests',JSON.stringify(rej));setRequested(x=>x.filter(i=>i.id!==r.id));};
 const complete=async s=>{setBusy(s.id);
  const {error}=await supabase.from('sessions').update({status:'completed'}).eq('id',s.id);
  if(error)alert('Could not complete: '+error.message);else alert('Session completed. Hours and badge updated on Dashboard.');
  setBusy(null);load();};
 const seniorLine=(p,showContact)=>{const loc=p?.location_data||{};return(<>
   <p className="text-xl font-black font-poppins flex items-center gap-2"><User size={20} className="text-[var(--color-accent-orange)]"/>{p?.full_name||'Senior Citizen'}{loc.age?` - ${loc.age} years`:''}</p>
   {showContact&&<p className="text-gray-600 font-medium mt-2 flex flex-wrap gap-x-5 gap-y-1">
     {p?.phone_number&&<a href={`tel:${p.phone_number}`} className="inline-flex items-center gap-2 font-bold text-green-700"><Phone size={16}/>{p.phone_number}</a>}
     {(loc.address)&&<span className="inline-flex items-center gap-2"><MapPin size={16}/>{loc.address}</span>}
     {loc.health_issues&&<span>Health: {Array.isArray(loc.health_issues)?loc.health_issues.join(', '):loc.health_issues}</span>}
   </p>}</>);};
 return(<PageShell title="Sessions" subtitle="Requested help from seniors and your accepted sessions.">
  <div className="flex gap-2 p-2 bg-white rounded-full border border-[var(--color-gray-soft)] shadow-sm mb-6 max-w-md">
   {[['requested',`Requested (${requested.length})`],['accepted',`Accepted (${accepted.length})`]].map(([k,l])=>
   <button key={k} onClick={()=>setTab(k)} className={`flex-1 px-4 py-3 rounded-full font-bold uppercase text-xs tracking-widest whitespace-nowrap ${tab===k?'bg-gradient-to-r from-[var(--color-accent-orange)] to-[var(--color-accent-saffron)] text-white':'text-gray-500'}`}>{l}</button>)}
  </div>
  {loading?<p className="text-lg font-bold text-gray-500">Loading sessions...</p>:
  tab==='requested'?(requested.length?requested.map(r=>{const sos=/sos|emergency/i.test(`${r.service_type} ${r.description||''}`);return(
   <article key={r.id} className={`${card} mb-4 ${sos?'!border-red-300 bg-red-50/50':''}`}>
    {sos&&<p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-widest mb-3"><Siren size={14}/> SOS Priority</p>}
    {seniorLine(r.senior,false)}
    <p className="text-lg font-bold mt-3 capitalize">{(r.service_type||'help').replaceAll('_',' ')}</p>
    <p className="text-gray-600 font-medium mt-1">{r.description||'Companion help requested.'}</p>
    <p className="text-gray-500 font-bold mt-3 flex flex-wrap gap-x-5 gap-y-1"><span className="inline-flex items-center gap-2"><Clock size={16}/>{fmt(r.scheduled_at)} - {r.duration_hours||1} hr</span><span className="inline-flex items-center gap-2"><MapPin size={16}/>{r.manual_address||'Nearby'}</span></p>
    <div className="flex flex-wrap gap-3 mt-5">
     <button disabled={busy===r.id} onClick={()=>accept(r)} className={btn}><span className="inline-flex items-center gap-2"><CheckCircle size={16}/>{busy===r.id?'Accepting...':'Accept'}</span></button>
     <button onClick={()=>reject(r)} className={btnDark}><span className="inline-flex items-center gap-2"><XCircle size={16}/>Reject</span></button>
    </div>
   </article>)}):<div className={card}><p className="text-lg text-gray-500 font-medium">No requested sessions right now. New senior requests appear here live.</p></div>)
  :(accepted.length?accepted.map(s=>(
   <article key={s.id} className={`${card} mb-4`}>
    {seniorLine(s.senior,true)}
    <p className="text-lg font-bold mt-3">Companion Session</p>
    <p className="text-gray-500 font-bold mt-2 flex items-center gap-2"><Clock size={16}/>{fmt(s.start_time)} - {s.duration_hours||1} hr</p>
    <button disabled={busy===s.id} onClick={()=>complete(s)} className={`${btn} mt-5`}><span className="inline-flex items-center gap-2"><CheckCircle size={16}/>{busy===s.id?'Completing...':'Mark Complete'}</span></button>
   </article>)):<div className={card}><p className="text-lg text-gray-500 font-medium">No accepted sessions yet. Accept a request to see senior contact and address here.</p></div>)}
 </PageShell>);
}
