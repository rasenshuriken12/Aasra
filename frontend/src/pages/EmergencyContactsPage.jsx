
import React,{useState} from 'react';
import {Phone,MessageSquare,Trash2,Video,Stethoscope,Users,Plus} from 'lucide-react';
import {PageShell,card,btn} from '../components/AppNavbar';
export default function EmergencyContactsPage(){
 const [items,setItems]=useState(()=>JSON.parse(localStorage.getItem('aasra-contacts')||'[]'));
 const [doctors,setDoctors]=useState(()=>JSON.parse(localStorage.getItem('aasra-doctors')||'[]'));
 const save=n=>{setItems(n);localStorage.setItem('aasra-contacts',JSON.stringify(n));};
 const saveDoc=n=>{setDoctors(n);localStorage.setItem('aasra-doctors',JSON.stringify(n));};
 const wa=p=>'https://wa.me/91'+String(p).replace(/\D/g,'').slice(-10);
 const iconBtn="w-11 h-11 rounded-full bg-orange-50 text-[var(--color-accent-orange)] flex items-center justify-center hover:bg-orange-100 shrink-0";
 const row=(c,i,list,setter)=>(<div key={i} className="flex flex-wrap gap-3 items-center py-4 border-b border-[var(--color-gray-soft)] last:border-0">
  <input className="font-bold border border-[var(--color-gray-soft)] rounded-xl px-4 py-3 flex-1 min-w-[130px] outline-none focus:border-[var(--color-accent-orange)]" value={c.name} onChange={e=>setter(list.map((x,j)=>j===i?{...x,name:e.target.value}:x))}/>
  <input className="border border-[var(--color-gray-soft)] rounded-xl px-4 py-3 flex-1 min-w-[130px] outline-none focus:border-[var(--color-accent-orange)]" value={c.phone} onChange={e=>setter(list.map((x,j)=>j===i?{...x,phone:e.target.value}:x))}/>
  <a title="Call" className={iconBtn} href={'tel:'+c.phone}><Phone size={19}/></a>
  <a title="Message" className={iconBtn} href={'sms:'+c.phone}><MessageSquare size={19}/></a>
  <a title="WhatsApp" className={iconBtn} target="_blank" rel="noreferrer" href={wa(c.phone)}><Phone size={19}/></a>
  <a title="WhatsApp Video" className={iconBtn} target="_blank" rel="noreferrer" href={wa(c.phone)}><Video size={19}/></a>
  <button title="Delete" className="w-11 h-11 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0" onClick={()=>setter(list.filter((_,j)=>j!==i))}><Trash2 size={19}/></button>
 </div>);
 return(<PageShell title="Contacts" subtitle="Family, friends and your doctor — one tap to call or message.">
  <section className={card+" mb-6"}>
   <h2 className="text-xl font-black font-poppins mb-2 flex items-center gap-3"><Users className="text-[var(--color-accent-orange)]" size={24}/>Family & Friends</h2>
   {items.length?items.map((c,i)=>row(c,i,items,save)):<p className="text-[var(--color-gray-mid)] py-3">No contacts yet.</p>}
   <button className={btn+" mt-4"} onClick={()=>save([...items,{name:'Family',phone:'9876543210'}])}><span className="flex items-center gap-2"><Plus size={16}/>Add Contact</span></button>
  </section>
  <section className={card}>
   <h2 className="text-xl font-black font-poppins mb-2 flex items-center gap-3"><Stethoscope className="text-[var(--color-accent-orange)]" size={24}/>Doctor Contacts</h2>
   {doctors.length?doctors.map((c,i)=>row(c,i,doctors,saveDoc)):<p className="text-[var(--color-gray-mid)] py-3">No doctor added yet.</p>}
   <button className={btn+" mt-4"} onClick={()=>saveDoc([...doctors,{name:'Dr. Name',phone:'9876543210'}])}><span className="flex items-center gap-2"><Plus size={16}/>Add Doctor</span></button>
  </section>
 </PageShell>);
}
