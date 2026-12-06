# Complete Data Cleaning and Data Quality Audit Report

- **Audit date:** 2026-10-28
- **Source reference:** `main@6755883a8c043592d349cace4cd84aaae81d73d0+GoogleDrive:International_Tech_Jobs_Filtered.zip`
- **Scope:** `all_declared_sources_available`
- **Cleaned data:** `data/processed/jobs_cleaned_audited.csv.gz`
- **SHA-256 of cleaned data:** `6f53340a00a17f4a6d86087a6bf6d98a4fce1a1bb79b795b6237f87fd927fd72`

## Scope and Source Recovery

The run included **7 job files and 775,155 rows**, in addition to the three base files used only for skill-enrichment review. Every row was retained: **0 rows deleted**. Raw sources were not modified.

Provenance note: The International file was recovered from a ZIP in Google Drive. The recorded Drive modification date `2026-10-31` is later than the audit date `2026-10-28`; this difference was recorded, and the file date was not treated as a publication or collection date.

### Selected Source Inventory

| Source | Rows | SHA-256 (prefix) | Exact duplicates retained |
|---|---:|---|---:|
| `International_Tech_Jobs_Filtered.csv` | 705,866 | `1c168e124207d289` | 80 |
| `Merged_Tech_Jobs_45k_skills_enriched_AFTER_ADDING_SKILLS.xlsx` | 45,591 | `15077471b52af54c` | 11 |
| `arab_tech_jobs_skills_enriched_AFTER_ADDING_SKILLS_439.csv` | 439 | `0ed150693d089cf1` | 0 |
| `cybersecurity_jobs_expanded_6_columns.csv` | 58 | `1edc730ab5edfebd` | 0 |
| `remote_tech_jobs_foreign_after_adding_skills.csv` | 1,075 | `75e540a3e51dd112` | 0 |
| `startup_jobs_foreign_after_adding_skills.csv` | 3,543 | `4edcf9fca5861667` | 0 |
| `tech_jobs_jooble_careerjet_AGNABY_after_adding_skills.csv` | 18,583 | `bb7f57371e7a9e8d` | 0 |

## Coverage and Missing Values Before/After

Complete coverage for every raw column is available in `raw_source_column_coverage.csv`, and for every final column and each source in `cleaned_column_coverage.csv`. Common fields are summarized below; missing values are replaced only in permitted derived columns, while the original salary remains as provided.

| Logical field | Source | Missing before | Before % | Missing after | After % | Missingness impact |
|---|---|---:|---:|---:|---:|---|
| title | `International_Tech_Jobs_Filtered.csv` | 0 | 0.0% | 0 | 0.0% | high |
| country | `International_Tech_Jobs_Filtered.csv` | 43 | 0.0061% | 43 | 0.0061% | high |
| skills | `International_Tech_Jobs_Filtered.csv` | 98,054 | 13.8913% | 98,054 | 13.8913% | high |
| salary_original_text | `International_Tech_Jobs_Filtered.csv` | 705,866 | 100.0% | 676,609 | 95.8552% | high |
| salary_any_numeric_source | `International_Tech_Jobs_Filtered.csv` | 676,609 | 95.8552% | 0 | 0.0% | high |
| publication_date | `International_Tech_Jobs_Filtered.csv` | 0 | 0.0% | 0 | 0.0% | medium |
| source_collection_date | `International_Tech_Jobs_Filtered.csv` | 705,866 | 100.0% | 705,866 | 100.0% | medium |
| title | `Merged_Tech_Jobs_45k_skills_enriched_AFTER_ADDING_SKILLS.xlsx` | 0 | 0.0% | 0 | 0.0% | high |
| country | `Merged_Tech_Jobs_45k_skills_enriched_AFTER_ADDING_SKILLS.xlsx` | 60 | 0.1316% | 96 | 0.2106% | high |
| skills | `Merged_Tech_Jobs_45k_skills_enriched_AFTER_ADDING_SKILLS.xlsx` | 0 | 0.0% | 0 | 0.0% | high |
| salary_original_text | `Merged_Tech_Jobs_45k_skills_enriched_AFTER_ADDING_SKILLS.xlsx` | 22,464 | 49.2729% | 22,464 | 49.2729% | high |
| salary_any_numeric_source | `Merged_Tech_Jobs_45k_skills_enriched_AFTER_ADDING_SKILLS.xlsx` | 22,464 | 49.2729% | 3 | 0.0066% | high |
| publication_date | `Merged_Tech_Jobs_45k_skills_enriched_AFTER_ADDING_SKILLS.xlsx` | 6,693 | 14.6805% | 6,693 | 14.6805% | medium |
| source_collection_date | `Merged_Tech_Jobs_45k_skills_enriched_AFTER_ADDING_SKILLS.xlsx` | 45,591 | 100.0% | 45,591 | 100.0% | medium |
| title | `arab_tech_jobs_skills_enriched_AFTER_ADDING_SKILLS_439.csv` | 0 | 0.0% | 0 | 0.0% | high |
| country | `arab_tech_jobs_skills_enriched_AFTER_ADDING_SKILLS_439.csv` | 1 | 0.2278% | 1 | 0.2278% | high |
| skills | `arab_tech_jobs_skills_enriched_AFTER_ADDING_SKILLS_439.csv` | 0 | 0.0% | 0 | 0.0% | high |
| salary_original_text | `arab_tech_jobs_skills_enriched_AFTER_ADDING_SKILLS_439.csv` | 387 | 88.1549% | 0 | 0.0% | high |
| salary_any_numeric_source | `arab_tech_jobs_skills_enriched_AFTER_ADDING_SKILLS_439.csv` | 0 | 0.0% | 0 | 0.0% | high |
| publication_date | `arab_tech_jobs_skills_enriched_AFTER_ADDING_SKILLS_439.csv` | 360 | 82.0046% | 360 | 82.0046% | medium |
| source_collection_date | `arab_tech_jobs_skills_enriched_AFTER_ADDING_SKILLS_439.csv` | 439 | 100.0% | 439 | 100.0% | medium |
| title | `cybersecurity_jobs_expanded_6_columns.csv` | 0 | 0.0% | 0 | 0.0% | high |
| country | `cybersecurity_jobs_expanded_6_columns.csv` | 0 | 0.0% | 0 | 0.0% | high |
| skills | `cybersecurity_jobs_expanded_6_columns.csv` | 0 | 0.0% | 0 | 0.0% | high |
| salary_original_text | `cybersecurity_jobs_expanded_6_columns.csv` | 0 | 0.0% | 0 | 0.0% | high |
| salary_any_numeric_source | `cybersecurity_jobs_expanded_6_columns.csv` | 56 | 96.5517% | 56 | 96.5517% | high |
| publication_date | `cybersecurity_jobs_expanded_6_columns.csv` | 58 | 100.0% | 58 | 100.0% | medium |
| source_collection_date | `cybersecurity_jobs_expanded_6_columns.csv` | 58 | 100.0% | 58 | 100.0% | medium |
| title | `remote_tech_jobs_foreign_after_adding_skills.csv` | 0 | 0.0% | 0 | 0.0% | high |
| country | `remote_tech_jobs_foreign_after_adding_skills.csv` | 0 | 0.0% | 0 | 0.0% | high |
| skills | `remote_tech_jobs_foreign_after_adding_skills.csv` | 0 | 0.0% | 0 | 0.0% | high |
| salary_original_text | `remote_tech_jobs_foreign_after_adding_skills.csv` | 1,025 | 95.3488% | 1,025 | 95.3488% | high |
| salary_any_numeric_source | `remote_tech_jobs_foreign_after_adding_skills.csv` | 1,025 | 95.3488% | 0 | 0.0% | high |
| publication_date | `remote_tech_jobs_foreign_after_adding_skills.csv` | 1,075 | 100.0% | 1,075 | 100.0% | medium |
| source_collection_date | `remote_tech_jobs_foreign_after_adding_skills.csv` | 1,075 | 100.0% | 1,075 | 100.0% | medium |
| title | `startup_jobs_foreign_after_adding_skills.csv` | 0 | 0.0% | 0 | 0.0% | high |
| country | `startup_jobs_foreign_after_adding_skills.csv` | 0 | 0.0% | 0 | 0.0% | high |
| skills | `startup_jobs_foreign_after_adding_skills.csv` | 0 | 0.0% | 0 | 0.0% | high |
| salary_original_text | `startup_jobs_foreign_after_adding_skills.csv` | 1,952 | 55.0946% | 1,952 | 55.0946% | high |
| salary_any_numeric_source | `startup_jobs_foreign_after_adding_skills.csv` | 1,952 | 55.0946% | 1 | 0.0282% | high |
| publication_date | `startup_jobs_foreign_after_adding_skills.csv` | 3,543 | 100.0% | 3,543 | 100.0% | medium |
| source_collection_date | `startup_jobs_foreign_after_adding_skills.csv` | 3,543 | 100.0% | 3,543 | 100.0% | medium |
| title | `tech_jobs_jooble_careerjet_AGNABY_after_adding_skills.csv` | 4 | 0.0215% | 4 | 0.0215% | high |
| country | `tech_jobs_jooble_careerjet_AGNABY_after_adding_skills.csv` | 0 | 0.0% | 0 | 0.0% | high |
| skills | `tech_jobs_jooble_careerjet_AGNABY_after_adding_skills.csv` | 0 | 0.0% | 0 | 0.0% | high |
| salary_original_text | `tech_jobs_jooble_careerjet_AGNABY_after_adding_skills.csv` | 13,340 | 71.786% | 13,340 | 71.786% | high |
| salary_any_numeric_source | `tech_jobs_jooble_careerjet_AGNABY_after_adding_skills.csv` | 13,340 | 71.786% | 0 | 0.0% | high |
| publication_date | `tech_jobs_jooble_careerjet_AGNABY_after_adding_skills.csv` | 18,583 | 100.0% | 18,583 | 100.0% | medium |
| source_collection_date | `tech_jobs_jooble_careerjet_AGNABY_after_adding_skills.csv` | 18,583 | 100.0% | 18,583 | 100.0% | medium |

- Number of columns in the final dataset: **123**; every column's data type was checked, and the number of type violations was: **0**.
- Logical fields before/after: **775,155 / 775,155**; difference: **0**.
- The raw type report treats CSV/XLSX values as source text and identifies detected numeric/boolean/date-like patterns; logical conversion is restricted to derived columns.

## Type, Date, and Standardization Review

- Inspected source columns: **189** source/column records; inspected result columns: **123**.
- Explicit collection-time fields detected: **0**. If no collection field is present, the collection value remains empty; Drive dates or modified timestamps were not used as substitutes.
- `posted_at_iso` reads publication fields only. `source_updated_at_iso` is independent and is not converted into a publication date. `source_collected_at_iso` reads explicit collection/scraping columns only.
- Countries: explicit aliases only in `country_standardized`; raw text is preserved. Titles remain semantically unchanged, with whitespace normalization and a case-insensitive `title_key` only. Similar titles were not automatically merged.
- Raw locations, cities, and regions are preserved; `location_clean` was added for whitespace normalization and `location_key` for textual comparison. Work-mode/employment-type classifications and `role_family` are derived columns, while raw values are retained.
- Type, date, and standardization results: `cleaned_column_type_audit.csv`, `raw_source_type_audit.csv`, `date_quality_audit.csv`, `country_standardization_audit.csv`, and `role_family_profile.csv`.

## Duplicates and Outliers

- Exact duplicates within sources were retained and flagged: **91**.
- Cross-source match candidates: raw-row **0**, URL **1**, job-posting signature **1**; near duplicates: **0** pairs.
- No candidate was deleted or merged. **478** large similar blocks (>60 rows) were skipped in the computationally expensive pairwise comparison; their records were not deleted, and the inspection limitations are explicitly documented.
- Salary values outside the IQR or broad thresholds remain in the file and are flagged for review. The `annual_salary_statistics_actual.csv` table includes the minimum and maximum values with their flags; no value is deleted or capped.
- All duplicate candidates are recorded in `duplicate_review_candidates.csv`; a flag does not confirm that the postings represent the same job.

## Salary Standardization and Synthetic Estimation

- `salary_raw`, `salary_candidate_raw`, `salary_original`, and `source_row_json` preserve the original salary information. Converted/annualized values are stored in separate columns.
- Base currency: **USD**; equivalent annual values are available in **USD, EGP, and SAR**. USD was selected as the default base because the user did not specify a single base currency; all three currencies are displayed together.
- Exchange rates are dated **2026-10-28**; USD→EGP = **56.129**, USD→SAR = **3.75**. Conversion from other currencies to USD is documented for each currency in `salary_fx_rates_used.csv` and `data/reference/fx_rates_2026-10-28.json`. All salaries, including those with older publication dates, were converted using the audit-date exchange rates; no inflation or PPP adjustment was applied.
- Annualization factors: month ×12.0, week ×52.0, working day ×260.0, hour ×2080.0; the hourly assumption is **40 × 52 = 2,080**. An unknown period is not annualized using an estimate.
- Final status counts: Actual **6,937**, Estimated **735,952**, Unverified **32,206**, Not disclosed **56**, Unparseable **4**, Missing without estimate **0**.
- Originally missing salary values were filled using Synthetic estimates and flagged as Estimated: **715,390**. The source remains empty in `salary_original`; estimates are not presented as disclosed salaries or external sources. The methodology, number of references for each record, and confidence are documented in their respective columns.
- Originally missing salaries that were not estimated due to insufficient references: **0**; undisclosed values are not estimated, and unparseable text is not replaced.
- Annual salary coverage after conversion: USD **739,484**, EGP **739,484**, SAR **739,484**.
- Originally missing salaries before estimation: **715,390**; synthetic values are excluded from Actual statistics and from training the estimation reference.
- Estimation model: median of eligible source Actual records, using a hierarchy of country+title, country+role family+experience, country+role family, global+role family+experience, global+role family, and then global. Training eligibility: `salary_value_type=actual_reported` and `salary_statistics_eligible=yes`, with a declared currency and period and a valid positive annual USD value; **3,354** records across **2,395** groups were used. Counts by source/currency and policy are documented in `salary_model_and_fx_policy.json`. IQR outliers remain and are not deleted; the median is robust to them. Q1–Q3 for the reference group represent a Synthetic reference range, not a disclosed salary range.
- `Actual` remains an amount that appeared in the source file and was not independently verified against a live job posting. `Unverified` is not a verified salary. Inherited estimates remain `Estimated` but unverified.

### Salary Files

- `salary_estimate_summary.csv` by country/family/method; `salary_fx_rates_used.csv` exchange rates; `annual_salary_statistics_actual.csv` statistics for actual salaries converted to annual values; `salary_statistics_actual.csv` original statistics by currency and period.
- `salary_review_candidates.csv` for cases requiring review of currency/period/source/range. Disclosed salaries must not be mixed with estimates.

## Skills and Related Fields

- Rows containing skill tokens: **677,101**; total canonical assignments: **4,026,953**.
- Duplicates within a skill list are removed only from the derived list; `skills_raw` remains unchanged. Alias mapping is explicit/conservative; unreviewed terms remain exact-only and are not replaced with synonyms.
- Tests include matching the number of skills in JSON with the count, USD↔EGP/SAR consistency, salary-bound ordering, preventing updated dates from being promoted to posted dates, `Estimated` status and its source, and record identifiers.
- `field_consistency_checks.csv` records every check and the number of violations. If any failure appears, it must be reviewed before consuming the file.

## Database and Reanalysis

- Internal SQLite check for reading CSV and aggregating salaries: `passed`; 775,155 rows, 1,957 salary groups, 0 differences. This is not a comparison against the missing project database.
- External database matching: `not_checked`; the previous project database and Parquet package were unavailable in the checkout, and `--database-validation-json` was not passed.
- No historical comparison or external database validation was performed; it must not be assumed that a complete database was rebuilt. The internal SQLite check does not prove that postings are currently active or that redistribution rights are available.

## Change Log and Output Files

Every actual modification to derived columns and every salary conversion/estimation operation has a row-level record in `cleaning_change_log.csv.gz`; the operations summary is in `cleaning_change_summary.csv`. Non-deleted duplicates/outliers are recorded as review candidates, not as changes.

To keep the Git repository lightweight and avoid copying the data, only this report version and the small quality summaries required for the notebook are tracked. The cleaned job file, raw sources, compressed change log, row-level review lists, and other generated tables are not added to Git; the approved data is stored in Drive, and the complete run reports can be regenerated from the scripts after restoring the sources.

- **actual_salary_statistics:** `analysis/reports/data_cleaning/salary_statistics_actual.csv`
- **cleaned_dataset:** `data/processed/jobs_cleaned_audited.csv.gz`
- **cleaning_notebook:** `analysis/notebooks/cleaning_data_audit.ipynb`
- **cleaning_summary:** `analysis/reports/data_cleaning/cleaning_summary.json`
- **country_profile:** `analysis/reports/data_cleaning/country_profile.csv`
- **final_report:** `analysis/reports/data_cleaning/final_data_quality_report.md`
- **legacy_salary_estimate_inventory:** `analysis/reports/data_cleaning/legacy_salary_estimate_inventory.csv`
- **quality_after:** `analysis/reports/data_cleaning/data_quality_after.json`
- **quality_before:** `analysis/reports/data_cleaning/data_quality_before.json`
- **salary_coverage_by_role_country:** `analysis/reports/data_cleaning/salary_coverage_by_role_country.csv`
- **salary_review_candidates:** `analysis/reports/data_cleaning/salary_review_candidates.csv`
- **skill_profile:** `analysis/reports/data_cleaning/skill_profile.csv`
- **source_manifest:** `analysis/reports/data_cleaning/source_manifest.csv`
- **full_cleaned_dataset:** `data/processed/jobs_cleaned_audited.csv.gz`
- **raw_source_column_coverage:** `analysis/reports/data_cleaning/raw_source_column_coverage.csv`
- **raw_source_type_audit:** `analysis/reports/data_cleaning/raw_source_type_audit.csv`
- **cleaned_column_coverage:** `analysis/reports/data_cleaning/cleaned_column_coverage.csv`
- **cleaned_column_type_audit:** `analysis/reports/data_cleaning/cleaned_column_type_audit.csv`
- **field_coverage_comparison:** `analysis/reports/data_cleaning/field_coverage_comparison.csv`
- **date_quality_audit:** `analysis/reports/data_cleaning/date_quality_audit.csv`
- **missingness_impact:** `analysis/reports/data_cleaning/missingness_impact.csv`
- **country_standardization_audit:** `analysis/reports/data_cleaning/country_standardization_audit.csv`
- **role_family_profile:** `analysis/reports/data_cleaning/role_family_profile.csv`
- **annual_salary_statistics_actual:** `analysis/reports/data_cleaning/annual_salary_statistics_actual.csv`
- **salary_estimate_summary:** `analysis/reports/data_cleaning/salary_estimate_summary.csv`
- **salary_fx_rates_used:** `analysis/reports/data_cleaning/salary_fx_rates_used.csv`
- **duplicate_review_candidates:** `analysis/reports/data_cleaning/duplicate_review_candidates.csv`
- **field_consistency_checks:** `analysis/reports/data_cleaning/field_consistency_checks.csv`
- **cleaning_change_log:** `analysis/reports/data_cleaning/cleaning_change_log.csv.gz`
- **cleaning_change_summary:** `analysis/reports/data_cleaning/cleaning_change_summary.csv`
- **salary_model_and_fx_policy:** `analysis/reports/data_cleaning/salary_model_and_fx_policy.json`

## Interpretation Limitations

1. All estimates are Synthetic/Estimated, not actual values or financial advice; their values are affected by the bias of the small/heterogeneous actual salary sample.
2. FX rates are historical rates for the audit date, not the exchange rates on each posting's publication date; no inflation or cost-of-living/PPP adjustment was applied.
3. Collection dates are recorded only when an explicit field exists; a file date in Drive does not establish the collection time of each posting and is not used as a substitute.
4. A matching title/company/location/URL generates a candidate only. No row should be deleted before confirming that the posting represents the same job.
5. The current source includes snapshots with different temporal meanings; the presence of a record does not mean that it is currently active.
