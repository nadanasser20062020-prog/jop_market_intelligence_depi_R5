# Final Project: Job Market Intelligence Dashboard

The complete working application (FastAPI backend, React + TypeScript dashboard, data pipeline and
ML components) is included as the Git submodule `final-project/`, pinned to commit
`b754f7f3efc17af1eff6b308ef9a6815c58edbe9` (tag `depi-r5-submission-v2`).

## Authorship and source

Developed by Abdelhmeed Elshorbagy ([@abameda](https://github.com/abameda)) as part of this DEPI R5
team project. The canonical repository, with its full development history, is
https://github.com/abameda/R5_DEPI_Final_Project, owned and maintained by the author. This
repository references it and does not copy it.

Live demo: https://r5depifinalproject.vercel.app

## Access

If the canonical repository is private, cloning the submodule requires access granted by its
owner; request it from [@abameda](https://github.com/abameda). GitHub's "Download ZIP" does not
include submodule contents, so use Git as shown below.

## Get the code

```bash
git clone --recurse-submodules https://github.com/nadanasser20062020-prog/jop_market_intelligence_depi_R5.git
# in an existing clone:
git submodule update --init
```

The submodule is configured as shallow, so only the pinned commit is downloaded.

## Run it

Requires Python 3.12+ and Node.js 20+.

```bash
cd final-project
python -m venv .venv
# Windows: .venv\Scripts\activate     macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python scripts/make_demo_data.py
cd frontend && npm ci && npm run build && cd ..
# Windows (PowerShell): $env:JMI_DB = "data/analytics/demo.duckdb"
# macOS/Linux:          export JMI_DB=data/analytics/demo.duckdb
uvicorn api.main:app --port 8000
```

Then open http://localhost:8000. `make_demo_data.py` builds a clearly labelled synthetic store. For
the real figures, follow the "Data" section of `final-project/README.md`; the raw dataset is not
redistributed through Git.

## Tests

```bash
cd final-project
python -m pytest -q
cd frontend && npm test
```

Further documentation: `final-project/README.md` and `final-project/docs/`.
