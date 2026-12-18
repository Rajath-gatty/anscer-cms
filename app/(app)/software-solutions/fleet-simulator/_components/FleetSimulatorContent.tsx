import type { CSSProperties } from "react";

/* Markup of the simstudio (fleet simulator) page, ported from tmp/anscer-fleet-simulator-partners.html without its
   standalone header and footer. The hero simulation, sizing estimator, workflow tabs and access form are driven by
   ../_lib/fleet-simulator-runtime.js, which looks elements up by id and data attributes, so keep those stable. */
export function FleetSimulatorContent() {
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div>
            <p className="hero-kicker">
              simstudio &middot; Factory &amp; Warehouse Simulation Software
            </p>
            <h1 id="hero-title">
              Simulate your factory floor or warehouse before ordering hardware.
            </h1>
            <p className="hero-lede">
              Browser-based factory and warehouse simulation offered directly to
              plant teams and partners. Open <strong>simstudio</strong> on any
              desktop or laptop with zero installation and no separate simulator
              product to buy. Your AutoCAD DWG or DXF layout stays in browser
              memory, never leaves your device, and leaves zero recoverable CAD
              data on external servers.
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href="https://simstudio.anscer.com"
              >
                Open app &rarr;
              </a>
              <a className="btn btn-ghost-light" href="#access">
                Request access
              </a>
            </div>
            <div className="hero-receipts">
              <span>Runs on any device, nothing to install</span>
              <span>Offered to teams, no software purchase</span>
              <span>CAD stays local, zero recoverable data</span>
              <span>Works for factory floors and warehouses</span>
            </div>
          </div>

          <div>
            <figure className="playback" style={{ margin: "0" }}>
              <div className="playback-bar">
                <strong>simstudio &middot; Reference Plant</strong>
                <div className="playback-readout" aria-live="off">
                  <span>
                    Clock <b id="clock">07:00:00</b>
                  </span>
                  <span>
                    Moves <b id="moves">0</b>
                  </span>
                  <span>
                    Busy <b id="busy">7 of 8</b>
                  </span>
                </div>
                <button
                  className="play-toggle"
                  id="playToggle"
                  type="button"
                  aria-pressed="false"
                >
                  Pause
                </button>
              </div>
              <canvas
                id="sim"
                width="800"
                height="480"
                role="img"
                aria-label="Animated floor plan in simstudio: eight robots move pallets from three production lines into racking, to dock doors, and from receiving back to lines while observing one-way aisles, junctions, pedestrian crossings, and charging bays."
              ></canvas>
              <div className="legend" aria-hidden="true">
                <span>
                  <i style={{ background: "#15803D" }}></i>Pickup
                </span>
                <span>
                  <i style={{ background: "#011F40" }}></i>Drop
                </span>
                <span>
                  <i style={{ background: "#D97706" }}></i>Charger
                </span>
                <span>
                  <i style={{ background: "#8E98A3" }}></i>Parking
                </span>
                <span>
                  <i
                    style={{
                      background: "#fff",
                      border: "2px solid #C8281C",
                      width: "12px",
                      height: "10px",
                    }}
                  ></i>
                  Traffic Wait
                </span>
                <span>
                  <i style={{ background: "rgba(1,31,64,0.48)" }}></i>Rack Stock
                </span>
              </div>
              <div className="sweep" id="sweep">
                <div className="sweep-head">
                  <p className="sweep-title">
                    Fleet size sweep &middot; On-time target 95%
                  </p>
                  <span className="sweep-tag">
                    Quarter-second traffic simulation
                  </span>
                </div>
                <ol>
                  <li style={{ "--v": "74%", "--i": "0" } as CSSProperties}>
                    <span className="n">5 robots</span>
                    <span className="track">
                      <span className="fill"></span>
                    </span>
                    <span className="pct">74%</span>
                  </li>
                  <li style={{ "--v": "88%", "--i": "1" } as CSSProperties}>
                    <span className="n">6 robots</span>
                    <span className="track">
                      <span className="fill"></span>
                    </span>
                    <span className="pct">88%</span>
                  </li>
                  <li
                    className="pass"
                    style={{ "--v": "96%", "--i": "2" } as CSSProperties}
                  >
                    <span className="n">7 robots</span>
                    <span className="track">
                      <span className="fill"></span>
                    </span>
                    <span className="pct">96%</span>
                  </li>
                  <li style={{ "--v": "99%", "--i": "3" } as CSSProperties}>
                    <span className="n">8 robots</span>
                    <span className="track">
                      <span className="fill"></span>
                    </span>
                    <span className="pct">99%</span>
                  </li>
                </ol>
                <p className="sweep-result">
                  7 robots meet the 95% service target. <b>Recommended: 8</b> (7
                  active plus 1 availability spare).
                </p>
              </div>
              <figcaption
                className="sr-only"
                style={{ position: "absolute", left: "-9999px" }}
              >
                Interactive simulation of an illustrative plant inside simstudio
                with live fleet sweep results.
              </figcaption>
            </figure>
            <p className="figure-note">
              Illustrative floor simulation showing junction reservation, speed
              zones, and pedestrian yield stops.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Sub-Navigation */}
      <nav className="subnav" aria-label="Page sections">
        <div className="wrap">
          <div className="subnav-row">
            <a href="#sizing" className="active">
              01 &nbsp;Fleet sizing
            </a>
            <a href="#workflow">02 &nbsp;Six-step workflow</a>
            <a href="#committee">03 &nbsp;Buying committee</a>
            <a href="#sites">04 &nbsp;Site flows &amp; specs</a>
          </div>
        </div>
      </nav>

      {/* 01/04: Fleet Sizing Reality */}
      <section className="band" id="sizing" aria-labelledby="sizing-title">
        <div className="wrap">
          <div className="section-head">
            <div className="sec-index">
              01<span>/04</span>
            </div>
            <h2 id="sizing-title">
              Three ways to size an AMR or AGV fleet across factories and
              warehouses
            </h2>
            <p>
              Across factory shop floors and distribution centers we audit,
              moving a pallet across a bay takes around four minutes. What
              actually starves assembly cells and dock lanes is the 90 to 120
              minutes lost to manual dispatch, supervisor follow-ups, and
              forklift handoffs. Static distance spreadsheets miss that
              congestion completely, so <strong>simstudio</strong> shows three
              sizing views side by side on your CAD floor drawing.
            </p>
          </div>

          <div className="answers-grid" id="sizingCards">
            <article className="card-offset" data-sizing="0" tabIndex={0}>
              <div className="icon-box" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 17l6-6 4 4 8-8" />
                  <path d="M17 7h4v4" />
                </svg>
              </div>
              <h3>1. Route estimate</h3>
              <p>
                Computes cycle time for each flow along the shortest legal path
                on your drawing, accounting for acceleration, turns, and station
                dwell, as an initial baseline.
              </p>
            </article>

            <article className="card-offset" data-sizing="1" tabIndex={0}>
              <div className="icon-box" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <line x1="9" y1="10" x2="9" y2="20" />
                </svg>
              </div>
              <h3>2. ANSCER fleet sheet</h3>
              <p>
                Builds the 15-column engineering worksheet ANSCER&apos;s
                application team uses on client projects, covering round-trip
                length, handling cycles, traffic allowance, opportunity
                charging, and shift breaks.
              </p>
            </article>

            <article
              className="card-offset is-active"
              data-sizing="2"
              tabIndex={0}
            >
              <div className="icon-box" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 3" />
                </svg>
              </div>
              <h3>3. Quarter-second traffic run</h3>
              <p>
                Steps every robot every 0.25 s across your network. Robots
                reserve junctions, slow down in speed zones, wait in charger
                queues, and hit unplanned faults so you can verify your schedule
                holds.
              </p>
            </article>
          </div>

          <div className="demo-plant" id="sizingDemo">
            <div className="demo-plant-copy">
              <p>
                On our <b>reference plant (80 moves/h across 6 flows)</b>, a
                spreadsheet route estimate calls for{" "}
                <b data-sizing="0">10 robots</b>. Running the traffic simulation
                shows{" "}
                <b data-sizing="2" className="is-active">
                  9 active robots
                </b>{" "}
                handle the busy hour once routing and pacing settle, and the
                ANSCER fleet sheet recommends{" "}
                <b data-sizing="1">11 robots total</b> once 2 explicit spares
                are added for 95% availability.
              </p>
              <p className="demo-note">
                Illustrative benchmark: hover or tap any card above to highlight
                its matching sizing row.
              </p>
            </div>
            <dl className="fleet-rows">
              <div data-sizing="0">
                <dt>1. Route estimate (static baseline)</dt>
                <dd aria-label="10 robots">
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <i className="bot est"></i>
                  <strong>10</strong>
                </dd>
              </div>
              <div data-sizing="2" className="is-active">
                <dt>3. Quarter-second traffic run (active fleet needed)</dt>
                <dd aria-label="9 active robots">
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <strong>9</strong>
                </dd>
              </div>
              <div data-sizing="1">
                <dt>
                  2. ANSCER fleet sheet total (9 active + 2 availability spares)
                </dt>
                <dd aria-label="9 robots plus 2 spares, 11 in total">
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot"></i>
                  <i className="bot spare"></i>
                  <i className="bot spare"></i>
                  <strong>11</strong>
                </dd>
              </div>
            </dl>
          </div>

          <div
            className="estimator"
            id="fleetEstimator"
            aria-labelledby="est-title"
          >
            <div>
              <div className="estimator-head">
                <h3 id="est-title">
                  Quick AMR &amp; AGV fleet sizing estimator
                </h3>
                <p>
                  Estimate your baseline robot count right now using factory
                  shop floor or warehouse cycle inputs, then verify aisle
                  traffic and charging queues inside <strong>simstudio</strong>.
                </p>
              </div>
              <div className="est-grid">
                <div className="est-field">
                  <label htmlFor="est-moves">Busy-hour moves (moves/h)</label>
                  <input
                    id="est-moves"
                    type="number"
                    min="1"
                    max="2000"
                    defaultValue="80"
                  />
                </div>
                <div className="est-field">
                  <label htmlFor="est-dist">Round-trip distance (m)</label>
                  <input
                    id="est-dist"
                    type="number"
                    min="10"
                    max="3000"
                    defaultValue="140"
                  />
                </div>
                <div className="est-field">
                  <label htmlFor="est-speed">Average robot speed (m/s)</label>
                  <input
                    id="est-speed"
                    type="number"
                    min="0.2"
                    max="2.5"
                    step="0.1"
                    defaultValue="1.2"
                  />
                </div>
                <div className="est-field">
                  <label htmlFor="est-dwell">Pick + drop dwell (seconds)</label>
                  <input
                    id="est-dwell"
                    type="number"
                    min="5"
                    max="300"
                    defaultValue="40"
                  />
                </div>
                <div className="est-field">
                  <label htmlFor="est-charge">
                    Traffic &amp; charging allowance
                  </label>
                  <select id="est-charge" defaultValue="0.25">
                    <option value="0.15">Light aisles (+15% allowance)</option>
                    <option value="0.25">Mixed traffic (+25% allowance)</option>
                    <option value="0.35">
                      Narrow aisles / lifts (+35% allowance)
                    </option>
                  </select>
                </div>
                <div className="est-field">
                  <label htmlFor="est-avail">Target fleet uptime</label>
                  <select id="est-avail" defaultValue="0.95">
                    <option value="0.95">
                      95% uptime (add availability spares)
                    </option>
                    <option value="0.98">
                      98% uptime (mission-critical shifts)
                    </option>
                    <option value="0.90">
                      90% uptime (single-shift pilot)
                    </option>
                  </select>
                </div>
              </div>
            </div>

            <div className="est-results" aria-live="polite">
              <div className="est-kpis">
                <div className="est-kpi">
                  <span>Base cycle time</span>
                  <strong id="out-cycle">2.6 min</strong>
                </div>
                <div className="est-kpi">
                  <span>Traffic-adjusted active fleet</span>
                  <strong id="out-active">5 robots</strong>
                </div>
                <div className="est-kpi highlight">
                  <span>Est. total fleet (with spares)</span>
                  <strong id="out-total">6 robots</strong>
                </div>
                <div className="est-kpi">
                  <span>Availability spares included</span>
                  <strong id="out-spares">+1 spare</strong>
                </div>
              </div>
              <p className="est-formula">
                Calculated from your trip distance, robot speed, loading time,
                traffic buffer, and uptime target. Actual aisle turns and
                charging queues often shift counts by 1 to 3 robots, so test
                your CAD drawing in simstudio to confirm.
              </p>
              <div className="est-actions">
                <a
                  className="btn btn-primary"
                  href="https://simstudio.anscer.com"
                >
                  Open app &rarr;
                </a>
                <a className="btn btn-secondary" href="#access">
                  Request CAD review
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02/04: Six-Step Workflow */}
      <section
        className="band band-ice"
        id="workflow"
        aria-labelledby="workflow-title"
      >
        <div className="wrap">
          <div className="section-head">
            <div className="sec-index">
              02<span>/04</span>
            </div>
            <h2 id="workflow-title">
              From CAD floor plan to fleet answer in six easy steps
            </h2>
            <p>
              You do not need simulation expertise to run a layout. Follow six
              guided steps: start simple during an initial plant walkthrough, or
              switch on multi-floor lifts, fault tests, and fleet exports when
              your engineers are ready.
            </p>
          </div>

          <div className="workflow-split">
            <ol className="timeline" id="stepTimeline">
              <li className="tl-item active" data-step-tab="0">
                <span className="tl-dot" aria-hidden="true"></span>
                <button type="button" className="tl-btn" aria-expanded="true">
                  <span className="tl-num">1</span>
                  <span className="tl-copy">
                    <strong>Upload your floor plan</strong>
                    <span>
                      Open any large AutoCAD DWG, DXF, or floor image in
                      seconds.
                    </span>
                  </span>
                </button>
              </li>
              <li className="tl-item" data-step-tab="1">
                <span className="tl-dot" aria-hidden="true"></span>
                <button type="button" className="tl-btn" aria-expanded="false">
                  <span className="tl-num">2</span>
                  <span className="tl-copy">
                    <strong>Point and click your paths</strong>
                    <span>
                      Trace driving aisles, pickup points, drops, chargers, and
                      lifts.
                    </span>
                  </span>
                </button>
              </li>
              <li className="tl-item" data-step-tab="2">
                <span className="tl-dot" aria-hidden="true"></span>
                <button type="button" className="tl-btn" aria-expanded="false">
                  <span className="tl-num">3</span>
                  <span className="tl-copy">
                    <strong>Choose your robots</strong>
                    <span>
                      Pick ready-to-use ANSCER models or configure a mixed
                      fleet.
                    </span>
                  </span>
                </button>
              </li>
              <li className="tl-item" data-step-tab="3">
                <span className="tl-dot" aria-hidden="true"></span>
                <button type="button" className="tl-btn" aria-expanded="false">
                  <span className="tl-num">4</span>
                  <span className="tl-copy">
                    <strong>Enter moves per shift</strong>
                    <span>
                      Type hourly moves or paste directly from Excel and shift
                      plans.
                    </span>
                  </span>
                </button>
              </li>
              <li className="tl-item" data-step-tab="4">
                <span className="tl-dot" aria-hidden="true"></span>
                <button type="button" className="tl-btn" aria-expanded="false">
                  <span className="tl-num">5</span>
                  <span className="tl-copy">
                    <strong>Watch live floor traffic</strong>
                    <span>
                      Run animated traffic and spot aisle jams before buying
                      robots.
                    </span>
                  </span>
                </button>
              </li>
              <li className="tl-item" data-step-tab="5">
                <span className="tl-dot" aria-hidden="true"></span>
                <button type="button" className="tl-btn" aria-expanded="false">
                  <span className="tl-num">6</span>
                  <span className="tl-copy">
                    <strong>Share your verified fleet plan</strong>
                    <span>
                      Export PDF or Excel summaries and send view-only links.
                    </span>
                  </span>
                </button>
              </li>
            </ol>

            <div className="stage-card" aria-live="polite">
              <div className="stage-card-top">
                <strong id="stageStepLabel">
                  Step 1 of 6 &middot; Upload your floor plan
                </strong>
                <span>simstudio workspace</span>
              </div>
              <div className="stage-card-body">
                <div className="stage-step-panel active" data-step-panel="0">
                  <h3>Start with your existing or planned CAD drawing</h3>
                  <p>
                    Open any large AutoCAD DWG, DXF, or floor plan image (PNG,
                    JPG) right in your browser. Turn drawing layers on or off to
                    reduce visual clutter, and set the floor scale by clicking
                    between two building columns.
                  </p>
                  <ul className="check-list">
                    <li>
                      Opens large plant and warehouse CAD files locally on your
                      computer without uploading sensitive schematics.
                    </li>
                    <li>
                      Supports multi-floor buildings connected by goods
                      elevators.
                    </li>
                    <li>
                      Add simple floor labels, safety borders, and dock markers
                      directly on the map.
                    </li>
                  </ul>
                  <div className="pill-row">
                    <span className="pill">DWG, DXF &amp; floor images</span>
                    <span className="pill">Stays on your device</span>
                    <span className="pill">Easy layer toggle</span>
                    <span className="pill">Multi-floor ready</span>
                  </div>
                </div>

                <div className="stage-step-panel" data-step-panel="1">
                  <h3>
                    Draw driving lanes, pickup points, and drop stations over
                    your map
                  </h3>
                  <p>
                    Trace one-way or two-way aisles where robots can drive, just
                    like drawing roads on a map. Click to place pickup stations,
                    drop zones, charging bays, fast doors, and pedestrian or
                    forklift crossings.
                  </p>
                  <ul className="check-list">
                    <li>
                      Highlights disconnected paths or aisles too narrow for a
                      loaded robot automatically.
                    </li>
                    <li>
                      Lets robots pass through stations when needed while
                      warning if a stop blocks main traffic.
                    </li>
                    <li>
                      Add slow-speed safety zones and busy shift-change
                      pedestrian crossings.
                    </li>
                  </ul>
                  <div className="pill-row">
                    <span className="pill">Automatic aisle width check</span>
                    <span className="pill">Lifts &amp; fast doors</span>
                    <span className="pill">Shared forklift zones</span>
                  </div>
                </div>

                <div className="stage-step-panel" data-step-panel="2">
                  <h3>
                    Pick ready-to-use ANSCER robots or custom fleet profiles
                  </h3>
                  <p>
                    Select from preloaded ANSCER movers (AR series, PSR pallet
                    stackers, LBR 500 trolley carriers, and AGV 100), or enter
                    dimensions and speeds for other robots on your floor.
                  </p>
                  <ul className="check-list">
                    <li>
                      Already includes real travel speeds, turning times,
                      reversing at docks, and loading delays.
                    </li>
                    <li>
                      Tracks battery use and automatic opportunity charging at
                      charger bays.
                    </li>
                    <li>
                      Compare ANSCER robots alongside third-party VDA 5050
                      fleets on one floor plan.
                    </li>
                  </ul>
                  <div className="pill-row">
                    <span className="pill">AR 250-1250</span>
                    <span className="pill">PSR Pallet Stackers</span>
                    <span className="pill">LBR 500</span>
                    <span className="pill">AGV 100</span>
                  </div>
                </div>

                <div className="stage-step-panel" data-step-panel="3">
                  <h3>Add your hourly moves, shifts, and break schedules</h3>
                  <p>
                    Enter how many pallets, bins, or trolleys move between
                    stations each hour, or paste directly from Excel. Set up
                    sequential assembly stations, scheduled waves, and empty
                    trolley return trips.
                  </p>
                  <ul className="check-list">
                    <li>
                      Test busy peak hours or full weekly shift calendars
                      including meal breaks.
                    </li>
                    <li>
                      Keep morning start-up warm-ups separate from steady
                      production hours.
                    </li>
                    <li>
                      Assign one dedicated robot to finish a full trailer load
                      start to finish.
                    </li>
                  </ul>
                  <div className="pill-row">
                    <span className="pill">Paste from Excel / CSV</span>
                    <span className="pill">Multi-shift schedules</span>
                    <span className="pill">Assembly lines</span>
                    <span className="pill">Empty return trips</span>
                  </div>
                </div>

                <div className="stage-step-panel" data-step-panel="4">
                  <h3>
                    Spot traffic jams, charger queues, and robot faults before
                    rollout
                  </h3>
                  <p>
                    Run the simulation and watch virtual robots move across your
                    CAD plan at 1x to 200x speed. Check how intersections, tight
                    aisles, and charging stations behave under peak load.
                  </p>
                  <ul className="check-list">
                    <li>
                      See junction stops, reversing maneuvers, battery levels,
                      and charger waits live on screen.
                    </li>
                    <li>
                      Test robot breakdowns, blocked aisles, and charger outages
                      to make sure targets still hold.
                    </li>
                    <li>
                      Cross-check simulated travel times against historical site
                      mission logs.
                    </li>
                  </ul>
                  <div className="pill-row">
                    <span className="pill">Live animated floor traffic</span>
                    <span className="pill">Breakdown &amp; delay tests</span>
                    <span className="pill">Peak-hour confidence</span>
                  </div>
                </div>

                <div className="stage-step-panel" data-step-panel="5">
                  <h3>
                    Download clear reports and share view-only project links
                  </h3>
                  <p>
                    See exactly where delays happen, whether at a dock door,
                    tight aisle, or charger bay. Export a PDF summary, an Excel
                    sizing sheet, or VDA 5050 files, or send a view-only link to
                    stakeholders.
                  </p>
                  <ul className="check-list">
                    <li>
                      View wait-time breakdowns and floor congestion heatmaps
                      right over your CAD drawing.
                    </li>
                    <li>
                      Compare options side by side by active robots, spares,
                      utilization, and multi-year cost per move.
                    </li>
                    <li>
                      Save projects in ANSCER Cloud and share view-only links so
                      teams and clients can review playback safely.
                    </li>
                  </ul>
                  <div className="pill-row">
                    <span className="pill">PDF summary</span>
                    <span className="pill">Excel sizing sheet</span>
                    <span className="pill">VDA 5050 export</span>
                    <span className="pill">View-only share link</span>
                  </div>
                </div>
              </div>
              <div className="stage-footer-note">
                All six step summaries stay in the page markup so operations,
                engineering, and procurement teams can inspect simulation
                assumptions directly.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03/04: Buying Committee Personas */}
      <section
        className="band"
        id="committee"
        aria-labelledby="committee-title"
      >
        <div className="wrap">
          <div className="section-head">
            <div className="sec-index">
              03<span>/04</span>
            </div>
            <h2 id="committee-title">
              Answers your project team needs before approval
            </h2>
            <p>
              Automation rollouts lose momentum when plant operations,
              engineering, logistics, and integrators work from separate
              spreadsheets. <strong>simstudio</strong> puts one layout and
              simulation run in front of every stakeholder.
            </p>
          </div>

          <div className="bento-frame">
            <article className="bento-cell">
              <div className="persona-head">
                <h3>Plant Operations Head</h3>
              </div>
              <p className="persona-ask">
                &quot;Where do aisle congestion and dispatch delays cut into
                daily output, and will deployment disrupt live shifts?&quot;
              </p>
              <ul className="bento-list">
                <li>
                  Maps dock queues, rack aisle blockages, and junction wait
                  times via congestion heatmaps before equipment arrives on
                  site.
                </li>
                <li>
                  Tests continuous operation across 2+ shifts using opportunity
                  charging between runs, skipping manual battery swaps.
                </li>
                <li>
                  Plans SLAM routes that need no floor tape or magnetic strips
                  so production lines stay running during commissioning.
                </li>
              </ul>
              <div className="persona-constraint">
                Replaces 90-120 minutes of manual trolley chasing with visible,
                timed robot loops before commissioning begins.
              </div>
            </article>

            <article className="bento-cell">
              <div className="persona-head">
                <h3>Engineering &amp; Automation Head</h3>
              </div>
              <p className="persona-ask">
                &quot;Does this work inside our existing aisle widths, lifts,
                and controls stack, and where are the edge cases?&quot;
              </p>
              <ul className="bento-list">
                <li>
                  Checks aisle widths against loaded robot footprints and
                  switches tight corridors to single-direction traffic
                  automatically.
                </li>
                <li>
                  Models goods elevators, fast-acting doors, pedestrian
                  crossings, and speed-limited safety zones.
                </li>
                <li>
                  Exports VDA 5050 fleet files and compares simulated cycle
                  times against live site mission logs.
                </li>
              </ul>
              <div className="persona-constraint">
                Live checks catch unreachable spurs, missing charger links, and
                tight turning bays upfront before hardware ships.
              </div>
            </article>

            <article className="bento-cell">
              <div className="persona-head">
                <h3>Supply Chain &amp; Logistics Head</h3>
              </div>
              <p className="persona-ask">
                &quot;Can one fleet cover our mixed pallets, custom trolleys,
                and dock-to-line cadence safely?&quot;
              </p>
              <ul className="bento-list">
                <li>
                  Models inbound dock put-away, block storage, line-side
                  replenishment, WIP transfer, and outbound trailer loading in
                  one project.
                </li>
                <li>
                  Covers the full ANSCER payload range: AGV 100 (100 kg), AR
                  Series (250-1,250 kg), LBR 500 trolleys, and PSR Series
                  (1,000-2,000 kg pallets).
                </li>
                <li>
                  Measures wait time at mixed forklift crossings and verifies
                  predictable travel speed alongside foot traffic.
                </li>
              </ul>
              <div className="persona-constraint">
                Handles pallet grids, empty trolley returns, and priority-aged
                replenishment together in a single run.
              </div>
            </article>

            <article className="bento-cell">
              <div className="persona-head">
                <h3>Integrators</h3>
              </div>
              <p className="persona-ask">
                &quot;Can we size the fleet, verify charging, and produce a
                defendable client proposal before locking hardware quotes?&quot;
              </p>
              <ul className="bento-list">
                <li>
                  Separates active robots from explicit availability spares
                  (such as 95%-99% uptime targets) so bid margins and SLAs stay
                  clear.
                </li>
                <li>
                  Calculates multi-year TCO (robots, chargers, service, power)
                  and cost per move across ANSCER or mixed-fleet options.
                </li>
                <li>
                  Saves repeatable layouts in ANSCER Cloud and generates
                  read-only review links so clients inspect live playback
                  safely.
                </li>
              </ul>
              <div className="persona-constraint">
                Standardize verified floor blueprints across multi-plant client
                bids before issuing hardware quotes.
              </div>
            </article>
          </div>

          <div className="icp-strip">
            <div className="icp-strip-head">
              <h3>
                Designed for multi-shift industrial sites (100,000+ sq. ft.
                &middot; 2+ shifts &middot; 3+ plant networks)
              </h3>
              <span>Primary ANSCER verticals</span>
            </div>
            <div className="pill-row" style={{ marginTop: "0" }}>
              <span className="pill">Auto &amp; Auto Components</span>
              <span className="pill">Electronics</span>
              <span className="pill">Pharmaceuticals</span>
              <span className="pill">FMCG</span>
              <span className="pill">White Goods</span>
              <span className="pill">Heavy Engineering</span>
              <span className="pill">Aerospace</span>
              <span className="pill">Semiconductor</span>
              <span className="pill">Renewable Energy</span>
              <span className="pill">3PL &amp; Fulfillment</span>
            </div>
            <div className="icp-stats">
              <div className="icp-stat">
                <strong>1,000+ / yr</strong>
                <span>ANSCER robot manufacturing capacity</span>
              </div>
              <div className="icp-stat">
                <strong>85+ Projects</strong>
                <span>Deployed across India, NA, Europe &amp; Japan</span>
              </div>
              <div className="icp-stat">
                <strong>ISO 3691-4</strong>
                <span>Certified industrial safety compliance</span>
              </div>
              <div className="icp-stat">
                <strong>VDA 5050</strong>
                <span>Vendor-agnostic mixed-fleet orchestration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04/04: Site Flows, Technical Specs & FAQ */}
      <section
        className="band band-soft"
        id="sites"
        aria-labelledby="sites-title"
      >
        <div className="wrap">
          <div className="section-head">
            <div className="sec-index">
              04<span>/04</span>
            </div>
            <h2 id="sites-title">
              Built for the real movement patterns on your floor
            </h2>
            <p>
              Use any of these four layout topologies on their own or combine
              them inside one facility map.
            </p>
          </div>

          <div className="sites">
            <article className="site">
              <svg viewBox="0 0 150 96" aria-hidden="true">
                <rect
                  x="18"
                  y="16"
                  width="34"
                  height="22"
                  rx="2"
                  fill="none"
                  stroke="#9AA8B8"
                />
                <rect
                  x="98"
                  y="16"
                  width="34"
                  height="22"
                  rx="2"
                  fill="none"
                  stroke="#9AA8B8"
                />
                <line
                  x1="35"
                  y1="38"
                  x2="35"
                  y2="56"
                  stroke="#005EAD"
                  strokeWidth="2"
                />
                <line
                  x1="115"
                  y1="38"
                  x2="115"
                  y2="56"
                  stroke="#005EAD"
                  strokeWidth="2"
                />
                <rect x="29" y="40" width="12" height="9" fill="#15803D" />
                <rect x="109" y="40" width="12" height="9" fill="#011F40" />
                <line
                  x1="10"
                  y1="62"
                  x2="140"
                  y2="62"
                  stroke="#005EAD"
                  strokeWidth="2.5"
                />
                <path
                  d="M62 58 l5 4 -5 4 M84 58 l5 4 -5 4"
                  fill="none"
                  stroke="#005EAD"
                  strokeWidth="1.6"
                />
                <rect
                  x="66"
                  y="74"
                  width="20"
                  height="12"
                  rx="2"
                  fill="#005EAD"
                />
                <line
                  x1="10"
                  y1="80"
                  x2="140"
                  y2="80"
                  stroke="#005EAD"
                  strokeWidth="2.5"
                  opacity=".35"
                />
              </svg>
              <div>
                <h3>Line-side replenishment &amp; WIP</h3>
                <p>
                  Flows between assembly cells, racking, and conveyors triggered
                  by schedule, priority aging, or low line stock, including
                  return runs for empty bins and trolleys.
                </p>
              </div>
            </article>

            <article className="site">
              <svg viewBox="0 0 150 96" aria-hidden="true">
                <g fill="none" stroke="#9AA8B8">
                  <rect x="20" y="10" width="110" height="58" />
                </g>
                <g fill="#011F40">
                  <rect x="24" y="14" width="16" height="11" />
                  <rect x="46" y="14" width="16" height="11" />
                  <rect x="68" y="14" width="16" height="11" />
                  <rect x="90" y="14" width="16" height="11" />
                  <rect x="112" y="14" width="16" height="11" />
                  <rect x="24" y="28" width="16" height="11" />
                  <rect x="46" y="28" width="16" height="11" />
                  <rect x="68" y="28" width="16" height="11" />
                  <rect x="112" y="28" width="16" height="11" />
                  <rect x="24" y="42" width="16" height="11" />
                  <rect x="68" y="42" width="16" height="11" />
                </g>
                <g fill="none" stroke="#9AA8B8">
                  <rect x="46" y="42" width="16" height="11" />
                  <rect x="90" y="28" width="16" height="11" />
                  <rect x="90" y="42" width="16" height="11" />
                  <rect x="112" y="42" width="16" height="11" />
                  <rect x="24" y="56" width="16" height="10" />
                  <rect x="46" y="56" width="16" height="10" />
                  <rect x="68" y="56" width="16" height="10" />
                  <rect x="90" y="56" width="16" height="10" />
                  <rect x="112" y="56" width="16" height="10" />
                </g>
                <g stroke="#005EAD" strokeDasharray="3 3">
                  <line x1="32" y1="68" x2="32" y2="82" />
                  <line x1="54" y1="68" x2="54" y2="82" />
                  <line x1="76" y1="68" x2="76" y2="82" />
                  <line x1="98" y1="68" x2="98" y2="82" />
                  <line x1="120" y1="68" x2="120" y2="82" />
                </g>
                <line
                  x1="10"
                  y1="84"
                  x2="140"
                  y2="84"
                  stroke="#005EAD"
                  strokeWidth="2.5"
                />
              </svg>
              <div>
                <h3>Block storage &amp; dock staging</h3>
                <p>
                  Pallet grids stacked up to four high with FIFO or lane access.
                  Check how quickly one or more PSR stackers clear inbound bays
                  or feed outbound waves.
                </p>
              </div>
            </article>

            <article className="site">
              <svg viewBox="0 0 150 96" aria-hidden="true">
                <rect
                  x="12"
                  y="20"
                  width="96"
                  height="44"
                  rx="2"
                  fill="none"
                  stroke="#9AA8B8"
                  strokeWidth="1.5"
                />
                <g fill="#011F40">
                  <rect x="16" y="24" width="14" height="17" />
                  <rect x="16" y="43" width="14" height="17" />
                  <rect x="32" y="24" width="14" height="17" />
                  <rect x="32" y="43" width="14" height="17" />
                  <rect x="48" y="24" width="14" height="17" />
                  <rect x="48" y="43" width="14" height="17" />
                  <rect x="64" y="24" width="14" height="17" />
                </g>
                <line
                  x1="108"
                  y1="18"
                  x2="108"
                  y2="66"
                  stroke="#181818"
                  strokeWidth="2"
                />
                <line
                  x1="84"
                  y1="52"
                  x2="142"
                  y2="52"
                  stroke="#005EAD"
                  strokeWidth="2"
                />
                <rect
                  x="80"
                  y="44"
                  width="22"
                  height="15"
                  rx="2"
                  fill="#005EAD"
                />
                <rect x="84" y="47" width="12" height="9" fill="#011F40" />
                <line
                  x1="142"
                  y1="12"
                  x2="142"
                  y2="86"
                  stroke="#005EAD"
                  strokeWidth="2.5"
                />
              </svg>
              <div>
                <h3>Trailer &amp; container loading</h3>
                <p>
                  Presets for 53 ft, 48 ft, and 13.6 m trailers. Dedicated
                  robots load a trailer start to end and reverse out along spurs
                  before turning onto main aisles.
                </p>
              </div>
            </article>

            <article className="site">
              <svg viewBox="0 0 150 96" aria-hidden="true">
                <rect
                  x="18"
                  y="16"
                  width="114"
                  height="62"
                  rx="16"
                  fill="none"
                  stroke="#005EAD"
                  strokeWidth="2.5"
                />
                <g fill="#fff" stroke="#9AA8B8">
                  <rect x="36" y="6" width="18" height="16" />
                  <rect x="66" y="6" width="18" height="16" />
                  <rect x="96" y="6" width="18" height="16" />
                  <rect x="36" y="72" width="18" height="16" />
                  <rect x="66" y="72" width="18" height="16" />
                  <rect x="96" y="72" width="18" height="16" />
                </g>
                <g fill="#011F40">
                  <rect x="39" y="9" width="12" height="10" />
                  <rect x="99" y="9" width="12" height="10" />
                  <rect x="69" y="75" width="12" height="10" />
                </g>
                <rect
                  x="122"
                  y="38"
                  width="20"
                  height="16"
                  rx="2"
                  fill="#005EAD"
                />
                <rect x="126" y="41" width="12" height="10" fill="#011F40" />
              </svg>
              <div>
                <h3>Sequential processing lines</h3>
                <p>
                  Skids transferred station to station with per-station takt
                  times, optional under-ride robots, inline opportunity
                  chargers, and separated post-start-up line rates.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Specifications & Comparison */}
      <section className="band" id="specs" aria-labelledby="spec-title">
        <div className="wrap">
          <div className="section-head">
            <p className="sec-kicker">Why Teams Switch</p>
            <h2 id="spec-title">
              How simstudio compares, plus full specifications
            </h2>
            <p>
              Built so operations, engineering, warehouse teams, and integrators
              can test floor traffic on any computer without installing desktop
              software, hiring simulation specialists, or uploading confidential
              CAD drawings.
            </p>
          </div>
          <div className="compare-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">Comparison</th>
                  <th scope="col" className="col-sim">
                    simstudio (ANSCER)
                  </th>
                  <th scope="col">Legacy desktop simulators</th>
                  <th scope="col">Static ROI spreadsheets</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Time to first result</th>
                  <td className="col-sim">
                    Same day (minutes to hours from CAD)
                  </td>
                  <td>Weeks to months of model building</td>
                  <td>Fast, misses real floor traffic</td>
                </tr>
                <tr>
                  <th scope="row">Who can operate it</th>
                  <td className="col-sim">
                    Anyone who reads a CAD layout and clicks pickup/drop spots
                  </td>
                  <td>
                    Dedicated simulation specialist or external consultant
                  </td>
                  <td>Spreadsheet analyst</td>
                </tr>
                <tr>
                  <th scope="row">Learning curve</th>
                  <td className="col-sim">Easy point-and-click path drawing</td>
                  <td>Steep coding and simulation logic curve</td>
                  <td>Simple formulas, manual edits</td>
                </tr>
                <tr>
                  <th scope="row">Access &amp; setup</th>
                  <td className="col-sim">
                    Runs on any device in a browser; nothing to buy or install
                  </td>
                  <td>Desktop install, IT setup, paid annual seat fees</td>
                  <td>Office software required</td>
                </tr>
                <tr>
                  <th scope="row">CAD cleanup &amp; privacy</th>
                  <td className="col-sim">
                    Opens large CAD files in browser RAM; zero upload or
                    recoverable data
                  </td>
                  <td>
                    Heavy CAD geometry cleanup; files often shared externally
                  </td>
                  <td>Static screenshot or no map</td>
                </tr>
                <tr>
                  <th scope="row">Floor coverage</th>
                  <td className="col-sim">
                    Factory shop floors, assembly lines, lifts, and warehouses
                  </td>
                  <td>Separate custom setup per workflow</td>
                  <td>Flat distance averages</td>
                </tr>
                <tr>
                  <th scope="row">Traffic &amp; charging realism</th>
                  <td className="col-sim">
                    Live aisle blocks, narrow corridors, speed zones, and
                    charger queues
                  </td>
                  <td>Full modeling after weeks of scripting</td>
                  <td>Assumes clear aisles and full batteries</td>
                </tr>
                <tr>
                  <th scope="row">Decision-ready output</th>
                  <td className="col-sim">
                    Active count, spares, TCO, heatmaps, and view-only share
                    link
                  </td>
                  <td>Raw animation requiring manual reporting</td>
                  <td>Rough unit estimate only</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="spec-wrap">
            <table className="spec">
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  <th scope="col">Specification &amp; behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Access &amp; deployment</th>
                  <td>
                    Open web application offered to customers and partners; runs
                    on any device in a modern browser with zero installation.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Execution environment</th>
                  <td>
                    Runs in desktop and laptop browsers using background browser
                    threads for fast fleet-size sweeps.
                  </td>
                </tr>
                <tr>
                  <th scope="row">CAD &amp; floor import</th>
                  <td>
                    Standard AutoCAD DWG, DXF (including external references),
                    PNG, JPG, and WebP floor plans.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Large file handling</th>
                  <td>
                    Opens large factory and warehouse CAD drawings smoothly in
                    local browser memory.
                  </td>
                </tr>
                <tr>
                  <th scope="row">CAD data protection</th>
                  <td>
                    CAD drawings stay in browser memory, never leave your
                    machine, and leave zero recoverable schematic data on
                    external servers.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Collaboration &amp; sharing</th>
                  <td>
                    Optional ANSCER Cloud path/flow saves with version locking,
                    strictly local JSON export, and password-protected view-only
                    links.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Flows &amp; demand</th>
                  <td>
                    From-to station table, Line Builder wizard, or Excel/CSV
                    import (matrix or list) across hourly, per-shift, daily, or
                    1-7 day schedules.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Sizing methods</th>
                  <td>
                    Shortest-path route estimate, 15-column ANSCER fleet sheet,
                    and quarter-second traffic simulation with automatic fleet
                    sweeps.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Physics &amp; traffic</th>
                  <td>
                    Acceleration, turning speeds, reversing at docks,
                    intersection priority, narrow one-way aisles, lifts, doors,
                    charging time, and fault tests.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Fleet compatibility</th>
                  <td>
                    Preloaded ANSCER AR, PSR (including LBR 500), and AGV models
                    plus custom profiles; exports VDA 5050 files and mission
                    logs.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Site validation</th>
                  <td>
                    Imports waypoints, zones, and mission logs from live fleet
                    operations to calibrate travel times, waits, and throughput
                    against an active plant.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Deliverables</th>
                  <td>
                    PDF summary report, Excel sizing sheet, robot/mission CSV
                    logs, scenario comparisons, and 20-second playback video
                    clips.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band band-soft" id="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head">
            <p className="sec-kicker">Explainer &amp; Technical FAQ</p>
            <h2 id="faq-title">
              Questions engineering, ops, and leadership teams ask
            </h2>
          </div>
          <div className="faq">
            <details>
              <summary>
                Do we have to install software or buy a simulator license to use
                simstudio?
              </summary>
              <p>
                No. simstudio is offered directly to ANSCER customers and
                partners as an open browser application rather than paid desktop
                software. Open it on any laptop or desktop with nothing to
                download or install.
              </p>
            </details>
            <details>
              <summary>
                Is our factory or warehouse CAD data protected and
                non-recoverable?
              </summary>
              <p>
                Yes. simstudio opens AutoCAD DWG, DXF, and raster floor drawings
                solely inside your browser tab&apos;s local memory. Your CAD
                drawing never leaves your device, so no copy exists on external
                servers and no schematic data is recoverable after you close the
                tab. If you save a project to ANSCER Cloud to collaborate or
                share a read-only link, only your abstracted path network and
                flow counts are saved, and you can also work strictly with local{" "}
                <code>.json</code> files.
              </p>
            </details>
            <details>
              <summary>
                Is simstudio only for warehouses, or also for manufacturing shop
                floors?
              </summary>
              <p>
                It handles both factory shop floors and warehouses.
                Manufacturing teams model line-side replenishment, sequential
                assembly stations, goods elevators, and fast doors, while
                warehouse teams model block storage, dock staging, and trailer
                loading on the same floor map.
              </p>
            </details>
            <details>
              <summary>
                How does simstudio compare to legacy desktop factory and
                warehouse simulation tools?
              </summary>
              <p>
                Legacy desktop simulators require paid workstation licenses,
                weeks or months of setup, and dedicated simulation specialists.
                simstudio runs in any browser, opens large CAD drawings in
                seconds, and has an easy learning curve so anyone who can read a
                CAD layout and click pickup and drop spots can size an AMR or
                AGV fleet the same day.
              </p>
            </details>
            <details>
              <summary>
                Can we compare fixed-route AGVs and SLAM AMRs on the same floor
                layout?
              </summary>
              <p>
                Yes. Fixed-route AGVs fit steady high-throughput trunk lanes
                (such as AGV 100 up to 2 m/s), while SLAM AMRs adapt around
                dynamic traffic and shared bays. simstudio lets you compare AGV
                vs AMR fleet counts side by side or run a combined VDA 5050
                fleet on one factory or warehouse layout.
              </p>
            </details>
            <details>
              <summary>
                Can we test narrow aisles, multi-floor lifts, and forklift or
                pedestrian crossings?
              </summary>
              <p>
                Yes. simstudio checks drawn lane widths against each
                robot&apos;s loaded footprint and switches tight corridors to
                single-direction traffic automatically. You can model
                fast-acting doors, goods lifts connecting multiple floors, speed
                zones, and randomized pedestrian or forklift crossings during
                shift changes.
              </p>
            </details>
            <details>
              <summary>
                Why use traffic simulation instead of static fleet sizing
                formulas or ROI spreadsheets?
              </summary>
              <p>
                Static formulas only average distance and speed, missing
                intersection jams, speed zones, charger waits, and unplanned
                delays. simstudio moves virtual robots across your layout step
                by step, separates availability spares from traffic buffers, and
                shows clear delay statistics.
              </p>
            </details>
            <details>
              <summary>
                How do operations, engineering, integrators, and clients review
                one run together?
              </summary>
              <p>
                Present simstudio live in full-screen mode, export a PDF summary
                and 15-column fleet Excel workbook, replay live site mission
                logs against your model, or send a password-protected read-only
                link so stakeholders inspect playback with paths locked against
                edits.
              </p>
            </details>
            <details>
              <summary>
                How do we open simstudio or request workspace onboarding?
              </summary>
              <p>
                Click <a href="https://simstudio.anscer.com">Open app</a> if
                your workspace is already active, or fill out the access form
                below with your facility scope. Our application engineering team
                sets up your workspace, walks through your first layout with
                your operations and engineering leads, and reviews the baseline
                run together.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="cta-banner" aria-labelledby="cta-banner-title">
        <div className="wrap">
          <div className="cta-banner-inner">
            <div>
              <h2 id="cta-banner-title">
                Check your floor bottlenecks before buying hardware.
              </h2>
              <p>
                Open simstudio directly if you have an account, or bring one
                plant CAD file and peak shift numbers for a guided run.
              </p>
            </div>
            <div className="cta-banner-actions">
              <a
                className="btn btn-primary"
                href="https://simstudio.anscer.com"
              >
                Open app &rarr;
              </a>
              <a className="btn btn-ghost-light" href="#access">
                Request workspace access
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Request Access Form */}
      <section className="band" id="access" aria-labelledby="access-title">
        <div className="wrap">
          <div className="access">
            <div>
              <div className="section-head">
                <p className="sec-kicker">Start with one flow</p>
                <h2 id="access-title">Request simstudio access</h2>
                <p>
                  Tell us which plant flow or customer layout you want to test
                  first. Whether you are scoping a brownfield pilot, planning
                  across 3+ plants, or sizing a client quote as an ANSCER
                  integrator, our engineers will get your workspace ready.
                </p>
              </div>
              <ol className="next-steps">
                <li>
                  <span>
                    Receive simstudio workspace credentials and agree on your
                    drawing scale and candidate robots.
                  </span>
                </li>
                <li>
                  <span>
                    Model aisle congestion, opportunity charging, and shift
                    peaks on your CAD plan.
                  </span>
                </li>
                <li>
                  <span>
                    Review the verified fleet count, bottleneck heatmap, and TCO
                    summary together.
                  </span>
                </li>
              </ol>
              <p className="access-contact">
                Prefer direct contact? Write to{" "}
                <a href="mailto:sales@anscer.com">sales@anscer.com</a>.
              </p>
            </div>

            <form id="accessForm" noValidate>
              <div className="field">
                <label htmlFor="f-first-name">
                  First name
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="f-first-name"
                  name="firstName"
                  autoComplete="given-name"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="f-last-name">
                  Last name
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="f-last-name"
                  name="lastName"
                  autoComplete="family-name"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="f-email">
                  Work email address
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="f-company">
                  Company name
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="f-company"
                  name="company"
                  autoComplete="organization"
                  required
                />
              </div>
              <div className="field full">
                <label htmlFor="f-phone">Contact number</label>
                <input
                  id="f-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                />
              </div>
              <div className="form-actions">
                <button className="btn btn-primary" type="submit">
                  Request simstudio access &rarr;
                </button>
                <p
                  className="form-status"
                  id="formStatus"
                  role="status"
                  aria-live="polite"
                ></p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
