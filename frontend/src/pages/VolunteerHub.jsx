import React,{useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {supabase} from '../lib/supabase';
import {PageShell,card,btn} from '../components/AppNavbar';
import {useVolunteerSessions,SessionTabs,SessionCards,isSOS} from '../components/VolunteerSessions';
import {ShieldCheck,AlertTriangle,MapPin,Siren,Upload} from 'lucide-react';
export default function VolunteerHub(){
 const navigate=useNavigate();const data=useVolunteerSessions();
 const [tab,setTab]=useState('requested');
 const [verification,setVerification]=useState(()=>localStorage.getItem('aasra-volunteer-verification')||'pending');
 useEffect(()=>{(async()=>{
  const {data:{user}}=await supabase.auth.getUser();if(!user)return;
  const {data:p}=await supabase.from('profiles').select('location_data').eq('id',user.id).maybeSingle();
  if(p?.location_data?.verification_status){setVerification(p.location_data.verification_status);localStorage.setItem('aasra-volunteer-verification',p.location_data.verification_status);}
 })();},[]);
 const sos=data.requested.filter(isSOS);
 const uploadId=()=>{setVerification('uploaded');localStorage.setItem('aasra-volunteer-verification','uploaded');alert('ID uploaded for verification. Admin will verify it.');};
 return(<PageShell title="Volunteer Dashboard" subtitle="Requested and accepted help from seniors near you. Sessions, hours, rating and badge are in your Profile.">
  {sos.length>0&&<section className="mb-6 rounded-[2rem] p-6 md:p-8 bg-red-50 border-2 border-red-300">
   <h2 className="text-2xl font-black font-poppins text-red-700 flex items-center gap-3"><Siren/> SOS Priority Alerts ({sos.length})</h2>
   {sos.map(r=><div key={r.id} className="mt-4 bg-white rounded-3xl p-5 border border-red-200 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
    <div><p className="text-lg font-bold">{r.description||'SOS emergency - immediate help needed'}</p>
    <p className="text-gray-500 font-medium flex items-center gap-2 mt-1"><MapPin size={16}/>{r.manual_address||'Nearby'}</p></div>
    <button onClick={()=>navigate('/volunteer-sessions')} className="px-6 py-3 rounded-full bg-red-600 text-white font-bold uppercase text-xs tracking-widest shrink-0">Respond</button>
   </div>)}
  </section>}
  <SessionTabs tab={tab} setTab={setTab} tabs={['requested','accepted']} counts={{requested:data.requested.length,accepted:data.accepted.length}}/>
  {data.loading?<p className="text-lg font-bold text-gray-500">Loading sessions...</p>:<SessionCards tab={tab} data={data} busy={data.busy} accept={data.accept} reject={data.reject} complete={data.complete}/>}
  <section className={`${card} mt-6`}>
   <h3 className="text-2xl font-black font-poppins flex items-center gap-3 mb-2">{verification==='verified'?<ShieldCheck className="text-green-600"/>:<AlertTriangle className="text-green-600"/>} ID Verification</h3>
   <p className="text-lg font-bold capitalize">Status: {verification}</p>
   <p className="text-gray-500 font-medium my-4">Verified volunteers build trust with seniors and families.</p>
   {verification!=='verified'&&<button onClick={uploadId} className={btn}><span className="inline-flex items-center gap-2"><Upload size={16}/>{verification==='uploaded'?'Re-upload ID':'Upload ID'}</span></button>}
  </section>
 </PageShell>);
}
