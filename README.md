# GMT458 Web GIS – Final Project: Viewport Loading, Spatial Indexing and Server-Side Clustering for DiDE

**Student:** Rabia Demir · 2210674008 · Hacettepe University, Department of Geomatics Engineering
**Course:** GMT 458 – Web GIS (Final assignment, deadline 3 January 2027)
**Base project:** [banbar/GMT458-Final-Project-DiDE](https://github.com/banbar/GMT458-Final-Project-DiDE) (Digital Detectives of Environment)
**Working branch:** `2210674008-spatial-index-bbox`
**Live demo:** _to be added (Task 5)_ · **Pull request:** _to be added (Task 8)_

> The original DiDE documentation (installation, environment variables, WFS, etc.) has been moved to
> [`docs/DiDE_README.md`](docs/DiDE_README.md). This README is the final report of the assignment.

---

## Progress overview

| # | What the assignment asks | Weight | Status |
|---|---|---|---|
| 1 | Fork, own repository, folder structure, README as report, screenshots in `/images/ss` | compulsory | ✅ Done |
| 2 | Identify and explain a contribution, at least two Scopus references | 30 % | ✅ Code done · references to be confirmed in Scopus |
| 3 | Performance test with JMeter, screenshots | 10 % | ✅ Done |
| 4 | Docker image ready for peers and the instructor | 15 % | ✅ Done |
| 5 | Deploy on AWS / Render / similar + SSL (HTTPS) | 10 % + 5 % | ⏳ To do |
| 6 | GitHub Actions CI/CD | 15 % | ✅ CI done · ⏳ deploy step activates after Task 5 |
| 7 | AI usage report (max. one page, written by the student, with prompts) | 5 % + 5 % | ⏳ To be written by the student |
| 8 | Pull request from a branch starting with the student ID | 20 % | ⏳ To do |

---

## Repository structure

```
├── README.md                     ← this report
├── Dockerfile                    ← Task 4: image of the web application
├── docker-compose.app.yml        ← Task 4: application + PostGIS in one command
├── docker.env.example            ← Task 4: settings for Docker (copy to docker.env)
├── .github/workflows/ci.yml      ← Task 6: CI/CD pipeline
├── tests/api.test.mjs            ← Task 6: API tests run by the pipeline
├── docs/
│   ├── DiDE_README.md            ← original DiDE documentation
│   └── initial_setup/5_performance_indexes.sql   ← Task 2: new indexes
├── performance/                  ← Task 3
│   ├── dide_load_test.jmx        ← JMeter test plan
│   ├── run_jmeter.sh             ← runs the plan for 10 / 20 / 40 users
│   ├── seed_events.sql           ← 50,000 synthetic events for the tests
│   ├── RESULTS.md                ← detailed results
│   ├── jmeter_comparison.png     ← before / after chart
│   └── results/                  ← raw .jtl files, JMeter HTML dashboards, summary.csv
├── images/ss/                    ← all screenshots used in this report
├── index.js                      ← backend (changed: /api/events_all, indexes)
└── public/app.js                 ← frontend (changed: viewport loading, cluster layer)
```

---

## Task 2 – The contribution

### What the assignment asks
Identify and explain the contribution: why the code base should be extended, which feature is added or
updated, and the reasoning, supported by at least two references from Scopus.

### What I did

#### 2.1 The problem
DiDE is a participatory GIS: citizens and experts keep adding point events, so the `event` table only grows.
While reading the code I found that the map does not scale with this growth:

1. **The map downloads every event.** On start-up and after every change, `public/app.js` calls
   `GET /api/events_all`, which returns *all* active events of the whole study area, although the user only
   sees one screen of the map.
2. **The API cannot filter by area.** `/api/events_all` had no spatial parameter. The SQL query read the
   whole table and, for visitors who are not logged in, the public/private filter was applied **in
   JavaScript after all rows had been fetched**.
3. **Missing indexes.** A GiST index on `event.geom` is created by the application, but
   `/api/nearby/records` filters with `ST_DWithin(geom::geography, …)`; a geometry index cannot serve a
   geography expression, so that query scans the table. Columns used for joins and filters
   (`event_type`, `created_by_id`) had no index either.

To measure the effect I loaded **50,000 synthetic events** inside Ankara (`performance/seed_events.sql`):

| Measurement (50,000 events) | Original DiDE |
|---|---|
| Size of one `/api/events_all` response | **27.5 MB** JSON (1.63 MB gzipped) |
| Browser (Safari, MacBook Air) | page froze, then **crashed and was reloaded** by Safari |
| JMeter, 40 simultaneous users | mean response **9.4 s**, **3.5 % HTTP 500 errors** |
| Server throughput | stuck at **~2 map loads per second** whatever the number of users |

| Browser freezes with 50,000 events | Safari reloads the crashed page |
|---|---|
| ![frozen](images/ss/before_browser_frozen_50k.png) | ![crash](images/ss/before_browser_crash_50k.png) |

#### 2.2 The solution
I changed DiDE so that **the map only asks for what it can show**, and the database does the spatial work:

**a) Viewport (bounding-box) loading – `index.js`, `public/app.js`**
* `/api/events_all` accepts an optional `?bbox=minLon,minLat,maxLon,maxLat` parameter. The filter
  `o.geom && ST_MakeEnvelope(…, 4326)` is evaluated by PostGIS with the GiST index.
* The parameter is validated (four numbers, WGS84 limits, min < max); a wrong value returns
  `400 invalid_bbox` with an explanation.
* The web map sends the visible area plus half a screen of margin, and reloads (debounced 300 ms) only
  when the user pans outside the loaded area or changes the zoom. Pending answers of an older view are
  discarded, and the map does not reload while a pop-up is open.
* The public/private filter for visitors moved from JavaScript into the SQL `WHERE` clause.

**b) Server-side grid clustering – `index.js`, `public/app.js`**
Viewport loading alone is not enough when the user zooms out to the whole city: the view again contains
every event. With the new `?max=N` parameter, if the view contains more than `N` events
(the map uses 2,000), PostGIS aggregates them with `ST_SnapToGrid` into a 16 × 16 grid and the API returns
one record per cell (`count`, mean position). The map draws these as numbered circles; clicking one zooms in,
and at street level the real markers appear.

| Zoomed out: server-side clusters | Zoomed in: individual events, smooth panning |
|---|---|
| ![clusters](images/ss/after_browser_clusters_50k.png) | ![viewport](images/ss/after_browser_viewport_50k.png) |

**c) Indexes – `docs/initial_setup/5_performance_indexes.sql` (also created by the app at start-up)**
* `event_active_geom_gix` – partial GiST index on `geom` for active events (matches the map query)
* `event_geog_gix` – GiST index on `(geom::geography)` for the nearby search
* `event_event_type_idx`, `event_created_by_id_idx` – B-tree indexes for joins and owner filters

With the index, the street-level map query uses `Bitmap Index Scan on event_active_geom_gix` and runs in
about **2 ms** (`EXPLAIN ANALYZE`).

**Backwards compatibility.** Without `bbox`/`max` the endpoint behaves exactly as before, so other callers
(admin tables, QField sync, exports) are not affected. Viewport loading can be switched off with
`VIEWPORT_LOADING=false` in `.env`.

#### 2.3 Why this contribution – literature
<!-- TODO (Rabia): open each reference in Scopus, confirm it is indexed, and adjust the wording if needed. -->
* Point maps slow down in proportion to the number of markers the browser has to handle, and web mapping
  libraries reach their limits with large point sets. Netek et al. (2019) compared marker clustering and heatmap
  techniques in JavaScript mapping libraries on datasets of 10,000 to 3,000,000 points and measured loading
  time and the ability to display them. This is the situation DiDE reaches as citizens keep adding events.
* Doing the aggregation on the server instead of the browser moves the load away from weak end-user devices
  and reduces the amount of data transferred (Beresnev et al., 2022; Cortiñas et al., 2018). DiDE's new
  `ST_SnapToGrid` clustering follows this approach with PostGIS.
* Clustering should support, not hide, the exploration of the data; the map therefore switches back to real
  markers as soon as the view is small enough (Fürhoff, 2020).
* Rendering performance of Leaflet and other libraries for large vector datasets is still an active research
  topic (Balla & Gede, 2025), which supports sending the browser only the features it actually needs.

---

## Task 3 – Performance testing with JMeter

### What the assignment asks
Investigate the performance of the project with JMeter and include screenshots in the report.

### What I did
* **Tool:** Apache JMeter 5.6.3 (installed with Homebrew), non-GUI mode with HTML dashboards.
* **Test plan:** [`performance/dide_load_test.jmx`](performance/dide_load_test.jmx). Each virtual user repeats
  5 times: (1) `GET /api/events_all` – what the old map requests, and (2) `GET /api/events_all?bbox=…` – a
  street-level view of Yenimahalle. A property `include_all=false` sends only request 2, which is what the new
  map does.
* **Load:** 10, 20 and 40 simultaneous users, 5 s ramp-up ([`performance/run_jmeter.sh`](performance/run_jmeter.sh)).
* **Data:** 50,000 events from `performance/seed_events.sql` (fixed random seed, so every run uses the same points).
* **Environment:** Docker (app + PostGIS) on a MacBook Air (Apple Silicon).
* **Runs:** `before` (original code), `after` (new code, both requests), `after_viewport` (new code, only what
  the new map sends).

| ![jmeter version](images/ss/jmeter_version.png) |
|---|

### Results – the request that loads the map

![before vs after](performance/jmeter_comparison.png)

| Users | Mean before | Mean after | p95 before | p95 after | Throughput before | Throughput after | Errors before | Errors after |
|---|---|---|---|---|---|---|---|---|
| 10 | 2,239 ms | **16 ms** | 3,323 ms | **30 ms** | 1.9 /s | **11.0 /s** | 0 % | 0 % |
| 20 | 4,723 ms | **15 ms** | 8,251 ms | **28 ms** | 1.9 /s | **20.8 /s** | 0 % | 0 % |
| 40 | 9,372 ms | **11 ms** | 18,003 ms | **14 ms** | 2.0 /s | **40.8 /s** | 3.5 % | **0 %** |

* **Before**, throughput stays at about 2 requests per second for any number of users: the server is
  saturated, response time grows linearly with the load, and at 40 users requests fail with HTTP 500.
* **After**, throughput grows with the number of users (the server is no longer the bottleneck at 40 users)
  and the response time stays flat at 10–16 ms. One response shrinks from 1.63 MB to 36 KB (gzipped).
* In the mixed `after` run (old and new request together) the server still handles twice as many requests
  per second as before (7.0–7.5 /s vs 3.6–3.9 /s) with no errors. The small requests wait behind the
  27 MB ones because Node.js serialises JSON on one thread. This shows that other callers of the unfiltered
  endpoint (e.g. admin tables) should also be paginated in future work.

Full tables: [`performance/RESULTS.md`](performance/RESULTS.md) · raw data: [`performance/results/summary.csv`](performance/results/summary.csv)

### Screenshots

| JMeter dashboard – before (40 users) | JMeter dashboard – after, viewport only (40 users) |
|---|---|
| ![before dashboard](images/ss/jmeter_dashboard_before_40u.png) | ![after dashboard](images/ss/jmeter_dashboard_after_viewport_40u.png) |

| Statistics – before | Statistics – after |
|---|---|
| ![](images/ss/jmeter_statistics_before_40u.png) | ![](images/ss/jmeter_statistics_after_viewport_40u.png) |

| Terminal – before | Terminal – after | Terminal – after (viewport only) |
|---|---|---|
| ![](images/ss/jmeter_before_terminal.png) | ![](images/ss/jmeter_after_terminal.png) | ![](images/ss/jmeter_after_viewport_terminal.png) |

### How to repeat the test
```bash
docker compose -f docker-compose.app.yml up -d --build
docker exec -i dide-db psql -U postgres -d dide_db -v n=50000 < performance/seed_events.sql
bash performance/run_jmeter.sh after                          # both requests
INCLUDE_ALL=false bash performance/run_jmeter.sh after_viewport # only what the new map sends
open performance/results/after_viewport_40u_html/index.html
```

---

## Task 4 – Docker

### What the assignment asks
Package the project as a Docker image that peers and the instructor can test.

### What I did
The original repository only had a `docker-compose.yml` for the OSRM routing engine; the web application and
its database had to be installed by hand. I added:

* **`Dockerfile`** – Node 22 (slim) image of the web app; dependencies are installed in a cached layer, the app
  runs as the non-root `node` user, and a `HEALTHCHECK` calls `/api/config`.
* **`docker-compose.app.yml`** – starts **PostGIS 16 + the app** together. On the first start the database
  scripts in `docs/initial_setup/` (tables, example users, new indexes) run automatically. Uploads and the
  database are kept in named volumes. The PostGIS image is the multi-architecture build
  (`imresamu/postgis`), so it runs natively on Apple Silicon as well as on Intel/AMD machines.
* **`docker.env.example`** – the settings needed to run in Docker.
* The CI pipeline (Task 6) builds the image on every push and publishes it to GitHub Container Registry
  from the `main` branch.

### How to run (peers / instructor)
```bash
git clone https://github.com/rabiademr/GMT458-Final-Project-DiDE.git
cd GMT458-Final-Project-DiDE
git checkout 2210674008-spatial-index-bbox
cp docker.env.example docker.env
docker compose -f docker-compose.app.yml up --build
# → http://localhost:3000   (example users: password 12345Aa!.)
```
Optional test data: `docker exec -i dide-db psql -U postgres -d dide_db -v n=50000 < performance/seed_events.sql`

| Containers in Docker Desktop | Application running from Docker |
|---|---|
| ![](images/ss/docker_containers.png) | ![](images/ss/docker_app_running.png) |

**Problem met and fixed:** the official `postgis/postgis` image has no ARM build, so on the MacBook it ran under
AMD64 emulation (Docker showed an "AMD64" warning). Since this would distort the performance measurements,
I switched to the multi-architecture build of the same image.

---

## Task 5 – Deployment and SSL

### What the assignment asks
Deploy the project on AWS, Render or a similar service, and add an SSL certificate so that HTTPS works for
geospatial data collection.

### What I did
⏳ _To do._ Plan: application on **Render** (Docker deploy, automatic HTTPS certificate), PostGIS database on
**Neon**. HTTPS is not optional for DiDE: browsers only allow the Geolocation API (live GPS position, which
DiDE uses for data collection) on secure origins.

---

## Task 6 – CI/CD with GitHub Actions

### What the assignment asks
Integrate GitHub Actions so that continuous integration and continuous deployment can be carried out on the
hosted project.

### What I did
The original project had no automated tests (`npm test` only printed "No tests specified").

* **Tests – [`tests/api.test.mjs`](tests/api.test.mjs)**: 8 integration tests with Node's built-in test runner
  (no extra packages). They check that the endpoint without `bbox` still returns every event, that a bbox
  returns exactly the same events as filtering the full list by hand, that wrong `bbox`/`max` values return
  400, and that cluster counts add up to the total. `npm test` runs them.
* **Pipeline – [`.github/workflows/ci.yml`](.github/workflows/ci.yml)**, on every push and pull request:
  1. **API tests** – starts a PostGIS service, creates the schema, seeds 3,000 events, starts the app and runs `npm test`.
  2. **Docker image** – builds the image; on `main` it is pushed to `ghcr.io/rabiademr/dide-app`.
  3. **Deploy** – on `main`, calls the Render deploy hook (secret `RENDER_DEPLOY_HOOK_URL`). ⏳ activated after Task 5.

![GitHub Actions](images/ss/github_actions_runs.png)

**Problem met and fixed:** the first local run of the pipeline steps failed because DiDE refuses to start
without the `restrictGNSS` setting; the variable was added to the workflow.

---

## Task 7 – Use of AI

### What the assignment asks
A report of at most one page, **written by the student**: how AI was used, what was learned (5 %), which
errors occurred and how they were fixed (5 %), including the prompts.

### What I did
⏳ _To be written by Rabia Demir._

---

## Task 8 – Pull request

### What the assignment asks
Create a pull request from a new branch starting with the student ID, so that the contribution can be merged
into DiDE in the future.

### What I did
⏳ _To do._ Branch `2210674008-spatial-index-bbox` → `banbar/GMT458-Final-Project-DiDE`.

---

## References

* Balla, D., & Gede, M. (2025). Vector Data Rendering Performance Analysis of Open-Source Web Mapping
  Libraries. *ISPRS International Journal of Geo-Information, 14*(9), 336.
* Beresnev, A., Semenov, A., & Panidi, E. (2022). Hexagonal grids applied to clustering locations in web maps.
  *The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences,
  XLIII-B4-2022*, 435–440. https://doi.org/10.5194/isprs-archives-XLIII-B4-2022-435-2022
* Cortiñas, A., Luaces, M. R., & Rodeiro, T. V. (2018). A case study on visualizing large spatial datasets in a
  web-based map viewer. In *Web Engineering (ICWE 2018)*, Lecture Notes in Computer Science. Springer.
  https://doi.org/10.1007/978-3-319-91662-0_23
* Fürhoff, L. (2020). Rethinking the usage and experience of clustering in web mapping. In *Human Interface and
  the Management of Information. Designing Information (HCII 2020)*, Lecture Notes in Computer Science, 12184.
  Springer. https://doi.org/10.1007/978-3-030-50020-7_1
* Netek, R., Brus, J., & Tomecka, O. (2019). Performance testing on marker clustering and heatmap visualization
  techniques: A comparative study on JavaScript mapping libraries. *ISPRS International Journal of
  Geo-Information, 8*(8), 348. https://doi.org/10.3390/ijgi8080348
