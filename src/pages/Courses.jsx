import { useMemo, useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { fetchCourses, clean, typeLabel } from "../lib/api";
import { useLoad, Head, Status, Card } from "../components/ui";
import useCanonical from "../hooks/useCanonical";

const TYPE_PATHS = {
  All: "/courses",
  Fellowship: "/courses/fellowship",
  "Pg Diploma": "/courses/pg-diploma",
  Certificate: "/courses/certificate",
};

const SEO = {
  All: {
    title: "All Medical Courses & Programs | Medical Global Academy",
    description: "Explore fellowships, PG diplomas, and certificate courses for doctors. Find the right program to advance your clinical career.",
  },
  Fellowship: {
    title: "Medical Fellowship Courses for Doctors | Medical Global Academy",
    description: "Explore online fellowship programs for doctors across clinical specialities.",
  },
  "Pg Diploma": {
    title: "PG Diploma Courses for Doctors | Medical Global Academy",
    description: "Explore online PG diploma programs for doctors across clinical specialities.",
  },
  Certificate: {
    title: "Medical Certificate Courses for Doctors | Medical Global Academy",
    description: "Explore online certificate courses for doctors across clinical specialities.",
  },
};

export function Courses({ type = "All" }) {
  const s = useLoad(fetchCourses);
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") || "";
  const [sort, setSort] = useState("name");

  useCanonical(SEO[type]);

  const list = useMemo(
    () =>
      (s.data || [])
        .filter(
          (c) =>
            (type === "All" || c.type === type) &&
            (c.name + clean(c.description)).toLowerCase().includes(q.toLowerCase())
        )
        .sort((a, b) =>
          sort === "fee"
            ? a.fee - b.fee
            : sort === "new"
            ? new Date(a.start_date) - new Date(b.start_date)
            : a.name.localeCompare(b.name)
        ),
    [s.data, type, q, sort]
  );

  // Purane ?type=Fellowship links ko naye URL par bhejo
  const oldType = sp.get("type");
  if (oldType && TYPE_PATHS[oldType]) {
    const rest = new URLSearchParams(sp);
    rest.delete("type");
    return <Navigate to={{ pathname: TYPE_PATHS[oldType], search: rest.toString() }} replace />;
  }

  const setSearch = (value) => setSp(value ? { q: value } : {}, { replace: true });

  return (
    <>
      <Head t="All programs" sub="Fellowships, PG diplomas and certificates for doctors." />
      <section className="wrap sec">
        <div className="filters">
          <input
            value={q}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search programs"
            aria-label="Search"
          />
          <div className="chips">
            {Object.keys(TYPE_PATHS).map((x) => (
              <Link
                key={x}
                className={x === type ? "chip on" : "chip"}
                style={{ textDecoration: "none" }}
                to={{ pathname: TYPE_PATHS[x], search: q ? `?${new URLSearchParams({ q })}` : "" }}
              >
                {typeLabel(x)}
              </Link>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
            <option value="name">Sort: A to Z</option>
            <option value="fee">Sort: Fee, low to high</option>
            <option value="new">Sort: Starting soonest</option>
          </select>
        </div>
        <p className="muted">{s.data ? `${list.length} programs` : ""}</p>
        <Status s={s}>
          {list.length ? (
            <div className="grid">{list.map((c) => <Card key={c.id} c={c} />)}</div>
          ) : (
            <p className="notice">No programs match. Clear the filters to see everything.</p>
          )}
        </Status>
      </section>
    </>
  );
}

export default Courses;