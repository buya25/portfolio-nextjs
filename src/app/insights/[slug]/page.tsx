import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllInsights, getInsight } from "@/lib/insights";

export function generateStaticParams() {
  return getAllInsights().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return { title: "Insights" };
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
    openGraph: {
      type: "article",
      title: post.meta.title,
      description: post.meta.excerpt,
      publishedTime: post.meta.date,
    },
  };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  return (
    <section className="section">
      <div className="container">
        <div className="prose">
          <div className="article-head">
            <p className="section-kicker">
              {post.meta.series} · {post.meta.topic} · CipherCompile
            </p>
            <h1>{post.meta.title}</h1>
            <p className="meta">
              {post.meta.date}
              {post.meta.linkedin ? (
                <>
                  {" · "}
                  <a href={post.meta.linkedin} target="_blank" rel="noreferrer">
                    Original post on LinkedIn ↗
                  </a>
                </>
              ) : null}
            </p>
          </div>
          <MDXRemote source={post.content} />
          <p style={{ marginTop: "2.5rem" }}>
            <Link href="/insights">← All insights</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
