"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { messages, type Locale } from "@/lib/i18n";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const locale = ((params.get("lang") || "en") in messages ? params.get("lang") : "en") as Locale;
  const t = messages[locale] || messages.en;
  const categories = ["World","Politics","Business","Technology","Science","Climate","Culture","Sports"];
  return <header className="site-header">
    <div className="masthead wrap">
      <Link href="/" className="brand">worldly<span>.</span><small>NEWS FROM EVERYWHERE</small></Link>
      <form className="search" onSubmit={e=>{e.preventDefault();router.push("/?q="+encodeURIComponent(q));}}>
        <input aria-label={t.search} placeholder={t.search} value={q} onChange={e=>setQ(e.target.value)}/><button>⌕</button>
      </form>
      <div className="header-actions">
        <select aria-label="Language" value={locale} onChange={e=>router.push(pathname+"?lang="+e.target.value)}><option value="en">EN</option><option value="hi">हिन्दी</option><option value="gu">ગુજરાતી</option></select>
        <Link className="outline-button" href="/login">{t.signIn}</Link>
      </div>
    </div>
    <div className="nav-wrap"><nav className="wrap nav">
      <Link href="/">{t.home}</Link>{categories.map(c=><Link key={c} href={"/category/"+c.toLowerCase()}>{(t as Record<string,string>)[c.toLowerCase()]}</Link>)}
      <Link href="/live">{t.live}</Link>
    </nav></div>
  </header>;
}
