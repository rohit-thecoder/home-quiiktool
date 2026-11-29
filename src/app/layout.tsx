import type {Metadata} from "next";
import Link from "next/link";
import {site,brand} from "../lib/site";
import {categories} from "../lib/calculators";
import "@fontsource-variable/google-sans-flex";
import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import Analytics from "../components/Analytics";
export const metadata:Metadata={metadataBase:new URL(site),title:{default:brand,template:"%s | "+brand},description:"Free US home improvement calculators and project estimates.",verification:{google:process.env.GOOGLE_SITE_VERIFICATION,other:{...(process.env.BING_SITE_VERIFICATION?{"msvalidate.01":process.env.BING_SITE_VERIFICATION}:{}),...(process.env.NEXT_PUBLIC_ENABLE_ADSENSE_VERIFICATION==="true"&&/^ca-pub-\d{16}$/.test(process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID||"")?{"google-adsense-account":process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID!}:{})}}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en-US"><body><div className="page-grid" aria-hidden="true"/><Analytics/><a className="skip" href="#main">Skip to content</a><SiteHeader/><main id="main" className="wrap">{children}</main><footer><div className="wrap footer"><div><b>{brand}</b><p>Measure better. Plan smarter.</p><a href="https://quiiktool.com">QuiikTool</a></div><div><b>Explore</b>{categories.map(c=><Link key={c[0]} href={"/categories/"+c[0]}>{c[1]}</Link>)}</div><div><b>Information</b>{["about","contact","privacy-policy","terms-and-conditions","disclaimer","cookie-policy","privacy-choices","editorial-policy","methodology","sitemap"].map(p=><Link key={p} href={"/"+p}>{p.replaceAll("-"," ")}</Link>)}</div></div><div className="wrap footer-bottom"><span>Home QuiikTool · Plan with confidence.</span><span>US customary units · USD</span></div></footer></body></html>}
