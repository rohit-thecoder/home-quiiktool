"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {analyticsId,hasConsent} from "../lib/analytics";
let lastPage="";
export default function Analytics(){const path=usePathname();useEffect(()=>{if(!hasConsent()||location.hostname!=="home.quiiktool.com"||path==="/projects"||path==="/saved-projects")return;if(!window.gtag){window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer?.push(arguments)};window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});window.gtag("consent","update",{analytics_storage:"granted"});window.gtag("js",new Date());window.gtag("config",analyticsId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});const script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(analyticsId);document.head.appendChild(script)}if(lastPage!==path){lastPage=path;window.gtag("event","page_view",{page_location:location.origin+path,page_title:document.title,page_referrer:""})}},[path]);return null}
