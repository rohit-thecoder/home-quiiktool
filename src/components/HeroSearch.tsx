"use client";
import {useState} from "react";
import Link from "next/link";
import {tools} from "../lib/calculators";
import {matchesTool} from "./Directory";
import {Icon,toolIcon} from "./DesignIcons";
export default function HeroSearch(){const [query,setQuery]=useState("");const results=query.trim()?tools.filter(t=>matchesTool(t,query)).slice(0,6):[];return <div className="hero-search"><label htmlFor="hero-search" className="sr-only">Search calculators</label><div className="search-shell"><Icon name="search"/><input className="search" type="search" id="hero-search" placeholder="What are you working on?" value={query} onChange={e=>setQuery(e.target.value)} autoComplete="off"/>{query&&<button type="button" className="icon-button" aria-label="Clear search" onClick={()=>setQuery("")}><Icon name="close" width="18" height="18"/></button>}</div>{query.trim()&&<div className="hero-search-results"><p role="status">{results.length?"Matching calculators":"No matching calculators"}</p>{results.map(t=><Link href={"/tools/"+t.slug} key={t.slug} className="search-result"><span className="mini-icon"><Icon name={toolIcon(t.slug,t.category)} width="18" height="18"/></span><span>{t.name}</span><Icon name="arrow" width="17" height="17"/></Link>)}<Link className="search-all" href="/tools">Browse all tools <Icon name="arrow" width="16" height="16"/></Link></div>}</div>}
