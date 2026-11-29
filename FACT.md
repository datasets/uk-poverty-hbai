# Fact check: uk-poverty-hbai

Claim (README "What stands out"): in 2024/25, 4.03 million UK children (27.4%) were in relative low income after housing costs (AHC), about twice the pensioner rate (13.9%); in 1994/95 (GB) the rates were 32% (children) and 28% (pensioners) (CSV: 32.45 and 28.11; DWP stored value approximately 32.446073). Comparability: GB through 2001/02, UK from 2002/03; series break at 2021/22 (raw levels across it are not directly comparable); the 1994/95 comparison is indicative only. The 2021/22 and 2024/25 endpoints are both on the admin-linked UK basis. In 2021/22 (first admin-linked year) it was 27.3% (3,950,355 children), against 4,026,597 in 2024/25: 76,242 more. From 2023/24 (27.7%) the rate fell 0.28 points (12,864 fewer children), not statistically significant on DWP's flags. DWP's chained change 2010/11 to 2024/25: 703,293, quoted from DWP's worked example, not computed from these CSVs (it needs an old-basis 2021/22 overlap estimate that is absent from them).

Also in README: 496 rows in low-income.csv, 16 in low-income-change.csv, 31 years, none of the 16 changes significant.

Recompute (run in the dataset root):

```sh
node -e 'const fs=require("fs");const rd=f=>{const[h,...L]=fs.readFileSync(f,"utf8").trim().split("\n");const k=h.split(",");return L.map(l=>Object.fromEntries(l.split(",").map((v,i)=>[k[i],v])))};const R=rd("data/low-income.csv"),C=rd("data/low-income-change.csv");const g=(y,gr,hc="ahc",m="relative")=>R.find(r=>r.year==y&&r.group==gr&&r.housing_costs==hc&&r.measure==m);const a=g("2024/25","children"),b=g("2021/22","children"),p=g("2024/25","pensioners"),c=C.find(r=>r.group=="children"&&r.housing_costs=="ahc"&&r.measure=="relative");console.log({children_ahc_rel_2024_25:[a.percent,a.number,a.group_population,a.data_basis],children_ahc_rel_2021_22:[b.percent,b.number,b.data_basis],change_2021_22_to_2024_25:{points:(a.percent-b.percent).toFixed(2),people:a.number-b.number},children_2022_23:g("2022/23","children").percent,children_2023_24:[g("2023/24","children").percent,g("2023/24","children").number],dwp_change_2023_24_to_2024_25:[c.percent_change,c.percent_change_significance,c.number_change,c.number_change_significance],pensioners_ahc_rel_2024_25:p.percent,ratio_children_to_pensioners:(a.percent/p.percent).toFixed(2),children_ahc_rel_1994_95_GB:g("1994/95","children").percent,pensioners_ahc_rel_1994_95_GB:g("1994/95","pensioners").percent,children_ahc_rel_2010_11:[g("2010/11","children").percent,g("2010/11","children").number],rows:R.length,change_rows:C.length,years:new Set(R.map(r=>r.year)).size,any_significant_change:C.some(r=>r.percent_change_significance=="significant"||r.number_change_significance=="significant")})'
```

Output:

```
{
  children_ahc_rel_2024_25: [ '27.41', '4026597', '14689841', 'admin-linked' ],
  children_ahc_rel_2021_22: [ '27.28', '3950355', 'admin-linked' ],
  change_2021_22_to_2024_25: { points: '0.13', people: 76242 },
  children_2022_23: '28.77',
  children_2023_24: [ '27.69', '4039461' ],
  dwp_change_2023_24_to_2024_25: [ '-0.28', 'not significant', '-12864', 'not significant' ],
  pensioners_ahc_rel_2024_25: '13.87',
  ratio_children_to_pensioners: '1.98',
  children_ahc_rel_1994_95_GB: '32.45',
  pensioners_ahc_rel_1994_95_GB: '28.11',
  children_ahc_rel_2010_11: [ '27.17', '3597742' ],
  rows: 496,
  change_rows: 16,
  years: 31,
  any_significant_change: false
}
```

Things to check against the source:

- `archive/summary-hbai-1994-95-2024-25-tables.ods`, sheets `1_4a` and `1_4b` (children, AHC relative: 2024/25 27.41/4.026597m, 2021/22 27.28/3.950355m, change row -0.276 [ns] and -0.012864m [ns]) and `1_6a` (pensioners AHC relative 2024/25 13.87). Rebuild with `node scripts/build.mjs` and diff.
- DWP's worked example (703,293; 2010/11 3,597,742; 2021/22 linked 3,950,355; 2024/25 4,026,597): `archive/pages/methodology-report.html`, section 3.2 "Guidance and example for comparisons across unlinked and administrative-linked data".
- Absolute reference-year change (2024/25 for 2021/22 on; 2010/11 before): Note 3 on the `Notes` sheet and the analysis report, section "Update to the absolute low-income reference year".
- "One of the two headline measures in the child poverty strategy": `archive/pages/analysis-report.html`, section 2 ("two headline metrics: relative low income after housing costs and a new deep material poverty measure").
- The planned summer 2026 back-series update: PROVENANCE records that it had not appeared on 2026-11-29 (collection content API); not independently reverified offline. Worth re-checking.
- Licence quote: GOV.UK footer and https://www.gov.uk/help/terms-conditions ("Using GOV.UK content").
