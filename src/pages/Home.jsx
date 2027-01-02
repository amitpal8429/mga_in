import { useState } from "react";
import { Link } from "react-router-dom";
import { fetchCourses, fetchFaculty, fetchPosts, typeLabel } from "../lib/api";
import { useLoad, Status, Card, Person } from "../components/ui";
// SCHEMA: homepage WebPage schema
import { useHomeSchema } from "../seo/useMgaSchema";
// 👇 Canonical Hook Import 👇
import useCanonical from "../hooks/useCanonical"; 

const LEVELS = [
  ["Fellowship", "12 months", "Advanced, specialty-level training for experienced clinicians."],
  ["Pg Diploma", "12 months", "Focused clinical depth in a single field of practice."],
  ["Certificate", "6 months", "Short, flexible programs to build a specific skill set."],
];

const WHY = [
  ["Practising faculty", "Learn from clinicians and specialists who treat patients every week."],
  ["Built around your schedule", "Recorded lectures and live sessions that fit around clinic and ward hours."],
  ["Accredited certification", "CPD-aligned and ACTD-aligned certificates you can verify online."],
  ["Clear, upfront fees", "Registration fee and total program cost are shown on every program page."],
];

const STEPS = [
  ["Choose a program", "Browse by level or specialty."],
  ["Apply", "Send your details and we confirm eligibility."],
  ["Learn online", "Lectures, live sessions and case discussions."],
  ["Get certified", "Receive your certificate on completion."],
];

const QUESTIONS = [
  ["What is the eligibility criteria for these programs?", "Most certificate and PG diploma programs require an MBBS degree with valid registration. Fellowships generally expect MBBS, MD, MS or DNB — the exact requirement is listed on each program's detail page."],
  ["How are the programs delivered?", "Programs combine self-paced online modules with live faculty-led sessions. Fellowships and diplomas add a hospital-based clinical training component in the later months."],
  ["How do I enroll in a program?", "Open any program page and use the Enquire Now button — our admissions team will reach out with the fee structure, intake dates, and next steps."],
  ["Is the certification recognised?", "Yes. Certificates are ACTD and CPD-aligned and issued on successful completion of the assessments and, where applicable, the clinical training component."],
  ["Can I enroll in more than one program at a time?", "Yes, you can enrol in multiple programs and access each of them at your own pace, provided the schedules don't clinically overlap."],
];

const CERTIFICATE =
  "https://medicalglobalacademy.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-28-at-10.55.46-AM.jpeg";

// WordPress HTML (&#8217; , <p> waghairah) ko plain text banata hai
const toText = (html = "") =>
  new DOMParser().parseFromString(html, "text/html").body.textContent.trim();

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function Home() {
  const s = useLoad(fetchCourses), f = useLoad(fetchFaculty), b = useLoad(fetchPosts);
  const [openFaq, setOpenFaq] = useState(0);

  // 👇 Canonical & SEO Tags Add Kiye 👇
  useCanonical({
    title: "Medical Global Academy | Best Online Medical Courses",
    description: "Advance your clinical career with online fellowships, PG diplomas, and certificate courses for doctors. CPD and ACTD aligned certification.",
  });

  // SCHEMA: adds WebPage JSON-LD on the homepage
  useHomeSchema();

  const count = (x) => s.data?.filter((c) => c.type === x).length ?? "";
  const totalCourses = s.data?.length || "308";
  const fellowshipCount = count("Fellowship") || "203";
  const certificateCount = count("Certificate") || "41";
  const pgDiplomaCount = count("Pg Diploma") || "64";

  const logoLeft = "https://medicalglobalacademy.com/wp-content/uploads/2026/09/Untitled-design-8.png";
  const logoRight = "https://medicalglobalacademy.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-24-at-12.17.06-PM.jpeg";

  return (
    <>
      <section className="hero">
        <div className="wrap hg">
          <div>
            <span className="pill">CPD and ACTD aligned certification</span>
            <h1>Medical courses in India for doctors.</h1>
            <p>Advanced medical courses across various specialties, offered online through fellowship, PG diploma and certificate programmes.</p>
            <div className="row">
              <Link className="btn" to="/courses">Explore programs</Link>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "16px 24px",
                marginTop: "40px",
                paddingTop: "30px",
                borderTop: "1px solid rgba(128,128,128,0.3)",
                color: "inherit",
                fontSize: "1.1rem",
              }}
            >
              <div>
                <strong style={{ fontWeight: "700" }}>{totalCourses}+</strong>{" "}
                <span style={{ opacity: 0.8 }}>active programs</span>
              </div>
              <span style={{ opacity: 0.35 }}>•</span>
              <div>
                <strong style={{ fontWeight: "700" }}>{fellowshipCount}+</strong>{" "}
                <span style={{ opacity: 0.8 }}>fellowships</span>
              </div>
              <span style={{ opacity: 0.35 }}>•</span>
              <div>
                <strong style={{ fontWeight: "700" }}>{certificateCount}+</strong>{" "}
                <span style={{ opacity: 0.8 }}>certificates</span>
              </div>
              <span style={{ opacity: 0.35 }}>•</span>
              <div>
                <strong style={{ fontWeight: "700" }}>{pgDiplomaCount}+</strong>{" "}
                <span style={{ opacity: 0.8 }}>PG diplomas</span>
              </div>
            </div>
          </div>

          <img
            src={CERTIFICATE}
            alt="Medical Global Academy sample certificate"
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              borderRadius: "14px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
            }}
          />
        </div>
      </section>

      <section className="trust">
        <div className="wrap tg">
          <span>Accredited and verifiable</span>
          <a href="https://directory.cpdstandards.com/providers/medical-global-academy/" target="_blank" rel="noreferrer">CPD (UK)</a>
          <a href="https://www.actd.us/medicalglobalacademy/" target="_blank" rel="noreferrer">ACTD (USA)</a>
          <Link to="/accreditation">View accreditation</Link>
        </div>
      </section>

      <section className="wrap sec">
        <div className="sec-top">
          <h2 className="h2">Explore advanced medical learning across three tracks, with one standard of teaching</h2>
          <p>Three tracks, one standard of teaching.</p>
        </div>
        <div className="tiles">
          {LEVELS.map(([x, d, p]) => (
            <Link
              key={x}
              to={`/courses?type=${x}`}
              className="tile"
              style={{
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#0c5d5e",
                minHeight: "220px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
              }}
            >
              <div style={{
                position: "absolute",
                top: 0, left: 0, right: 0, bottom: 0,
                display: "flex",
                zIndex: 0,
              }}>
                <div style={{
                  width: "50%",
                  backgroundImage: `url(${logoLeft})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRight: "2px solid rgba(255,255,255,0.2)"
                }} />
                <div style={{
                  width: "50%",
                  backgroundImage: `url(${logoRight})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }} />

                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to right, rgba(6, 58, 60, 0.8), rgba(6, 58, 60, 0.5), rgba(6, 58, 60, 0.8))",
                  pointerEvents: "none"
                }} />
              </div>

              <div style={{ position: "relative", zIndex: 1, padding: "10px" }}>
                <em style={{ color: "rgba(255,255,255,0.4)", textShadow: "0px 2px 4px rgba(0,0,0,0.8)" }}>
                  {count(x)}
                </em>
                <b style={{ display: "block", textShadow: "0px 2px 4px rgba(0,0,0,0.9)" }}>
                  {typeLabel(x)}
                </b>
                <span style={{ display: "block", color: "#f0d488", textShadow: "0px 2px 4px rgba(0,0,0,0.9)" }}>
                  {d}
                </span>
                <p style={{ textShadow: "0px 2px 4px rgba(0,0,0,0.9)" }}>
                  {p}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap sec">
          <div className="sh">
            <div className="sec-top"><h2 className="h2">Popular programs</h2></div>
            <Link to="/courses">View all programs</Link>
          </div>
          <Status s={s}>
            <div className="grid">
              {s.data?.filter((c) => c.top_courses).slice(0, 6).map((c) => <Card key={c.id} c={c} />)}
            </div>
          </Status>
        </div>
      </section>

      <section className="wrap sec why">
        <div>
          <h2 className="h2">Medical specialization courses designed to support doctors in advancing their clinical expertise.</h2>
          <p className="lead">Professional skill-development programs, designed to fit around patient care.</p>
          <Link className="btn" to="/about">About the academy</Link>
        </div>
        <div className="wgrid">
          {WHY.map(([a, b]) => <div key={a}><h4>{a}</h4><p>{b}</p></div>)}
        </div>
      </section>

      <section className="navy">
        <div className="wrap sec">
          <h2 className="h2">How it works</h2>
          <ol className="steps">
            {STEPS.map(([a, b]) => <li key={a}><b>{a}</b><p>{b}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="wrap sec">
        <div className="sh">
          <div className="sec-top"><h2 className="h2">Learn from practising faculty</h2></div>
          <Link to="/faculty">Meet all faculty</Link>
        </div>
        <Status s={f}>
          <div className="fg">
            {f.data?.slice(0, 8).map((p) => <Person key={p.id} p={p} />)}
          </div>
        </Status>
      </section>

      {/* ── BLOG SECTION ── */}
      <section className="wrap sec">
        <div className="sh">
          <div className="sec-top"><h2 className="h2">Latest from our blog</h2></div>
          <Link to="/blog">View all articles</Link>
        </div>
        <Status s={b}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {b.data?.slice(0, 3).map((post) => {
              const image = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
              const excerpt = toText(post.excerpt?.rendered);

              return (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    border: "1px solid var(--line)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "#fff",
                    color: "var(--ink)",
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
                    <time dateTime={post.date} style={{ fontSize: "0.85rem", color: "var(--mut)" }}>
                      {formatDate(post.date)}
                    </time>
                    <h3 style={{ margin: "8px 0", fontSize: "1.1rem", lineHeight: 1.4 }}>
                      {toText(post.title?.rendered)}
                    </h3>
                    <p style={{ margin: 0, color: "var(--mut)", fontSize: "0.95rem" }}>
                      {excerpt.length > 120 ? `${excerpt.slice(0, 120).trim()}…` : excerpt}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Status>
      </section>

      <section className="wrap sec">
        <div className="faq" style={{ margin: "0 auto" }}>
          <h2 className="h2">Frequently asked questions</h2>
          {QUESTIONS.map(([question, answer], i) => (
            <div className="fq" key={question}>
              <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                <span>{question}</span>
                <span aria-hidden="true">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}