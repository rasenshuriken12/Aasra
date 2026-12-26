
import React,{useState} from 'react';
import {Music,Flower2,HeartPulse,BookOpen,UtensilsCrossed,Leaf,Newspaper,CalendarHeart} from 'lucide-react';
import {PageShell,card,btnDark} from '../components/AppNavbar';
const SECTIONS=[
 [Music,'Old Bollywood Songs',['Lag Ja Gale','Ajeeb Dastan Hai Yeh','Chura Liya Hai Tumne']],
 [Flower2,'Bhajans',['Om Jai Jagdish Hare','Vaishnav Jan To','Achyutam Keshavam']],
 [HeartPulse,'Health Tips',['Walk 20 minutes daily','Drink water every hour','Knee pain: warm compress']],
 [BookOpen,'Stories',['Ramayana: Hanuman','Panchatantra: Wise Rabbit','Motivational: Never Give Up']],
 [UtensilsCrossed,'Recipes',['Khichdi for elders','Moong dal soup','Ragi porridge']],
 [Leaf,'Home Remedies',['Haldi doodh for sleep','Ajwain for digestion','Tulsi tea for cough']],
 [Newspaper,'Daily News',['Weather: pleasant today','Health camp this Saturday','Pension update: check your bank']],
];
export default function HappyHeartsPage(){
 const [joined,setJoined]=useState([]);
 return(<PageShell title="Happy Hearts" subtitle="Songs, bhajans, stories, health and events — made for your peace of mind.">
  <div className="grid md:grid-cols-2 gap-6">
   {SECTIONS.map(([Icon,t,items])=><section key={t} className={card}><h2 className="text-xl font-black font-poppins mb-3 flex items-center gap-3"><Icon className="text-[var(--color-accent-orange)]" size={24}/>{t}</h2>{items.map(x=><div key={x} className="py-3 border-b border-[var(--color-gray-soft)] last:border-0 font-medium">{x}</div>)}</section>)}
   <section className={card}><h2 className="text-xl font-black font-poppins mb-3 flex items-center gap-3"><CalendarHeart className="text-[var(--color-accent-orange)]" size={24}/>Events</h2>
   {[['Morning Yoga','Daily 7 AM • Garden'],['Bhajan Evening','Sunday 5 PM • Community Hall'],['Free Health Camp','Last Saturday • Clinic']].map(([t,s])=><div key={t} className="flex items-center justify-between gap-3 py-3 border-b border-[var(--color-gray-soft)] last:border-0"><span><span className="font-bold block">{t}</span><span className="text-sm text-[var(--color-gray-mid)]">{s}</span></span><button className={btnDark} onClick={()=>setJoined([...joined,t])}>{joined.includes(t)?'Joined':'Join'}</button></div>)}
   </section>
  </div>
 </PageShell>);
}
