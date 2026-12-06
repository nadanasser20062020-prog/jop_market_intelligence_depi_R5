# Web Application: Job Market Intelligence Dashboard

The web application for our DEPI R5 team project: a FastAPI backend and a React + TypeScript
dashboard, built on the job dataset the team collected, cleaned and analysed. It is linked here as
the Git submodule `final-project/`. On GitHub, click the folder to browse the code.

Live demo: https://r5depifinalproject.vercel.app

## Get the code

```bash
git clone --recurse-submodules https://github.com/nadanasser20062020-prog/jop_market_intelligence_depi_R5.git
# in an existing clone:
git submodule update --init
```

GitHub's "Download ZIP" does not include the `final-project/` contents, so use Git as shown above.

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
