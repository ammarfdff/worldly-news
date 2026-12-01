import Link from "next/link";
import type { Article } from "@/lib/types";
export default function ArticleCard({article}:{article:Article}) {
  return <article className="article-card">
    <Link href={"/article/"+article.slug} className="article-image">
      {article.image_url ? <img src={article.image_url} alt="" /> : <span>WORLDLY NEWS</span>}
    </Link>
    <div className="article-copy"><div className="kicker">{article.category} <i>·</i> {article.region}</div>
      <h3><Link href={"/article/"+article.slug}>{article.title}</Link></h3>
      <p>{article.summary}</p>
      <div className="article-meta">{article.source_name || "Worldly News"} <span>{new Date(article.created_at).toLocaleDateString()}</span></div>
    </div>
  </article>;
}
