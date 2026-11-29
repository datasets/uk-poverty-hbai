// Download the DWP Households Below Average Income (HBAI) files this dataset is
// built from into archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// Frozen snapshot: the HBAI release for financial years ending 1995 to 2025
// (published 26 March 2026). Already-downloaded files are kept (delete a file
// to fetch it again). Requests are spaced out and identified.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const HEADERS = { "User-Agent": "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)" };
const DELAY_MS = 1500;
const REL = "https://www.gov.uk/government/statistics/households-below-average-income-for-financial-years-ending-1995-to-2025";

const FILES = [
  // Data: the summary results tables (the source of every number in data/).
  ["https://assets.publishing.service.gov.uk/media/69c28ffcb920af63be1c7767/summary-hbai-1994-95-2024-25-tables.ods", "summary-hbai-1994-95-2024-25-tables.ods"],
  ["https://assets.publishing.service.gov.uk/media/69c290be7e02b81c0d1c7763/directory-of-tables-hbai-2024-2025.ods", "directory-of-tables-hbai-2024-2025.ods"],
  // Release pages: definitions, caveats and methodology.
  [REL, "pages/release.html"],
  [`${REL}/households-below-average-income-an-analysis-of-the-uk-income-distribution-fye-1995-to-fye-2025`, "pages/analysis-report.html"],
  [`${REL}/households-below-average-income-background-information-and-methodology-report-fye-2025`, "pages/methodology-report.html"],
  ["https://www.gov.uk/government/publications/how-low-income-is-measured", "pages/how-low-income-is-measured.html"],
  // Terms and licence.
  ["https://www.gov.uk/help/terms-conditions", "pages/govuk-terms-conditions.html"],
  ["https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/", "pages/open-government-licence-v3.html"],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sources = [];
for (const [url, file] of FILES) {
  const path = join(ARCHIVE, file);
  mkdirSync(dirname(path), { recursive: true });
  if (!existsSync(path)) {
    await sleep(DELAY_MS);
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  }
  const buf = readFileSync(path);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  sources.push({ file, url, bytes: buf.length, sha256 });
  console.log(`${file}  ${buf.length} bytes  ${sha256}`);
}
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), userAgent: HEADERS["User-Agent"], files: sources }, null, 2) + "\n");
