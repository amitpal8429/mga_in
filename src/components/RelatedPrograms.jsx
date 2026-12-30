
import { Link } from "react-router-dom";
import relatedPrograms from "../seo/relatedPrograms.json";
import "./RelatedPrograms.css";

export default function RelatedPrograms({ currentSlug }) {
  const programs = relatedPrograms[currentSlug] || [];

  if (!programs.length) {
    return null;
  }

  return (
    <section className="related-programs">
      <h2>Explore More Programs</h2>

      <div className="grid">
        {programs.map((program) => (
          <Link
            key={program.slug}
            to={`/courses/${program.slug}`}
            className="card related-program-card"
          >
            <h3>{program.title}</h3>
            <span>Explore More Programs →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
