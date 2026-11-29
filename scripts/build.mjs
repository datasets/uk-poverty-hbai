// Build data/*.csv from DWP's HBAI summary tables in archive/, unchanged.
//   node scripts/build.mjs        (no dependencies; Node 18+)
//
// Reads tables 1.3a/b (all individuals), 1.4a/b (children), 1.5a/b
// (working-age adults) and 1.6a/b (pensioners) of
// archive/summary-hbai-1994-95-2024-25-tables.ods: percentage (a) and number
// in millions (b) below 60% of median income, relative and absolute, before
// and after housing costs, by financial year, plus the change row
// (2023/24 to 2024/25) with DWP's significance flags.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ODS = join(ROOT, "archive", "summary-hbai-1994-95-2024-25-tables.ods");

// --- minimal zip reader (ODS is a zip) ---
function unzip(buf, name) {
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error("not a zip file");
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  for (let i = 0; i < count; i++) {
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20);
    const nlen = buf.readUInt16LE(p + 28), xlen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const fname = buf.toString("utf8", p + 46, p + 46 + nlen);
    if (fname === name) {
      const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
      const data = buf.subarray(start, start + csize);
      return method === 0 ? data : inflateRawSync(data);
    }
    p += 46 + nlen + xlen + clen;
  }
  throw new Error(`${name} not in zip`);
}

// --- minimal ODS sheet reader: rows of cell values (number or text) ---
const unesc = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function sheet(xml, name) {
  const m = xml.match(new RegExp(`<table:table table:name="${name}"[^>]*>([\\s\\S]*?)</table:table>`));
  if (!m) throw new Error(`sheet ${name} not found`);
  const rows = [];
  for (const r of m[1].matchAll(/<table:table-row[^>]*?(?:\/>|>([\s\S]*?)<\/table:table-row>)/g)) {
    const cells = [];
    for (const c of (r[1] || "").matchAll(/<table:(?:covered-)?table-cell([^>]*?)(?:\/>|>([\s\S]*?)<\/table:(?:covered-)?table-cell>)/g)) {
      const attrs = c[1];
      const rep = Math.min(Number((attrs.match(/number-columns-repeated="(\d+)"/) || [])[1] || 1), 50);
      const num = attrs.match(/office:value="([^"]+)"/);
      const text = unesc((c[2] || "").replace(/<\/text:p>/g, " ").replace(/<[^>]+>/g, "")).trim();
      const v = num && /office:value-type="(float|percentage)"/.test(attrs) ? Number(num[1]) : text;
      for (let k = 0; k < rep; k++) cells.push(v);
    }
    rows.push(cells);
  }
  return rows;
}

const xml = unzip(readFileSync(ODS), "content.xml").toString("utf8");

const GROUPS = [
  ["all_individuals", "1_3a", "1_3b", "Percentage of individuals", "Number of individuals (millions)", "All individuals"],
  ["children", "1_4a", "1_4b", "Percentage of children", "Number of children (millions)", "All children"],
  ["working_age_adults", "1_5a", "1_5b", "Percentage of working-age adults", "Number of working-age adults (millions)", "All working-age adults"],
  ["pensioners", "1_6a", "1_6b", "Percentage of pensioners", "Number of pensioners (millions)", "All pensioners"],
];
// Column positions (0-based) in every table, checked against the headers below.
const COLS = { bhc_relative: 2, bhc_absolute: 4, ahc_relative: 7, ahc_absolute: 9, population: 11 };
const SERIES = [["bhc", "relative"], ["bhc", "absolute"], ["ahc", "relative"], ["ahc", "absolute"]];

const fail = (msg) => { throw new Error(msg); };
const YEAR = /^(\d{4})\/(\d{2})$/;

function readTable(id, label, isNumber, popLabel) {
  const rows = sheet(xml, id);
  const flat = rows.map((r) => r.join("|"));
  if (!flat.some((r) => r.includes(label))) fail(`${id}: header "${label}" not found`);
  const hi = rows.findIndex((r) => r[COLS.bhc_relative] === "Relative low income");
  if (hi < 0) fail(`${id}: header row not found`);
  const h = rows[hi];
  if (h[COLS.bhc_absolute] !== "Absolute low income" || h[COLS.ahc_relative] !== "Relative low income" || h[COLS.ahc_absolute] !== "Absolute low income") fail(`${id}: unexpected column layout`);
  const above = rows[hi - 1];
  if (above[3] !== "Before housing costs" || above[8] !== "After housing costs") fail(`${id}: BHC/AHC header layout`);
  if (isNumber && h[COLS.population] !== popLabel) fail(`${id}: population column header "${h[COLS.population]}"`);
  const years = new Map();
  let change = null;
  for (const r of rows.slice(hi + 1)) {
    if (typeof r[1] === "string" && YEAR.test(r[1])) years.set(r[1], r);
    else if (r[0] === "Change") change = r;
  }
  if (!change) fail(`${id}: change row not found`);
  return { years, change };
}

const fy = (y) => { const [, a, b] = y.match(YEAR); if ((Number(a) + 1) % 100 !== Number(b)) fail(`bad year ${y}`); return Number(a); };
const r2 = (x) => Math.round(x * 100) / 100;
const NOTE70 = "Source table cites Note 70 (2020/21 data unavailable) but publishes this value; retained as published";
const people = (m) => Math.round(m * 1e6);

const out = [];
const changes = [];
for (const [group, pctId, numId, pctLabel, numLabel, popLabel] of GROUPS) {
  const P = readTable(pctId, pctLabel, false);
  const N = readTable(numId, numLabel, true, popLabel);
  const yearsP = [...P.years.keys()], yearsN = [...N.years.keys()];
  if (yearsP.join() !== yearsN.join()) fail(`${group}: year lists differ`);
  for (const year of yearsP) {
    const start = fy(year);
    const p = P.years.get(year), n = N.years.get(year);
    const pop = n[COLS.population];
    if (typeof pop !== "number" || pop <= 0) fail(`${group} ${year}: population`);
    for (const [hc, measure] of SERIES) {
      const pct = p[COLS[`${hc}_${measure}`]], num = n[COLS[`${hc}_${measure}`]];
      if (typeof pct !== "number" || typeof num !== "number") fail(`${group} ${year} ${hc} ${measure}: missing value`);
      // Checks: part not above its total; percentage consistent with number / population.
      if (num > pop) fail(`${group} ${year}: number above population`);
      if (Math.abs((num / pop) * 100 - pct) > 0.01) fail(`${group} ${year} ${hc} ${measure}: pct ${pct} vs number/pop ${(num / pop) * 100}`);
      const linked = start >= 2021;
      out.push({
        year, group, housing_costs: hc, measure,
        percent: r2(pct).toFixed(2), number: people(num), group_population: people(pop),
        geography: start >= 2002 ? "UK" : "GB",
        data_basis: linked ? "admin-linked" : "survey",
        absolute_reference_year: measure === "absolute" ? (linked ? "2024/25" : "2010/11") : "",
        // Source quirk: tables 1.5a/b cite Note 70 (2020/21 data unavailable) yet hold 2020/21 values.
        source_note: group === "working_age_adults" && year === "2020/21" ? NOTE70 : "",
      });
    }
    // Check: relative = absolute in each reference year.
    const ref = start >= 2021 ? "2024/25" : "2010/11";
    if (year === ref) for (const hc of ["bhc", "ahc"]) if (p[COLS[`${hc}_relative`]] !== p[COLS[`${hc}_absolute`]]) fail(`${group} ${year}: relative != absolute in reference year`);
  }
  // Change row: "2023/24-2024/25", value then [s]/[ns] flag after each value.
  const [from, to] = String(P.change[1]).split("-");
  if (!YEAR.test(from) || !YEAR.test(to)) fail(`${group}: change label ${P.change[1]}`);
  for (const [hc, measure] of SERIES) {
    const c = COLS[`${hc}_${measure}`];
    const flag = (row) => { const f = row[c + 1]; if (f !== "[s]" && f !== "[ns]") fail(`${group}: flag ${f}`); return f === "[s]" ? "significant" : "not significant"; };
    changes.push({
      from_year: from, to_year: to, group, housing_costs: hc, measure,
      percent_change: r2(P.change[c]).toFixed(2), percent_change_significance: flag(P.change),
      number_change: people(N.change[c]), number_change_significance: flag(N.change),
    });
  }
}

const csv = (rows) => [Object.keys(rows[0]).join(","), ...rows.map((r) => Object.values(r).join(","))].join("\n") + "\n";
writeFileSync(join(ROOT, "data", "low-income.csv"), csv(out));
writeFileSync(join(ROOT, "data", "low-income-change.csv"), csv(changes));
const years = [...new Set(out.map((r) => r.year))];
console.log(`low-income.csv: ${out.length} rows, ${years[0]} to ${years.at(-1)} (${years.length} years)`);
console.log(`low-income-change.csv: ${changes.length} rows`);
