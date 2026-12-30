
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const inputFiles = process.argv.slice(2);

if (!inputFiles.length) {
  console.error("CSV files provide karein.");
  process.exit(1);
}

// CSV parser: quoted commas aur escaped quotes support karta hai.
function parseCSV(content) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  content = content.replace(/^\uFEFF/, "");

  for (let i = 0; i < content.length; i++) {
    const char = content[i];
    const next = content[i + 1];

    if (char === '"' && quoted && next === '"') {
      cell += '"';
      i++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i++;

      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);

      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);

  return rows;
}

function slugFromUrl(url) {
  try {
    const pathname = new URL(url).pathname;
    return pathname.split("/").filter(Boolean).pop() || "";
  } catch {
    return "";
  }
}

function normalizeHeader(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const relatedPrograms = {};
const errors = [];

for (const inputFile of inputFiles) {
  const filePath = path.resolve(projectRoot, inputFile);

  if (!fs.existsSync(filePath)) {
    errors.push(`File nahi mili: ${inputFile}`);
    continue;
  }

  const rows = parseCSV(fs.readFileSync(filePath, "utf8"));

  if (rows.length < 2) {
    errors.push(`CSV empty hai: ${inputFile}`);
    continue;
  }

  const headers = rows[0].map(normalizeHeader);

  const findColumn = (...names) =>
    headers.findIndex((header) => names.includes(header));

  const courseNameIndex = findColumn("coursepage");
  const courseUrlIndex = findColumn("pageurl");
  const program1NameIndex = findColumn("exploreprogram1");
  const program1UrlIndex = findColumn("link1");
  const program2NameIndex = findColumn("exploreprogram2");
  const program2UrlIndex = findColumn("link2");

  const indexes = [
    courseNameIndex,
    courseUrlIndex,
    program1NameIndex,
    program1UrlIndex,
    program2NameIndex,
    program2UrlIndex,
  ];

  if (indexes.some((index) => index === -1)) {
    errors.push(`CSV headers match nahi hue: ${inputFile}`);
    continue;
  }

  for (const row of rows.slice(1)) {
    const courseName = row[courseNameIndex];
    const courseUrl = row[courseUrlIndex];

    const courseSlug = slugFromUrl(courseUrl);

    if (!courseSlug) {
      errors.push(`Course URL invalid: ${courseName}`);
      continue;
    }

    const programs = [
      {
        title: row[program1NameIndex],
        slug: slugFromUrl(row[program1UrlIndex]),
      },
      {
        title: row[program2NameIndex],
        slug: slugFromUrl(row[program2UrlIndex]),
      },
    ].filter((program) => program.title && program.slug);

    relatedPrograms[courseSlug] = programs;
  }

  console.log(`Processed: ${inputFile}`);
}

const outputDirectory = path.join(projectRoot, "src", "seo");

fs.mkdirSync(outputDirectory, { recursive: true });

const outputPath = path.join(outputDirectory, "relatedPrograms.json");

fs.writeFileSync(
  outputPath,
  JSON.stringify(relatedPrograms, null, 2),
  "utf8"
);

console.log("\nRelated programs generated:", outputPath);
console.log("Total mapped course pages:", Object.keys(relatedPrograms).length);

if (errors.length) {
  console.warn("\nWarnings:");
  errors.forEach((error) => console.warn("-", error));
}
