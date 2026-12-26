import React,{useState} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {Settings,User,LogOut,Menu,X} from 'lucide-react';
import {supabase} from '../lib/supabase';
import SettingsModal from './SettingsModal';
import useSettings from '../hooks/useSettings';
import useRole from '../hooks/useRole';
const SENIOR_LINKS=[['Home','/'],['Dashboard','/dashboard'],['Medicines','/medicine'],['Happy Hours','/happy-hours'],['Contacts','/emergency-contacts']];
const VOLUNTEER_LINKS=[['Dashboard','/volunteer-hub'],['Sessions','/volunteer-sessions'],['Leaderboard','/volunteer-leaderboard'],['Profile','/profile']];
export default function AppNavbar(){
 const navigate=useNavigate();const {pathname}=useLocation();
 const [open,setOpen]=useState(false);const [settings,setSettings]=useState(false);
 const [config,setConfig]=useSettings();
 const {role}=useRole();const LINKS=role==='volunteer'?VOLUNTEER_LINKS:SENIOR_LINKS;
 const go=p=>{navigate(p);setOpen(false);};
 const signOut=async()=>{await supabase.auth.signOut();navigate('/',{replace:true});};
 return(<>
  <nav style={role==='volunteer'?{'--color-accent-orange':'#16A34A','--color-accent-saffron':'#059669'}:undefined} className="fixed top-6 left-0 right-0 z-50 px-4 md:px-6">
   <div className="max-w-6xl mx-auto bg-white/70 backdrop-blur-xl border border-white/40 rounded-full pl-6 pr-3 md:px-8 py-3 flex items-center justify-between gap-4 shadow-lg shadow-[var(--color-primary-black)]/5 whitespace-nowrap">
    <button onClick={()=>go(role==='volunteer'?'/volunteer-hub':'/')} className="text-xl md:text-2xl font-black tracking-tight text-[var(--color-primary-black)] font-poppins shrink-0">Aasra</button>
    <div className="hidden lg:flex items-center gap-7 whitespace-nowrap">
     {LINKS.map(([t,p])=><button key={p} onClick={()=>go(p)} className={`text-[11px] font-bold uppercase tracking-[0.18em] whitespace-nowrap py-1 border-b-2 ${(pathname===p||(p==='/happy-hours'&&pathname==='/happy-hearts'))?'text-[var(--color-accent-orange)] border-[var(--color-accent-orange)]':'text-[var(--color-gray-mid)] border-transparent hover:text-[var(--color-primary-black)]'}`}>{t}</button>)}
    </div>
    <div className="flex items-center gap-1 shrink-0">
     <button title="Settings" onClick={()=>setSettings(true)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white text-[var(--color-primary-black)]"><Settings size={18}/></button>
     <button title="Profile" aria-label="Profile" onClick={()=>go('/profile')} className={`h-10 px-3 rounded-full bg-gradient-to-r from-[var(--color-accent-orange)] to-[var(--color-accent-saffron)] text-white flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider shrink-0 ${pathname==='/profile'?'ring-2 ring-[var(--color-primary-black)] ring-offset-1':''}`}><User size={18}/><span>Profile</span></button>
     <button title="Sign Out" onClick={signOut} className="hidden md:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--color-primary-black)] to-[#1E293B] text-white text-[10px] font-bold uppercase tracking-widest rounded-full"><LogOut size={14}/>Sign Out</button>
     <button title="Menu" onClick={()=>setOpen(!open)} className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center">{open?<X size={22}/>:<Menu size={22}/>}</button>
    </div>
   </div>
   {open&&<div className="lg:hidden absolute top-full left-4 right-4 mt-3 p-6 bg-white/95 backdrop-blur-xl border border-white/40 rounded-[2rem] shadow-2xl flex flex-col gap-4 text-center">
    {LINKS.map(([t,p])=><button key={p} onClick={()=>go(p)} className={`text-sm font-bold uppercase tracking-widest ${(pathname===p||(p==='/happy-hours'&&pathname==='/happy-hearts'))?'text-[var(--color-accent-orange)]':'text-[var(--color-gray-mid)]'}`}>{t}</button>)}
    {role!=='volunteer'&&<button onClick={()=>go('/profile')} className={`text-sm font-bold uppercase tracking-widest ${pathname==='/profile'?'text-[var(--color-accent-orange)]':'text-[var(--color-gray-mid)]'}`}>Profile</button>}
    <button onClick={()=>{setSettings(true);setOpen(false);}} className="text-sm font-bold uppercase tracking-widest">Settings</button>
    <button onClick={signOut} className="w-full py-4 bg-gradient-to-r from-[var(--color-primary-black)] to-[#1E293B] text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full">Sign Out</button>
   </div>}
  </nav>
  <SettingsModal isOpen={settings} onClose={()=>setSettings(false)} config={config} setConfig={setConfig}/>
 </>);
}
export function PageShell({title,subtitle,children}){
 const {role}=useRole();
 return(<div className={`${role==='volunteer'?'volunteer-theme ':''}min-h-screen bg-[var(--color-primary-white)] text-[var(--color-primary-black)] font-inter relative overflow-hidden pb-20`}>
  <div className="absolute inset-0 pointer-events-none opacity-50" style={{backgroundImage:`url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20L0 0h40L20 20zM0 40h40L20 20 0 40z' fill='%23FF7043' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E")`}}/>
  <AppNavbar/>
  <div className="h-32"/>
  <main className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
   <h1 className="text-3xl md:text-4xl font-black font-poppins tracking-tight">{title}</h1>
   {subtitle&&<p className="text-sm md:text-base font-medium text-[var(--color-gray-mid)] mt-2 mb-8">{subtitle}</p>}
   {children}
  </main>
 </div>);
}
export const card="bg-white rounded-[2rem] p-6 md:p-8 border border-[var(--color-gray-soft)] shadow-sm";
export const btn="px-7 py-3.5 bg-gradient-to-r from-[var(--color-accent-orange)] to-[var(--color-accent-saffron)] text-white text-[11px] font-bold uppercase tracking-widest rounded-full shadow-md hover:shadow-lg transition-all";
export const btnDark="px-7 py-3.5 bg-gradient-to-r from-[var(--color-primary-black)] to-[#1E293B] text-white text-[11px] font-bold uppercase tracking-widest rounded-full shadow-md hover:shadow-lg transition-all";
