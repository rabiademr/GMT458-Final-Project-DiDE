# GMT458 Web GIS – Final Project: Viewport Loading, Spatial Indexing and Server-Side Clustering for DiDE

**Student:** Rabia Demir · 2210674008 · Hacettepe University, Department of Geomatics Engineering
**Course:** GMT 458 – Web GIS (Final assignment, deadline 3 January 2027)
**Base project:** [banbar/GMT458-Final-Project-DiDE](https://github.com/banbar/GMT458-Final-Project-DiDE) (Digital Detectives of Environment)
**Working branch:** `2210674008-spatial-index-bbox`
**Live demo:** https://dide-rabia.onrender.com · **Pull request:** [banbar/GMT458-Final-Project-DiDE#2](https://github.com/banbar/GMT458-Final-Project-DiDE/pull/2)

> The original DiDE documentation (installation, environment variables, WFS, etc.) has been moved to
> [`docs/DiDE_README.md`](docs/DiDE_README.md). This README is the final report of the assignment.

### In one picture

The same 50,000 reports, the same browser. **Left:** the original DiDE – the page goes black, Safari gives up
("a problem repeatedly occurred") and the map comes back empty. **Right:** with this contribution – the map opens
at once, clusters show how many reports of which type are where, and zooming in gives the individual reports.

![Before / after](images/before_after.gif)

### Summary

| | |
|---|---|
| **Problem** | DiDE's map downloaded *every* event at once. With 50,000 events one request was 27.5 MB, the browser froze and crashed, and with 40 users the server answered in 9.4 s on average with 3.5 % errors. |
| **Contribution** | Viewport (bounding-box) loading, server-side grid clustering with PostGIS `ST_SnapToGrid` (with the event-type mix of every cluster), map filters by event type, photo/video and date that work on all events, and five new indexes – backwards compatible, can be switched off. Tested with a 2FA supervisor and supervisor-defined event types, which also revealed and fixed a crash of the supervisor panel. |
| **Result** | Map request 27.5 MB → 0.59 MB · mean response 9,372 ms → 11 ms · throughput 2.0 → 40.8 requests/s · errors 3.5 % → 0 % (JMeter, 40 users). The nearby-records query uses an index for the first time (30.2 ms → 0.02 ms). |
| **Delivered** | [Live site with HTTPS](https://dide-rabia.onrender.com) · [public Docker image](https://github.com/users/rabiademr/packages/container/package/dide-app) · CI/CD pipeline (tests → image → deploy) · [pull request #2](https://github.com/banbar/GMT458-Final-Project-DiDE/pull/2) with all checks passing |

### Contents
1. [Task 1 – Fork and repository](#task-1--fork-and-repository)
2. [Task 2 – The contribution](#task-2--the-contribution)
3. [Task 3 – Performance testing with JMeter](#task-3--performance-testing-with-jmeter)
4. [Task 4 – Docker](#task-4--docker)
5. [Task 5 – Deployment and SSL](#task-5--deployment-and-ssl)
6. [Task 6 – CI/CD with GitHub Actions](#task-6--cicd-with-github-actions)
7. [Task 7 – Use of AI](#task-7--use-of-ai)
8. [Task 8 – Pull request](#task-8--pull-request)
9. [References](#references)

---

## Task 1 – Fork and repository

### What the assignment asks
Fork the repository and develop in the own fork. The README is the final report; folders are used to keep the
repository organised and screenshots are saved under `/images/ss`.

### What I did
* Forked [banbar/GMT458-Final-Project-DiDE](https://github.com/banbar/GMT458-Final-Project-DiDE) to
  [rabiademr/GMT458-Final-Project-DiDE](https://github.com/rabiademr/GMT458-Final-Project-DiDE).
* All work is on branches that start with my student ID:

  | Branch | Purpose |
  |---|---|
  | `2210674008-spatial-index-bbox` | working branch and **this report** – set as the fork's default branch, so the report opens first; deployed to Render |
  | `2210674008-viewport-loading` | clean branch with only the contribution, used for the pull request (Task 8) |

* The original DiDE README had leftover merge-conflict markers (`<<<<<<< HEAD`); it was cleaned and moved to
  `docs/DiDE_README.md`, and this report replaced it.
* Screenshots are in `images/ss/` (compressed to 1,600 px width so that GitHub displays them quickly); performance
  material is in `performance/`, tests in `tests/`, the pipeline in `.github/workflows/`.

### Repository structure

```
├── README.md                     ← this report
├── Dockerfile                    ← Task 4: image of the web application
├── docker-compose.app.yml        ← Task 4: application + PostGIS in one command
├── docker.env.example            ← Task 4: settings for Docker (copy to docker.env)
├── setup-docker.sh               ← Task 4: one-command start (creates docker.env with random secrets)
├── .github/workflows/ci.yml      ← Task 6: CI/CD pipeline
├── tests/api.test.mjs            ← Task 6: API tests run by the pipeline
├── docs/
│   ├── DiDE_README.md            ← original DiDE documentation
│   └── initial_setup/5_performance_indexes.sql   ← Task 2: new indexes
├── performance/                  ← Task 3
│   ├── dide_load_test.jmx        ← JMeter test plan
│   ├── run_jmeter.sh             ← runs the plan for 10 / 20 / 40 users
│   ├── seed_events.sql           ← 50,000 synthetic events for the tests
│   ├── index_benchmark.sql       ← Task 2: query times with / without the indexes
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
  discarded, and opening a pop-up (which pans the map) does not trigger a reload.
* The public/private filter for visitors moved from JavaScript into the SQL `WHERE` clause.

**b) Server-side grid clustering – `index.js`, `public/app.js`**
Viewport loading alone is not enough when the user zooms out to the whole city: the view again contains
every event. With the new `?max=N` parameter, if the view contains more than `N` events
(the map uses 500), PostGIS aggregates them with `ST_SnapToGrid` into a 16 × 16 grid and the API returns
one record per cell (`count`, mean position). The map draws these as numbered circles; clicking one zooms in,
and at street level the real markers appear.

| Zoomed out: server-side clusters | Zoomed in: individual events, smooth panning |
|---|---|
| ![clusters](images/ss/after_browser_clusters_50k.png) | ![viewport](images/ss/after_browser_viewport_50k.png) |

**c) Indexes – `docs/initial_setup/5_performance_indexes.sql` (also created by the app at start-up)**
* `event_active_geom_gix` – partial GiST index on `geom` for active events (matches the map query)
* `event_geog_gix` – GiST index on `(geom::geography)` for the nearby search
* `event_event_type_idx`, `event_created_by_id_idx` – B-tree indexes for joins and owner filters
* `event_created_at_idx` – B-tree index for the date filter of the map (section g)

**Measured effect of the indexes alone** – [`performance/index_benchmark.sql`](performance/index_benchmark.sql)
runs the same four queries with my indexes, with only the index of the original DiDE (`event_geom_gix`) and with
no spatial index at all (indexes are dropped inside a transaction that is rolled back, so the database is not
changed). Median of 7 runs, `EXPLAIN ANALYZE`, 50,000 events, Docker on the MacBook Air:

| Query | No spatial index | Original DiDE | With my indexes |
|---|---|---|---|
| Q1 map, street view (`geom && bbox`) | 4.18 ms – Seq Scan | 0.26 ms – Bitmap Index Scan `event_geom_gix` | 0.30 ms – Bitmap Index Scan `event_active_geom_gix` |
| Q2 nearby records, 100 m (`ST_DWithin` on geography) | 30.54 ms – Seq Scan | 30.16 ms – **Seq Scan** | **0.02 ms** – Index Scan `event_geog_gix` |
| Q3 city view, grid clusters (`ST_SnapToGrid`) | 13.86 ms – Seq Scan | 14.31 ms – Seq Scan | 13.43 ms – Seq Scan |
| Q4 city view, last 30 days (`?days=30`, section g) | 7.05 ms – Seq Scan | 6.94 ms – Seq Scan | **1.15 ms** – Bitmap Index Scan `event_created_at_idx` |

![Index benchmark](images/ss/index_benchmark.png)

What the numbers show:
* **Q2 is the real index gain.** `ST_DWithin(geom::geography, …)` works on a *geography* expression, so the original
  index on the *geometry* column cannot be used and PostgreSQL reads all 50,000 rows. The new expression index
  `event_geog_gix` makes the query more than **1,000 times faster** (30.2 ms → about 0.02 ms).
* **Q1:** the original GiST index already serves the bounding-box filter; my partial index is not measurably faster.
  The large improvement of the map (Task 3) therefore comes from *using* the index at all – the original endpoint had
  no spatial filter and always read every row – not from the new partial index. Without any spatial index the
  same query would be 16 times slower.
* **Q3:** a city-wide view covers all events, so no index can reduce the work (the planner correctly chooses a
  sequential scan). Here the gain of clustering is the response size: 289 cells instead of 50,000 points.
* **Q4:** with the date filter only about 6 % of the events qualify, so the new `event_created_at_idx` is used and
  the city view with "last 30 days" becomes **6 times faster** (6.9 ms → 1.2 ms).

**d) Supervisor panel – `public/app.js`**
Testing with a supervisor account (2FA) showed a second problem that the public map hid. The supervisor's
*Events* table and the regions tab need the full list, but the page downloaded it (about 27 MB for 50,000 events)
**twice at every login** – also for normal users – and again after every change, for example after adding an
event type. Safari froze and finally crashed ("This webpage was reloaded because a problem occurred").
* The full list is now requested only while the *Events* or the regions tab is open; in every other case it is
  only marked as stale and loaded when the tab is opened. Login, the map and adding event types no longer
  download all events.
* With very dense data, a zoom level with up to 2,000 events still drew 2,000 markers that covered the whole
  screen. The clustering limit of the map is now 500, so single markers appear only when they can be told apart.
* On the deployed site, clusters of a higher zoom level sometimes stayed on a street-level view. The reason was
  my own rule "do not reload while a pop-up is open": it looked for *any* pop-up in the page, so one pop-up left
  open stopped every later reload. Now only the small pan that opening a pop-up causes is skipped, and clicking
  a cluster closes an open pop-up.

**e) Test with supervisor-defined event types**
The load-test data originally used a single type (`Yük testi`). To test the map the way it is meant to be used, I
created a supervisor account with two-factor authentication
([`docs/initial_setup/add_supervisor.sh`](docs/initial_setup/add_supervisor.sh) – the password is asked hidden and
the 2FA key is shown only as a QR code, nothing is written to a file) and defined five event types in the admin
panel. [`performance/distribute_event_types.sql`](performance/distribute_event_types.sql) then spreads the 50,000
test events evenly over these types (only rows marked `LOADTEST` are changed).

| Event types defined by the supervisor | 10,000 test events per type |
|---|---|
| ![Event types](images/ss/admin_event_types.png) | ![Distribution](images/ss/event_types_distributed.png) |

| Water pollution | Noise pollution | Air pollution |
|---|---|---|
| ![Water](images/ss/map_event_type_water.png) | ![Noise](images/ss/map_event_type_noise.png) | ![Air](images/ss/map_event_type_air.png) |

**f) Event types inside the clusters – `index.js`, `public/app.js`**
A plain number on a cluster says *how many* reports there are, but not *what* they are about. The cluster query now
also counts the events of every event type in each grid cell (one more `GROUP BY` level in the same PostGIS query,
returned as a small JSON list per cell). The map shows this in two ways:
* a coloured ring around every cluster – one slice per event type, sized by its share, each type with a fixed colour;
* on mouse-over, the list of types with their counts (in Turkish or English, following the interface language).

A supervisor can therefore see at city level which problem dominates in which district, without zooming in and
without downloading the individual events.

| City level | District level |
|---|---|
| ![Clusters with event-type ring and counts](images/ss/clusters_event_types.png) | ![Closer view](images/ss/clusters_event_types_zoom.png) |

**g) Filters that work on all events – `index.js`, `public/app.js`**
*Why:* a supervisor rarely wants to see everything at once. Typical questions are "where are the water-pollution
reports?", "which reports come with a photo, i.e. with evidence?" or "what is new this month?". The original DiDE
can only hide markers that are already in the browser. With viewport loading the browser no longer holds all events,
so such a filter would only see the current screen – the question needs an answer for the whole city.

*What I added:* a **Filter** button on the map (top right, Turkish/English) with three filters:
* **Event type** – one or more of the types the supervisor defined (with the same colours as the cluster rings);
* **Photo / video** – only reports with a photo, with a video, or with either;
* **Date** – last 7 days, last 30 days, last year or all time.

The filters are new parameters of the same endpoint (`?types=3,5&media=photo&days=30`) and are applied inside the
PostGIS query together with the bounding box and the clustering, so the numbers on the clusters always count **all**
matching events of the city. Values are validated (a list of ids, a fixed word, an integer); anything else is rejected
with HTTP 400. The date filter has its own index (`event_created_at_idx`, query Q4 above: 6 times faster).

*What it gives the users:*
* **Supervisors** find what they need without zooming through the whole city: e.g. *water pollution + with photo +
  last 30 days* leaves a few dozen reports that can be checked and passed on to the responsible office.
* **Reports with evidence** (photo or video) can be handled first; the filter shows where they are.
* **New problems** are separated from old ones, so a supervisor sees what changed since the last check.
* It stays fast: every filter change asks the server only for the visible area, as before.

For the test, [`performance/add_test_photos.sql`](performance/add_test_photos.sql) gives every 7th synthetic
event a placeholder photo that is clearly marked "TEST PHOTO – synthetic load-test data"
(`public/uploads/loadtest_sample.jpg`).

| Filter: photo only (one report in seven) | Filter: water pollution + photo + last 30 days |
|---|---|
| ![Photo filter](images/ss/filter_photo_only.png) | ![Three filters](images/ss/filter_three_filters.png) |

**Backwards compatibility.** Without `bbox`/`max` the endpoint behaves exactly as before, so other callers
(QField sync, exports, the admin *Events* table when it is opened) are not affected. Viewport loading can be switched off with
`VIEWPORT_LOADING=false` in `.env`.

#### 2.3 Why this contribution – literature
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

The test plan opened in the JMeter GUI: the thread group *Citizens viewing the map* with its two requests
(the all-events request is inside an *If Controller* switched by `include_all`). Users, ramp-up and loops are
JMeter properties (`${__P(threads,20)}` …), so `run_jmeter.sh` sets them from the command line (`-Jthreads=40 …`)
without editing the plan:

![JMeter test plan](images/ss/jmeter_test_plan_gui.png)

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

### Test on the deployed site (HTTPS, Render + Neon)
The same test plan was run against **https://dide-rabia.onrender.com** with only the new map request
(`INCLUDE_ALL=false`) and a light load, because the free Render instance is very small (0.1 CPU, 512 MB) – the old
27.5 MB request under load could take the public site down, so it was not repeated there.

```bash
PROTOCOL=https HOST=dide-rabia.onrender.com PORT=443 USERS="10 20" LOOPS=5 INCLUDE_ALL=false \
  bash performance/run_jmeter.sh live_viewport
```

| Users | Requests | Mean | Median | p95 | Throughput | Errors |
|---|---|---|---|---|---|---|
| 10 | 50 | 914 ms | 608 ms | 2,887 ms | 5.6 /s | **0 %** |
| 20 | 100 | 1,915 ms | 1,641 ms | 6,091 ms | 6.4 /s | **0 %** |

![JMeter against the live site](images/ss/jmeter_live_site_terminal.png)

* The deployed site served every request without an error.
* Times are much higher than on the laptop (16 ms) for reasons outside the code: every request travels over the
  internet and HTTPS (the fastest one still took ~180–300 ms), the database is a separate service (Neon) reached over
  the network, and the free instance has a tenth of a CPU. Throughput stays at about 6 requests/s from 10 to 20 users,
  so the CPU limit of the free plan is the bottleneck – a paid instance would be needed for many simultaneous users.
* Dashboards: `performance/results/live_viewport_10u_html/` and `…_20u_html/`.

### Browser side – Safari Web Inspector
JMeter measures the server. The original complaint, however, was the **browser** freezing. I measured the same
page in Safari's Web Inspector (Network tab, cache disabled, 50,000 events). Both cases use the *same code*:
the old behaviour is switched on with `VIEWPORT_LOADING=false` in `docker.env`.

| Map data (`/api/events_all` requests) | Old map (`VIEWPORT_LOADING=false`) | New map (viewport + clusters) |
|---|---|---|
| Requests | 1 | 2 (city clusters, then street view after locating the user) |
| Data the browser has to parse | **27.5 MB** | **26.8 KB** (about 1,000 × less) |
| Transferred (gzip) | 1.67 MB | 6.2 KB |
| Server time | 392 ms | 41.8 ms + 11.5 ms |
| What happened | the page froze while drawing 50,000 markers, then Safari showed *"This webpage was reloaded because a problem occurred"* | map ready immediately, smooth panning and zooming |

Note: Safari's *load* time (≈ 380–400 ms in both cases) does not show the problem – the browser receives the
data quickly and freezes **afterwards**, while it turns 27.5 MB of JSON into 50,000 markers. The amount of data
the browser has to process is therefore the meaningful number.

| Old map: page frozen, map tiles never finish | Old map: Safari reloads the crashed page |
|---|---|
| ![](images/ss/browser_network_before_frozen.png) | ![](images/ss/browser_network_before_crash.png) |

| New map: the whole page | New map: only the map data requests |
|---|---|
| ![](images/ss/browser_network_after_total.png) | ![](images/ss/browser_network_after_events.png) |

### How to repeat the test
```bash
docker compose --env-file docker.env -f docker-compose.app.yml up -d --build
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
* **`docker.env.example`** – the settings needed to run in Docker. The three secrets (`PGPASSWORD`, `JWT_SECRET`,
  `EMAIL_ENCRYPTION_KEY`) are left empty on purpose, so nobody runs the app with a default password or a published key.
* The CI pipeline (Task 6) builds the image on every push. Pushes to the default branch also publish a
  **multi-architecture image (amd64 + arm64)** to GitHub Container Registry:
  **`ghcr.io/rabiademr/dide-app:latest`** (tagged with the commit SHA as well).

### How to run (peers / instructor)
**Quickest – one command** (needs only Docker and Git; Windows: use Git Bash or WSL):
```bash
git clone https://github.com/rabiademr/GMT458-Final-Project-DiDE.git
cd GMT458-Final-Project-DiDE
./setup-docker.sh --pull --seed     # ready-made image + 50,000 test events → http://localhost:3000
```
`setup-docker.sh` creates `docker.env` with random secrets on the first run, starts PostGIS and the app and waits
until both are healthy. Without `--pull` it builds the image from the source; without `--seed` the database only
contains the example users. `--seed` loads the same demo as on the deployed site: 50,000 synthetic events spread
over five event types, every 7th with a (clearly marked) test photo – so the cluster rings and the filters of
sections f and g can be tried at once.

**What to try:**
* as a visitor: zoom out → clusters with the event-type ring (mouse-over lists the counts), zoom in → single events;
* logged in (e.g. an example user, password `12345Aa!.`): **Filter** button top right – event type, photo, date;
* as a supervisor: create your own account with 2FA –
  `bash docs/initial_setup/add_supervisor.sh <username> "<name>" <email>` (the password is asked hidden, scan the
  QR code with an authenticator app), then log in and open *Yönetim / Management* → *Olay Türleri / Event types*.

Tested like a peer would: a fresh clone into a new folder, then the single command – `docker.env` was created,
the image was pulled, both containers became healthy and the 50,000 events were loaded in about one minute:

![setup-docker.sh on a fresh clone](images/ss/setup_docker_fresh_clone.png)

The manual steps it performs are:

**Option A – ready-made image (no build):**
```bash
git clone https://github.com/rabiademr/GMT458-Final-Project-DiDE.git
cd GMT458-Final-Project-DiDE
cp docker.env.example docker.env
# fill in PGPASSWORD, JWT_SECRET and EMAIL_ENCRYPTION_KEY in docker.env, e.g. with: openssl rand -hex 32
docker pull ghcr.io/rabiademr/dide-app:latest
docker tag ghcr.io/rabiademr/dide-app:latest dide-app:latest
docker compose --env-file docker.env -f docker-compose.app.yml up
```
The repository is still needed for the compose file and the database scripts that create the schema.

The published package is public and linked to the repository (3 platform entries: amd64, arm64 and the build
attestation):

![GHCR package](images/ss/ghcr_package_public.png)

**Option B – build the image yourself:**
```bash
git clone https://github.com/rabiademr/GMT458-Final-Project-DiDE.git
cd GMT458-Final-Project-DiDE
git checkout 2210674008-spatial-index-bbox
cp docker.env.example docker.env
# fill in PGPASSWORD, JWT_SECRET and EMAIL_ENCRYPTION_KEY in docker.env, e.g. with: openssl rand -hex 32
docker compose --env-file docker.env -f docker-compose.app.yml up --build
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
**Live:** https://dide-rabia.onrender.com

| Part | Service | Why |
|---|---|---|
| Web application | **Render** – Docker web service (free plan, Frankfurt) | builds the same `Dockerfile` as Task 4; HTTPS certificate is issued and renewed automatically |
| Database | **Neon** – serverless PostgreSQL 18 + **PostGIS 3.6** (free plan, AWS Frankfurt) | PostGIS support, no expiry date (Render's free PostgreSQL is deleted after 30 days) |

**Steps**
1. Created a Neon project in Frankfurt (same region as the app) and loaded `1_database_tables.sql`,
   `2_example_experts.sql`, `5_performance_indexes.sql` and 50,000 synthetic events with `psql` from the
   local Docker container.
2. Connected Render to **only this repository** (GitHub App with "Only select repositories") and created a Docker
   web service from the branch `2210674008-spatial-index-bbox`.
3. Configured the app with **environment variables only** – no secrets in the code: `DATABASE_URL` (Neon,
   `sslmode=require`), freshly generated random `JWT_SECRET` and `EMAIL_ENCRYPTION_KEY`, `NODE_ENV=production`
   (secure cookies), `CORS_ORIGIN=https://dide-rabia.onrender.com`. The values were generated in the terminal
   and copied to the clipboard, so they never appeared on screen.
4. Health check path `/api/config`; Render auto-deploy is **off** – new versions are deployed by the CI/CD
   pipeline after the tests pass (Task 6).

| Neon: PostGIS and the 50,000 events | Render: deploy succeeded |
|---|---|
| ![](images/ss/neon_database_setup.png) | ![](images/ss/render_deploy_live.png) |

| Live site (HTTPS, location permission granted) | Environment variables (values hidden) |
|---|---|
| ![](images/ss/deploy_live_site.png) | ![](images/ss/render_env_vars.png) |

**SSL / HTTPS**

![SSL certificate](images/ss/ssl_certificate.png)

* TLS 1.3, HTTP/2; certificate issued by **Google Trust Services (WE1)**, valid until 17 Feb 2027, renewed
  automatically by Render.
* Plain `http://` requests are redirected with **301 Moved Permanently** to `https://`.
* HTTPS is required for DiDE's data collection: browsers allow the Geolocation API only on secure origins.
  The blue position dot in the live-site screenshot shows that location access works on the deployed site.

**Problems met and fixed**
* Neon's connection string got corrupted when pasted into the terminal (an extra comma, then the clipboard holding
  a command instead of the URL → `invalid channel_binding value`, `role "root" does not exist`,
  `extra key/value separator`). I read the URL with a hidden prompt
  (`read -s`) and kept only `?sslmode=require`. ![](images/ss/neon_connection_errors.png)
* A database password became visible in a screenshot, so I **reset the password** in Neon before using it in
  production.

**Limitations of the free plans**
* The Render free instance sleeps after 15 minutes without traffic; the first request then takes ~50 s.
* Uploaded photos are stored on the container's disk and are lost on a redeploy (persistent storage needs a paid
  disk or object storage such as S3).
* The routing engine (OSRM) is not deployed, so route calculation is unavailable on the live site.
* The example users (`2_example_experts.sql`, password `12345Aa!.`) are loaded so that peers and the instructor
  can try the expert features; they must be removed for a real deployment.

---

## Task 6 – CI/CD with GitHub Actions

### What the assignment asks
Integrate GitHub Actions so that continuous integration and continuous deployment can be carried out on the
hosted project.

### What I did
The original project had no automated tests (`npm test` only printed "No tests specified").

* **Tests – [`tests/api.test.mjs`](tests/api.test.mjs)**: 11 integration tests with Node's built-in test runner
  (no extra packages). They check that the endpoint without `bbox` still returns every event, that a bbox
  returns exactly the same events as filtering the full list by hand, that wrong `bbox`/`max` values return
  400, that cluster counts (and the event-type counts inside every cluster) add up to the total, that the date
  filter returns only recent events and that invalid filter values return 400. `npm test` runs them.
* **Pipeline – [`.github/workflows/ci.yml`](.github/workflows/ci.yml)**, on every push and pull request:
  1. **API tests** – starts a PostGIS service, creates the schema, seeds 3,000 events, starts the app and runs `npm test`.
     No secret is stored in the workflow: `JWT_SECRET` and `EMAIL_ENCRYPTION_KEY` are random values generated for each
     run (masked in the log), and the throwaway test database needs no password.
  2. **Docker image** – builds the image; on the default branch it publishes the amd64 + arm64 image to `ghcr.io/rabiademr/dide-app`.
  3. **Deploy to Render** – only after both jobs above succeed, calls Render's deploy hook (repository secret
     `RENDER_DEPLOY_HOOK_URL`) on `main` and on the contribution branch. Render's own auto-deploy is turned off,
     so **a version that fails the tests never reaches the live site**.

![Repository secret](images/ss/github_secret_render_hook.png)

| Pipeline of one push: tests → image → deploy | All runs of the branch |
|---|---|
| ![pipeline](images/ss/github_actions_pipeline.png) | ![runs](images/ss/github_actions_runs.png) |

After the pipeline of commit `0260229` finished, Render shows the same commit as **Live** – the deployment was
triggered by GitHub Actions, not by Render's auto-deploy:

![Render deployed by the pipeline](images/ss/render_cd_deployed.png)

Render's event log confirms the trigger: the deploy of `0260229` is marked **"Triggered via Deploy Hook"**, while the
first deploy (`5fafecf`) was started manually from the dashboard:

![Render events – deploy triggered via deploy hook](images/ss/render_deploy_hook_events.png)

**Problem met and fixed:** the first local run of the pipeline steps failed because DiDE refuses to start
without the `restrictGNSS` setting; the variable was added to the workflow.

A `concurrency` group makes sure that only the newest run of a branch continues: when I push twice within a
minute, the older run is **cancelled** (grey icon in the run list, e.g. #14 and #15), so an outdated version can
never be deployed after a newer one.

The same workflow is part of the pull request (Task 8), so it also runs for the clean branch
`2210674008-viewport-loading`; all its runs are green as well.

---

## Task 7 – Use of AI

### What the assignment asks
A report of at most one page, **written by the student**: how AI was used, what was learned (5 %), which
errors occurred and how they were fixed (5 %), including the prompts.

### What I did
#### How I Used AI

During this project, I used Claude as an AI assistant to understand the existing code, identify problems, develop new features, improve application performance, and solve technical errors. I also used AI to understand the assignment requirements, configure the development environment, and organize the project documentation.

My role was to define the objectives, evaluate suggestions, test the implemented solutions, and decide which improvements were necessary. I did not simply accept every AI-generated solution. For example, after implementing the bounding box filter, I noticed that the browser still froze when zooming out. I reported this problem and continued testing until the application worked smoothly. I also regularly compared the completed work with the assignment requirements to identify missing components.

#### What I Learned

- **Performance measurement:** An application should not be considered faster based only on visual observations. Performance improvements should be supported by measurable test results and comparisons.
- **Iterative problem-solving:** The first solution may not completely solve a problem. Testing, identifying remaining issues, and improving the solution are important parts of software development.
- **Security and AI verification:** Database passwords, access tokens, and other sensitive information must be managed securely. AI-generated code and recommendations should always be reviewed and tested before being accepted.

#### Errors and How They Were Fixed

| Error | Cause | Fix |
|---|---|---|
| AMD64 compatibility issue | Environment incompatibility | Switched to a multi-architecture PostGIS image that runs natively on Apple Silicon. |
| Browser freezing | Excessive data processing | The initial bounding box solution was further improved and tested. |
| Incorrect Neon connection address | Configuration error | The database connection address was corrected. |
| Exposed credentials | Security issue | The Neon database password was reset, and the exposed GitHub token was revoked and replaced. |
| JMeter did not run | Missing PATH configuration and hidden errors | PATH configuration and script error handling were corrected. |
| Cancelled GitHub Actions runs | Concurrency configuration | Confirmed as expected behavior rather than a workflow failure. |

AI suggestions were not always sufficient. The bounding box implementation initially failed to eliminate browser freezing completely. This was identified through manual testing and addressed through further improvements.

#### My Prompts (Selection)

- “Analyze the assignment guidelines and explain each requirement step by step. Identify what I need to implement and submit.”
- “Identify a meaningful weakness in the existing application and suggest an improvement that provides real benefits rather than only visual changes.”
- “The browser still freezes when I zoom out, even after implementing the bounding box filter. Investigate why the initial solution was insufficient.”
- “Review each assignment requirement and compare it with what we have implemented. Identify missing or incomplete components before submission.”
- “Review the entire project and identify additional improvements in performance, usability, installation, and reliability that could make the project stand out.”

Most other interactions involved terminal or browser screenshots accompanied by short questions about errors, installation steps, and test results.

*AI assistance was also used to draft and refine the English wording of this reflection. The selected prompts were translated and rephrased from my original Turkish interactions for clarity.*

---

## Task 8 – Pull request

### What the assignment asks
Create a pull request from a new branch starting with the student ID, so that the contribution can be merged
into DiDE in the future.

### What I did
**Pull request: [https://github.com/banbar/GMT458-Final-Project-DiDE/pull/2](https://github.com/banbar/GMT458-Final-Project-DiDE/pull/2)** — `rabiademr:2210674008-viewport-loading` → `banbar:main`, 1 commit, 17 files,
no conflicts with the base branch, all checks passed.

This branch (`2210674008-spatial-index-bbox`) is my working and report branch: its README was replaced by this
report and it contains screenshots and JMeter result dashboards, which should not end up in DiDE. For the pull
request I therefore created a second, clean branch from `main`, **`2210674008-viewport-loading`**, that contains only
the contribution itself:

| Part | Files |
|---|---|
| Viewport loading, clustering, indexes | `index.js`, `public/app.js`, `docs/initial_setup/5_performance_indexes.sql` |
| Docker | `Dockerfile`, `docker-compose.app.yml`, `docker.env.example`, `.dockerignore` |
| Tests and CI | `tests/api.test.mjs`, `package.json`, `.github/workflows/ci.yml` |
| Load test | `performance/dide_load_test.jmx`, `run_jmeter.sh`, `seed_events.sql`, `RESULTS.md`, `jmeter_comparison.png` |
| Documentation | DiDE's own `README.md` – leftover merge-conflict markers (`<<<<<<< HEAD`) removed, new sections *Viewport Loading and Spatial Indexes*, *Docker*, *Tests and CI*, new `VIEWPORT_LOADING` variable |

The change is backwards compatible: without the new `bbox`/`max` parameters `/api/events_all` returns exactly what it
returned before, and viewport loading can be switched off with `VIEWPORT_LOADING=false`. The pull request description
explains the problem, the changes and the measured results, and links the live demo and this report.

**Problem met and fixed – secret scanning.** The DiDE repository runs **GitGuardian** on pull requests. The first
version of the pull request failed it with *"3 secrets uncovered"*: the example `EMAIL_ENCRYPTION_KEY` (copied from
DiDE's own README) in `docker.env.example`, and the default database password `postgres` in the CI workflow and in
`docker-compose.app.yml`. None of them protected anything real (the live deployment uses its own random values,
see Task 5), but a contribution should not teach users to run with published secrets. I fixed it by:

* leaving the secrets empty in `docker.env.example` and reading the database password only from `docker.env`
  (`--env-file docker.env`), without a default value;
* letting the CI database run without a password (`POSTGRES_HOST_AUTH_METHOD: trust`, only inside the throwaway
  CI container) and generating `JWT_SECRET` / `EMAIL_ENCRYPTION_KEY` with `openssl rand` on every run (masked in the log).

Because GitGuardian scans every commit of a pull request, adding a "fix" commit would not have been enough; I
amended the single commit and force-pushed the branch. After that the check passed and the pull request shows
**"All checks have passed – No conflicts with base branch"**. The same changes were applied to this report branch.

![Pull request #2 – description](images/ss/pull_request.png)

| GitGuardian on the first version | GitGuardian after the fix |
|---|---|
| ![](images/ss/pr_gitguardian_failed.png) | ![](images/ss/pr_checks_passed.png) |

---

## References

* Balla, D., & Gede, M. (2025). Vector Data Rendering Performance Analysis of Open-Source Web Mapping
  Libraries. *ISPRS International Journal of Geo-Information, 14*(9), 336. https://doi.org/10.3390/ijgi14090336
* Beresnev, A., Semenov, A., & Panidi, E. (2022). Hexagonal grids applied to clustering locations in web maps.
  *The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences,
  XLIII-B4-2022*, 435–440. https://doi.org/10.5194/isprs-archives-XLIII-B4-2022-435-2022
* Cortiñas, A., Luaces, M. R., & Rodeiro, T. V. (2018). A case study on visualizing large spatial datasets in a
  web-based map viewer. In *Web Engineering (ICWE 2018)*, Lecture Notes in Computer Science, 10845, 296–303. Springer.
  https://doi.org/10.1007/978-3-319-91662-0_23
* Fürhoff, L. (2020). Rethinking the usage and experience of clustering in web mapping. In *Human Interface and
  the Management of Information. Designing Information (HCII 2020)*, Lecture Notes in Computer Science, 12184,
  3–22. Springer. https://doi.org/10.1007/978-3-030-50020-7_1
* Netek, R., Brus, J., & Tomecka, O. (2019). Performance testing on marker clustering and heatmap visualization
  techniques: A comparative study on JavaScript mapping libraries. *ISPRS International Journal of
  Geo-Information, 8*(8), 348. https://doi.org/10.3390/ijgi8080348
