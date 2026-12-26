import type { Metadata } from "next";
import Link from "next/link";
import { getAllInsights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Senior-level engineering explainers from the CipherCompile daily series — transactions, Spring proxies, React state, and the production lessons behind them.",
};

export default function InsightsIndex() {
  const posts = getAllInsights();
  return (
    <section className="section">
      <div className="container">
        <p className="section-kicker">Insights · CipherCompile</p>
        <h2 style={{ fontSize: "clamp(1.9rem, 4.5vw, 2.8rem)", marginBottom: "1rem" }}>
          Thinking like a senior, in public
        </h2>
        <p className="section-intro">
          Every day I publish a tricky senior-level question and a code snippet on LinkedIn, then post the worked
          answer two days later. These write-ups expand the pointers that matter in production.
        </p>
        <div className="grid grid-3">
          {posts.map((post) => (
            <div className="card insight-card" key={post.slug}>
              <span className="tag">
                {post.series} · {post.topic}
              </span>
              <h3>
                <Link href={`/insights/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.excerpt}</p>
              <p className="date" style={{ marginTop: "0.6rem" }}>
                {post.date}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
