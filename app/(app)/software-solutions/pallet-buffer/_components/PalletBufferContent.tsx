import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";

/* Markup of the Pallet Buffer Management page. The live buffer simulator in the hero is driven by
   ../_lib/pallet-buffer-runtime.js, which looks elements up by id, so keep the ids stable. */
export function PalletBufferContent() {
  return (
    <>
      <header className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow eb-line">Pallet movement use case</div>
            <h1>Pallet Buffer <em>Management</em></h1>
            <p className="lede">How a fixed vision system keeps a buffer&apos;s digital twin continuously true, so a fully autonomous AMR fleet is always dispatched to the right slot.</p>
            <div className="cta-row">
              <Link className="btn btn-hero" href="/contact-us">Book a live demo <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12L12 4M5.5 4H12v6.5" /></svg></Link>
              <a className="btn btn-hero-ghost" href="#how">See how it works <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 2v11M3.5 8.5L8 13l4.5-4.5" /></svg></a>
            </div>
            <p className="hero-note"><i aria-hidden="true" />Live simulation. Inject an exception and watch the fleet respond.</p>
          </div>
          <figure className="console" id="bConsole" aria-label="Interactive simulation: two fixed cameras watch a 16-slot pallet buffer while AMRs move pallets from inbound conveyors to free slots and from the oldest pallets to the docks">
            <div className="console-bar"><b>Live buffer · Zone D06</b><span className="sp run"><span className="tnum clock" id="bClock">06:00:00</span><i aria-hidden="true" /><span id="bState">Running</span></span></div>
            <div className="console-stats">
              <div><span>Occupancy</span><b id="bOcc" className="tnum">8/16</b></div>
              <div><span>Moves per hour</span><b id="bRate" className="tnum">–</b></div>
              <div><span>Open exceptions</span><b id="bEx" className="tnum">0</b></div>
              <div><span>Buffer band</span><b id="bWm">Normal</b></div>
            </div>
            <div className="floorwrap" id="bWrap"><canvas id="bfloor" aria-label="Buffer map. Hover or tap a robot or slot for details." /><div className="ftip" id="btip" hidden /><div className="fhint" id="bhint" hidden>Try it: inject an exception below</div></div>
            <div className="btiles" id="bTiles" aria-label="Slot status" />
            <ul className="alerts" id="bAlerts" aria-live="polite" hidden />
            <div className="feedbox"><div className="feed-h"><span>Live events</span><span className="hov">Hover or tap the map for details</span></div><ol className="feed" id="bFeed" aria-live="off" /></div>
            <div className="console-ctl">
              <div className="ctl-row"><button type="button" className="cbtn" id="bPause" aria-pressed="false">Pause</button><button type="button" className="cbtn" id="bAdd">+ Add robot <span className="tnum" id="bBots">4</span></button><button type="button" className="cbtn" id="bReset">Reset</button></div>
              <div className="ctl-row ex-row"><span className="ctl-lab">Inject an exception</span><button type="button" className="cbtn" data-ex="skew">Misplace a pallet</button><button type="button" className="cbtn" data-ex="object">Drop an object</button><button type="button" className="cbtn" data-ex="remove">Remove a pallet</button><button type="button" className="cbtn" data-ex="phantom">Phantom pallet</button><button type="button" className="cbtn" data-ex="cam">Camera fault</button></div>
              <p className="ctl-note"><span><i style={{ background: "#93A3B3" }} />Empty</span><span><i style={{ background: "#3DBE76" }} />Occupied</span><span><i style={{ background: "#E5B634" }} />Reserved</span><span><i style={{ background: "#3CC0F0" }} />In transition</span><span><i style={{ background: "#F08A45" }} />Misplaced</span><span><i style={{ background: "#EF6A5B" }} />Blocked</span><span><i style={{ background: "#A98BEA" }} />Unknown</span><span className="tnote">Plant time runs 8× faster than real time</span></p>
            </div>
          </figure>
        </div>
      </header>

      <section id="how" style={{ borderTop: "0" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><b>00</b>How it works in the field</div>
            <h2>A four-step loop that keeps the AMR fleet fed</h2>
            <p className="lede">Occupancy monitoring turns a live camera view of the buffer into a simple loop, giving instant visibility into activity across defined zones.</p>
          </div>
          <figure className="shot rv"><Image src="/anscer/images/software-solutions/pallet-buffer/buffer-overview.webp" width={1672} height={941} quality={95} sizes="(max-width: 1232px) 100vw, 1200px" alt="Warehouse pallet buffer watched by two overhead depth cameras, with an ANSCER zone monitoring panel showing 16 pallets detected" /></figure>
          <div className="steps">
            <figure className="step rv" style={{ margin: "0" }}>
              <figcaption className="step-copy"><div className="step-num">01 <span>VISION / DETECT</span></div><h3>Real-time pallet detection</h3><p>Fixed cameras automatically detect and classify each pallet in the buffer, tracking its position in real time.</p></figcaption>
              <Image src="/anscer/images/software-solutions/pallet-buffer/step-detect.webp" width={1157} height={605} quality={95} sizes="(max-width: 760px) 100vw, 720px" alt="Pallet zone monitoring dashboard: five pallets detected in zone ZN-03 and one empty slot" />
            </figure>
            <figure className="step rv" style={{ margin: "0" }}>
              <figcaption className="step-copy"><div className="step-num">02 <span>VISION → FLEET</span></div><h3>Instant location sharing</h3><p>The camera system identifies the pallet position and shares its exact location with the AMR fleet management system.</p></figcaption>
              <Image src="/anscer/images/software-solutions/pallet-buffer/step-location.webp" width={1774} height={887} quality={95} sizes="(max-width: 760px) 100vw, 720px" alt="Pallet detection live view for zone D06: camera view of the buffer with slot detection results, zone occupancy map and counts of occupied, empty and reserved slots" />
            </figure>
            <figure className="step rv" style={{ margin: "0" }}>
              <figcaption className="step-copy"><div className="step-num">03 <span>FLEET / EXECUTE</span></div><h3>Smart robot assignment</h3><p>Using the live occupancy data, the fleet manager assigns a robot to pick up the pallet and move it to its next location.</p></figcaption>
              <Image src="/anscer/images/software-solutions/pallet-buffer/step-robot.webp" width={1154} height={608} quality={95} sizes="(max-width: 760px) 100vw, 720px" alt="ANSCER PSR 1000R autonomous pallet handling robot on a factory floor" />
            </figure>
            <figure className="step rv" style={{ margin: "0" }}>
              <figcaption className="step-copy"><div className="step-num">04 <span>VISION / VERIFY</span></div><h3>Automatic slot update</h3><p>Once the pallet is collected, the system marks the source slot free and updates its occupancy status to keep the buffer accurate and ready.</p></figcaption>
              <Image src="/anscer/images/software-solutions/pallet-buffer/step-slot-update.webp" width={1223} height={658} quality={95} sizes="(max-width: 760px) 100vw, 720px" alt="Slot status dashboard with released slot D06-16 highlighted as updated" />
            </figure>
          </div>
        </div>
      </section>

      <section id="states" data-alt>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><b>01</b>Slot occupancy states</div>
            <h2>Six states for every pallet slot</h2>
            <p className="lede">Each buffer zone is divided into <span className="mono">slots</span>: one pallet footprint with a fixed ID and floor coordinates. The vision system classifies every slot each cycle using depth and AI, so a painted line or a shadow is never mistaken for a pallet.</p>
          </div>
          <div className="legend">
            <div className="chip rv" style={{ "--c": "var(--st-empty)" } as CSSProperties}><div className="nm"><i />EMPTY</div><p>No pallet detected. The slot is available for a drop.</p></div>
            <div className="chip rv" style={{ "--c": "var(--st-occupied)" } as CSSProperties}><div className="nm"><i />OCCUPIED</div><p>Pallet present and correctly positioned within tolerance.</p></div>
            <div className="chip rv" style={{ "--c": "var(--st-reserved)" } as CSSProperties}><div className="nm"><i />RESERVED</div><p>Logically committed to an inbound drop or an outbound pick.</p></div>
            <div className="chip rv" style={{ "--c": "var(--st-misplaced)" } as CSSProperties}><div className="nm"><i />MISPLACED</div><p>Pallet present but skewed or overhanging, outside tolerance.</p></div>
            <div className="chip rv" style={{ "--c": "var(--st-blocked)" } as CSSProperties}><div className="nm"><i />BLOCKED</div><p>A non-pallet object is in the slot: debris, a dropped load or a person.</p></div>
            <div className="chip rv" style={{ "--c": "var(--st-unknown)" } as CSSProperties}><div className="nm"><i />UNKNOWN</div><p>Low confidence from occlusion, lighting or a sensor fault. Fails safe.</p></div>
          </div>
        </div>
      </section>

      <section id="flow">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><b>02</b>End-to-end buffer flow</div>
            <h2>One pallet&apos;s journey across four systems</h2>
            <p className="lede">Read left to right. Each colour is the system that owns the step. A move only closes when the cameras confirm the pallet at its destination.</p>
          </div>
          <div className="diagram rv">
            <div className="lanes"><span style={{ "--c": "var(--vision)" } as CSSProperties}><i />Vision / occupancy</span><span style={{ "--c": "var(--wms)" } as CSSProperties}><i />WMS</span><span style={{ "--c": "var(--fleet)" } as CSSProperties}><i />Fleet manager / WCS</span><span style={{ "--c": "var(--amr)" } as CSSProperties}><i />AMR fleet</span></div>
            <svg className="desk" role="img" aria-label="Swimlane process flow across Vision, WMS, Fleet Manager and AMR lanes" viewBox="0 54 1320 476">
              <defs>
                <marker id="arw" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--faint)" /></marker>
                <marker id="arwA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--blue)" /></marker>
                <marker id="arwV" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--vision)" /></marker>
              </defs>
              <g fill="var(--surface-2)" stroke="var(--line)">
                <rect x="150" y="60" width="1150" height="96" rx="10" />
                <rect x="150" y="166" width="1150" height="96" rx="10" />
                <rect x="150" y="272" width="1150" height="96" rx="10" />
                <rect x="150" y="378" width="1150" height="96" rx="10" />
              </g>
              <g className="svg-lane" fontSize="12">
                <rect x="20" y="60" width="6" height="96" rx="3" fill="var(--vision)" /><text x="38" y="102" fill="var(--vision)">VISION /</text><text x="38" y="119" fill="var(--vision)">OCCUPANCY</text>
                <rect x="20" y="166" width="6" height="96" rx="3" fill="var(--wms)" /><text x="38" y="218" fill="var(--wms)">WMS</text>
                <rect x="20" y="272" width="6" height="96" rx="3" fill="var(--fleet)" /><text x="38" y="314" fill="var(--fleet)">FLEET MGR</text><text x="38" y="331" fill="var(--fleet)">/ WCS</text>
                <rect x="20" y="378" width="6" height="96" rx="3" fill="var(--amr)" /><text x="38" y="430" fill="var(--amr)">AMR FLEET</text>
              </g>
              <g fill="none" stroke="var(--faint)" strokeWidth="1.6">
                <path d="M250,138 L250,214 L400,214" markerEnd="url(#arw)" />
                <path d="M562,214 L578,214" markerEnd="url(#arw)" />
                <path d="M745,242 L745,290" markerEnd="url(#arw)" />
                <path d="M825,320 L910,320 L910,396" markerEnd="url(#arw)" />
                <path d="M992,426 L1093,426" markerEnd="url(#arw)" />
                <path d="M1240,396 L1240,140" markerEnd="url(#arwA)" stroke="var(--blue)" />
              </g>
              <path d="M955,398 L955,140" fill="none" stroke="var(--vision)" strokeWidth="1.4" strokeDasharray="4 4" markerEnd="url(#arwV)" />
              <text className="svg-edge" x="966" y="126" fontSize="11" fill="var(--vision)">source slot reads EMPTY</text>
              <path d="M1290,138 L1290,478 Q1290,490 1278,490 L494,490 Q482,490 482,478 L482,244" fill="none" stroke="var(--blue)" strokeWidth="1.5" strokeDasharray="6 5" opacity=".75" markerEnd="url(#arwA)" />
              <text className="svg-edge" x="780" y="516" fontSize="11.5" textAnchor="middle" fill="var(--blue-ink)">continuous reconciliation · expected vs. observed occupancy</text>
              <g className="svg-step" fontSize="13">
                <g><rect x="170" y="82" width="160" height="56" rx="9" fill="var(--surface)" stroke="var(--vision)" strokeWidth="1.6" /><text x="256" y="105" textAnchor="middle" fill="var(--ink)">Detect OCCUPIED</text><text className="svg-sub" x="256" y="123" textAnchor="middle" fontSize="10.5" fill="var(--muted)">pallet arrives in slot</text><circle cx="170" cy="82" r="10" fill="var(--vision)" /><text className="svg-sub" x="170" y="86" textAnchor="middle" fontSize="11" fill="#fff">1</text></g>
                <g><rect x="402" y="186" width="160" height="56" rx="9" fill="var(--surface)" stroke="var(--wms)" strokeWidth="1.6" /><text x="482" y="209" textAnchor="middle" fill="var(--ink)">Reconcile identity</text><text className="svg-sub" x="482" y="227" textAnchor="middle" fontSize="10.5" fill="var(--muted)">match pallet ↔ record</text><circle cx="402" cy="186" r="10" fill="var(--wms)" /><text className="svg-sub" x="402" y="190" textAnchor="middle" fontSize="11" fill="var(--surface)">2</text></g>
                <g><rect x="580" y="186" width="160" height="56" rx="9" fill="var(--surface)" stroke="var(--wms)" strokeWidth="1.6" /><text x="660" y="209" textAnchor="middle" fill="var(--ink)">Trigger move intent</text><text className="svg-sub" x="660" y="227" textAnchor="middle" fontSize="10.5" fill="var(--muted)">demand pulls pallet</text><circle cx="580" cy="186" r="10" fill="var(--wms)" /><text className="svg-sub" x="580" y="190" textAnchor="middle" fontSize="11" fill="var(--surface)">3</text></g>
                <g><rect x="665" y="292" width="160" height="56" rx="9" fill="var(--surface)" stroke="var(--fleet)" strokeWidth="1.6" /><text x="745" y="315" textAnchor="middle" fill="var(--ink)">Reserve + assign</text><text className="svg-sub" x="745" y="333" textAnchor="middle" fontSize="10.5" fill="var(--muted)">FIFO · lock src + dest</text><circle cx="665" cy="292" r="10" fill="var(--fleet)" /><text className="svg-sub" x="665" y="296" textAnchor="middle" fontSize="11" fill="#fff">4</text></g>
                <g><rect x="830" y="398" width="160" height="56" rx="9" fill="var(--surface)" stroke="var(--amr)" strokeWidth="1.6" /><text x="910" y="421" textAnchor="middle" fill="var(--ink)">Pick + transport</text><text className="svg-sub" x="910" y="439" textAnchor="middle" fontSize="10.5" fill="var(--muted)">source slot → EMPTY</text><circle cx="830" cy="398" r="10" fill="var(--amr)" /><text className="svg-sub" x="830" y="402" textAnchor="middle" fontSize="11" fill="#fff">5</text></g>
                <g><rect x="1095" y="398" width="160" height="56" rx="9" fill="var(--surface)" stroke="var(--amr)" strokeWidth="1.6" /><text x="1175" y="421" textAnchor="middle" fill="var(--ink)">Drop at destination</text><text className="svg-sub" x="1175" y="439" textAnchor="middle" fontSize="10.5" fill="var(--muted)">buffer / staging / dock</text><circle cx="1095" cy="398" r="10" fill="var(--amr)" /><text className="svg-sub" x="1095" y="402" textAnchor="middle" fontSize="11" fill="#fff">6</text></g>
                <g><rect x="1155" y="82" width="160" height="56" rx="9" fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth="2" /><text x="1235" y="105" textAnchor="middle" fill="var(--ink)">Verify OCCUPIED</text><text className="svg-sub" x="1235" y="123" textAnchor="middle" fontSize="10.5" fill="var(--blue-ink)">acceptance = move done</text><circle cx="1155" cy="82" r="10" fill="var(--blue)" /><text className="svg-sub" x="1155" y="86" textAnchor="middle" fontSize="11" fill="#fff">7</text></g>
              </g>
            </svg>
            <div className="mob">
              <ol className="mflow">
                <li style={{ "--c": "var(--vision)" } as CSSProperties}><span className="n">1</span><span className="own">Vision</span><b>Detect OCCUPIED</b><span className="s">pallet arrives in slot</span></li>
                <li style={{ "--c": "var(--wms)" } as CSSProperties}><span className="n">2</span><span className="own">WMS</span><b>Reconcile identity</b><span className="s">match pallet ↔ record</span></li>
                <li style={{ "--c": "var(--wms)" } as CSSProperties}><span className="n">3</span><span className="own">WMS</span><b>Trigger move intent</b><span className="s">demand pulls pallet</span></li>
                <li style={{ "--c": "var(--fleet)" } as CSSProperties}><span className="n">4</span><span className="own">Fleet manager / WCS</span><b>Reserve + assign</b><span className="s">FIFO · lock source + destination</span></li>
                <li style={{ "--c": "var(--amr)" } as CSSProperties}><span className="n">5</span><span className="own">AMR fleet</span><b>Pick + transport</b><span className="s">source slot → EMPTY (seen by vision)</span></li>
                <li style={{ "--c": "var(--amr)" } as CSSProperties}><span className="n">6</span><span className="own">AMR fleet</span><b>Drop at destination</b><span className="s">buffer / staging / dock</span></li>
                <li style={{ "--c": "var(--blue)" } as CSSProperties}><span className="n">7</span><span className="own">Vision</span><b>Verify OCCUPIED</b><span className="s">acceptance = move done</span></li>
              </ol>
              <p className="mflow-loop">↻ Continuous reconciliation: expected vs. observed occupancy, fed back to the WMS every cycle.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="state-change" data-alt>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><b>03</b>How a slot changes state</div>
            <h2>Committed only when the cameras are sure</h2>
            <p className="lede">A state change is committed only after it holds across several frames above a confidence threshold, which suppresses flicker from a passing AMR.</p>
          </div>
          <figure className="shot rv">
            <Image src="/anscer/images/software-solutions/pallet-buffer/slot-state-timeline.webp" width={1643} height={701} quality={95} sizes="(max-width: 1232px) 100vw, 1200px" alt="Camera view and slot state timeline for slot D08-33: empty, then in transition as an AMR enters, then occupied after stable detection" />
          </figure>
          <div className="diagram rv">
            <svg className="desk" role="img" aria-label="Slot occupancy state machine" viewBox="80 30 1020 390">
              <defs><marker id="s-arw" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" /></marker></defs>
              <g fill="none" stroke="var(--muted)" strokeWidth="1.7">
                <path d="M258,96 C360,60 470,60 560,92" markerEnd="url(#s-arw)" />
                <path d="M632,96 C730,62 840,62 918,92" markerEnd="url(#s-arw)" />
                <path d="M918,150 C840,186 730,186 632,152" markerEnd="url(#s-arw)" />
                <path d="M560,152 C470,186 360,186 258,150" markerEnd="url(#s-arw)" />
              </g>
              <g className="svg-edge" fill="var(--muted)" fontSize="11.5" textAnchor="middle">
                <text x="410" y="56">reserve for drop</text><text x="775" y="58">drop verified</text><text x="775" y="200">reserve for pick</text><text x="410" y="200">pick / lift</text>
              </g>
              <g fill="none" strokeDasharray="5 4" strokeWidth="1.6">
                <path d="M596,152 L596,298" stroke="var(--st-misplaced)" markerEnd="url(#s-arw)" />
                <path d="M578,152 C520,250 400,250 330,298" stroke="var(--st-blocked)" markerEnd="url(#s-arw)" />
                <path d="M614,152 C672,250 792,250 880,298" stroke="var(--st-unknown)" markerEnd="url(#s-arw)" />
              </g>
              <g className="svg-edge" fontSize="11" textAnchor="middle">
                <text x="606" y="262" textAnchor="start" fill="var(--st-misplaced)">out of tolerance</text>
                <text x="455" y="282" fill="var(--st-blocked)">non-pallet object</text>
                <text x="760" y="282" fill="var(--st-unknown)">low confidence</text>
              </g>
              <g className="svg-node" fontSize="14" textAnchor="middle">
                <rect x="150" y="98" width="118" height="54" rx="27" fill="var(--surface)" stroke="var(--st-empty)" strokeWidth="2" /><text x="209" y="130" fill="var(--st-empty)">EMPTY</text>
                <rect x="536" y="98" width="120" height="54" rx="12" fill="var(--surface)" stroke="var(--st-reserved)" strokeWidth="2" /><text x="596" y="130" fill="var(--st-reserved)">RESERVED</text>
                <rect x="912" y="98" width="126" height="54" rx="12" fill="var(--surface)" stroke="var(--st-occupied)" strokeWidth="2.4" /><text x="975" y="130" fill="var(--st-occupied)">OCCUPIED</text>
                <rect x="536" y="302" width="128" height="52" rx="12" fill="var(--surface)" stroke="var(--st-misplaced)" strokeWidth="2" /><text x="600" y="333" fill="var(--st-misplaced)">MISPLACED</text>
                <rect x="262" y="302" width="120" height="52" rx="12" fill="var(--surface)" stroke="var(--st-blocked)" strokeWidth="2" /><text x="322" y="333" fill="var(--st-blocked)">BLOCKED</text>
                <rect x="822" y="302" width="122" height="52" rx="12" fill="var(--surface)" stroke="var(--st-unknown)" strokeWidth="2" /><text x="883" y="333" fill="var(--st-unknown)">UNKNOWN</text>
              </g>
              <text className="svg-edge" x="596" y="398" fontSize="11.5" textAnchor="middle" fill="var(--faint)">anomaly states remove the slot from allocation and raise an alert until resolved</text>
            </svg>
            <div className="mob mstate">
              <h4>Normal cycle</h4>
              <div className="tr"><div className="pair"><span className="st" style={{ "--c": "var(--st-empty)" } as CSSProperties}>EMPTY</span>→<span className="st" style={{ "--c": "var(--st-reserved)" } as CSSProperties}>RESERVED</span></div><span className="why">reserve for drop</span></div>
              <div className="tr"><div className="pair"><span className="st" style={{ "--c": "var(--st-reserved)" } as CSSProperties}>RESERVED</span>→<span className="st" style={{ "--c": "var(--st-occupied)" } as CSSProperties}>OCCUPIED</span></div><span className="why">drop verified</span></div>
              <div className="tr"><div className="pair"><span className="st" style={{ "--c": "var(--st-occupied)" } as CSSProperties}>OCCUPIED</span>→<span className="st" style={{ "--c": "var(--st-reserved)" } as CSSProperties}>RESERVED</span></div><span className="why">reserve for pick</span></div>
              <div className="tr"><div className="pair"><span className="st" style={{ "--c": "var(--st-reserved)" } as CSSProperties}>RESERVED</span>→<span className="st" style={{ "--c": "var(--st-empty)" } as CSSProperties}>EMPTY</span></div><span className="why">pick / lift</span></div>
              <h4>Anomalies</h4>
              <div className="tr"><div className="pair"><span className="st" style={{ "--c": "var(--st-reserved)" } as CSSProperties}>RESERVED</span>→<span className="st" style={{ "--c": "var(--st-misplaced)" } as CSSProperties}>MISPLACED</span></div><span className="why">out of tolerance</span></div>
              <div className="tr"><div className="pair"><span className="st" style={{ "--c": "var(--st-reserved)" } as CSSProperties}>RESERVED</span>→<span className="st" style={{ "--c": "var(--st-blocked)" } as CSSProperties}>BLOCKED</span></div><span className="why">non-pallet object</span></div>
              <div className="tr"><div className="pair"><span className="st" style={{ "--c": "var(--st-reserved)" } as CSSProperties}>RESERVED</span>→<span className="st" style={{ "--c": "var(--st-unknown)" } as CSSProperties}>UNKNOWN</span></div><span className="why">low confidence</span></div>
              <p className="cap" style={{ marginTop: "4px" }}>Anomaly states remove the slot from allocation and raise an alert until resolved.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="allocation">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><b>04</b>Allocation strategy</div>
            <h2>Rules that keep the buffer in its healthy band</h2>
            <p className="lede">The rules the fleet manager applies when choosing which pallet to pick and which slot to fill.</p>
          </div>
          <div className="grid2">
            <div className="card rv"><span className="k">FIFO</span><h3>Pick order</h3><p>Oldest pallet first by default, for stock rotation. Configurable to LIFO or priority-driven for staging waves.</p></div>
            <div className="card rv"><span className="k">NEAREST</span><h3>Drop selection</h3><p>The nearest valid EMPTY slot to the drop approach, respecting zone segregation by product family, temperature or outbound lane.</p></div>
            <div className="card rv"><span className="k">HI / LO</span><h3>Capacity watermarks</h3><p>A high watermark throttles upstream before overflow. A low watermark triggers replenishment before the buffer starves.</p></div>
            <div className="card rv"><span className="k">LOCK</span><h3>Reservation discipline</h3><p>Every committed slot is RESERVED end to end, so a slot can never be double-booked between two AMRs.</p></div>
          </div>
        </div>
      </section>

      <section id="exceptions" data-alt>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><b>05</b>Exception and alert handling</div>
            <h2>When vision and records disagree</h2>
            <p className="lede">A mismatch between expected and observed occupancy is never silently ignored. Each one raises an exception with a defined response, so the digital and physical buffer cannot drift apart.</p>
          </div>
          <div className="exc">
            <div className="exc-row rv" style={{ "--sev": "var(--st-occupied)" } as CSSProperties}><div className="sev"><b>Phantom pallet</b><span>Identity</span></div><div className="body"><div className="trig">OCCUPIED slot with no matching WMS move</div><p>Hold as OCCUPIED-unidentified and alert operations to resolve the identity. No pick is dispatched against it until cleared.</p></div></div>
            <div className="exc-row rv" style={{ "--sev": "var(--st-blocked)" } as CSSProperties}><div className="sev"><b>Missing pallet</b><span>Critical</span></div><div className="body"><div className="trig">Slot expected OCCUPIED reads EMPTY</div><p>Suspend dependent tasks, raise an alert, and trigger a re-scan and inventory reconciliation.</p></div></div>
            <div className="exc-row rv" style={{ "--sev": "var(--st-misplaced)" } as CSSProperties}><div className="sev"><b>Misplaced</b><span>Blocking</span></div><div className="body"><div className="trig">Present but outside position or orientation tolerance</div><p>Block the AMR pick (unsafe grip), raise a correction task and alert operations.</p></div></div>
            <div className="exc-row rv" style={{ "--sev": "var(--st-blocked)" } as CSSProperties}><div className="sev"><b>Obstructed</b><span>Safety</span></div><div className="body"><div className="trig">Non-pallet object in slot</div><p>Mark the slot BLOCKED. If the object is human-shaped, escalate to a safety stop for that area.</p></div></div>
            <div className="exc-row rv" style={{ "--sev": "var(--st-reserved)" } as CSSProperties}><div className="sev"><b>Buffer full / starved</b><span>Throughput</span></div><div className="body"><div className="trig">Occupancy hits the high or low watermark</div><p>Throttle or pause upstream when full. Signal replenishment when starved. Alert the affected downstream process.</p></div></div>
            <div className="exc-row rv" style={{ "--sev": "var(--st-unknown)" } as CSSProperties}><div className="sev"><b>Sensor fault</b><span>Degraded</span></div><div className="body"><div className="trig">Slot UNKNOWN or camera offline</div><p>Treat affected slots as not allocatable, alert maintenance and fall back to the snapshot heartbeat.</p></div></div>
          </div>
        </div>
      </section>

      <section id="metrics">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><b>06</b>What we measure</div>
            <h2>Is the buffer accurate and flowing?</h2>
          </div>
          <div className="kpis">
            <div className="kpi rv"><svg viewBox="0 0 34 34" fill="none" stroke="var(--blue)" strokeWidth="2" aria-hidden="true"><circle cx="17" cy="17" r="13" /><circle cx="17" cy="17" r="7" /><circle cx="17" cy="17" r="1.5" fill="var(--blue)" /></svg><h3>Occupancy accuracy</h3><p>Percentage of slots where the vision state matches ground truth. The core health metric.</p></div>
            <div className="kpi rv"><svg viewBox="0 0 34 34" fill="none" stroke="var(--blue)" strokeWidth="2" aria-hidden="true"><rect x="5" y="5" width="24" height="24" rx="3" /><path d="M5 12h24M5 24h24" strokeDasharray="3 3" /><rect x="11" y="15" width="12" height="14" fill="var(--blue-mid)" stroke="none" /></svg><h3>Buffer utilisation</h3><p>Occupied slots against capacity, and time spent above the high or below the low watermark.</p></div>
            <div className="kpi rv"><svg viewBox="0 0 34 34" fill="none" stroke="var(--blue)" strokeWidth="2" aria-hidden="true"><circle cx="17" cy="18" r="12" /><path d="M17 11v7l5 3M13 3h8" /></svg><h3>Dwell time</h3><p>How long pallets wait in the buffer, which shows FIFO adherence.</p></div>
            <div className="kpi rv"><svg viewBox="0 0 34 34" fill="none" stroke="var(--blue)" strokeWidth="2" aria-hidden="true"><path d="M17 4L31 29H3z" /><path d="M17 13v8M17 24.5v.5" /></svg><h3>Exception rate</h3><p>Phantom, missing, misplaced and blocked events per 1,000 moves.</p></div>
            <div className="kpi rv"><svg viewBox="0 0 34 34" fill="none" stroke="var(--blue)" strokeWidth="2" aria-hidden="true"><path d="M4 22h8l3-10 4 16 3-6h8" /></svg><h3>Reconciliation lag</h3><p>Time from a physical change to the digital update.</p></div>
            <div className="kpi rv"><svg viewBox="0 0 34 34" fill="none" stroke="var(--blue)" strokeWidth="2" aria-hidden="true"><circle cx="17" cy="17" r="13" /><path d="M11 17.5l4 4 8-9" /></svg><h3>Task success</h3><p>Picks and drops completed without an occupancy conflict.</p></div>
          </div>
        </div>
      </section>

      <section className="final" id="contact">
        <div className="wrap">
          <div className="inner">
            <div className="eyebrow">Next step</div>
            <h2>Keep your pallet buffer accurate and flowing</h2>
            <p className="lede">Tell us about your buffer zones, pallet flows and the systems involved. Our team will show how vision-verified buffer management and an autonomous AMR fleet would work in your facility.</p>
            <div className="cta-row"><Link className="btn btn-primary" href="/contact-us">Book a live demo</Link><Link className="btn btn-outline-light" href="/products">Explore ANSCER products</Link></div>
          </div>
        </div>
      </section>
      <div className="mcta" id="mcta"><Link className="btn btn-primary" href="/contact-us">Book a demo</Link><a className="btn btn-ghost" href="#how">How it works</a></div>
    </>
  );
}
