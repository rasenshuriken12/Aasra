import React,{useState} from 'react';
import {CalendarDays,Check} from 'lucide-react';
import {PageShell,card,btn} from '../components/AppNavbar';
export default function EventsPage(){
 const [joined,setJoined]=useState([]);
 const events=[['Morning Yoga','Daily 7 AM \u2022 Garden'],['Bhajan Evening','Sunday 5 PM \u2022 Community Hall'],['Free Health Camp','Last Saturday \u2022 Clinic'],['Story & Chai','Wednesday 4 PM \u2022 Library']];
 return(<PageShell title="Events" subtitle="Community events for senior citizens.">
  {events.map(([t,s])=><div key={t} className={card+" mb-4 flex flex-wrap gap-4 justify-between items-center"}>
   <div className="flex items-center gap-4"><span className="w-12 h-12 rounded-full bg-orange-100 text-[var(--color-accent-orange)] flex items-center justify-center shrink-0"><CalendarDays size={22}/></span><div><p className="font-black text-lg font-poppins">{t}</p><p className="text-[var(--color-gray-mid)]">{s}</p></div></div>
   <button className={btn} onClick={()=>setJoined(joined.includes(t)?joined.filter(x=>x!==t):[...joined,t])}>{joined.includes(t)?<span className="flex items-center gap-1"><Check size={14}/>Joined</span>:'Join'}</button>
  </div>)}
 </PageShell>);
}
