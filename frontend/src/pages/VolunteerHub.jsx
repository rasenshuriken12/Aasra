import React,{useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {supabase} from '../lib/supabase';
import {PageShell,card,btn,btnDark} from '../components/AppNavbar';
import {badgeForHours} from '../hooks/useRole';
import {Award,Star,Clock,CalendarCheck,ShieldCheck,AlertTriangle,MapPin,Siren,Upload} from 'lucide-react';
export default function VolunteerHub(){
 const navigate=useNavigate();
 const [profile,setProfile]=useState(null);
 const [stats,setStats]=useState({sessions:0,hours:0,rating:0});
 const [sos,setSos]=useState([]);
 const [available,setAvailable]=useState(()=>localStorage.getItem('aasra-volunteer-available')!=='off');
 const [verification,setVerification]=useState(()=>localStorage.getItem('aasra-volunteer-verification')||'pending');
 const toggleAvailable=()=>{const v=!available;setAvailable(v);localStorage.setItem('aasra-volunteer-available',v?'on':'off');};
 useEffect(()=>{(async()=>{
  const {data:{user}}=await supabase.auth.getUser();if(!user)return;
  const {data:p}=await supabase.from('profiles').select('*').eq('id',user.id).maybeSingle();setProfile(p);
  const loc=p?.location_data||{};
  if(loc.verification_status){setVerification(loc.verification_status);localStorage.setItem('aasra-volunteer-verification',loc.verification_status);}
  const {data:sessions}=await supabase.from('sessions').select('duration_hours,status').eq('volunteer_id',user.id);
  const done=(sessions||[]).filter(s=>s.status==='completed');
  setStats({sessions:done.length,hours:done.reduce((a,s)=>a+(Number(s.duration_hours)||0),0),rating:p?.rating_avg||0});
  const {data:req}=await supabase.from('service_requests').select('*').eq('status','pending').order('created_at',{ascending:false});
  setSos((req||[]).filter(r=>/sos|emergency/i.test(`${r.service_type} ${r.description||''}`)));
 })();},[]);
 const badge=badgeForHours(stats.hours);
 const uploadId=()=>{setVerification('uploaded');localStorage.setItem('aasra-volunteer-verification','uploaded');alert('ID uploaded for verification. Admin will verify it.');};
 const Tile=({icon:Icon,value,label})=>(<div className={`${card} text-center`}><Icon className="mx-auto text-[var(--color-accent-orange)]" size={30}/><p className="text-4xl font-black font-poppins mt-2">{value}</p><p className="font-bold text-gray-500 mt-1">{label}</p></div>);
 return(<PageShell title="Volunteer Dashboard" subtitle="Your sessions, hours, rating, badges and urgent SOS alerts.">
  {sos.length>0&&<section className="mb-6 rounded-[2rem] p-6 md:p-8 bg-red-50 border-2 border-red-300">
   <h2 className="text-2xl font-black font-poppins text-red-700 flex items-center gap-3"><Siren/> SOS Priority Alerts ({sos.length})</h2>
   {sos.map(r=><div key={r.id} className="mt-4 bg-white rounded-3xl p-5 border border-red-200 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
    <div><p className="text-lg font-bold">{r.description||'SOS emergency - immediate help needed'}</p>
    <p className="text-gray-500 font-medium flex items-center gap-2 mt-1"><MapPin size={16}/>{r.manual_address||'Location shared on accept'}</p></div>
    <button onClick={()=>navigate('/volunteer-sessions')} className="px-6 py-3 rounded-full bg-red-600 text-white font-bold uppercase text-xs tracking-widest shrink-0">Respond</button>
   </div>)}
  </section>}
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
   <Tile icon={CalendarCheck} value={stats.sessions} label="Sessions"/>
   <Tile icon={Clock} value={stats.hours} label="Hours"/>
   <Tile icon={Star} value={stats.rating?Number(stats.rating).toFixed(1):'-'} label="Rating"/>
   <div className={`${card} text-center`}><Award className="mx-auto text-amber-600" size={30}/><p className="text-4xl font-black font-poppins mt-2">{badge.name}</p><p className="font-bold text-gray-500 mt-1">Badge{badge.next?` - ${badge.next-stats.hours} hrs to next`:''}</p></div>
  </div>
  <div className="grid md:grid-cols-2 gap-6">
   <section className={card}>
    <h3 className="text-2xl font-black font-poppins mb-2">Availability</h3>
    <p className="text-gray-500 font-medium mb-5">{available?'You are available for new senior requests.':'You are off duty.'}</p>
    <div className="flex flex-wrap gap-3"><button onClick={toggleAvailable} className={available?btnDark:btn}>{available?'Go Off Duty':'Go Available'}</button>
    <button onClick={()=>navigate('/volunteer-sessions')} className={btn}>View Sessions</button></div>
   </section>
   <section className={card}>
    <h3 className="text-2xl font-black font-poppins flex items-center gap-3 mb-2">{verification==='verified'?<ShieldCheck className="text-green-600"/>:<AlertTriangle className="text-orange-500"/>} ID Verification</h3>
    <p className="text-lg font-bold capitalize">Status: {verification}</p>
    <p className="text-gray-500 font-medium my-4">Verified volunteers build trust with seniors and families.</p>
    {verification!=='verified'&&<button onClick={uploadId} className={btn}><span className="inline-flex items-center gap-2"><Upload size={16}/>{verification==='uploaded'?'Re-upload ID':'Upload ID'}</span></button>}
   </section>
  </div>
 </PageShell>);
}
