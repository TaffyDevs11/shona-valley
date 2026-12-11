/* =========================================================
   Shona Valley — DEMO seed data for the portal preview.
   Every person, supplier, amount and reference below is
   fictional sample data, labelled "(demo)" in the UI.
   ========================================================= */
window.SV_SEED = function () {
  return {
    version: 3,
    today: "2026-12-08",
    as: "u1",
    project: {
      id: "P-1042",
      name: "4-bedroom family home",
      location: "Ruwa, Harare East (plot ref withheld)",
      client: "Moyo family",
      owner: "K. Ncube — Operations",
      start: "2026-09-01",
      end: "2027-05-28",
      currency: "USD",
      budget: 48500,
      cadence: "Weekly (Fridays)"
    },
    family: [
      { id: "u1", name: "Tendai Moyo", ini: "TM", role: "approver", primary: true, loc: "London, UK", tz: "Europe/London", status: "active", color: "" },
      { id: "u2", name: "Rumbidzai Moyo", ini: "RM", role: "approver", loc: "Johannesburg, SA", tz: "Africa/Johannesburg", status: "active", color: "gold" },
      { id: "u3", name: "Farai Moyo", ini: "FM", role: "approver", loc: "Harare, ZW", tz: "Africa/Harare", status: "active", color: "leaf" },
      { id: "u4", name: "Nyasha Moyo", ini: "NM", role: "viewer", loc: "Sydney, AU", tz: "Australia/Sydney", status: "active", color: "gold" }
    ],
    threshold: 2,
    milestones: [
      { id: "M1", seq: 1, title: "Site clearing & setting out", due: "2026-09-12", status: "verified", criteria: "Site cleared, boundary pegs confirmed against survey diagram, building lines set out and checked by inspector.", history: ["12 Sep · Inspector verified setting out (K. Ncube)", "11 Sep · Supplier submitted completion photos"] },
      { id: "M2", seq: 2, title: "Foundations & footings", due: "2026-10-03", status: "verified", criteria: "Trench depth and width per drawings, reinforcement placed, concrete poured and cured; inspector photos before and after pour.", history: ["03 Oct · Inspector verified footings (K. Ncube)", "29 Sep · More evidence requested: reinforcement before pour", "30 Sep · Supplier added reinforcement photos"] },
      { id: "M3", seq: 3, title: "Slab & damp-proof course", due: "2026-10-24", status: "verified", criteria: "DPC membrane laid, slab level within tolerance, compaction certificate attached.", history: ["24 Oct · Inspector verified slab (K. Ncube)"] },
      { id: "M4", seq: 4, title: "Brickwork to wall-plate", due: "2026-11-21", status: "verified", criteria: "Walls plumb and level, openings per plan, lintels installed, brick count reconciled against delivery notes.", history: ["21 Nov · Inspector verified brickwork (K. Ncube)", "18 Nov · Brick deliveries reconciled: 3 notes vs. order"] },
      { id: "M5", seq: 5, title: "Roof trusses installed", due: "2026-12-05", status: "review", criteria: "Trusses at specified centres, bracing and tie-downs fixed, timber treatment certificate supplied.", history: ["06 Dec · Supplier submitted progress photos (Highveld Roofing, demo)", "08 Dec · Inspection scheduled for 09 Dec"] },
      { id: "M6", seq: 6, title: "Roof covering & gutters", due: "2026-12-19", status: "progress", criteria: "Sheeting fixed per manufacturer spec, flashing sealed, gutters fall to downpipes; water test recorded on video.", history: [] },
      { id: "M7", seq: 7, title: "Electrical & plumbing first fix", due: "2027-01-23", status: "notstarted", criteria: "Conduits and pipework per drawings, pressure test recorded, inspected before plastering.", history: [] },
      { id: "M8", seq: 8, title: "Plastering & screeds", due: "2027-02-27", status: "notstarted", criteria: "Surfaces true and even, no hollow spots, cured before finishes.", history: [] },
      { id: "M9", seq: 9, title: "Finishes, fittings & paint", due: "2027-04-30", status: "notstarted", criteria: "Doors, windows, sanitaryware and paint per finishes schedule; snag list closed.", history: [] },
      { id: "M10", seq: 10, title: "Final inspection & handover", due: "2027-05-28", status: "notstarted", criteria: "Final inspection, scope comparison, reconciliation, documents and client acceptance record.", history: [] }
    ],
    evidence: [
      { id: "EV-101", ms: "M4", title: "North wall at wall-plate", type: "photo", by: "Inspector K. Ncube (demo)", role: "inspector", captured: "2026-11-20 10:14", uploaded: "2026-11-20 10:31", status: "verified", seed: 4 },
      { id: "EV-102", ms: "M4", title: "Lintel over kitchen window", type: "photo", by: "Inspector K. Ncube (demo)", role: "inspector", captured: "2026-11-20 10:22", uploaded: "2026-11-20 10:31", status: "verified", seed: 7 },
      { id: "EV-103", ms: "M4", title: "Brick delivery note #3", type: "doc", by: "Msasa Brickworks (demo)", role: "supplier", captured: "2026-11-14 15:02", uploaded: "2026-11-14 16:40", status: "verified", seed: 2 },
      { id: "EV-104", ms: "M5", title: "Trusses — east elevation", type: "photo", by: "Highveld Roofing (demo)", role: "supplier", captured: "2026-12-06 08:51", uploaded: "2026-12-06 12:05", status: "pending", seed: 11 },
      { id: "EV-105", ms: "M5", title: "Truss bracing walkthrough", type: "video", by: "Highveld Roofing (demo)", role: "supplier", captured: "2026-12-06 09:10", uploaded: "2026-12-06 12:09", status: "pending", seed: 13 },
      { id: "EV-106", ms: "M5", title: "Timber treatment certificate", type: "doc", by: "Highveld Roofing (demo)", role: "supplier", captured: "2026-12-05 16:00", uploaded: "2026-12-06 12:12", status: "more", seed: 5, note: "Certificate does not show batch number. Please upload the full page." },
      { id: "EV-107", ms: "M3", title: "Slab level check", type: "photo", by: "Inspector K. Ncube (demo)", role: "inspector", captured: "2026-10-23 11:40", uploaded: "2026-10-23 12:02", status: "verified", seed: 3 },
      { id: "EV-108", ms: "M2", title: "Footing reinforcement before pour", type: "photo", by: "Msasa Brickworks (demo)", role: "supplier", captured: "2026-09-30 07:45", uploaded: "2026-09-30 09:13", status: "verified", seed: 9 }
    ],
    approvals: [
      { id: "A-21", title: "Select window frames — Quote B", kind: "Supplier selection", amount: 3240, currency: "USD", payee: "Kopje Aluminium (demo)", purpose: "Aluminium window frames, 11 units, incl. glazing. Quote B is US$410 cheaper than Quote A with a 2-week longer lead time.", ms: "M9", created: "2026-12-04", responses: { u1: { d: "approve", c: "Lead time is fine for our schedule.", at: "2026-12-05 19:12" } }, status: "pending" },
      { id: "A-22", title: "Payment request — roofing sheets balance", kind: "Payment request", amount: 2150, currency: "USD", payee: "Highveld Roofing (demo)", purpose: "Balance on IBR roofing sheets (delivered 02 Dec, delivery note verified). You pay the supplier directly; this approval does not move money.", ms: "M6", created: "2026-12-07", responses: {}, status: "pending" },
      { id: "A-17", title: "Payment request — brick order 3", kind: "Payment request", amount: 1860, currency: "USD", payee: "Msasa Brickworks (demo)", purpose: "Third brick order for walls to wall-plate.", ms: "M4", created: "2026-11-10", responses: { u1: { d: "approve", c: "", at: "2026-11-10 21:04" }, u3: { d: "approve", c: "Checked delivery on site.", at: "2026-11-11 08:15" } }, status: "approved" }
    ],
    payments: [
      { id: "PR-011", approval: "A-22", payee: "Highveld Roofing (demo)", amount: 2150, currency: "USD", purpose: "Roofing sheets balance", date: "2026-12-07", ref: "", status: "requested" },
      { id: "PR-009", approval: "A-17", payee: "Msasa Brickworks (demo)", amount: 1860, currency: "USD", purpose: "Brick order 3", date: "2026-11-12", ref: "DEMO-TRX-55821", status: "checked" },
      { id: "PR-008", approval: "A-15", payee: "Highveld Roofing (demo)", amount: 52000, currency: "ZAR", rate: 0.0548, rateSrc: "Bank statement rate", rateDate: "2026-11-28", purpose: "Roof trusses & timber (deposit, ZAR invoice)", date: "2026-11-28", ref: "DEMO-SWIFT-90314", status: "reported" },
      { id: "PR-006", approval: "A-12", payee: "Harare Ready-Mix (demo)", amount: 6420, currency: "USD", purpose: "Slab concrete", date: "2026-10-20", ref: "DEMO-TRX-41207", status: "checked" }
    ],
    committed: 31890,
    issues: [
      { id: "I-04", title: "Hairline crack near east window lintel", cat: "Defect", sev: "Medium", owner: "K. Ncube (Inspector)", due: "2026-12-12", status: "investigating", opened: "2026-12-02", by: "Farai Moyo", log: ["02 Dec · Logged by Farai Moyo with 2 photos", "03 Dec · Assigned to K. Ncube", "05 Dec · Inspector: likely shrinkage; monitoring with gauge, re-check 12 Dec"] },
      { id: "I-03", title: "Sand delivery short by ~2 m³", cat: "Delivery", sev: "Low", owner: "Operations", due: "2026-11-08", status: "closed", opened: "2026-11-01", by: "Inspector", log: ["01 Nov · Logged by inspector: delivery note 12 m³, measured ~10 m³", "04 Nov · Supplier delivered top-up; photos verified", "05 Nov · Client confirmed — closed"] }
    ],
    reports: [
      { id: "R-14", period: "29 Nov – 05 Dec 2026", published: "2026-12-05", summary: "Roof trusses erected on all four sections. Bracing in progress. Roofing sheets delivered and checked against order.", done: ["Trusses erected (supplier-reported, inspection 09 Dec)", "Roofing sheets delivered — 64 sheets, matches order"], next: ["Inspect trusses & bracing", "Start roof covering if trusses verified"], blockers: ["Timber treatment certificate incomplete — re-upload requested"], inspector: "Truss spacing looked consistent on a walk-past; formal inspection booked." },
      { id: "R-13", period: "22 – 28 Nov 2026", published: "2026-11-28", summary: "Brickwork verified at wall-plate. Truss deposit paid by client (ZAR). Truss delivery scheduled.", done: ["Milestone 4 verified", "Delivery notes reconciled"], next: ["Truss delivery and erection"], blockers: [], inspector: "Walls plumb within tolerance; lintels correctly bedded." },
      { id: "R-12", period: "15 – 21 Nov 2026", published: "2026-11-21", summary: "Brickwork completed to wall-plate on all elevations.", done: ["Brickwork complete", "Brick order 3 delivered"], next: ["Final brickwork inspection"], blockers: [], inspector: "Minor mortar joint clean-up requested on north wall." }
    ],
    documents: [
      { name: "Signed service agreement v1.2", type: "Agreement", date: "2026-08-22" },
      { name: "Approved scope & exclusions", type: "Scope", date: "2026-08-22" },
      { name: "Architectural drawings (set A)", type: "Drawings", date: "2026-08-15" },
      { name: "Bill of quantities rev. 2", type: "BOQ", date: "2026-08-29" },
      { name: "Inspection report — Milestone 4", type: "Inspection", date: "2026-11-21" },
      { name: "Receipt — brick order 3", type: "Receipt", date: "2026-11-12" }
    ],
    enquiries: [
      { id: "E-034", name: "Chipo M. (demo)", country: "United Kingdom", service: "project", loc: "Chitungwiza", received: "2026-12-07", status: "new", brief: "Plot with approved plans, want to start foundations in February." },
      { id: "E-033", name: "Tawanda K. (demo)", country: "United States", service: "property", loc: "Borrowdale, Harare", received: "2026-12-05", status: "new", brief: "Rental property needs regular inspections and repairs coordinated." },
      { id: "E-031", name: "Ruvimbo S. (demo)", country: "South Africa", service: "procurement", loc: "Mutare", received: "2026-12-01", status: "assessment", brief: "Need quotes compared for roofing on an existing build." },
      { id: "E-029", name: "Simba N. (demo)", country: "Zimbabwe", service: "concierge", loc: "Bulawayo", received: "2026-11-27", status: "declined", brief: "Errands in Bulawayo.", reason: "Outside current service area." }
    ],
    suppliers: [
      { id: "S-01", name: "Msasa Brickworks (demo)", cat: "Masonry & building", area: "Harare", status: "verified", review: "2027-06-30", score: "4.6" },
      { id: "S-02", name: "Highveld Roofing (demo)", cat: "Roofing & carpentry", area: "Harare, Mashonaland East", status: "verified", review: "2027-03-31", score: "4.2" },
      { id: "S-03", name: "Kopje Aluminium (demo)", cat: "Windows & glazing", area: "Harare", status: "review", review: "—", score: "—" },
      { id: "S-04", name: "Harare Ready-Mix (demo)", cat: "Concrete supply", area: "Harare", status: "verified", review: "2027-01-15", score: "4.8" },
      { id: "S-05", name: "Granite Electrical (demo)", cat: "Electrical", area: "Harare, Chitungwiza", status: "expired", review: "2026-11-30", score: "4.0" }
    ],
    invitations: [
      { id: "QI-07", project: "P-1042 · Ruwa (demo)", scope: "Ceiling boards, cornices and installation — 4 bedrooms, lounge, kitchen", deadline: "2026-12-15", status: "invited", breakdown: "Materials and labour as separate line items; state lead time and quote validity." },
      { id: "QI-06", project: "P-1042 · Ruwa (demo)", scope: "Gutters & downpipes (PVC), supply and fit", deadline: "2026-12-10", status: "submitted", total: 1180, currency: "USD", submitted: "2026-12-03" }
    ],
    supplierDocs: [
      { name: "Company registration certificate", status: "accepted", expiry: "—" },
      { name: "Tax clearance (ITF263)", status: "accepted", expiry: "2026-12-31" },
      { name: "Public liability cover", status: "review", expiry: "2027-11-30" },
      { name: "Client reference — 2025 project", status: "accepted", expiry: "—" }
    ],
    audit: [
      { at: "2026-12-08 07:40", actor: "K. Ncube (demo)", action: "Scheduled inspection", entity: "M5 Roof trusses", reason: "Supplier evidence received" },
      { at: "2026-12-07 18:22", actor: "System", action: "Approval request created", entity: "A-22", reason: "Payment request PR-011" },
      { at: "2026-12-06 12:12", actor: "Highveld Roofing (demo)", action: "Evidence submitted", entity: "EV-104 – EV-106", reason: "" },
      { at: "2026-12-05 19:12", actor: "Tendai Moyo (demo)", action: "Approved", entity: "A-21", reason: "Lead time is fine for our schedule." },
      { at: "2026-12-05 16:30", actor: "K. Ncube (demo)", action: "Requested more evidence", entity: "EV-106", reason: "Certificate missing batch number" }
    ],
    notifications: [
      { t: "New approval request: roofing sheets balance", at: "2026-12-07", read: false },
      { t: "Weekly report R-14 published", at: "2026-12-05", read: false },
      { t: "Issue I-04 updated by inspector", at: "2026-12-05", read: true }
    ]
  };
};
