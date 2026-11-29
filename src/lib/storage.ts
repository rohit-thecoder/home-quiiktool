import type {Result} from "./calculators";
export type Saved={id:string;slug:string;name:string;date:string;inputs:Record<string,string>;result:Result};
const key="home-quiiktool-projects-v1";
export function loadProjects():Saved[]{try{const x=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(x)?x.filter((p:Saved)=>p&&typeof p.id==="string"&&typeof p.name==="string"&&typeof p.slug==="string"&&Array.isArray(p.result?.rows)&&p.result.rows.every(r=>typeof r.label==="string"&&(typeof r.value==="number"||typeof r.value==="string")&&typeof r.unit==="string")):[]}catch{return []}}
export function saveProject(slug:string,name:string,inputs:Record<string,string>,result:Result){const p={id:crypto.randomUUID(),slug,name,date:new Date().toISOString(),inputs,result};localStorage.setItem(key,JSON.stringify([p,...loadProjects()].slice(0,100)))}
export function deleteProject(id:string){localStorage.setItem(key,JSON.stringify(loadProjects().filter(p=>p.id!==id)))}
