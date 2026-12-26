import {useState,useEffect,useCallback} from 'react';
const KEY='aasra-settings';const DEF={textSize:'normal',highContrast:false,language:'english',readMode:false};
export function loadSettings(){try{return {...DEF,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return DEF}}
export function applySettings(c){const m={normal:'16px',large:'20px',xl:'24px'};document.documentElement.style.fontSize=m[c.textSize]||'16px';/* high contrast = colours only, never text size */document.documentElement.classList.toggle('high-contrast',!!c.highContrast);document.body.classList.toggle('high-contrast',!!c.highContrast);}
export default function useSettings(){const [config,setState]=useState(loadSettings);
 useEffect(()=>{applySettings(config)},[config]);
 useEffect(()=>{const h=e=>setState(e.detail);window.addEventListener('aasra-settings-change',h);return()=>window.removeEventListener('aasra-settings-change',h)},[]);
 const setConfig=useCallback(next=>{setState(prev=>{const v=typeof next==='function'?next(prev):next;localStorage.setItem(KEY,JSON.stringify(v));applySettings(v);window.dispatchEvent(new CustomEvent('aasra-settings-change',{detail:v}));return v})},[]);
 return [config,setConfig];}
