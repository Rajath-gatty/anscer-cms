import type { CSSProperties } from "react";
import Link from "next/link";

/* Markup of the ANSCER Material Orchestration System page. The interactive parts (hero simulator, module explorer,
   end-to-end flow, allocation, deadlock, PIO, workflow builder, heatmap, KPIs) are filled in and driven
   by ../_lib/acs-runtime.js, which looks elements up by id, so keep the ids stable. */
export function AcsContent() {
  return (
    <>
      <header className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow eb-line">ANSCER Material Orchestration System</div>
            <h1 className="reveal-h"><span className="w" style={{ "--i": "0" } as CSSProperties}>From</span> <span className="w" style={{ "--i": "1" } as CSSProperties}>material</span> <span className="w" style={{ "--i": "2" } as CSSProperties}>request</span> <span className="w" style={{ "--i": "3" } as CSSProperties}>to</span> <em><span className="w" style={{ "--i": "4" } as CSSProperties}>confirmed</span> <span className="w" style={{ "--i": "5" } as CSSProperties}>delivery.</span></em></h1>
            <p className="lede rv" style={{ "--d": ".45s" } as CSSProperties}>Orchestrate AMRs, AGVs, production equipment, material handling infrastructure and enterprise systems across factories and warehouses through one centralized, modular orchestration platform.</p>
            <div className="cta-row rv" style={{ "--d": ".6s" } as CSSProperties}>
              <Link className="btn btn-hero" href="/contact-us">Book a live demo <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12L12 4M5.5 4H12v6.5" /></svg></Link>
              <a className="btn btn-hero-ghost" href="#platform">Explore the platform <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 2v11M3.5 8.5L8 13l4.5-4.5" /></svg></a>
            </div>
            <p className="hero-note rv" style={{ "--d": ".75s" } as CSSProperties}><i aria-hidden="true" />Mixed fleets of AMRs, AGVs and third-party robots. Built for integration.</p>
          </div>
          <figure className="console rv" id="heroConsole" style={{ margin: "0", "--d": ".25s" } as CSSProperties} aria-label="Interactive simulation: ANSCER pallet robots linking an AS-RS, a production line with conveyors and machines, and a robotic palletiser, on curved lanes with fast doors">
            <div className="console-bar"><b>ANSCER MOS / Integrated operation</b><span className="sp run"><span className="tnum clock" id="fClock">0:00:00</span><i aria-hidden="true" /><span id="fState">Running</span></span></div>
            <div className="console-stats">
              <div><span>Robots</span><b id="fBots" className="tnum">8</b></div>
              <div><span>Moves per hour</span><b id="fRate" className="tnum">–</b></div>
              <div><span>Bypass A</span><b id="fAisle">Open</b><small id="fAisleSub" className="sub" /></div>
            </div>
            <div className="ctabs" role="tablist" aria-label="Simulator views"><button type="button" className="ctab on" id="tFloor" role="tab" aria-selected="true">Live floor</button><button type="button" className="ctab" id="tRep" role="tab" aria-selected="false">Report</button><span className="ctab-note">Plant time runs 12× faster than real time</span></div>
            <div className="floorwrap" id="floorWrap"><canvas id="floor" aria-label="Plant map. Hover or tap a robot or station for details." /><div className="ftip" id="ftip" hidden /><div className="frep" id="frep" hidden /><div className="fhint" id="fhint" hidden>Try it: block bypass A and watch MOS reroute</div></div>
            <div className="feedbox"><div className="feed-h"><span>Live events</span><span className="hov">Hover or tap the map for details</span></div><ol className="feed" id="feed" aria-live="off" /></div>
            <div className="fleetlog"><div className="fpanel"><div className="feed-h"><span>Fleet status</span><span className="hov" id="fleetSum" /></div><div className="fleetT" id="fleetT" /></div><div className="fpanel"><div className="feed-h"><span>Operation log</span></div><ol className="oplog" id="opLog" aria-live="off" /></div></div>
            <div className="mchips" aria-label="ANSCER MOS modules at work"><span className="mlab">Modules at work</span><span className="mchip" data-m="tom">Transport orders</span><span className="mchip" data-m="eq">Equipment</span><span className="mchip" data-m="pio">PIO monitoring</span><span className="mchip" data-m="mlm">Material &amp; loads</span><span className="mchip" data-m="traffic">Traffic &amp; zones</span><span className="mchip" data-m="energy">Energy</span><span className="mchip" data-m="exc">Exceptions</span></div>
            <div className="console-ctl">
              <div className="ctl-row">
                <button type="button" className="cbtn on" id="cPause" aria-pressed="false">Pause</button>
                <button type="button" className="cbtn" id="cAdd">+ Add robot</button>
                <button type="button" className="cbtn" id="cBlock" aria-pressed="false">Block bypass</button>
                <button type="button" className="cbtn" id="cReset">Reset</button>
              </div>
              <p className="ctl-note"><span><i style={{ background: "var(--good)" }} />Pickup</span><span><i style={{ background: "var(--drop)" }} />Drop</span><span><i style={{ background: "var(--chg)" }} />Charger</span><span><i style={{ background: "#8FB3D9" }} />Raw material</span><span><i style={{ background: "#d9ad6a" }} />Finished goods</span><span><i style={{ background: "var(--good)", height: "3px", borderRadius: "0" }} />Fast door open</span><span><i style={{ background: "var(--bad)", height: "3px", borderRadius: "0" }} />Door closed</span></p>
            </div>
          </figure>
        </div>
        <div className="wrap eco">
          <p>Connects across your<br />industrial operation</p>
          <ul aria-label="Systems ANSCER MOS connects to"><li>MES</li><li>WMS</li><li>ERP</li><li>MCS</li><li>PLC / PIO</li></ul>
        </div>
      </header>

      <section id="platform">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Platform architecture</div>
            <h2>Ten modules on one fleet management core</h2>
            <p className="lede">Each module handles one part of the operation, and all of them share the ANSCER Fleet Management System underneath. Select a module to see what it does and which modules it works with.</p>
          </div>
          <div className="arch-wrap">
            <div className="stack" id="stack">
              <div className="layer-label">Enterprise systems</div>
              <div className="hosts"><div className="pill">MES</div><div className="pill">WMS</div><div className="pill">ERP</div><div className="pill">MCS</div></div>
              <div className="flowline" aria-hidden="true"><svg viewBox="0 0 12 22"><path className="dash-anim" d="M6 0V22" stroke="var(--blue)" strokeWidth="2" /></svg><svg viewBox="0 0 12 22"><path className="dash-anim rev" d="M6 0V22" stroke="var(--blue)" strokeWidth="2" /></svg><svg viewBox="0 0 12 22"><path className="dash-anim" d="M6 0V22" stroke="var(--blue)" strokeWidth="2" /></svg><svg viewBox="0 0 12 22"><path className="dash-anim rev" d="M6 0V22" stroke="var(--blue)" strokeWidth="2" /></svg></div>
              <div className="acs-title"><h3>ANSCER Material Orchestration System (MOS)</h3><span>Unified factory &amp; warehouse orchestration platform</span></div>
              <div className="modgrid" id="modgrid" />
              <button className="fms" id="fmsBtn" type="button" aria-pressed="false">
                <b>ANSCER Fleet Management System</b>
                <span className="caps-row"><span>Allocation</span><span>Routing</span><span>Traffic</span><span>Charging</span><span>Interoperability</span></span>
              </button>
              <div className="flowline" aria-hidden="true"><svg viewBox="0 0 12 22"><path className="dash-anim" d="M6 0V22" stroke="var(--blue)" strokeWidth="2" /></svg><svg viewBox="0 0 12 22"><path className="dash-anim rev" d="M6 0V22" stroke="var(--blue)" strokeWidth="2" /></svg><svg viewBox="0 0 12 22"><path className="dash-anim" d="M6 0V22" stroke="var(--blue)" strokeWidth="2" /></svg></div>
              <div className="layer-label">Shop floor &amp; warehouse</div>
              <div className="floor-row"><div className="pill">AMRs<small>ANSCER + third-party</small></div><div className="pill">AGVs<small>QR-guided and more</small></div><div className="pill">Equipment<small>Machines · conveyors · lifts · shuttles · doors</small></div></div>
            </div>
            <aside className="detail" id="detail" aria-live="polite" />
          </div>
        </div>
      </section>

      <section data-alt id="compare">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Why a material orchestration system, not just a fleet manager</div>
            <h2>More than moving robots</h2>
            <p className="lede">A fleet manager tells robots where to drive. ANSCER MOS also decides what needs to move, coordinates the equipment at both ends, checks every handover and reports back to production and warehouse systems.</p>
          </div>
          <div className="ba">
            <figure className="panel ba-side">
              <figcaption><span className="ba-tag bad">Today</span><b>A patchwork of systems</b></figcaption>
              <svg viewBox="0 0 320 220" role="img" aria-label="Before: business systems, two fleet managers, equipment controllers and operators all linked point to point">
                <g stroke="var(--bad)" strokeWidth="1.3" fill="none" opacity=".75">
                  <path d="M50 38C120 90 200 60 270 120" /><path d="M160 38C100 100 60 120 60 180" /><path d="M270 38C230 120 160 90 160 180" /><path d="M50 38C90 140 220 140 270 180" /><path d="M160 38C220 80 260 100 270 120" /><path d="M60 120C140 110 180 150 270 180" /><path d="M270 38C200 60 120 130 60 120" /><path d="M160 180C150 140 90 140 60 120" strokeDasharray="3 3" />
                </g>
                <g fontFamily="var(--body)" fontSize="10.5" fontWeight="600" fill="var(--ink)" textAnchor="middle">
                  <rect x="15" y="24" width="70" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="50" y="42">MES</text>
                  <rect x="125" y="24" width="70" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="160" y="42">WMS / ERP</text>
                  <rect x="235" y="24" width="70" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="270" y="42">Phone / paper</text>
                  <rect x="15" y="106" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="60" y="124">AMR fleet mgr</text>
                  <rect x="225" y="106" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="270" y="124">AGV fleet mgr</text>
                  <rect x="15" y="166" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="60" y="184">Operators</text>
                  <rect x="115" y="166" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="160" y="184">PLC / conveyor</text>
                  <rect x="225" y="166" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="270" y="184">Doors / lifts</text>
                </g>
              </svg>
              <ul className="ba-list"><li>Orders typed or phoned in</li><li>Each robot brand on its own manager</li><li>Handovers assumed, not checked</li><li>No single record of what moved</li></ul>
            </figure>
            <figure className="panel ba-side good">
              <figcaption><span className="ba-tag ok">With ANSCER MOS</span><b>One operation</b></figcaption>
              <svg viewBox="0 0 320 220" role="img" aria-label="After: business systems connect to ANSCER MOS, which coordinates all robots, equipment and operators">
                <g stroke="var(--blue)" strokeWidth="1.5" fill="none">
                  <path className="dash-anim" d="M50 52V92H160" /><path className="dash-anim rev" d="M160 52V96" /><path className="dash-anim" d="M270 52V92H160" />
                  <path className="dash-anim" d="M160 132V150H60V166" /><path className="dash-anim rev" d="M160 132V166" /><path className="dash-anim" d="M160 132V150H270V166" />
                </g>
                <g fontFamily="var(--body)" fontSize="10.5" fontWeight="600" fill="var(--ink)" textAnchor="middle">
                  <rect x="15" y="24" width="70" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="50" y="42">MES</text>
                  <rect x="125" y="24" width="70" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="160" y="42">WMS / ERP</text>
                  <rect x="235" y="24" width="70" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="270" y="42">MCS</text>
                  <rect x="95" y="96" width="130" height="36" rx="8" fill="var(--blue)" /><text x="160" y="119" fill="#fff" fontFamily="var(--display)" fontWeight="800" fontSize="14">ANSCER MOS</text>
                  <rect x="15" y="166" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="60" y="184">AMRs + AGVs</text>
                  <rect x="115" y="166" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="160" y="184">Equipment</text>
                  <rect x="225" y="166" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="270" y="184">Operators</text>
                </g>
              </svg>
              <ul className="ba-list"><li>Orders generated from real demand</li><li>Mixed fleets under one traffic plan</li><li>Every handover verified by PIO</li><li>Full traceability for every load</li></ul>
            </figure>
          </div>
          <h3 style={{ margin: "36px 0 14px" }}>Capability by capability</h3>
          <div className="scroll-x">
            <table className="cmp">
              <thead><tr><th scope="col">Capability</th><th scope="col">Typical fleet manager</th><th scope="col" className="us">ANSCER Material Orchestration System</th></tr></thead>
              <tbody>
                <tr><th scope="row">Robot allocation, routing, traffic, charging</th><td><span className="yes">Yes</span></td><td className="us"><span className="yes">Yes</span> Fleet Management System core</td></tr>
                <tr><th scope="row">Deadlock resolution and mixed fleets (AMR + AGV + third-party)</th><td><span className="part">Often one brand</span></td><td className="us"><span className="yes">Yes</span> heterogeneous fleets, VDA 5050</td></tr>
                <tr><th scope="row">Transport orders from production demand and material availability</th><td><span className="no">Manual or external</span></td><td className="us"><span className="yes">Yes</span> Transport Order Manager, Material &amp; Load Manager</td></tr>
                <tr><th scope="row">Machines, conveyors, lifts, shuttles, doors</th><td><span className="part">Custom integration</span></td><td className="us"><span className="yes">Yes</span> Equipment Manager</td></tr>
                <tr><th scope="row">Verified load handover at each transfer point</th><td><span className="no">Rarely</span></td><td className="us"><span className="yes">Yes</span> PIO Monitoring</td></tr>
                <tr><th scope="row">Zone rules, buffers and staging areas</th><td><span className="part">Basic zones</span></td><td className="us"><span className="yes">Yes</span> Zone Orchestration</td></tr>
                <tr><th scope="row">Exception recovery and alarm management</th><td><span className="part">Alerts only</span></td><td className="us"><span className="yes">Yes</span> Exception Management</td></tr>
                <tr><th scope="row">MES, WMS, ERP, MCS integration</th><td><span className="part">Via project work</span></td><td className="us"><span className="yes">Yes</span> Host Integration</td></tr>
                <tr><th scope="row">Material traceability and historical records</th><td><span className="no">Robot logs only</span></td><td className="us"><span className="yes">Yes</span> Analytics &amp; Database</td></tr>
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: "12px" }}>&quot;Typical fleet manager&quot; describes the common scope of robot-only fleet software, not any named product.</p>
        </div>
      </section>

      <section id="flow">
        <div className="wrap e2e">
          <div className="sec-head">
            <div className="eyebrow">How it works</div>
            <h2>One transport job, end to end</h2>
            <p className="lede">ANSCER MOS decides what moves and when, based on material availability, production demand, destination readiness, priority, robot capability and equipment constraints. Follow one job from request to confirmation.</p>
          </div>
          <div className="e2e-track" id="e2eTrack" role="tablist" aria-label="Transport job stages"><div className="e2e-progress" id="e2eProg" /></div>
          <div className="e2e-detail" id="e2eDetail" aria-live="polite" />
        </div>
      </section>

      <section data-alt id="fleet-core">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Foundation · ANSCER Fleet Management System</div>
            <h2>The right robot, the right route, no gridlock</h2>
            <p className="lede">Underneath every module, the fleet core handles optimized allocation, route planning, traffic coordination, deadlock resolution, energy management and mixed fleets of different robot types.</p>
          </div>
          <div className="split">
            <div className="panel">
              <div className="panel-h"><h3>Allocation: who takes this order?</h3></div>
              <div className="chips" id="jobs" role="group" aria-label="Choose a transport order" />
              <div id="allocRows" style={{ marginTop: "16px" }} />
              <div className="keys"><span><i style={{ background: "var(--blue)" }} />Distance</span><span><i style={{ background: "var(--good)" }} />Battery</span><span><i style={{ background: "var(--muted)" }} />Workload</span><span><i style={{ background: "var(--sky)" }} />Capability &amp; priority</span></div>
              <div className="verdict" id="verdict" aria-live="polite" />
            </div>
            <div className="panel">
              <div className="panel-h"><h3>Deadlock resolution in a narrow aisle</h3><button className="chip" id="dlReplay" type="button">Replay</button></div>
              <svg className="svgbox" id="deadlock" viewBox="0 0 560 250" role="img" aria-label="Animation: two robots meet head-on in a single-lane aisle; ANSCER MOS moves one into a side bay so the other can pass" />
              <p className="note" id="dlCaption" style={{ marginTop: "10px" }} aria-live="polite">Two robots are heading into the same single-lane aisle.</p>
            </div>
          </div>
          <div className="trio">
            <div className="panel">
              <div className="panel-h"><h3>Energy management</h3></div>
              <svg className="chart" id="chgChart" viewBox="0 0 400 210" role="img" aria-label="Battery level over an eight-hour shift: opportunistic charging keeps robots between about 60 and 90 percent, run-until-empty drops to 20 percent and leaves the floor" />
              <div className="keys" style={{ marginTop: "6px" }}><span><i style={{ background: "var(--blue)" }} />MOS opportunistic</span><span><i style={{ background: "var(--bad)" }} />Run until empty</span></div>
            </div>
            <div className="panel">
              <h3>Traffic coordination</h3>
              <svg className="svgbox" viewBox="0 0 300 150" aria-hidden="true">
                <rect x="0" y="60" width="300" height="30" fill="var(--rack)" /><rect x="135" y="0" width="30" height="150" fill="var(--rack)" />
                <rect x="135" y="60" width="30" height="30" fill="var(--blue-mid)" stroke="var(--blue)" strokeWidth="1.5" />
                <rect x="60" y="66" width="26" height="18" rx="3" fill="var(--ink)" /><path d="M90 75h40" stroke="var(--blue)" strokeWidth="2" strokeDasharray="3 4" />
                <rect x="141" y="16" width="18" height="26" rx="3" fill="var(--muted)" /><circle cx="150" cy="50" r="5" fill="none" stroke="var(--warn)" strokeWidth="2" />
                <text x="172" y="54" fontFamily="var(--mono)" fontSize="10" fill="var(--muted)">waits</text><text x="60" y="106" fontFamily="var(--mono)" fontSize="10" fill="var(--muted)">holds junction</text>
              </svg>
              <p>Robots reserve each junction and corridor before entering. Others wait or are re-routed, so the floor keeps moving.</p>
            </div>
            <div className="panel">
              <h3>Mixed, heterogeneous fleets</h3>
              <svg className="svgbox" viewBox="0 0 300 150" aria-hidden="true">
                <circle cx="150" cy="75" r="30" fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth="1.5" /><text x="150" y="80" textAnchor="middle" fontFamily="var(--display)" fontWeight="800" fontSize="15" fill="var(--ink)">MOS</text>
                <g stroke="var(--blue)" strokeWidth="1.5" fill="none"><path className="dash-anim" d="M120 65L60 35" /><path className="dash-anim rev" d="M180 65L240 35" /><path className="dash-anim" d="M120 85L60 115" /><path className="dash-anim rev" d="M180 85L240 115" /></g>
                <g fontFamily="var(--body)" fontSize="10.5" fontWeight="600" fill="var(--ink)" textAnchor="middle">
                  <rect x="14" y="20" width="92" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="60" y="38">ANSCER AMR</text>
                  <rect x="194" y="20" width="92" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="240" y="38">ANSCER AGV</text>
                  <rect x="14" y="102" width="92" height="28" rx="6" fill="var(--surface)" stroke="var(--line)" /><text x="60" y="120">Pallet stacker</text>
                  <rect x="194" y="102" width="92" height="28" rx="6" fill="var(--surface)" stroke="var(--sky)" strokeDasharray="4 3" /><text x="240" y="120">Third-party</text>
                </g>
              </svg>
              <p>AMRs, AGVs and pallet stackers run under one traffic plan, including robots from other makers through standard interfaces such as VDA 5050.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="equipment">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Industrial integration framework</div>
            <h2>Robots, machines and host systems in one conversation</h2>
            <p className="lede">ANSCER MOS talks to production machines, conveyors, lifts, shuttles and automatic doors on the floor, and to MES, WMS, ERP and MCS above it. PIO Monitoring checks every handover, so a load is only marked transferred when both sides confirm it.</p>
          </div>
          <div className="split" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div className="panel scroll-x">
              <div className="panel-h"><h3>Integration map</h3><span className="note">Host Integration · Equipment Manager</span></div>
              <svg className="hub" viewBox="0 0 640 460" role="img" aria-label="ANSCER MOS at the center, connected above to MES, WMS, ERP and MCS, and below to production machines, conveyors, lifts, shuttles, automatic doors and robots">
                <g id="spokes" strokeWidth="2" fill="none" />
                <circle cx="320" cy="230" r="70" fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth="1.5" />
                <circle cx="320" cy="230" r="52" fill="var(--surface)" stroke="var(--line)" />
                <text x="320" y="230" textAnchor="middle" fontFamily="var(--display)" fontWeight="800" fontSize="30" fill="var(--ink)">MOS</text>
                <text x="320" y="250" textAnchor="middle" fontFamily="var(--mono)" fontSize="9.5" fill="var(--muted)" letterSpacing="1">ORCHESTRATION</text>
                <text x="20" y="26" fontFamily="var(--mono)" fontSize="10.5" fill="var(--muted)" letterSpacing="1.5">ENTERPRISE</text>
                <text x="20" y="446" fontFamily="var(--mono)" fontSize="10.5" fill="var(--muted)" letterSpacing="1.5">SHOP FLOOR &amp; WAREHOUSE</text>
                <g id="nodes" />
              </svg>
            </div>
            <div className="panel">
              <div className="panel-h"><h3>PIO handover at a conveyor</h3></div>
              <svg className="svgbox seq" id="pio" viewBox="0 0 440 340" role="img" aria-label="Sequence diagram of a load handover between a robot, ANSCER MOS PIO Monitoring and a conveyor" />
            </div>
          </div>
        </div>
      </section>

      <section data-alt id="workflows">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Workflow Engine · business application layer</div>
            <h2>Configure the process, don&apos;t code it</h2>
            <p className="lede">Customer-specific transport workflows, material handling rules, storage buffers and production logistics are set up as configuration, which keeps custom software to a minimum. Add steps from the palette, click a step to remove it, then run it.</p>
          </div>
          <div className="panel">
            <div className="palette" id="palette" aria-label="Workflow steps" />
            <div className="canvas-flow" id="wfCanvas" />
            <div className="flow-actions">
              <button className="btn btn-primary" id="runFlow" type="button">▶ Run workflow</button>
              <button className="btn btn-ghost" id="resetFlow" type="button">Reset example</button>
              <span className="note" id="flowStatus" aria-live="polite">Example: deliver a reel from the buffer to Line 3 through Door 2.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="monitoring">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Operator Dashboard · Exception Management · Analytics &amp; Database</div>
            <h2>See everything, recover fast, keep the record</h2>
            <p className="lede">Centralized monitoring, material traceability, alarm management, process exception handling, historical records and performance analytics, all from one place.</p>
          </div>
          <div className="dash">
            <div className="panel" style={{ background: "var(--bg)" }}>
              <div className="panel-h"><h3>Floor heatmap</h3></div>
              <div className="chips" id="heatLayers" role="group" aria-label="Heatmap layer" style={{ marginBottom: "12px" }} />
              <canvas id="heat" />
              <div className="keys" style={{ alignItems: "center" }}><span>Fewer events</span><span style={{ flex: "1", minWidth: "60px", height: "8px", borderRadius: "4px", background: "linear-gradient(90deg,var(--blue-soft),var(--blue),var(--bad))" }} /><span>More events</span></div>
            </div>
            <div className="panel" style={{ background: "var(--bg)" }}>
              <div className="panel-h"><h3>Exceptions &amp; alarms</h3></div>
              <div className="feed">
                <div><time>10:14</time><span><b>Destination not ready at Line 3</b><small>Order held at buffer B2, released when the line signals ready</small></span><span className="st auto">Auto-recovered</span></div>
                <div><time>10:09</time><span><b>Transfer timeout at Lift 1</b><small>PIO handshake incomplete; operator asked to confirm load position</small></span><span className="st op">Operator</span></div>
                <div><time>09:57</time><span><b>Aisle 4 blocked</b><small>3 robots re-routed through Aisle 5</small></span><span className="st auto">Auto-recovered</span></div>
                <div><time>09:41</time><span><b>Emergency stop, AR 500 #04</b><small>Location logged to heatmap; robot resumed after reset</small></span><span className="st alarm">Alarm</span></div>
              </div>
            </div>
            <div className="panel" style={{ background: "var(--bg)" }}>
              <div className="panel-h"><h3>Material traceability · load RL-2041</h3></div>
              <div className="trace">
                <div><time>10:02</time><span><b>Request from MES</b><small>Reel needed at Line 3, priority high</small></span></div>
                <div><time>10:02</time><span><b>Transport order created</b><small>Material found in buffer B2; destination ready</small></span></div>
                <div><time>10:03</time><span><b>Assigned to AR 500 #02</b><small>Closest capable robot, 82% battery</small></span></div>
                <div><time>10:06</time><span><b>Picked at B2 · Door 2 opened</b><small>Equipment Manager opened the door on approach</small></span></div>
                <div><time>10:09</time><span><b>Handover at conveyor C3</b><small>PIO Monitoring confirmed transfer</small></span></div>
                <div><time>10:09</time><span><b>Completion sent to MES</b><small>Record stored for reporting</small></span></div>
              </div>
            </div>
            <div className="panel" style={{ background: "var(--bg)" }}>
              <div className="panel-h"><h3>Performance · this week</h3></div>
              <div className="kpis">
                <div className="kpi"><span>Robot utilization</span><svg viewBox="0 0 120 40" id="utilDonut" /></div>
                <div className="kpi"><span>Order success rate</span><b id="succ">—</b><svg viewBox="0 0 120 40" id="succSpark" /></div>
                <div className="kpi" style={{ gridColumn: "1/-1" }}><span>Transport orders per hour</span><svg viewBox="0 0 300 70" id="volBars" style={{ height: "80px" }} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-alt id="results">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Outcomes</div>
            <h2>What ANSCER MOS is built to improve</h2>
            <p className="lede">Eight results ANSCER Material Orchestration System is designed to deliver across factories and warehouses.</p>
          </div>
          <div className="outs">
            <div className="out"><svg viewBox="0 0 40 40" fill="none" stroke="var(--blue)" strokeWidth="2"><path d="M4 30h32" /><path d="M6 24c6-10 10-10 14-4s8 6 14-6" /><circle cx="34" cy="14" r="2.5" fill="var(--blue)" /></svg><h3>Production continuity</h3><p>Materials arrive when the line needs them, so production doesn&apos;t wait.</p></div>
            <div className="out"><svg viewBox="0 0 40 40" fill="none" stroke="var(--blue)" strokeWidth="2"><rect x="4" y="16" width="16" height="12" rx="2" /><path d="M20 22h10l6 6v0H20" /><circle cx="10" cy="31" r="3" /><circle cx="28" cy="31" r="3" /><path d="M4 10h12M8 6h12" stroke="var(--sky)" /></svg><h3>Transport efficiency</h3><p>Optimized allocation and routing cut empty travel and waiting.</p></div>
            <div className="out"><svg viewBox="0 0 40 40" fill="none" stroke="var(--blue)" strokeWidth="2"><circle cx="20" cy="20" r="14" /><path d="M20 6a14 14 0 0 1 14 14H20z" fill="var(--blue-soft)" /></svg><h3>Resource utilization</h3><p>Robots, chargers and equipment are kept busy on the right work.</p></div>
            <div className="out"><svg viewBox="0 0 40 40" fill="none" stroke="var(--blue)" strokeWidth="2"><path d="M3 20s6-11 17-11 17 11 17 11-6 11-17 11S3 20 3 20z" /><circle cx="20" cy="20" r="5" /></svg><h3>Operational visibility</h3><p>Every order, robot, alarm and load is visible and traceable.</p></div>
            <div className="out"><svg viewBox="0 0 40 40" fill="none" stroke="var(--blue)" strokeWidth="2"><path d="M20 4l13 5v10c0 9-6 14-13 17C13 33 7 28 7 19V9z" /><path d="M14 20l4 4 8-9" /></svg><h3>Automation reliability</h3><p>Exception handling and verified handovers keep jobs on track.</p></div>
            <div className="out"><svg viewBox="0 0 40 40" fill="none" stroke="var(--blue)" strokeWidth="2"><circle cx="14" cy="11" r="5" /><path d="M5 32c0-6 4-10 9-10s9 4 9 10" /><path d="M26 18l10 10M36 18L26 28" stroke="var(--bad)" /></svg><h3>Less manual intervention</h3><p>Fewer people walking materials, and fewer calls to fix stuck jobs.</p></div>
            <div className="out"><svg viewBox="0 0 40 40" fill="none" stroke="var(--blue)" strokeWidth="2"><rect x="5" y="5" width="12" height="12" rx="2" /><rect x="23" y="5" width="12" height="12" rx="2" /><rect x="5" y="23" width="12" height="12" rx="2" /><rect x="23" y="23" width="12" height="12" rx="2" strokeDasharray="3 3" /></svg><h3>Simpler deployment</h3><p>Modular, configurable building blocks instead of custom software.</p></div>
            <div className="out"><svg viewBox="0 0 40 40" fill="none" stroke="var(--blue)" strokeWidth="2"><path d="M6 34V20M16 34V12M26 34V24M36 34V6" /></svg><h3>Scales with you</h3><p>Add robots, areas and applications without rebuilding the system.</p></div>
          </div>
        </div>
      </section>


      <section id="deploy">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Deployment, security and support</div>
            <h2>What your IT and engineering teams will ask</h2>
            <p className="lede">Enterprise buyers check these before they shortlist. Answer them on the page, not in a sales call.</p>
          </div>
          <div className="specs">
            <div className="spec"><span className="k">Interface</span><b>Web-based</b><p>Runs in any modern web browser. Nothing to install on operator PCs.</p></div>
            <div className="spec"><span className="k">Architecture</span><b>Modular</b><p>Ten modules on one fleet core. Start with what you need and add modules later.</p></div>
            <div className="spec"><span className="k">Robots</span><b>Mixed fleets</b><p>ANSCER AMRs, AGVs and pallet stackers, plus third-party robots through standard interfaces.</p></div>
            <div className="spec"><span className="k">Support</span><b>Global</b><p>On-site support, remote diagnostics and training worldwide, through ANSCER teams and partners.</p></div>
            <div className="spec"><span className="k">Deployment model</span><b>On-premise or cloud</b></div>
            <div className="spec"><span className="k">Scale</span><b>Up to 100 robots per installation</b></div>
            <div className="spec"><span className="k">Standards</span><b>VDA 5050 v2 · REST API, OPC UA, MQTT</b></div>
            <div className="spec"><span className="k">Security</span><b>Role-based access · audit log · single sign-on</b></div>
          </div>
        </div>
      </section>


      <section data-alt id="scale">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Modular and scalable</div>
            <h2>Built for different industries, areas and robots</h2>
            <p className="lede">The same platform deploys across industries, production areas, robot configurations and material handling applications.</p>
          </div>
          <div className="inds">
            <div className="ind"><svg viewBox="0 0 40 40" fill="none" stroke="var(--ink)" strokeWidth="2"><rect x="10" y="10" width="20" height="20" rx="2" /><path d="M15 10V4M25 10V4M15 36v-6M25 36v-6M10 15H4M10 25H4M36 15h-6M36 25h-6" /><rect x="16" y="16" width="8" height="8" fill="var(--blue)" stroke="none" /></svg><b>Electrical &amp; Electronics</b></div>
            <div className="ind"><svg viewBox="0 0 40 40" fill="none" stroke="var(--ink)" strokeWidth="2"><circle cx="20" cy="20" r="14" /><circle cx="20" cy="20" r="4" fill="var(--blue)" stroke="none" /><path d="M20 6v10M8 27l9-5M32 27l-9-5" /></svg><b>Automotive</b></div>
            <div className="ind"><svg viewBox="0 0 40 40" fill="none" stroke="var(--ink)" strokeWidth="2"><ellipse cx="20" cy="10" rx="10" ry="4" /><path d="M10 10v20c0 2 4 4 10 4s10-2 10-4V10" /><path d="M10 18c4 2 16 2 20 0M10 25c4 2 16 2 20 0" stroke="var(--blue)" /></svg><b>Textile</b></div>
            <div className="ind"><svg viewBox="0 0 40 40" fill="none" stroke="var(--ink)" strokeWidth="2"><path d="M4 16L20 6l16 10v18H4z" /><rect x="12" y="22" width="16" height="12" fill="var(--blue)" stroke="none" /></svg><b>Warehousing &amp; 3PL</b></div>
            <div className="ind"><svg viewBox="0 0 40 40" fill="none" stroke="var(--ink)" strokeWidth="2"><rect x="7" y="15" width="26" height="11" rx="5.5" transform="rotate(-35 20 20)" /><path d="M14 27l12-14" stroke="var(--blue)" strokeWidth="3" /></svg><b>Pharma&shy;ceuticals</b></div>
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="wrap faq-wrap">
          <div className="sec-head" style={{ margin: "0" }}>
            <div className="eyebrow">FAQ</div>
            <h2>Common questions</h2>
            <p className="lede">Can&apos;t find your answer? <Link href="/contact-us">Talk to our experts</Link>.</p>
          </div>
          <div className="faq">
            <details open><summary>How is ANSCER Material Orchestration System different from ANSCER FMS?</summary><p>The ANSCER Fleet Management System is the foundation of ANSCER Material Orchestration System (MOS). It handles robot allocation, routing, traffic, charging and interoperability. ANSCER MOS adds ten modules on top for transport orders, materials, workflows, equipment, zones, exceptions, host integration, transfer verification, dashboards and analytics.</p></details>
            <details><summary>Can ANSCER MOS control robots from other manufacturers?</summary><p>Yes. ANSCER MOS runs heterogeneous fleets of AMRs and AGVs, including third-party robots through supported standard interfaces such as VDA 5050.</p></details>
            <details><summary>Which business systems does ANSCER MOS connect to?</summary><p>Host Integration connects ANSCER MOS to MES, WMS, ERP and MCS through supported communication interfaces. Requests come in and status and completion go back automatically.</p></details>
            <details><summary>Which equipment can ANSCER MOS coordinate?</summary><p>Production machines, conveyors, lifts, shuttles, automatic doors and other automation equipment, through the Equipment Manager. PIO Monitoring verifies each load handover.</p></details>
            <details><summary>Do we need custom software for our processes?</summary><p>Usually not. The Workflow Engine and business application layer let customer-specific workflows, material handling rules and storage buffers be configured, which keeps custom development to a minimum.</p></details>
            <details><summary>Does anything need to be installed on operator PCs?</summary><p>No. The interface is web-based and works in any modern web browser.</p></details>
            <details><summary>Is ANSCER MOS cloud or on-premise?</summary><p>Both. ANSCER MOS can run on a server at your site, on your facility network, or be hosted in the cloud. Licensing and hosting are quoted per project, so <Link href="/contact-us">contact our team</Link> for a proposal.</p></details>
          </div>
        </div>
      </section>

      <section className="final" id="contact">
        <div className="wrap final-grid" style={{ gridTemplateColumns: "1fr", maxWidth: "820px", textAlign: "center" }}>
          <div style={{ display: "grid", gap: "18px", justifyItems: "center" }}>
            <div className="eyebrow">Next step</div>
            <h2>See ANSCER MOS run your material flow</h2>
            <p className="lede">Share your layout, your material moves and the equipment involved. We will show how ANSCER Material Orchestration System would orchestrate them, from request to confirmed delivery, in a live session.</p>
            <div className="cta-row" style={{ justifyContent: "center" }}><Link className="btn btn-primary" href="/contact-us">Book a live demo</Link><Link className="btn btn-outline-light" href="/contact-us">Talk to our experts</Link></div>
          </div>
        </div>
      </section>
      <div className="mcta" id="mcta"><Link className="btn btn-primary" href="/contact-us">Book a demo</Link><a className="btn btn-ghost" href="#top">See the demo</a></div>
    </>
  );
}
