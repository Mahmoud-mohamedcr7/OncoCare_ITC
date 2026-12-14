import { initialMsgs, initialRows, initialNotes, initialFiles } from '../data/mock.js';
import { useEffect, useState } from 'react';
const prefix='oncocare.demo.v1.';
export function useDemoData(key, fallback){
 const read=()=>{let v;try{v=JSON.parse(localStorage.getItem(prefix+key)) ?? fallback;}catch{v=fallback;}return key==='files'?v.map((f,i)=>({...f,id:f.id??`legacy-${i}-${f.name}`})):v;};
 const [value,setValue]=useState(read);
 useEffect(()=>{const sync=e=>{if(!e.key||e.key===prefix+key)setValue(read());};window.addEventListener('storage',sync);window.addEventListener('oncocare-demo',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('oncocare-demo',sync);};},[key]);
 const update=next=>{const v=typeof next==='function'?next(read()):next;localStorage.setItem(prefix+key,JSON.stringify(v));setValue(v);window.dispatchEvent(new Event('oncocare-demo'));};
 return [value,update];
}
export const seeds={msgs:initialMsgs,rows:initialRows,notes:initialNotes,files:initialFiles};
