How many people in the UK live in poverty, on the government's own headline measures: the percentage and number of people in households with income below 60% of the median, from the Department for Work and Pensions' (DWP) Households Below Average Income (HBAI) statistics. Relative low income (below 60% of that year's median) and absolute low income (below 60% of a fixed reference year's median, held constant in real terms), before and after housing costs, for all individuals, children, working-age adults and pensioners, for every financial year from 1994/95 to 2024/25. Great Britain only before 2002/03, the United Kingdom from then on.

This is a frozen snapshot of the HBAI release published on 26 March 2026 (data to 2024/25), taken on 2026-11-29. DWP's next annual release is due in March 2027 and is not included.

## What stands out

In 2024/25, 4.03 million children in the UK, 27.4%, lived in households below 60% of median income after housing costs: about twice the rate for pensioners (13.9%). In 1994/95 (Great Britain only, on the old survey basis) the two rates were much closer: 32% of children and 28% of pensioners.

Child poverty on this measure has barely moved since 2021/22, the first year on DWP's new basis (survey linked to benefit records): 27.3% (3,950,355 children) then, 27.4% (4,026,597) now, 76,242 more children. From 2023/24 (27.7%) to 2024/25 the rate fell 0.28 percentage points (12,864 fewer children); DWP marks both changes as not statistically significant. DWP's summary tables test only the latest year-on-year change, so no significance is published for the change since 2021/22. Relative low income after housing costs is one of the two headline measures in the government's child poverty strategy.

## Data

### data/low-income.csv

One row per financial year, group, housing-cost basis and measure (496 rows: 31 years x 4 groups x 2 x 2).

- `year`: financial year (April to March), as DWP labels it, e.g. `2024/25`.
- `group`: `all_individuals`, `children`, `working_age_adults` (below State Pension age) or `pensioners` (at or above State Pension age; 66 throughout 2024/25). DWP counts as a child anyone aged under 16, or aged 16 to 19 and not married, in a civil partnership or living with a partner, living with parents and in full-time non-advanced education or unwaged government training.
- `housing_costs`: `bhc` (before housing costs) or `ahc` (after deducting rent, water charges, mortgage interest, structural insurance, ground rent and service charges).
- `measure`: `relative` (household income below 60% of that year's median) or `absolute` (below 60% of the median in `absolute_reference_year`, held constant in real terms).
- `percent`: percentage of the group below the line. DWP's unrounded estimate, rounded here to 2 decimal places (DWP's own reports round to whole percentages).
- `number`: people in the group below the line. DWP publishes millions to six decimal places; here converted to people. A survey estimate, not a count.
- `group_population`: estimated people in the group (DWP's "All children" and similar columns). `number / group_population` reproduces `percent` (checked at build).
- `geography`: `GB` for 1994/95 to 2001/02, `UK` from 2002/03, when Northern Ireland was added.
- `data_basis`: `survey` (to 2020/21) or `admin-linked` (from 2021/22; see caveats).
- `absolute_reference_year`: for absolute measures, `2010/11` (years to 2020/21) or `2024/25` (years from 2021/22). Empty for relative measures.

Income is net disposable household income, equivalised (adjusted for household size and composition), as defined by DWP.

### data/low-income-change.csv

DWP's published change from 2023/24 to 2024/25 for each group, housing-cost basis and measure (16 rows), with its significance flags: `percent_change` (percentage points), `number_change` (people), and `percent_change_significance` / `number_change_significance` (`significant` for DWP's `[s]`, `not significant` for `[ns]`; DWP's test is at the 95% level). In this release none of the 16 changes is statistically significant.

## Coverage and caveats

All quoted or paraphrased from DWP's notes to the tables and its Background Information and Methodology report (see `archive/`).

- **Break in the series at 2021/22.** From 2021/22, Family Resources Survey answers on the main benefits and tax credits are replaced by DWP and HMRC administrative records, which reduces under-reporting of benefits. DWP: "income data before and after the break are not comparable". Use `data_basis` to keep comparisons on one side. To compare across the break DWP recommends chaining: the change on the old basis from an earlier year to 2021/22, plus the change on the new basis from 2021/22. The old-basis 2021/22 figures needed for that are not in these summary tables (they are on DWP's Stat-Xplore). DWP's own worked example: the number of children in relative low income after housing costs rose by 703,293 between 2010/11 and 2024/25.
- **Absolute low income has two reference years.** From this release the absolute line for 2021/22 onwards is 60% of the 2024/25 median, held constant in real terms; for earlier years it stays at 60% of the 2010/11 median. So relative and absolute figures are identical in 2010/11 and in 2024/25, and the absolute series jumps at 2021/22. DWP calls this "a reclassification to a more up-to-date absolute low-income date, rather than a correction of an error".
- **A further revision was planned.** DWP said that in summer 2026 it would extend the admin-linked basis (and the 2024/25 absolute reference year) back to 2018/19, moving the break to 2018/19. No such update was in the HBAI collection on gov.uk when this snapshot was taken (29 November 2026); this dataset has the March 2026 figures, in which 2018/19 to 2020/21 are on the old basis.
- **Great Britain only before 2002/03.** Northern Ireland is included from 2002/03.
- **The pandemic years.** Fieldwork moved from face-to-face to telephone interviews for 2020/21 and 2021/22, which changed the size and make-up of the sample; 2022/23 to 2024/25 were mixed mode. DWP recommends caution with these years, especially in comparisons with years before the pandemic. 2020/21 is published only at headline UK level, which is what this dataset contains.
- **Uncertainty.** These are survey estimates. DWP: "Most annual changes set out in this report are not statistically significant"; small year-to-year changes may not be significant. DWP publishes 95% confidence intervals in its separate data tables (not included here).
- **Other revisions.** The whole back series was revised in 2019/20 to capture all child maintenance income; 2022/23 was revised in the 2023/24 release (a Cost of Living payment omission); grossing uses 2011 Census-based factors (caution comparing with reports before 2012/13). Figures may differ from those in earlier HBAI releases.
- **No three-year averages.** All figures are single-year UK (or GB) estimates; DWP's three-year averages for regions and nations are not included.

## Source and licence

Source: Department for Work and Pensions, Households below average income: for financial years ending 1995 to 2025, summary results tables (tables 1.3a/b, 1.4a/b, 1.5a/b and 1.6a/b), published 26 March 2026, https://www.gov.uk/government/statistics/households-below-average-income-for-financial-years-ending-1995-to-2025. Accredited Official Statistics. The spreadsheet, the release and methodology pages, and the licence pages are kept in `archive/` with their checksums (`archive/PROVENANCE.md`); `scripts/fetch.mjs` downloads them and `scripts/build.mjs` rebuilds the CSVs.

Licence: Open Government Licence v3.0. GOV.UK states: "All content is available under the Open Government Licence v3.0, except where otherwise stated", and its terms say content published under the OGL can be reproduced "as long as you follow the licence’s conditions". Attribution: Contains public sector information licensed under the Open Government Licence v3.0. Source: Department for Work and Pensions, Households Below Average Income. This dataset is a reformatting of DWP's tables and is not an official DWP product.
