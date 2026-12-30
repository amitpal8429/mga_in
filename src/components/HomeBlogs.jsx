import { Link } from "react-router-dom";
import { fetchPosts } from "../lib/api";
import { useLoad, Status } from "./ui";

// WordPress HTML (&#8217; , <p> waghairah) ko plain text banata hai
const toText = (html = "") =>
  new DOMParser().parseFromString(html, "text/html").body.textContent.trim();

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function HomeBlogs() {
  const s = useLoad(fetchPosts);

  return (
    <section className="wrap sec">
      <div className="sh">
        <div className="sec-top">
          <h2 className="h2">Latest from our blog</h2>
        </div>
        <Link to="/blog">View all articles</Link>
      </div>

      <Status s={s}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {s.data?.slice(0, 3).map((post) => {
            const image = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
            const excerpt = toText(post.excerpt?.rendered);

            return (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: "#fff",
                  color: "#11223f",
                  textDecoration: "none",
                }}
              >
                {image && (
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }}
                  />
                )}
                <div style={{ padding: "18px" }}>
                  <time dateTime={post.date} style={{ fontSize: "0.85rem", color: "#64748b" }}>
                    {formatDate(post.date)}
                  </time>
                  <h3 style={{ margin: "8px 0", fontSize: "1.1rem", lineHeight: 1.4 }}>
                    {toText(post.title?.rendered)}
                  </h3>
                  <p style={{ margin: 0, color: "#475569", fontSize: "0.95rem" }}>
                    {excerpt.length > 120 ? `${excerpt.slice(0, 120).trim()}…` : excerpt}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Status>
    </section>
  );
}