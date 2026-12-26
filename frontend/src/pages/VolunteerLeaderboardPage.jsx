import React,{useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
import {PageShell,card,btn} from '../components/AppNavbar';
import {badgeForHours} from '../hooks/useRole';
import {reviewOf,downloadCertificate} from '../components/VolunteerSessions';
import {Trophy,Award,Star,Clock,CalendarCheck,Download,MessageCircle} from 'lucide-react';
export default function VolunteerLeaderboardPage(){
 const [rows,setRows]=useState([]);const [me,setMe]=useState(null);const [reviews,setReviews]=useState([]);const [loading,setLoading]=useState(true);
 useEffect(()=>{(async()=>{
  const {data:{user}}=await supabase.auth.getUser();setMe(user);
  const {data:vols}=await supabase.from('profiles').select('*').eq('role','volunteer');
  const {data:sess}=await supabase.from('sessions').select('*').eq('status','completed');
  const agg={};(sess||[]).forEach(s=>{if(!s.volunteer_id)return;agg[s.volunteer_id]=agg[s.volunteer_id]||{sessions:0,hours:0};agg[s.volunteer_id].sessions++;agg[s.volunteer_id].hours+=Number(s.duration_hours)||0;});
  const list=(vols||[]).map(v=>({...v,...(agg[v.id]||{sessions:0,hours:0})})).sort((a,b)=>b.hours-a.hours||b.sessions-a.sessions);
  setRows(list);
  const mine=(sess||[]).filter(s=>s.volunteer_id===user?.id);
  const seniorIds=[...new Set(mine.map(s=>s.senior_id).filter(Boolean))];let smap={};
  if(seniorIds.length){const {data:ps}=await supabase.from('profiles').select('id,full_name').in('id',seniorIds);(ps||[]).forEach(p=>smap[p.id]=p.full_name);}
  setReviews(mine.map(s=>({...reviewOf(s),senior:smap[s.senior_id]||'Senior Citizen',date:s.start_time})).filter(r=>r.text||r.rating));
  setLoading(false);
 })();},[]);
 const myRow=rows.find(r=>r.id===me?.id);
 return(<PageShell title="Leaderboard" subtitle="Volunteers who give their time with love for elders. No earnings, only seva and respect.">
  {myRow&&<section className={`${card} mb-6 !border-green-200 bg-green-50/50 flex flex-col sm:flex-row sm:items-center gap-4 justify-between`}>
   <div><h2 className="text-2xl font-black font-poppins">Your Certificate</h2>
   <p className="text-gray-600 font-medium mt-1">{myRow.sessions} sessions • {myRow.hours} hours • {badgeForHours(myRow.hours).name} • {badgeForHours(myRow.hours).progress}</p></div>
   <button onClick={()=>downloadCertificate({name:myRow.full_name,hours:myRow.hours,sessions:myRow.sessions,badge:badgeForHours(myRow.hours).name})} className={btn}><span className="inline-flex items-center gap-2"><Download size={16}/> Download Certificate</span></button>
  </section>}
  <section className={card}>
   <h2 className="text-2xl font-black font-poppins flex items-center gap-3 mb-5"><Trophy className="text-green-600"/> Top Volunteers</h2>
   {loading?<p className="font-bold text-gray-500">Loading leaderboard...</p>:rows.length?rows.map((v,i)=>(
    <div key={v.id} className={`flex flex-col sm:flex-row sm:items-center gap-4 py-5 border-b border-gray-100 last:border-0 ${v.id===me?.id?'bg-green-50 -mx-4 px-4 rounded-3xl':''}`}>
     <div className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center font-black text-xl ${i===0?'bg-green-600 text-white':i<3?'bg-green-100 text-green-800':'bg-gray-100 text-gray-600'}`}>{i+1}</div>
     <div className="flex-1 min-w-0">
      <p className="text-xl font-black font-poppins truncate">{v.full_name||'Aasra Volunteer'}{v.id===me?.id?' (You)':''}</p>
      <p className="font-bold text-green-700 inline-flex items-center gap-2 mt-1"><Award size={16}/>{badgeForHours(v.hours).name} • {badgeForHours(v.hours).progress}</p>
     </div>
     <div className="flex flex-wrap gap-x-5 gap-y-1 font-bold text-gray-600">
      <span className="inline-flex items-center gap-2"><CalendarCheck size={16} className="text-green-600"/>{v.sessions} sessions</span>
      <span className="inline-flex items-center gap-2"><Clock size={16} className="text-green-600"/>{v.hours} hrs</span>
      <span className="inline-flex items-center gap-2"><Star size={16} className="text-amber-500"/>{v.rating_avg?Number(v.rating_avg).toFixed(1):'-'}</span>
     </div>
    </div>)):<p className="text-gray-500 font-medium">No volunteers yet.</p>}
  </section>
  <section className={`${card} mt-6`}>
   <h2 className="text-2xl font-black font-poppins flex items-center gap-3 mb-4"><MessageCircle className="text-green-600"/> Senior Feedback & Reviews</h2>
   {reviews.length?reviews.map((r,i)=><div key={i} className="py-4 border-b border-gray-100 last:border-0">
     {r.rating&&<p className="flex gap-1">{[1,2,3,4,5].map(j=><Star key={j} size={17} className={j<=r.rating?'fill-amber-400 text-amber-400':'text-gray-300'}/>)}</p>}
     <p className="text-lg font-medium mt-1">“{r.text||'Rated this session.'}”</p>
     <p className="text-gray-500 font-bold mt-1">— {r.senior}</p></div>)
    :<p className="text-gray-500 font-medium">No elder reviews yet. Reviews submitted by elders after completed sessions will appear here and on Completed session cards.</p>}
  </section>
 </PageShell>);
}
