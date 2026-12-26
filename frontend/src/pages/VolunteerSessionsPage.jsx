import React,{useEffect,useMemo,useRef,useState} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {PageShell,card} from '../components/AppNavbar';
import {useVolunteerSessions,SessionTabs,SessionCards,isSOS,fmt} from '../components/VolunteerSessions';
import {Map as MapIcon,CalendarDays,LocateFixed} from 'lucide-react';
const FALLBACK=[19.076,72.8777];
function coordsFor(item,center,i){
 const loc=item.senior?.location_data||{};
 const lat=Number(item.latitude||loc.latitude||loc.lat),lng=Number(item.longitude||loc.longitude||loc.lng);
 if(lat&&lng)return[lat,lng];
 const m=String(item.manual_address||loc.address||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
 if(m)return[Number(m[1]),Number(m[2])];
 // Demo placement within ~2km when request has no coordinates stored yet.
 const a=(i*137.5)%360*Math.PI/180,d=0.006+((i*7)%10)*0.0012;
 return[center[0]+Math.sin(a)*d,center[1]+Math.cos(a)*d];
}
function distKm(a,b){const R=6371,dLa=(b[0]-a[0])*Math.PI/180,dLo=(b[1]-a[1])*Math.PI/180;const x=Math.sin(dLa/2)**2+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(x));}
function NearbyMap({data}){
 const ref=useRef(null);const mapRef=useRef(null);const layerRef=useRef(null);
 const [center,setCenter]=useState(FALLBACK);const [locMsg,setLocMsg]=useState('Detecting your location...');
 const locate=()=>{if(!navigator.geolocation){setLocMsg('Location not supported, showing Mumbai.');return;}
  navigator.geolocation.getCurrentPosition(p=>{setCenter([p.coords.latitude,p.coords.longitude]);setLocMsg('Showing requests within 3 km of you.');},()=>setLocMsg('Location permission denied, showing Mumbai area.'),{timeout:8000});};
 useEffect(locate,[]);
 useEffect(()=>{
  if(!ref.current)return;
  if(!mapRef.current){mapRef.current=L.map(ref.current,{zoomControl:true}).setView(center,14);
   L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors'}).addTo(mapRef.current);
   layerRef.current=L.layerGroup().addTo(mapRef.current);}
  const map=mapRef.current;map.setView(center,14);layerRef.current.clearLayers();
  L.circle(center,{radius:3000,color:'#16a34a',weight:2,fillColor:'#16a34a',fillOpacity:.08}).addTo(layerRef.current);
  L.marker(center,{icon:L.divIcon({className:'aasra-pin',html:'<div style="background:#111827;color:#fff;border:3px solid #fff;border-radius:50%;width:22px;height:22px;box-shadow:0 2px 8px #0006"></div>',iconSize:[22,22]})}).addTo(layerRef.current).bindPopup('<b>You are here</b>');
  const points=[
   ...data.requested.map((r,i)=>({item:r,kind:isSOS(r)?'sos':'requested',color:isSOS(r)?'#dc2626':'#f97316',label:isSOS(r)?'SOS':'Requested',i})),
   ...data.accepted.map((s,i)=>({item:s,kind:'accepted',color:'#16a34a',label:'Accepted',i:i+50}))];
  points.forEach(({item,color,label,i})=>{
   const c=coordsFor(item,center,i);if(distKm(center,c)>3)return;
   const name=item.senior?.full_name||'Senior Citizen';
   const what=(item.service_type||'Companion Session').replaceAll('_',' ');
   L.marker(c,{icon:L.divIcon({className:'aasra-pin',html:`<div style="background:${color};border:3px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);width:26px;height:26px;box-shadow:0 2px 8px #0006"></div>`,iconSize:[26,26],iconAnchor:[13,26]})})
    .addTo(layerRef.current).bindPopup(`<b>${label}</b><br/>${name}<br/>${what}<br/>${item.manual_address||item.senior?.location_data?.address||'Nearby'}<br/>${distKm(center,c).toFixed(1)} km away`);
  });
  setTimeout(()=>map.invalidateSize(),200);
 },[center,data.requested,data.accepted]);
 return(<section className={`${card} mb-6 !p-4 md:!p-6`}>
  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-2">
   <div><h2 className="text-2xl font-black font-poppins">Nearby Requests Map</h2><p className="text-gray-500 font-medium">{locMsg}</p></div>
   <button onClick={locate} className="px-5 py-3 rounded-full bg-green-600 text-white font-bold uppercase text-xs tracking-widest inline-flex items-center gap-2"><LocateFixed size={16}/> My Location</button>
  </div>
  <div ref={ref} className="w-full h-[420px] rounded-[1.5rem] overflow-hidden border border-gray-200 z-0"/>
  <div className="flex flex-wrap gap-4 mt-4 px-2 font-bold text-sm">
   <span className="inline-flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-orange-500"/> Requested</span>
   <span className="inline-flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-green-600"/> Accepted</span>
   <span className="inline-flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-600"/> SOS</span>
   <span className="text-gray-500">Use + / − on map to zoom. Circle = 3 km.</span>
  </div>
 </section>);
}
function ShiftCalendar({data}){
 const now=new Date();const [ym,setYm]=useState([now.getFullYear(),now.getMonth()]);
 const [sel,setSel]=useState(now.toDateString());
 const items=useMemo(()=>[
  ...data.requested.map(r=>({date:r.scheduled_at,title:(r.service_type||'help').replaceAll('_',' '),who:r.senior?.full_name,kind:isSOS(r)?'SOS':'Requested',color:isSOS(r)?'bg-red-600':'bg-orange-500'})),
  ...data.accepted.map(s=>({date:s.start_time,title:'Companion Session',who:s.senior?.full_name,kind:'Accepted',color:'bg-green-600'})),
  ...data.completed.map(s=>({date:s.start_time,title:'Completed Session',who:s.senior?.full_name,kind:'Completed',color:'bg-gray-400'})),
 ].filter(x=>x.date),[data]);
 const [y,m]=ym;const first=new Date(y,m,1);const days=new Date(y,m+1,0).getDate();const blanks=first.getDay();
 const move=d=>{const n=new Date(y,m+d,1);setYm([n.getFullYear(),n.getMonth()]);};
 const dayItems=items.filter(x=>new Date(x.date).toDateString()===sel);
 return(<section className={`${card} mb-6`}>
  <div className="flex items-center justify-between gap-3 mb-5">
   <h2 className="text-2xl font-black font-poppins">Shift Calendar</h2>
   <div className="flex items-center gap-2"><button onClick={()=>move(-1)} className="w-11 h-11 rounded-full bg-green-50 text-green-700 font-black">‹</button>
   <span className="font-black min-w-36 text-center">{first.toLocaleString([],{month:'long',year:'numeric'})}</span>
   <button onClick={()=>move(1)} className="w-11 h-11 rounded-full bg-green-50 text-green-700 font-black">›</button></div>
  </div>
  <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center font-bold text-gray-400 text-xs uppercase">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><div key={d} className="py-2">{d}</div>)}</div>
  <div className="grid grid-cols-7 gap-1 sm:gap-2">
   {Array.from({length:blanks}).map((_,i)=><div key={'b'+i}/>)}
   {Array.from({length:days},(_,i)=>i+1).map(d=>{const date=new Date(y,m,d);const ds=date.toDateString();const di=items.filter(x=>new Date(x.date).toDateString()===ds);
    return(<button key={d} onClick={()=>setSel(ds)} className={`min-h-14 sm:min-h-20 rounded-2xl border p-1.5 text-left ${sel===ds?'border-green-600 bg-green-50':'border-gray-100 bg-gray-50/60'}`}>
     <span className="font-black">{d}</span>
     <span className="flex flex-wrap gap-1 mt-1">{di.slice(0,4).map((x,j)=><span key={j} className={`w-2.5 h-2.5 rounded-full ${x.color}`}/>)}</span>
     {di.length>0&&<span className="hidden sm:block text-[11px] font-bold text-gray-500 mt-1">{di.length} shift{di.length>1?'s':''}</span>}
    </button>);})}
  </div>
  <h3 className="text-xl font-black font-poppins mt-6 mb-3">{sel}</h3>
  {dayItems.length?dayItems.map((x,i)=><div key={i} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0"><span className={`w-3.5 h-3.5 rounded-full shrink-0 ${x.color}`}/><div><p className="font-bold capitalize">{x.title} — {x.who||'Senior Citizen'}</p><p className="text-gray-500 font-medium">{x.kind} • {fmt(x.date)}</p></div></div>)
   :<p className="text-gray-500 font-medium">No shifts on this day. Tap a date with a dot to see shifts.</p>}
 </section>);
}
export default function VolunteerSessionsPage(){
 const data=useVolunteerSessions();const [tab,setTab]=useState('requested');const [view,setView]=useState('map');
 return(<PageShell title="Sessions" subtitle="Map and calendar of nearby help, plus requested, accepted and completed sessions with elder reviews.">
  <div className="flex gap-2 p-2 bg-white rounded-full border border-[var(--color-gray-soft)] shadow-sm mb-6 max-w-md">
   {[['map','Map View',MapIcon],['calendar','Calendar View',CalendarDays]].map(([k,l,Icon])=>
   <button key={k} onClick={()=>setView(k)} className={`flex-1 px-4 py-3 rounded-full font-bold uppercase text-xs tracking-widest whitespace-nowrap inline-flex items-center justify-center gap-2 ${view===k?'bg-gradient-to-r from-green-600 to-emerald-600 text-white':'text-gray-500'}`}><Icon size={16}/>{l}</button>)}
  </div>
  {view==='map'?<NearbyMap data={data}/>:<ShiftCalendar data={data}/>}
  <SessionTabs tab={tab} setTab={setTab} counts={{requested:data.requested.length,accepted:data.accepted.length,completed:data.completed.length}}/>
  {data.loading?<p className="text-lg font-bold text-gray-500">Loading sessions...</p>:<SessionCards tab={tab} data={data} busy={data.busy} accept={data.accept} reject={data.reject} complete={data.complete}/>}
 </PageShell>);
}
