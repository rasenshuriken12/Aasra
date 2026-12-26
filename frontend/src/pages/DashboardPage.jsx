
import React,{useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {Calendar,Smile,Meh,Frown,ShieldCheck,Star,BadgeCheck,HeartHandshake,Repeat} from 'lucide-react';
import {supabase} from '../lib/supabase';
import {PageShell,card,btn,btnDark} from '../components/AppNavbar';
export default function DashboardPage(){
 const navigate=useNavigate();const [bookings,setBookings]=useState([]);const [scam,setScam]=useState('');const [mood,setMood]=useState('');
 useEffect(()=>{(async()=>{const {data:{user}}=await supabase.auth.getUser();if(user){const {data}=await supabase.from('service_requests').select('*').eq('user_id',user.id).order('created_at',{ascending:false});if(data)setBookings(data);}})();},[]);
 const repeat=async()=>{if(!bookings.length){alert('No previous booking yet.');return;}const b=bookings[0];const {data:{user}}=await supabase.auth.getUser();await supabase.from('service_requests').insert({user_id:user.id,service_type:b.service_type,description:'Same companion repeat: '+(b.description||''),scheduled_at:new Date(Date.now()+86400000).toISOString(),location_mode:'manual',status:'pending'});alert('Same companion requested for tomorrow.');};
 const checkScam=()=>{const s=scam.toLowerCase();const bad=['otp','blocked','kyc','lottery','prize','urgent','bank account','click link','password','pin'].some(k=>s.includes(k));alert(bad?'Likely FRAUD. OTP/PIN mat do, link mat kholo. Family ko call karo.':'No clear fraud signs. Still verify by calling the official number.');};
 const saveMood=m=>{setMood(m);const today=new Date().toISOString().split('T')[0];const log=JSON.parse(localStorage.getItem('aasra-mood')||'{}');log[today]=m;localStorage.setItem('aasra-mood',JSON.stringify(log));const sad=Object.values(log).filter(v=>v==='sad').length;if(m==='sad'&&sad>2){const nums=JSON.parse(localStorage.getItem('aasra-contacts')||'[]').map(c=>c.phone).join(',');alert('Sad mood for over 2 days. Notifying volunteer and family.');if(nums)window.location.href='sms:'+nums+'?body='+encodeURIComponent('Aasra: Elder feeling sad for over 2 days, please call and check.');}else alert('Mood saved.');};
 return(<PageShell title="Dashboard" subtitle="Your bookings, mood, safety and volunteers — all in one place.">
  <div className="flex flex-wrap gap-3 mb-8">
   <button onClick={()=>navigate('/senior-hub')} className={btn}><span className="flex items-center gap-2"><HeartHandshake size={16}/>Request a Companion</span></button>
   <button onClick={repeat} className={btnDark}><span className="flex items-center gap-2"><Repeat size={16}/>Same Companion</span></button>
  </div>
  <section className={card+" mb-6"}>
   <h2 className="text-xl font-black font-poppins mb-4 flex items-center gap-3"><Calendar className="text-[var(--color-accent-orange)]" size={24}/>My Bookings</h2>
   {bookings.length?bookings.slice(0,8).map(b=><div key={b.id} className="py-4 border-b border-[var(--color-gray-soft)] last:border-0 flex justify-between flex-wrap gap-2"><span className="font-bold capitalize">{b.service_type}</span><span className="text-sm text-[var(--color-gray-mid)] capitalize">{b.status} • {b.scheduled_at?new Date(b.scheduled_at).toLocaleString():''}</span></div>):<p className="text-[var(--color-gray-mid)]">No bookings yet.</p>}
  </section>
  <div className="grid md:grid-cols-2 gap-6">
   <section className={card}>
    <h2 className="text-xl font-black font-poppins mb-4">How are you today?</h2>
    <div className="flex gap-3">{[['happy',Smile,'Happy'],['neutral',Meh,'Okay'],['sad',Frown,'Sad']].map(([m,Icon,l])=><button key={m} onClick={()=>saveMood(m)} className={`flex-1 py-4 rounded-2xl border-2 font-bold flex flex-col items-center gap-2 ${mood===m?'border-[var(--color-accent-orange)] bg-orange-50 text-[var(--color-accent-orange)]':'border-[var(--color-gray-soft)] text-[var(--color-gray-mid)]'}`}><Icon size={28}/>{l}</button>)}</div>
   </section>
   <section className={card}>
    <h2 className="text-xl font-black font-poppins mb-4 flex items-center gap-3"><ShieldCheck className="text-[var(--color-accent-orange)]" size={24}/>Scam Shield</h2>
    <textarea value={scam} onChange={e=>setScam(e.target.value)} placeholder="Paste suspicious SMS / message here" className="w-full border border-[var(--color-gray-soft)] rounded-2xl p-4 mb-4 outline-none focus:border-[var(--color-accent-orange)]" rows={3}/>
    <button onClick={checkScam} className={btnDark}>Check Message</button>
   </section>
  </div>
  <h2 className="text-xl font-black font-poppins mt-10 mb-4">Your Volunteers</h2>
  <div className="grid sm:grid-cols-3 gap-5">{[['Priya Sharma','4.9','Companionship, Walking'],['Rahul Verma','4.8','Tech Help, Doctor Visits'],['Sneha Patil','5.0','Medicine, Events']].map(([n,r,s])=><div key={n} className={card+" text-center"}><div className="w-16 h-16 mx-auto rounded-full bg-orange-50 text-[var(--color-accent-orange)] flex items-center justify-center text-2xl font-black font-poppins">{n[0]}</div><p className="font-black font-poppins mt-4 flex items-center justify-center gap-1">{n}<BadgeCheck size={18} className="text-green-600"/></p><p className="text-[var(--color-accent-orange)] font-bold flex items-center justify-center gap-1 mt-1"><Star size={16} fill="currentColor"/>{r} • Verified</p><p className="text-sm text-[var(--color-gray-mid)] mt-1">{s}</p></div>)}</div>
 </PageShell>);
}
