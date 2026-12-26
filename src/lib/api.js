const ORIGIN = "https://24x7.medicalglobalacademy.com";
const BASE = `${ORIGIN}/api`;
export const IMG_BASE = `${ORIGIN}/uploads/course/`;
export const WHATSAPP = "919310027474";

const IN_API = "https://medicalglobalacademy.com";
const MGA_API = `${IN_API}/wp-json/drin/v1`;
const WP_BASE = "https://medicalglobalacademy.com/wp-json/wp/v2";

// India Blogs ki ID (3984)
const INDIA_BLOG_CATEGORY_ID = 3984;

// Website faculty endpoint
const FACULTY_URL = `${BASE}/website-faculty-list`;

const cache = {};

async function get(path) {
  if (cache[path]) return cache[path];
  const r = await fetch(`${BASE}/${path}`);
  if (!r.ok) {
    const e = new Error("Request failed");
    e.status = r.status;
    throw e;
  }
  return (cache[path] = await r.json());
}

/* ============================================================
   COURSES
   ============================================================ */

export const fetchCourses = () => get("course-list");

export const fetchCourse = (slug) =>
  get(`course-details/${encodeURIComponent(slug)}`);

/* ============================================================
   FACULTY (website endpoint)
   ============================================================ */

const UPLOADS_JUL = "https://medicalglobalacademy.com/wp-content/uploads/2026/07/";
const UPLOADS_OCT = "https://medicalglobalacademy.com/wp-content/uploads/2026/10/";

// Fallback photos, keyed by normalized name (lowercase, no "Dr", no punctuation).
// Sirf tab use hoti hain jab API image_url na de.
const FACULTY_PHOTO_FALLBACK = {
  // ── July batch ────────────────────────────────────────────
  "poonam pawadi": UPLOADS_JUL + "WhatsApp-Image-2026-07-06-at-2.31.11-PM-1.jpeg",
  "aishwarya": UPLOADS_JUL + "WhatsApp-Image-2026-07-06-at-2.31.11-PM.jpeg",
  "sandhya": UPLOADS_JUL + "WhatsApp-Image-2026-07-06-at-2.31.12-PM-1.jpeg",
  "shivam talwar": UPLOADS_JUL + "WhatsApp-Image-2026-07-06-at-2.31.13-PM-1.jpeg",
  "surbhi rastogi": UPLOADS_JUL + "WhatsApp-Image-2026-07-06-at-2.31.13-PM.jpeg",

  // ── October batch ─────────────────────────────────────────
  "vismaya molly siby": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.36.27-AM.jpeg",
  "mahesh chattopadhyay": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.46.15-AM.jpeg",
  "mahesh": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.46.15-AM.jpeg",
  "sanchari pal": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-12.02.52-PM.jpeg",
  "ishfaq ahmad": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-11.59.04-AM.jpeg",
  "prithvi raj": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-11.54.22-AM.jpeg",
  "anmol": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-11.54.19-AM.jpeg",
  "ajinkya shelke": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-11.54.16-AM.jpeg",
  "shashank pandey": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-11.54.16-AM.jpeg",
  "shamika": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-11.54.11-AM.jpeg",
  "rama krishna reddy pydala": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-11.54.09-AM.jpeg",
  "soumita roy": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-11.54.07-AM.jpeg",
  "gaurav pandey": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.36.25-AM.jpeg",
  "kirti anurag": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.48.09-AM.jpeg",
  "shah fahad firdos": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.48.08-AM-1.jpeg",
  "george sonu": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.46.13-AM.jpeg",
  "loknath pandey": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.46.12-AM.jpeg",
  "chandramouli": UPLOADS_OCT + "WhatsApp-Image-2026-10-28-at-10.37.11-AM-scaled.jpeg",
  "muthukumar": UPLOADS_OCT + "WhatsApp-Image-2026-10-31-at-10.58.19-AM.jpeg",

  // ── 30 Oct batch ──────────────────────────────────────────
  "aman bansal": UPLOADS_OCT + "WhatsApp-Image-2026-10-30-at-10.49.43-AM.jpeg",
  "b u shubhankar": UPLOADS_OCT + "WhatsApp-Image-2026-10-30-at-10.54.46-AM.jpeg",
  "shubhankar": UPLOADS_OCT + "WhatsApp-Image-2026-10-30-at-10.54.46-AM.jpeg",
};

const normalizeName = (name = "") =>
  name
    .toLowerCase()
    .replace(/^dr\.?\s+/, "")
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export async function fetchFaculty() {
  if (cache[FACULTY_URL]) return cache[FACULTY_URL];

  const r = await fetch(FACULTY_URL);
  if (!r.ok) {
    const e = new Error("Request failed");
    e.status = r.status;
    throw e;
  }

  const json = await r.json();
  if (!json.success || !Array.isArray(json.data)) {
    throw new Error("Faculty list abhi available nahi hai");
  }

  // API mein id nahi hai, isliye index + name se unique key banate hain
  const list = json.data.map((f, i) => ({
    id: `${i}-${f.name}`,
    name: f.name,
    qualification: f.qualification || "",
    department: f.department?.trim() || "General",
    photo:
      f.image_url || FACULTY_PHOTO_FALLBACK[normalizeName(f.name)] || null,
  }));

  return (cache[FACULTY_URL] = list);
}

// Purane naam se bhi kaam kare
export const fetchFacultyList = fetchFaculty;

/* ============================================================
   LEADS
   ============================================================ */

export async function submitLead(payload) {
  const r = await fetch(`${MGA_API}/lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.message || "Could not send your details.");
  return data;
}

/* ============================================================
   HELPERS
   ============================================================ */

export const imageCandidates = (file) => {
  if (!file) return [];
  if (/^https?:\/\//i.test(file)) return [file];
  const f = encodeURIComponent(file);
  return [
    `${IMG_BASE}${f}`,
    `${ORIGIN}/storage/uploads/course/${f}`,
    `${ORIGIN}/storage/courses/${f}`,
    `${ORIGIN}/storage/${f}`,
    `${ORIGIN}/uploads/${f}`,
    `${ORIGIN}/images/${f}`,
  ];
};

export const inr = (n) => (n ? "₹" + Number(n).toLocaleString("en-IN") : "");
export const months = (n) => (n ? `${n} months` : "");
export const clean = (t = "") => t.replace(/\s+/g, " ").trim();
export const typeLabel = (t = "") => t.replace(/^Pg /i, "PG ");

/* ============================================================
   BLOG API (Filtered by India Blogs ID)
   ============================================================ */

// Blog List Page ke liye
export async function fetchPosts() {
  const res = await fetch(
    `${WP_BASE}/posts?categories=${INDIA_BLOG_CATEGORY_ID}&_embed`
  );
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
}

// Single Blog Detail Page ke liye
export async function fetchPostBySlug(slug) {
  const res = await fetch(
    `${WP_BASE}/posts?slug=${encodeURIComponent(slug)}&categories=${INDIA_BLOG_CATEGORY_ID}&_embed`
  );
  if (!res.ok) throw new Error("Failed to fetch blog detail");
  const data = await res.json();
  return data.length > 0 ? data[0] : null;
}