import React,{useEffect,useRef,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {supabase} from '../lib/supabase';
import {PageShell,card,btn,btnDark} from '../components/AppNavbar';
import {badgeForHours} from '../hooks/useRole';
import {downloadCertificate,reviewOf} from '../components/VolunteerSessions';
import {Award,Camera,Download,Phone,Mail,MapPin,User,HeartPulse,Users,Ticket,CalendarCheck,Settings,LogOut,Pencil,Save,X,ShieldCheck,Home,Stethoscope,Pill,Droplet,AlertTriangle,Star} from 'lucide-react';
const input="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-[var(--color-accent-orange)] outline-none text-lg";
const label="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2";
export default function ProfilePage(){
 const navigate=useNavigate();const fileRef=useRef();
 const [user,setUser]=useState(null);const [profile,setProfile]=useState(null);const [edit,setEdit]=useState(false);const [saving,setSaving]=useState(false);
 const [photo,setPhoto]=useState(()=>localStorage.getItem('aasra-profile-photo')||'');
 const [vault,setVault]=useState(()=>{try{return JSON.parse(localStorage.getItem('aasra-vault')||'{}')}catch{return{}}});
 const [form,setForm]=useState({full_name:'',age:'',phone_number:'',email:'',address:'',live_alone:false,health_issues:'',additional_info:'',occupation:''});
 const [credits,setCredits]=useState(null);const [bookings,setBookings]=useState(0);const [contacts,setContacts]=useState([]);const [volStats,setVolStats]=useState({sessions:0,hours:0});const [skills,setSkills]=useState('');const [available,setAvailable]=useState(()=>localStorage.getItem('aasra-volunteer-available')!=='off');const [volReviews,setVolReviews]=useState([]);const toggleAvailable=()=>{const v=!available;setAvailable(v);localStorage.setItem('aasra-volunteer-available',v?'on':'off');};const isVol=profile?.role==='volunteer';
 useEffect(()=>{(async()=>{
  const {data:{user}}=await supabase.auth.getUser();if(!user){navigate('/auth');return;}setUser(user);
  const {data:p}=await supabase.from('profiles').select('*').eq('id',user.id).single();setProfile(p);
  const loc=p?.location_data||{};
  setForm({full_name:p?.full_name||user.user_metadata?.full_name||'',age:loc.age||'',phone_number:p?.phone_number||user.phone||'',email:loc.email||user.email||'',address:loc.address||'',live_alone:!!loc.live_alone,health_issues:Array.isArray(loc.health_issues)?loc.health_issues.join(', '):(loc.health_issues||''),additional_info:loc.additional_info||'',occupation:loc.occupation||''});
  if(loc.medical_vault)setVault(v=>({...loc.medical_vault,...v}));
  const localContacts=(()=>{try{return JSON.parse(localStorage.getItem('aasra-contacts')||'[]')}catch{return[]}})();
  setContacts(localContacts.length?localContacts:(loc.emergency_contacts||[]));setSkills(Array.isArray(loc.skills)?loc.skills.join(', '):(loc.skills||''));
  if(p?.role==='volunteer'){const {data:vs}=await supabase.from('sessions').select('duration_hours,status').eq('volunteer_id',user.id);const done=(vs||[]).filter(x=>x.status==='completed');setVolStats({sessions:done.length,hours:done.reduce((a,x)=>a+(Number(x.duration_hours)||0),0)});setVolReviews(done.map(x=>reviewOf(x)).filter(r=>r.text||r.rating));}
  const {data:c}=await supabase.from('credits').select('remaining_sessions').eq('user_id',user.id).single();if(c)setCredits(c.remaining_sessions);
  const {count}=await supabase.from('service_requests').select('*',{count:'exact',head:true}).eq('user_id',user.id);setBookings(count||0);
 })();},[]);
 const initials=(form.full_name||'Aasra User').split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
 const onPhoto=e=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{setPhoto(r.result);try{localStorage.setItem('aasra-profile-photo',r.result)}catch{alert('Photo too large to save on this device, preview only.')}};r.readAsDataURL(f);};
 const save=async()=>{setSaving(true);const loc={...(profile?.location_data||{}),age:form.age,email:form.email,address:form.address,live_alone:form.live_alone,health_issues:form.health_issues.split(',').map(s=>s.trim()).filter(Boolean),additional_info:form.additional_info,occupation:form.occupation,medical_vault:vault,skills:skills.split(',').map(x=>x.trim()).filter(Boolean)};
  localStorage.setItem('aasra-vault',JSON.stringify(vault));
  const {error}=await supabase.from('profiles').upsert({id:user.id,full_name:form.full_name,phone_number:form.phone_number,role:profile?.role||'senior',location_data:loc});
  setSaving(false);if(error)alert('Could not save: '+error.message);else{setEdit(false);alert('Profile saved successfully.');}};
 const signOut=async()=>{await supabase.auth.signOut();navigate('/',{replace:true});};
 const Field=({icon:Icon,t,v})=>(<div className="flex gap-4 py-4 border-b border-gray-100 last:border-0"><div className="w-12 h-12 shrink-0 rounded-2xl bg-orange-50 text-[var(--color-accent-orange)] flex items-center justify-center"><Icon size={22}/></div><div className="min-w-0"><p className="text-xs font-bold uppercase tracking-widest text-gray-400">{t}</p><p className="text-lg font-bold break-words mt-1">{v||'Not added yet'}</p></div></div>);
 return(<PageShell title="My Profile" subtitle={isVol?"Your volunteer profile, skills, verification and badges.":"Your details, medical vault and family contacts - all in one place."}>
  <section className={`${card} !p-0 overflow-hidden mb-6`}>
   <div className="h-28 md:h-36 bg-gradient-to-r from-[var(--color-accent-orange)] to-[var(--color-accent-saffron)]"/>
   <div className="px-6 md:px-10 pb-8 -mt-14 md:-mt-16 flex flex-col sm:flex-row sm:items-end gap-5">
    <div className="relative shrink-0">
     {photo?<img src={photo} alt={form.full_name} className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-4 border-white shadow-lg bg-white"/>:<div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-orange-400 to-amber-500 text-white flex items-center justify-center text-4xl md:text-5xl font-black font-poppins">{initials}</div>}
     <button onClick={()=>fileRef.current.click()} title="Change photo" className="absolute bottom-1 right-1 w-11 h-11 rounded-full bg-black text-white flex items-center justify-center shadow-lg"><Camera size={19}/></button>
     <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPhoto}/>
    </div>
    <div className="flex-1 min-w-0 pt-2">
     <h2 className="text-3xl md:text-4xl font-black font-poppins break-words">{form.full_name||'Aasra Member'}</h2>
     <p className="text-lg text-gray-500 mt-1 capitalize">{profile?.role||'Senior'}{form.age?` • ${form.age} years`:''}{form.live_alone?' • Lives alone':''}</p>
     <div className="flex flex-wrap gap-2 mt-4">
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 font-bold text-sm"><ShieldCheck size={16}/> Verified member</span>
      {profile?.rating_avg!=null&&<span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-700 font-bold text-sm"><Star size={16}/> {profile.rating_avg}</span>}
     </div>
    </div>
    <button onClick={()=>edit?save():setEdit(true)} disabled={saving} className={btn}>{edit?<span className="inline-flex items-center gap-2"><Save size={16}/>{saving?'Saving...':'Save Profile'}</span>:<span className="inline-flex items-center gap-2"><Pencil size={16}/>Edit Profile</span>}</button>
   </div>
  </section>

  {isVol?<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
   <div className={`${card} text-center`}><CalendarCheck className="mx-auto text-[var(--color-accent-orange)]" size={30}/><p className="text-4xl font-black font-poppins mt-2">{volStats.sessions}</p><p className="font-bold text-gray-500 mt-1">Sessions</p></div>
   <div className={`${card} text-center`}><Ticket className="mx-auto text-[var(--color-accent-orange)]" size={30}/><p className="text-4xl font-black font-poppins mt-2">{volStats.hours}</p><p className="font-bold text-gray-500 mt-1">Hours</p></div>
   <div className={`${card} text-center`}><Star className="mx-auto text-[var(--color-accent-orange)]" size={30}/><p className="text-4xl font-black font-poppins mt-2">{profile?.rating_avg?Number(profile.rating_avg).toFixed(1):'-'}</p><p className="font-bold text-gray-500 mt-1">Rating</p></div>
   <div className={`${card} text-center`}><Award className="mx-auto text-amber-600" size={30}/><p className="text-2xl md:text-3xl font-black font-poppins mt-2 leading-tight">{badgeForHours(volStats.hours).name}</p><p className="font-bold text-gray-500 mt-1">Badge</p><p className="font-bold text-green-700 mt-1">{badgeForHours(volStats.hours).progress}</p></div>
  </div>:  <div className="grid md:grid-cols-3 gap-4 mb-6">
   <div className={`${card} text-center`}><Ticket className="mx-auto text-[var(--color-accent-orange)]" size={30}/><p className="text-4xl font-black font-poppins mt-2">{credits??'—'}</p><p className="font-bold text-gray-500 mt-1">Free sessions left</p></div>
   <div className={`${card} text-center`}><CalendarCheck className="mx-auto text-[var(--color-accent-orange)]" size={30}/><p className="text-4xl font-black font-poppins mt-2">{bookings}</p><p className="font-bold text-gray-500 mt-1">Total bookings</p></div>
   <div className={`${card} text-center`}><Users className="mx-auto text-[var(--color-accent-orange)]" size={30}/><p className="text-4xl font-black font-poppins mt-2">{contacts.length}</p><p className="font-bold text-gray-500 mt-1">Family contacts</p></div>
  </div>

}

  <div className="grid lg:grid-cols-2 gap-6 items-start">
   <section className={card}>
    <h3 className="text-2xl font-black font-poppins flex items-center gap-3 mb-2"><User className="text-[var(--color-accent-orange)]"/> Personal Details</h3>
    {!edit?<>
     <Field icon={User} t="Full Name" v={form.full_name}/><Field icon={CalendarCheck} t="Age" v={form.age?form.age+' years':''}/>
     <Field icon={Phone} t="Phone Number" v={form.phone_number}/><Field icon={Mail} t="Email Address" v={form.email}/>
     <Field icon={MapPin} t="Saved Location / Address" v={form.address}/><Field icon={Home} t="Living" v={form.live_alone?'Lives alone':'Lives with family'}/>
     {form.occupation&&<Field icon={User} t="Occupation" v={form.occupation}/>}
     <Field icon={HeartPulse} t="Health Issues" v={form.health_issues}/><Field icon={ShieldCheck} t="Additional Info / Preferences" v={form.additional_info}/>
    </>:<div className="space-y-5 mt-5">
     {[['full_name','Full Name','text'],['age','Age','number'],['phone_number','Phone Number','tel'],['email','Email Address','email'],['occupation','Occupation (volunteers)','text']].map(([k,l,t])=><div key={k}><label className={label}>{l}</label><input type={t} className={input} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/></div>)}
     <div><label className={label}>Saved Location / Address</label><textarea rows="3" className={input} value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></div>
     <label className="flex items-center gap-3 text-lg font-bold"><input type="checkbox" className="w-6 h-6 accent-orange-500" checked={form.live_alone} onChange={e=>setForm({...form,live_alone:e.target.checked})}/> I live alone</label>
     <div><label className={label}>Health Issues (comma separated)</label><input className={input} placeholder="Diabetes, Blood Pressure" value={form.health_issues} onChange={e=>setForm({...form,health_issues:e.target.value})}/></div>
     <div><label className={label}>Additional Info / Preferences / Languages</label><textarea rows="3" className={input} value={form.additional_info} onChange={e=>setForm({...form,additional_info:e.target.value})}/></div>
    </div>}
   </section>

   <div className="space-y-6">
    {isVol?<section className={card}>
     <h3 className="text-2xl font-black font-poppins flex items-center gap-3 mb-2"><Award className="text-[var(--color-accent-orange)]"/> Volunteer Details</h3>
     {!edit?<>
      <Field icon={Award} t="Skills" v={skills}/><div className="flex items-center justify-between gap-4 py-4 border-b border-gray-100"><div><p className="text-xs font-bold uppercase tracking-widest text-gray-400">Availability</p><p className="text-lg font-bold mt-1">{available?'Available for requests':'Off duty'}</p></div><button onClick={toggleAvailable} role="switch" aria-checked={available} className={`w-16 h-9 rounded-full p-1 transition-colors shrink-0 ${available?'bg-green-600':'bg-gray-300'}`}><span className={`block w-7 h-7 rounded-full bg-white shadow transition-transform ${available?'translate-x-7':''}`}/></button></div>
      <Field icon={ShieldCheck} t="ID Verification" v={profile?.location_data?.verification_status||localStorage.getItem('aasra-volunteer-verification')||'pending'}/>
      <Field icon={Star} t="Badge" v={`${badgeForHours(volStats.hours).name} - ${badgeForHours(volStats.hours).progress}`}/>
     </>:<div className="space-y-5 mt-5"><div><label className={label}>Skills (comma separated)</label><input className={input} placeholder="Companionship, Medicine delivery, Tech help" value={skills} onChange={e=>setSkills(e.target.value)}/></div></div>}
     <button onClick={()=>downloadCertificate({name:form.full_name,hours:volStats.hours,sessions:volStats.sessions,badge:badgeForHours(volStats.hours).name})} className={`${btn} w-full mt-5`}><span className="inline-flex items-center gap-2"><Download size={16}/> Download Certificate</span></button>
     <h4 className="text-xl font-black font-poppins mt-7 mb-2">Senior Feedback & Reviews</h4>
     {volReviews.length?volReviews.map((r,i)=><div key={i} className="py-3 border-b border-gray-100 last:border-0">{r.rating&&<p className="flex gap-1">{[1,2,3,4,5].map(j=><Star key={j} size={16} className={j<=r.rating?'fill-amber-400 text-amber-400':'text-gray-300'}/>)}</p>}<p className="font-medium mt-1">{r.text||'Rated this session.'}</p></div>):<p className="text-gray-500 font-medium">No elder reviews yet.</p>}
    </section>:<section className={card}>
     <h3 className="text-2xl font-black font-poppins flex items-center gap-3 mb-2"><HeartPulse className="text-[var(--color-accent-orange)]"/> Medical Vault</h3>
     <p className="text-gray-500 font-medium mb-4">Shown to your companion and family in an emergency.</p>
     {!edit?<>
      <Field icon={Droplet} t="Blood Group" v={vault.blood}/><Field icon={HeartPulse} t="Diseases" v={vault.diseases}/>
      <Field icon={AlertTriangle} t="Allergies" v={vault.allergies}/><Field icon={Pill} t="Regular Medicines" v={vault.medicines}/>
      <Field icon={Stethoscope} t="Doctor" v={vault.doctor}/>
     </>:<div className="space-y-5">{[['blood','Blood Group'],['diseases','Diseases'],['allergies','Allergies'],['medicines','Regular Medicines'],['doctor','Doctor Name & Phone']].map(([k,l])=><div key={k}><label className={label}>{l}</label><input className={input} value={vault[k]||''} onChange={e=>setVault({...vault,[k]:e.target.value})}/></div>)}</div>}
    </section>}

    {!isVol&&<section className={card}>
     <div className="flex items-center justify-between gap-3"><h3 className="text-2xl font-black font-poppins flex items-center gap-3"><Users className="text-[var(--color-accent-orange)]"/> Family Contacts</h3><button onClick={()=>navigate('/emergency-contacts')} className="text-sm font-black uppercase tracking-widest text-[var(--color-accent-orange)]">Manage</button></div>
     {contacts.length?contacts.slice(0,5).map((c,i)=><div key={i} className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0"><div className="w-12 h-12 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-black text-lg">{(c.name||'?')[0]}</div><div className="flex-1 min-w-0"><p className="text-lg font-bold truncate">{c.name||'Contact'}</p><p className="text-gray-500">{c.phone||c.email||''}</p></div>{c.phone&&<a href={`tel:${c.phone}`} className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center"><Phone size={20}/></a>}</div>):<p className="text-lg text-gray-500 py-4">No family contacts added yet.</p>}
    </section>}

    <section className={card}>
     <h3 className="text-2xl font-black font-poppins flex items-center gap-3 mb-5"><Settings className="text-[var(--color-accent-orange)]"/> Quick Settings</h3>
     <div className="grid sm:grid-cols-2 gap-3">
      {(isVol?[['Dashboard','/volunteer-hub'],['Sessions','/volunteer-sessions'],['Leaderboard','/volunteer-leaderboard']]:[['Dashboard','/dashboard'],['Medicines','/medicine'],['Contacts','/emergency-contacts'],['Happy Hours','/happy-hours']]).map(([t,p])=><button key={p} onClick={()=>navigate(p)} className="px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 font-bold text-lg text-left hover:border-orange-300">{t}</button>)}
     </div>
     <p className="text-gray-500 mt-4">Text size, language and high contrast are in the Settings gear in the top bar.</p>
     <button onClick={signOut} className={`${btnDark} w-full mt-6 !py-4`}><span className="inline-flex items-center gap-2"><LogOut size={17}/> Sign Out</span></button>
    </section>
   </div>
  </div>
 </PageShell>);
}
