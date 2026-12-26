
import React,{useState} from 'react';
import {Pill,Trash2,Check,FileText,Plus} from 'lucide-react';
import {PageShell,card,btn,btnDark} from '../components/AppNavbar';
export default function MedicinePage(){
 const [items,setItems]=useState(()=>JSON.parse(localStorage.getItem('aasra-meds')||'[]'));
 const [report,setReport]=useState('');const [explained,setExplained]=useState('');
 const save=n=>{setItems(n);localStorage.setItem('aasra-meds',JSON.stringify(n));};
 const explain=()=>{const s=report.toLowerCase();const notes=[];if(s.includes('sugar')||s.includes('glucose')||s.includes('hba1c'))notes.push('Sugar report hai. Meetha kam karein, doctor se dawai confirm karein.');if(s.includes('bp')||s.includes('blood pressure'))notes.push('BP se sambandhit hai. Namak kam, roz BP check karein.');if(s.includes('cholesterol'))notes.push('Cholesterol zyada ho sakta hai. Talna-ghee kam karein, walk karein.');if(s.includes('hemoglobin')||s.includes('hb'))notes.push('Khoon ki kami check karein. Iron wala khana lein.');setExplained(notes.length?notes.join(' '):'Report samajhne ke liye doctor ko dikhayein. Koi dawai khud se na badlein.');};
 return(<PageShell title="Medicines" subtitle="Your daily medicines and simple health report explanation.">
  <section className={card+" mb-6"}>
   <h2 className="text-xl font-black font-poppins mb-4 flex items-center gap-3"><Pill className="text-[var(--color-accent-orange)]" size={24}/>Daily Medicines</h2>
   {items.length?items.map((m,i)=><div key={i} className="flex flex-wrap gap-3 items-center py-3 border-b border-[var(--color-gray-soft)] last:border-0">
    <input className="font-bold border border-[var(--color-gray-soft)] rounded-xl px-4 py-3 flex-1 min-w-[140px] outline-none focus:border-[var(--color-accent-orange)]" value={m.name} onChange={e=>save(items.map((x,j)=>j===i?{...x,name:e.target.value}:x))}/>
    <input className="border border-[var(--color-gray-soft)] rounded-xl px-4 py-3 outline-none focus:border-[var(--color-accent-orange)]" value={m.time} onChange={e=>save(items.map((x,j)=>j===i?{...x,time:e.target.value}:x))}/>
    <button className="text-green-600 font-bold flex items-center gap-1" onClick={()=>alert('Marked taken.')}><Check size={18}/>Taken</button>
    <button title="Delete" className="text-red-500" onClick={()=>save(items.filter((_,j)=>j!==i))}><Trash2 size={20}/></button>
   </div>):<p className="text-[var(--color-gray-mid)] mb-4">No medicines added yet.</p>}
   <button className={btn+" mt-4"} onClick={()=>save([...items,{name:'New Medicine',time:'9 AM'}])}><span className="flex items-center gap-2"><Plus size={16}/>Add Medicine</span></button>
  </section>
  <section className={card}>
   <h2 className="text-xl font-black font-poppins mb-4 flex items-center gap-3"><FileText className="text-[var(--color-accent-orange)]" size={24}/>Health Report Explainer</h2>
   <textarea value={report} onChange={e=>setReport(e.target.value)} placeholder="Paste your report text here (sugar, BP, cholesterol...)" className="w-full border border-[var(--color-gray-soft)] rounded-2xl p-4 mb-4 outline-none focus:border-[var(--color-accent-orange)]" rows={4}/>
   <button className={btnDark} onClick={explain}>Explain Simply</button>
   {explained&&<p className="mt-4 bg-orange-50 border border-orange-100 rounded-2xl p-4 font-medium">{explained}</p>}
  </section>
 </PageShell>);
}
