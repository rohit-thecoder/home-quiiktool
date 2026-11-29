"use client";
import {useSyncExternalStore} from "react";
import Link from "next/link";
import {loadProjects,deleteProject,type Saved} from "../lib/storage";
import {display} from "../lib/calculators";
let cache:Saved[]|null=null;const empty:Saved[]=[];const listeners=new Set<()=>void>();function subscribe(fn:()=>void){listeners.add(fn);return ()=>{listeners.delete(fn)}}function snapshot(){return cache??(cache=loadProjects())}function refresh(){cache=loadProjects();listeners.forEach(fn=>fn())}
export default function SavedProjects(){const items=useSyncExternalStore(subscribe,snapshot,()=>empty);return <div className="grid">{items.length?items.map(p=><article className="panel" key={p.id}><h3>{p.name}</h3><p>{new Date(p.date).toLocaleDateString("en-US")}</p><dl className="results">{p.result.rows.map((r,i)=><div key={i}><dt>{r.label}</dt><dd>{display(r.value,r.unit)}</dd></div>)}</dl><div className="actions"><Link className="button secondary" href={"/tools/"+encodeURIComponent(p.slug)}>Open calculator</Link><button className="secondary" onClick={()=>{try{deleteProject(p.id);refresh()}catch{alert("Unable to delete project.")}}}>Delete</button></div></article>):<p className="empty">No saved projects yet. Save a result from any calculator.</p>}</div>}
