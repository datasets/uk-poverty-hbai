# Provenance

All files retrieved on 2026-11-29 by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. Publisher: Department for Work and Pensions (DWP), via GOV.UK. `sources.json` lists the same files.

The release was found through the GOV.UK content API (`https://www.gov.uk/api/content/government/collections/households-below-average-income-hbai--2`), which lists it as the latest HBAI release: "Households below average income: for financial years ending 1995 to 2025", first published 2026-03-26T09:30:00Z, with no later change notes. No later HBAI release or back-series update appeared in the collection on 2026-11-29. This is the recorded observation; the API response itself is not archived and was not independently reverified offline.

| File | URL | Bytes | sha256 |
|---|---|---|---|
| `summary-hbai-1994-95-2024-25-tables.ods` | https://assets.publishing.service.gov.uk/media/69c28ffcb920af63be1c7767/summary-hbai-1994-95-2024-25-tables.ods | 414500 | `38586ace5e06ca0029f9b5345a6047c54143ee03c644a2c0553d77813ca27a21` |
| `directory-of-tables-hbai-2024-2025.ods` | https://assets.publishing.service.gov.uk/media/69c290be7e02b81c0d1c7763/directory-of-tables-hbai-2024-2025.ods | 30875 | `5de22f450860fea1aad91204181171ecc905f172a816c92c3b90b76ea22011c1` |
| `pages/release.html` | https://www.gov.uk/government/statistics/households-below-average-income-for-financial-years-ending-1995-to-2025 | 84616 | `896d4fb791ee5e192b354c75435632e89ea84a056046229450bdf9b9cd6d97a3` |
| `pages/analysis-report.html` | https://www.gov.uk/government/statistics/households-below-average-income-for-financial-years-ending-1995-to-2025/households-below-average-income-an-analysis-of-the-uk-income-distribution-fye-1995-to-fye-2025 | 418347 | `652e66d375a1e2558f80d05014d32e24345acbcf740d71633ae3625911bbcacd` |
| `pages/methodology-report.html` | https://www.gov.uk/government/statistics/households-below-average-income-for-financial-years-ending-1995-to-2025/households-below-average-income-background-information-and-methodology-report-fye-2025 | 829534 | `81d8c13531d36e1e063244edae4f5b27e02446e15e0143de52cf93ab6d681c33` |
| `pages/how-low-income-is-measured.html` | https://www.gov.uk/government/publications/how-low-income-is-measured | 72851 | `9cc7e2ea139ad283719892cf645756546e7a942a6bdf1a5f141ebda3fc054bad` |
| `pages/govuk-terms-conditions.html` | https://www.gov.uk/help/terms-conditions | 80624 | `517697639558a611a8e7aa9d0a09877c0e66103ccf193234f0c142c955b0823c` |
| `pages/open-government-licence-v3.html` | https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/ | 10450 | `f5b2b9f2af63647cde889fa6c3508f5705925295b74912c68caa28dd37e64aa5` |

Notes:

- `summary-hbai-1994-95-2024-25-tables.ods` is the only data input. Its cover sheet says: "Households Below Average Income, 2024/25. The Income Distribution Summary Tables. Published: 26th March 2026. Next Publication: March 2027. Coverage: United Kingdom. Accreditation: Accredited Official Statistics." The build reads sheets `1_3a`, `1_3b`, `1_4a`, `1_4b`, `1_5a`, `1_5b`, `1_6a` and `1_6b` and the notes they cite (Notes 1, 2, 3, 5, 6, 7, 8, 10, 21, 53, 60, 67, 70, 73 on the `Notes` sheet).
- The directory of tables and the HBAI data tables zip (detailed tables, confidence intervals) are not used; the directory is kept for reference.
- The release, analysis report, methodology report and "How low income is measured" pages are kept for definitions and caveats quoted in the README.
- Build checks (in `scripts/build.mjs`): the column headers are as expected in every table; the percentage and number tables have the same years; no number exceeds its group population; number / population reproduces the percentage within 0.01 points; relative equals absolute in each reference year (2010/11 and 2024/25); every change value has an `[s]` or `[ns]` flag.

## Licence

GOV.UK footer on every archived GOV.UK page, quoted verbatim:

> All content is available under the Open Government Licence v3.0, except where otherwise stated

GOV.UK terms and conditions (`pages/govuk-terms-conditions.html`, section "Using GOV.UK content"):

> Most content on GOV.UK is subject to Crown copyright protection and is published under the Open Government Licence (OGL), which also sets out which content is exempt. [...] You can reproduce content published on GOV.UK under the OGL as long as you follow the licence’s conditions.

The terms do not restrict automated download; they ask users to use GOV.UK "only for lawful purposes" and not to "restrict or inhibit the use and enjoyment of, this site by anyone else". The fetch made eight spaced requests.

Open Government Licence v3.0 (`pages/open-government-licence-v3.html`):

> You are free to: copy, publish, distribute and transmit the Information; adapt the Information; exploit the Information commercially and non-commercially [...]. You must (where you do any of the above): acknowledge the source of the Information in your product or application by including or linking to any attribution statement specified by the Information Provider(s) and, where possible, provide a link to this licence; If the Information Provider does not provide a specific attribution statement, you must use the following: Contains public sector information licensed under the Open Government Licence v3.0.

The spreadsheet and release pages state no other licence or exemption. These are aggregate statistics, with no personal data. Labelled `OGL-UK-3.0`.
