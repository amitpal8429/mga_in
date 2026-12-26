import { useState } from "react";
import { fetchFaculty } from "../lib/api";
import { useLoad, Head, Status, Person } from "../components/ui";
import useCanonical from "../hooks/useCanonical";

// Alag-alag spelling ko ek naam mein jodne ke liye (keys lowercase mein)
const OBG = "Obstetrics & Gynaecology";
const ALIASES = {
  "orthopaedic": ["Orthopaedics"],
  "radiologist": ["Radiology"],
  "pediatrics": ["Paediatrics"],
  "gnaecology": [OBG],
  "obstetrics and gynecology": [OBG],
  "obstetrics and gynaecology": [OBG],
  "obstetrics & gynaecology": [OBG],
  "obs & gynae and medicine": [OBG, "Medicine"],
  "ent and head-neck surgery": ["ENT"],
};

// "Cardiology, Medicine" ya "Medicine | Pathology" ko alag-alag departments banata hai
const deptsOf = (p) =>
  (p.department || "")
    .split(/[,|]/)
    .map((x) => x.trim())
    .filter(Boolean)
    .flatMap((x) => ALIASES[x.toLowerCase()] || [x]);

export function Faculty() {
  const s = useLoad(fetchFaculty);
  const [d, setD] = useState("All");

  useCanonical({
    title: "Our Faculty | Medical Global Academy",
    description: "Meet our practising clinicians and medical specialists who teach and mentor students at Medical Global Academy.",
  });

  const depts = ["All", ...[...new Set((s.data || []).flatMap(deptsOf))].sort()];

  return (
    <>
      <Head t="Our faculty" sub="Practising clinicians and specialists who teach and mentor." />
      <section className="wrap sec">
        <Status s={s}>
          <div className="chips mb">
            {depts.map((x) => (
              <button key={x} className={x === d ? "chip on" : "chip"} onClick={() => setD(x)}>
                {x}
              </button>
            ))}
          </div>
          <div className="fg">
            {s.data
              ?.filter((p) => d === "All" || deptsOf(p).includes(d))
              .map((p) => <Person key={p.id} p={p} />)}
          </div>
        </Status>
      </section>
    </>
  );
}

export default Faculty;