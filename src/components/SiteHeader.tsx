"use client";
import {useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Icon} from "./DesignIcons";
const links=[["/tools","All tools"],["/categories","Categories"],["/guides","Guides"],["/projects","Project planner"],["/saved-projects","Saved projects"]];
export default function SiteHeader(){const [open,setOpen]=useState(false);const pathname=usePathname();return <header className="site-header"><div className="nav wrap"><Link className="brand" href="/" onClick={()=>setOpen(false)}><span className="logo"><Icon name="home" width="25" height="25"/></span><span>Home<span className="brand-accent">QuiikTool</span><small>THE DIY TOOLKIT</small></span></Link><button className="mobile-menu icon-button" type="button" aria-controls="primary-nav" aria-expanded={open} aria-label={open?"Close navigation":"Open navigation"} onClick={()=>setOpen(!open)}><Icon name={open?"close":"menu"}/></button><nav id="primary-nav" className={open?"primary-nav open":"primary-nav"} aria-label="Main navigation">{links.map(([href,label])=><Link key={href} className={href==="/saved-projects"?"nav-saved":""} aria-current={pathname===href||pathname.startsWith(href+"/")?"page":undefined} href={href} onClick={()=>setOpen(false)}>{href==="/saved-projects"&&<Icon name="bookmark" width="17" height="17"/>}{label}</Link>)}</nav></div></header>}
