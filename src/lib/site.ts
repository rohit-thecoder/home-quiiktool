import type {Metadata} from "next";
export const site="https://home.quiiktool.com";
export const brand="Home QuiikTool";
export function metadata(title:string,description:string,path:string,noindex=false):Metadata{return {title,description,alternates:{canonical:site+path},robots:{index:!noindex&&process.env.VERCEL_ENV!=="preview",follow:!noindex},openGraph:{title,description,url:site+path,siteName:brand,locale:"en_US",type:"website"},twitter:{card:"summary",title,description}}}
