# JOP Intelligence frontend update

This is a replacement frontend source bundle for the existing `frontend/` directory in `nadanasser20062020-prog/backend_depiR5`. It does not create a new repository or modify the backend.

## Included
- React + Vite interface with 11 sections: Dashboard, Job Roles, Market Analysis, Compare Markets, Skills & Technologies, Salary Analysis, Work Mode, Skills Matching, Job Classification, Career Roadmaps, and Insights.
- Existing backend API paths under `/api/v2`.
- Same-origin Vercel rewrite and Vite development proxy.
- Career roadmaps link directly to roadmap.sh; no new roadmap API is introduced.
- Top 10 country scope is based on `mostDemandCountries` (or sorted `countryDemand`) for the selected role.
- Currency-separated annual salary comparisons and explicit estimate-status columns.

## Apply to the existing repository
1. Download and extract this bundle.
2. In your existing repository, replace the contents of `frontend/` with the contents of this bundle.
3. Keep the repository and `backend_v2/` unchanged.
4. In the Vercel frontend project, keep Root Directory = `frontend`, Build Command = `npm run build`, Output Directory = `dist`.
5. Redeploy the existing frontend project.

## Local development
```bash
npm install
npm run dev
```

Optional environment variable: `VITE_API_BASE_URL`. Leave it unset when using the same-origin `/api` proxy/rewrite.

## Data interpretation
The role detail response provides top-10 country ranking, skills, technology combinations, salary-by-country, and role-wide work-mode data. Skills, technology combinations, and work mode are shown as country-specific only if the API response actually includes a country field for those rows. Otherwise the UI labels/notes them as role-wide rather than implying a country breakdown that the API does not provide.

Salary comparisons use annual records only and keep currencies separate. Historical advertisement counts are not live vacancy counts.
