import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { PageHero, Reveal, Seo } from "../components/ui";

function PostList({ type, title, serifLead, intro }) {
  const [posts, setPosts] = useState(null);
  useEffect(() => {
    api
      .get(`/content/posts?type=${type}`)
      .then(({ data }) => setPosts(data.posts || []))
      .catch(() => setPosts([]));
  }, [type]);

  return (
    <>
      <Seo title={title} description={intro} />
      <PageHero serifLead={serifLead} title={title} lead={intro} />
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          {posts === null ? (
            <p style={{ color: "#A3A09A" }}>Loading…</p>
          ) : posts.length === 0 ? (
            <Reveal>
              <div className="card p-8 text-center">
                <h2 className="font-display text-2xl font-black">Nothing published yet</h2>
                <p className="mt-3 mx-auto max-w-xl" style={{ color: "#A3A09A" }}>
                  {type === "News"
                    ? "Company news will appear here once published through our newsroom."
                    : "Engineering and product stories will appear here once published."}
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <Reveal key={p._id}>
                  <article className="card p-6 h-full">
                    <span className="badge badge-brand">{p.type}</span>
                    <h2 className="font-display text-xl font-bold mt-3">{p.title}</h2>
                    {p.publishedAt && (
                      <p className="mt-1 text-xs font-mono" style={{ color: "#A3A09A" }}>
                        {new Date(p.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: "#A3A09A" }}>{p.excerpt}</p>
                    {p.body && <p className="mt-3 text-sm leading-relaxed whitespace-pre-line">{p.body}</p>}
                  </article>
                </Reveal>
              ))}
            </div>
          )}
          <p className="mt-10 text-sm" style={{ color: "#A3A09A" }}>
            Press enquiries: <Link to="/contact" className="font-semibold hover:text-[#FFB18A]">get in touch</Link>.
            A press kit (logos, brand colours and company descriptions) will be available here once published.
          </p>
        </div>
      </section>
    </>
  );
}

export function NewsPage() {
  return <PostList type="News" title="Newsroom" serifLead="from the company —" intro="News and announcements from Penny Perks, published through our admin-managed newsroom." />;
}

export function BlogPage() {
  return <PostList type="Blog" title="Blog" serifLead="notes from the team —" intro="How we build offline-first software for Indian restaurants and campuses." />;
}

export default NewsPage;
