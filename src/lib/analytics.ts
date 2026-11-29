export const analyticsId=process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID||"";
export const analyticsEnabled=process.env.NEXT_PUBLIC_ENABLE_ANALYTICS==="true"&&/^G-[A-Z0-9]+$/.test(analyticsId);
const key="home-quiiktool-analytics-consent-v1";
declare global{interface Window{dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;}}
export function hasConsent(){if(typeof window==="undefined"||!analyticsEnabled)return false;try{return !(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl&&localStorage.getItem(key)==="allow"}catch{return false}}
export function setAnalyticsConsent(allow:boolean){localStorage.setItem(key,allow?"allow":"deny");if(!allow){window.gtag?.("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});Object.assign(window,{["ga-disable-"+analyticsId]:true})}window.location.reload()}
export function track(name:"calculator_complete"|"project_saved"|"project_exported"|"print_results"|"tool_search",slug?:string){if(hasConsent()&&window.gtag)window.gtag("event",name,slug?{tool_slug:slug}:{})}
