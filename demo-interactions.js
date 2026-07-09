(function () {
  const NOTES = {
    "audio-check": {
      id: "audio-check",
      title: "Confirm whether the other side can hear audio",
      meta: "9h ago · 12s",
      group: "today",
      type: "recording",
      duration: "00:12",
      date: "2026/7/7 09:12",
      source: "Web Recording",
      live: true,
      tabs: {
        summary: {
          lead: "Quick audio check before the product review call. Confirmed microphone input levels and remote participant could hear clearly after switching to the built-in mic.",
          points: ["Built-in mic restored clear two-way audio.", "Run a short check before important calls."]
        },
        transcript: [
          { speaker: "Speaker 1", time: "00:03", text: "Can you hear me on your end?" },
          { speaker: "Speaker 2", time: "00:07", text: "Yes, much better now." }
        ],
        notes: ["Switch to built-in mic if headset fails.", "Run a 10-second check before important calls."],
        actions: [{ text: "Update default mic preference in system settings", done: false }]
      }
    },
    "figma-review": {
      id: "figma-review",
      title: "Figma collaboration platform efficiency review",
      meta: "9h ago · 1m",
      group: "today",
      type: "recording",
      duration: "01:15",
      date: "2026/7/2 23:04",
      source: "Web Recording",
      live: true,
      outline: [
        { time: "0:00:08", label: "Team efficiency overview" },
        { time: "0:00:24", label: "Components and design systems" },
        { time: "0:00:41", label: "Real-time collaboration benefits" },
        { time: "0:00:58", label: "Developer handoff workflow" }
      ],
      tabs: {
        summary: {
          lead: "Figma is a browser-based interface design and collaboration platform that centralizes design, prototyping, review, and developer handoff in one shared workspace.",
          points: [
            "Components and variables make reusable design systems easier to maintain.",
            "Real-time collaboration removes handoff delays across design and engineering.",
            "Auto layout helps interfaces adapt as content changes.",
            "Developer handoff keeps specs and assets in the same file.",
            "Async feedback happens directly on the canvas."
          ]
        },
        transcript: [
          { speaker: "Speaker 1", time: "00:08", text: "Let's review how Figma improves team efficiency across design and engineering." },
          { speaker: "Speaker 1", time: "00:24", text: "Components and variables help us maintain a reusable design system." },
          { speaker: "Speaker 2", time: "00:41", text: "Real-time collaboration removes a lot of handoff delays we used to have." },
          { speaker: "Speaker 1", time: "00:58", text: "Developer handoff keeps specs and assets in the same file." }
        ],
        notes: ["Follow up with the design team on component library adoption metrics.", "Compare handoff time before and after Figma adoption."],
        actions: [
          { text: "Audit current Figma component usage across product squads", done: false },
          { text: "Schedule a design systems workshop", done: true },
          { text: "Compare handoff time before and after Figma adoption", done: false }
        ]
      }
    },
    "parents-truth": {
      id: "parents-truth",
      title: "The real truth about my parents",
      meta: "9h ago · 4s",
      group: "today",
      type: "text",
      duration: "00:04",
      date: "2026/7/7 08:40",
      source: "Notes",
      live: false,
      tabs: {
        summary: { lead: "Personal reflection captured as a short text note.", points: ["Private content placeholder for demo purposes."] },
        transcript: [],
        notes: ["Captured quickly during morning journaling."],
        actions: [{ text: "Review and archive when ready", done: false }]
      }
    },
    "recording-live-1": {
      id: "recording-live-1",
      title: "Recording...",
      meta: "9h ago",
      group: "today",
      type: "recording-active",
      duration: "00:42",
      date: "2026/7/7 09:05",
      source: "Web Recording",
      live: true,
      tabs: {
        summary: { lead: "Recording in progress. Live transcript will appear here once the session ends.", points: ["Session is still capturing audio.", "Summary will be generated after stop & save."] },
        transcript: [],
        notes: ["Scratch notes can be added during recording in the desktop workspace."],
        actions: []
      }
    },
    "recording-live-2": {
      id: "recording-live-2",
      title: "Recording...",
      meta: "9h ago",
      group: "today",
      type: "recording-active",
      duration: "01:08",
      date: "2026/7/7 08:58",
      source: "Screen Recording",
      live: true,
      tabs: {
        summary: { lead: "Screen capture session for workflow documentation.", points: ["Demo walkthrough of library workbench navigation."] },
        transcript: [],
        notes: ["Demo walkthrough of library workbench navigation."],
        actions: []
      }
    },
    "short-conversation": {
      id: "short-conversation",
      title: "Short repeated conversation without content",
      meta: "2d ago · 1m",
      group: "week",
      type: "recording",
      duration: "01:02",
      date: "2026/7/5 14:20",
      source: "Web Recording",
      live: false,
      tabs: {
        summary: { lead: "Short session with repeated phrases and minimal substantive content.", points: ["Likely a connection test or accidental recording."] },
        transcript: [
          { speaker: "Speaker 1", time: "00:05", text: "Hello? Hello?" },
          { speaker: "Speaker 1", time: "00:18", text: "Can you hear me?" }
        ],
        notes: ["Consider deleting if not needed."],
        actions: [{ text: "Delete empty recording", done: false }]
      }
    },
    "mvp-delivery": {
      id: "mvp-delivery",
      title: "Accelerating MVP delivery through team coordination",
      meta: "Apr 25 · 7m",
      group: "older",
      type: "text",
      duration: "07:00",
      date: "2026/4/25 16:30",
      source: "Notes",
      live: false,
      tabs: {
        summary: {
          lead: "Notes from a cross-functional planning session on shipping MVP faster through clearer ownership and library-first documentation.",
          points: [
            "Align design, eng, and PM on a single weekly milestone board.",
            "Move specs and decisions into a shared library instead of scattered docs.",
            "Use Mindar to capture meeting decisions automatically."
          ]
        },
        transcript: [],
        notes: ["Revisit after Q2 retro.", "Migrate specs to AI CRO library."],
        actions: [
          { text: "Set up shared milestone board", done: true },
          { text: "Migrate specs to AI CRO library", done: false },
          { text: "Enable recording for weekly syncs", done: false }
        ]
      }
    }
  };

  const LIBRARY_CATEGORIES = [
    { key: "private", title: "私人知识库", desc: "仅你创建和管理" },
    { key: "team", title: "团队知识库", desc: "与团队成员共享协作" },
    { key: "public", title: "公共知识库", desc: "订阅的公开知识资产" }
  ];

  const LIBRARIES = {
    "ai-cro": {
      id: "ai-cro",
      title: "AI CRO",
      avatar: "M",
      cover: "./images/card-backgrounds.png",
      meta: "5d ago · 48 sources",
      category: "private",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Revenue operations research, playbooks, and competitive intelligence for AI-native sales teams.",
      materials: ["AI Revenue Operations Benchmarks 2026", "Enterprise CRO Automation Landscape", "Pipeline Intelligence with LLM Agents"]
    },
    "product-interface": {
      id: "product-interface",
      title: "Product Interface Notes",
      avatar: "P",
      cover: "./images/publication-figures.jpg",
      meta: "2d ago · 19 sources",
      category: "private",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Interface patterns, component audits, and handoff notes from product design reviews.",
      materials: ["Figma collaboration review", "Design system component map", "Handoff checklist"]
    },
    "literature-review": {
      id: "literature-review",
      title: "Literature Review",
      avatar: "L",
      cover: "./images/methods-section.jpg",
      meta: "Today · 52 sources",
      category: "private",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Curated papers, methods sections, and synthesis notes for ongoing research projects.",
      materials: ["Systematic review protocol", "Spatial transcriptomics methods", "Grant proposal draft"]
    },
    "trial-ops": {
      id: "trial-ops",
      title: "Trial Ops",
      avatar: "T",
      cover: "./images/clinical-trial.jpg",
      meta: "Yesterday · 27 sources",
      category: "team",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Clinical trial operations, protocols, and team-shared decision memos.",
      materials: ["Protocol checklist", "Site activation tracker", "Safety review notes"]
    },
    "decision-memo": {
      id: "decision-memo",
      title: "Decision Memo Library",
      avatar: "D",
      cover: "./images/grant-proposal.jpg",
      meta: "3d ago · 11 sources",
      category: "team",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Structured decision records with context, options considered, and outcomes.",
      materials: ["Q2 platform bet memo", "Vendor selection record", "Pricing experiment decision"]
    },
    "bioinformatics": {
      id: "bioinformatics",
      title: "Bioinformatics Notes",
      avatar: "B",
      cover: "./images/seurat-scanpy.jpg",
      meta: "May 18 · 25 sources",
      category: "team",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Analysis workflows, pipeline notes, and shared bioinformatics references.",
      materials: ["Seurat vs Scanpy comparison", "Single-cell QC checklist", "Pipeline benchmark results"]
    },
    "lung-atlas": {
      id: "lung-atlas",
      title: "Lung Cell Atlas",
      avatar: "A",
      cover: "./images/lung-atlas.jpg",
      meta: "Updated today · 34 sources",
      category: "public",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Public reference atlas for lung cell types, markers, and spatial maps.",
      materials: ["Atlas overview", "Cell type markers", "Spatial map explorer"]
    },
    "systematic-review": {
      id: "systematic-review",
      title: "Systematic Review Kit",
      avatar: "R",
      cover: "./images/systematic-review.jpg",
      meta: "1d ago · 31 sources",
      category: "public",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Templates and evidence workflows for systematic literature reviews.",
      materials: ["PRISMA checklist", "Screening protocol", "Data extraction sheet"]
    },
    "figure-generation": {
      id: "figure-generation",
      title: "Figure Generation",
      avatar: "F",
      cover: "./images/figure-generation.jpg",
      meta: "4d ago · 21 sources",
      category: "public",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Publication figure styles, chart patterns, and visual design references.",
      materials: ["Nature style guide", "Color palette library", "Chart annotation patterns"]
    },
    "single-cell-atlas": {
      id: "single-cell-atlas",
      title: "Single-cell Atlas",
      avatar: "S",
      cover: "./images/single-cell-atlas.jpg",
      meta: "Jun 12 · 38 sources",
      category: "public",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Single-cell analysis references, marker databases, and atlas comparisons.",
      materials: ["Cell type ontology", "Marker gene sets", "Batch correction notes"]
    },
    "creator-workflow": {
      id: "creator-workflow",
      title: "Creator Workflow Cards",
      avatar: "C",
      cover: "./images/cards-new.png",
      meta: "May 29 · 18 sources",
      category: "public",
      workbench: "Mindar-KB-Workbench-v3.html",
      description: "Curated creator workflows for content, research, and knowledge publishing.",
      materials: ["Publishing checklist", "Research-to-content loop", "Audience signal board"]
    }
  };

  const TAB_KEYS = ["transcript", "summary", "actions"];
  const TAB_LABELS = ["Transcript", "Summary", "Action Items"];

  const SUMMARY_TEMPLATES = [
    { id: "standard", label: "Standard minutes", lead: "Meeting recap with decisions, owners, and next steps.", points: ["Capture attendees and agenda", "List decisions and open questions", "Assign owners with due dates"] },
    { id: "executive", label: "Executive brief", lead: "One-page summary for leadership with outcomes and risks.", points: ["Top 3 outcomes", "Blockers and risks", "Recommended next move"] },
    { id: "decision", label: "Decision log", lead: "Structured record of what was decided and why.", points: ["Decision statement", "Context and alternatives", "Follow-up validation"] },
    { id: "actions", label: "Action-focused", lead: "Task-centric recap optimized for execution tracking.", points: ["Immediate actions", "Dependencies", "Check-in cadence"] }
  ];

  function buildTabPanel(note, tabKey) {
    const data = note.tabs[tabKey];
    if (tabKey === "summary") {
      const summary = typeof data === "string" ? { lead: data, points: [] } : data;
      return `
        <div class="note-subpanel note-subpanel-summary">
          <div class="note-summary-card">
            <div class="note-summary-label">Overview</div>
            <p>${summary.lead || ""}</p>
          </div>
          ${summary.points?.length ? `
            <section class="note-summary-section">
              <h3>Key points</h3>
              <ul class="note-summary-list">${summary.points.map((point) => `<li>${point}</li>`).join("")}</ul>
            </section>` : ""}
        </div>`;
    }

    if (tabKey === "transcript") {
      const lines = Array.isArray(data) ? data : [];
      if (!lines.length) {
        return `<div class="note-subpanel note-subpanel-empty"><p>No transcript available for this note yet.</p></div>`;
      }
      return `
        <div class="note-subpanel note-subpanel-transcript">
          <div class="note-transcript-toolbar">
            <span>${lines.length} segments</span>
            <button type="button">Search transcript</button>
          </div>
          <div class="note-transcript-list">
            ${lines.map((line) => `
              <article class="note-transcript-item">
                <div class="note-transcript-meta">
                  <strong>${line.speaker}</strong>
                  <span>${line.time}</span>
                </div>
                <p>${line.text}</p>
              </article>`).join("")}
          </div>
        </div>`;
    }

    const items = Array.isArray(data) ? data : [];
    if (!items.length) {
      return `<div class="note-subpanel note-subpanel-empty"><p>No action items extracted yet. Use AI writing to generate them.</p></div>`;
    }
    return `
      <div class="note-subpanel note-subpanel-actions">
        <div class="note-action-head">
          <h3>Action items</h3>
          <span>${items.filter((item) => item.done).length}/${items.length} done</span>
        </div>
        <ul class="note-action-list">
          ${items.map((item) => `
            <li class="note-action-item${item.done ? " is-done" : ""}">
              <label><input type="checkbox"${item.done ? " checked" : ""} /><span>${item.text}</span></label>
            </li>`).join("")}
        </ul>
      </div>`;
  }

  function qs(name) {
    return new URLSearchParams(location.search).get(name);
  }

  function buildUrl(path, params) {
    const url = new URL(path, location.href);
    Object.entries(params || {}).forEach(([key, value]) => {
      if (value == null || value === "") url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    });
    return url.pathname.split("/").pop() + url.search;
  }

  function navigate(href) {
    document.body.classList.add("page-leaving");
    window.setTimeout(() => {
      location.href = href;
    }, 180);
  }

  function injectTransitionStyles() {
    if (document.getElementById("mindar-demo-transition-styles")) return;
    const style = document.createElement("style");
    style.id = "mindar-demo-transition-styles";
    style.textContent = `
      body.page-enter { animation: mindarPageEnter 220ms ease both; }
      body.page-leaving { animation: mindarPageLeave 180ms ease both; pointer-events: none; }
      @keyframes mindarPageEnter {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes mindarPageLeave {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-4px); }
      }
      .view-panel { animation: mindarPanelEnter 220ms ease both; }
      .view-panel[hidden] { display: none !important; }
      @keyframes mindarPanelEnter {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .library-preview-panel {
        display: grid;
        grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
        gap: 18px;
        min-height: 0;
        animation: mindarPanelEnter 240ms ease both;
      }
      .library-preview-card {
        border: 1px solid var(--line);
        border-radius: 18px;
        overflow: hidden;
        background: var(--panel);
        box-shadow: var(--content-shadow);
      }
      .library-preview-cover {
        height: 160px;
        background: linear-gradient(180deg, rgba(24,27,34,.08), rgba(24,27,34,.28)), var(--cover) center/cover;
      }
      .library-preview-body { padding: 18px; }
      .library-preview-body h2 { margin: 0 0 8px; font-size: 24px; }
      .library-preview-body p { margin: 0; color: var(--muted); line-height: 1.5; }
      .library-preview-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
        color: var(--muted);
        font-size: 13px;
      }
      .library-preview-actions {
        display: flex;
        gap: 10px;
        margin-top: 18px;
      }
      .library-preview-actions .library-top-button { text-decoration: none; }
      .library-materials {
        border: 1px solid var(--line);
        border-radius: 18px;
        background: var(--panel);
        padding: 18px;
        box-shadow: var(--content-shadow);
      }
      .library-materials h3 { margin: 0 0 12px; font-size: 15px; }
      .library-material-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 0;
        border-top: 1px solid var(--line);
        font-size: 14px;
      }
      .library-material-row:first-of-type { border-top: 0; padding-top: 0; }
      .library-grid-view.is-preview-mode .library-card-grid { opacity: .45; pointer-events: none; }
      .recording-inline {
        display: none;
        flex-direction: column;
        gap: 18px;
        min-height: 100%;
        animation: mindarPanelEnter 240ms ease both;
      }
      body.recording-active .recording-inline { display: flex; }
      body.recording-active .note-detail-standard { display: none !important; }
      .recording-status-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 14px 16px;
        border: 1px solid var(--line);
        border-radius: 14px;
        background: var(--panel);
      }
      .recording-status-left {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      .recording-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #e5484d;
        box-shadow: 0 0 0 0 rgba(229,72,77,.45);
        animation: recordingPulse 1.4s ease infinite;
      }
      .recording-dot.is-paused { background: #c56f2b; animation: none; }
      @keyframes recordingPulse {
        0% { box-shadow: 0 0 0 0 rgba(229,72,77,.45); }
        70% { box-shadow: 0 0 0 10px rgba(229,72,77,0); }
        100% { box-shadow: 0 0 0 0 rgba(229,72,77,0); }
      }
      .recording-timer { font-size: 28px; font-weight: 600; letter-spacing: .04em; }
      .recording-wave {
        display: inline-flex;
        align-items: flex-end;
        gap: 3px;
        height: 22px;
      }
      .recording-wave span {
        width: 3px;
        border-radius: 999px;
        background: var(--blue);
        animation: wavePulse 900ms ease infinite;
      }
      .recording-wave.is-paused span { animation: none; opacity: .35; }
      @keyframes wavePulse {
        0%, 100% { height: 6px; }
        50% { height: 18px; }
      }
      .recording-transcript-box {
        flex: 1;
        min-height: 280px;
        border: 1px solid var(--line);
        border-radius: 16px;
        background: var(--panel);
        padding: 18px;
        overflow: auto;
      }
      .recording-transcript-box p { margin: 0 0 12px; line-height: 1.55; }
      .recording-transcript-box p em { color: var(--muted); }
      .recording-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
      }
      .recording-control-group { display: flex; gap: 10px; flex-wrap: wrap; }
      .recording-button {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        border: 1px solid var(--line);
        background: var(--panel);
        color: var(--text);
        border-radius: 999px;
        padding: 10px 16px;
        font: inherit;
        cursor: pointer;
      }
      .recording-button.primary { background: var(--text); color: #fff; border-color: var(--text); }
      .recording-button.danger { color: #c83b73; }
      .note-tab-panel { display: none; animation: mindarPanelEnter 180ms ease both; }
      .note-tab-panel.active { display: block; }
      .note-detail-inner.is-updating { opacity: .55; transition: opacity 120ms ease; }
      .muted-copy { color: var(--muted); }
      .library-sheet-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(24,27,34,.28);
        opacity: 0;
        pointer-events: none;
        transition: opacity 180ms ease;
        z-index: 40;
      }
      .library-sheet-backdrop.open { opacity: 1; pointer-events: auto; }
      .library-sheet {
        position: fixed;
        right: 0;
        top: 0;
        bottom: 0;
        width: min(420px, 100vw);
        background: var(--panel);
        border-left: 1px solid var(--line);
        box-shadow: -12px 0 32px rgba(24,27,34,.08);
        transform: translateX(100%);
        transition: transform 220ms ease;
        z-index: 41;
        display: flex;
        flex-direction: column;
      }
      .library-sheet.open { transform: translateX(0); }
      .library-sheet-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 18px 20px;
        border-bottom: 1px solid var(--line);
      }
      .library-sheet-body { padding: 12px 20px 20px; overflow: auto; }
      .library-sheet-option {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        border: 1px solid var(--line);
        border-radius: 14px;
        background: var(--panel);
        padding: 12px;
        margin-bottom: 10px;
        cursor: pointer;
        text-align: left;
        font: inherit;
      }
      .library-sheet-option:hover { background: var(--hover); }
      .library-sheet-option strong { display: block; font-size: 14px; }
      .library-sheet-option span { color: var(--muted); font-size: 12px; }
      .workbench-back-link {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: var(--muted);
        text-decoration: none;
        font-size: 13px;
        margin-bottom: 8px;
      }
      .workbench-back-link:hover { color: var(--text); }
      .note-subpanel { display: grid; gap: 18px; }
      .note-summary-card {
        padding: 18px 20px;
        border: 1px solid var(--line);
        border-radius: 16px;
        background: linear-gradient(180deg, #fbfbfc 0%, #fff 100%);
        box-shadow: var(--content-shadow);
      }
      .note-summary-label {
        margin-bottom: 10px;
        color: var(--muted);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .note-summary-card p { margin: 0; font-size: 17px; line-height: 1.75; color: #454950; }
      .note-summary-section h3 { margin: 0 0 12px; font-size: 14px; }
      .note-summary-list { display: grid; gap: 10px; margin: 0; padding-left: 20px; color: #454950; }
      .note-transcript-toolbar,
      .note-scratchpad-toolbar,
      .note-action-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 12px;
      }
      .note-transcript-toolbar span,
      .note-action-head span,
      .note-scratchpad-toolbar span {
        color: var(--muted);
        font-size: 12px;
        font-weight: 650;
      }
      .note-transcript-toolbar button,
      .note-scratchpad-toolbar button {
        border: 1px solid var(--line);
        border-radius: 999px;
        background: #fff;
        padding: 6px 12px;
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .note-transcript-list { display: grid; gap: 10px; }
      .note-transcript-item {
        padding: 14px 16px;
        border: 1px solid var(--line);
        border-radius: 14px;
        background: #fff;
      }
      .note-transcript-meta {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 8px;
        font-size: 12px;
      }
      .note-transcript-meta strong { color: #111217; }
      .note-transcript-meta span { color: var(--muted); }
      .note-transcript-item p { margin: 0; line-height: 1.6; color: #454950; }
      .note-scratchpad {
        border: 1px solid var(--line);
        border-radius: 16px;
        background: #fff;
        overflow: hidden;
      }
      .note-scratchpad-toolbar {
        padding: 12px 16px;
        border-bottom: 1px solid var(--line);
        background: #fbfbfc;
      }
      .note-scratchpad-body { padding: 16px 18px 20px; }
      .note-scratchpad-body p {
        margin: 0 0 14px;
        min-height: 28px;
        font-size: 16px;
        line-height: 1.7;
        color: #454950;
      }
      .note-action-head h3 { margin: 0; font-size: 14px; }
      .note-action-list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
      .note-action-item label {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 12px 14px;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: #fff;
        cursor: pointer;
      }
      .note-action-item.is-done label { opacity: .62; }
      .note-action-item input { margin-top: 3px; }
      .note-subpanel-empty {
        padding: 28px;
        border: 1px dashed var(--line);
        border-radius: 16px;
        text-align: center;
        color: var(--muted);
      }
      .note-tabs-row {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 16px;
        margin-top: 30px;
        border-bottom: 1px solid var(--line);
      }
      .note-tabs-row .note-tabs {
        margin-top: 0;
        border-bottom: 0;
        flex: 1;
        min-width: 0;
      }
      .note-template-actions {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding-bottom: 10px;
        flex: 0 0 auto;
      }
      .note-template-picker { position: relative; }
      .note-template-trigger {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 34px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: #fff;
        color: #454950;
        font: inherit;
        font-size: 13px;
        font-weight: 650;
        cursor: pointer;
      }
      .note-template-trigger svg { flex: 0 0 auto; color: #757b86; }
      .note-template-caret { color: #757b86; font-size: 11px; }
      .note-template-menu {
        position: absolute;
        right: 0;
        top: calc(100% + 8px);
        min-width: 220px;
        padding: 6px;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: #fff;
        box-shadow: 0 12px 32px rgba(24,27,34,.12);
        z-index: 6;
      }
      .note-template-menu[hidden] { display: none; }
      .note-template-option {
        display: block;
        width: 100%;
        padding: 10px 12px;
        border: 0;
        border-radius: 8px;
        background: none;
        text-align: left;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .note-template-option:hover,
      .note-template-option.is-active { background: var(--hover); }
      .note-template-option strong { display: block; font-size: 13px; color: #111217; }
      .note-template-option span { display: block; margin-top: 2px; font-size: 11px; color: var(--muted); }
      .note-template-generate {
        height: 34px;
        padding: 0 14px;
        border: 0;
        border-radius: 999px;
        background: #17181c;
        color: #fff;
        font: inherit;
        font-size: 13px;
        font-weight: 650;
        cursor: pointer;
      }
      .note-template-generate:disabled { opacity: .45; cursor: default; }
      .note-content-shell { position: relative; margin-top: 28px; }
      .note-content-shell .note-content { margin-top: 0; }
      .note-content-toolbar {
        position: absolute;
        top: 0;
        right: 0;
        z-index: 2;
      }
      .note-content-tool {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border: 1px solid var(--line);
        border-radius: 10px;
        background: #fff;
        color: #757b86;
        cursor: pointer;
      }
      .note-content-tool:hover,
      .note-content-tool.is-active {
        color: #111217;
        border-color: #cfd4dc;
        background: #fbfbfc;
      }
      .note-find-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 14px;
        padding: 10px 12px;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: #fbfbfc;
      }
      .note-find-bar[hidden] { display: none; }
      .note-find-bar input {
        flex: 1 1 140px;
        min-width: 120px;
        height: 34px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: #fff;
        font: inherit;
        font-size: 13px;
      }
      .note-find-bar button {
        height: 34px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: #fff;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .note-find-close {
        width: 34px;
        padding: 0 !important;
        font-size: 18px;
        line-height: 1;
      }
      .note-find-match {
        background: #fff3bf;
        border-radius: 3px;
        padding: 0 1px;
      }
    `;
    document.head.appendChild(style);
  }

  function bindPageTransitions() {
    document.body.classList.add("page-enter");
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || link.target === "_blank" || link.hasAttribute("data-no-transition")) return;
      if (link.origin !== location.origin && href.includes("://")) return;
      event.preventDefault();
      navigate(link.href);
    });
  }

  function formatTimer(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return [h, m, s].map((part) => String(part).padStart(2, "0")).join(":");
  }

  function parseDurationToSeconds(value) {
    if (!value) return 0;
    const parts = String(value).split(":").map((part) => Number(part));
    if (parts.some((part) => Number.isNaN(part))) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return parts[0] || 0;
  }

  function parseTimeTokenToSeconds(value) {
    if (!value) return 0;
    const parts = String(value).split(":").map((part) => Number(part));
    if (parts.some((part) => Number.isNaN(part))) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return parts[0] || 0;
  }

  function buildOutlineFromTranscript(transcript) {
    return (Array.isArray(transcript) ? transcript : []).slice(0, 6).map((line) => ({
      time: line.time?.replace(/^00:/, "0:") || "0:00:00",
      label: line.text?.length > 42 ? `${line.text.slice(0, 42)}…` : line.text || "Segment"
    }));
  }

  function initNotesAssistant() {
    const input = document.getElementById("notesAiInput");
    const sendBtn = document.getElementById("notesAiSend");
    const thread = document.getElementById("notesAiThread");
    const empty = document.getElementById("notesAiEmpty");
    const autoApply = document.getElementById("notesAiAutoApply");
    if (!input || !sendBtn || !thread || !empty) return;

    function appendMessage(role, content) {
      empty.hidden = true;
      thread.hidden = false;
      const wrap = document.createElement("div");
      wrap.className = `notes-ai-message is-${role}`;
      wrap.innerHTML = `<div class="notes-ai-bubble">${content}</div>`;
      thread.appendChild(wrap);
      thread.scrollTop = thread.scrollHeight;
    }

    function resetThread() {
      thread.innerHTML = "";
      thread.hidden = true;
      empty.hidden = false;
    }

    function sendPrompt(text) {
      const prompt = text.trim();
      if (!prompt) return;
      appendMessage("user", prompt);
      input.value = "";
      window.setTimeout(() => {
        appendMessage(
          "ai",
          "I can rewrite this note in a tighter structure, keep the original facts, and surface follow-ups you can move into Action Items."
        );
      }, 500);
    }

    sendBtn.addEventListener("click", () => sendPrompt(input.value));
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendPrompt(input.value);
      }
    });

    document.querySelectorAll("[data-ai-prompt]").forEach((button) => {
      button.addEventListener("click", () => {
        input.value = button.dataset.aiPrompt || "";
        sendPrompt(input.value);
      });
    });

    autoApply?.addEventListener("click", () => {
      const isOn = autoApply.classList.toggle("is-on");
      autoApply.setAttribute("aria-checked", String(isOn));
    });

    document.getElementById("notesAiNewChat")?.addEventListener("click", resetThread);
    document.getElementById("notesAiHistory")?.addEventListener("click", resetThread);
  }

  function initNotesPage() {
    const noteList = document.querySelector(".note-list");
    const detailInner = document.querySelector(".note-detail-inner");
    if (!noteList || !detailInner) return;

    const standardView = detailInner.querySelector(".note-detail-standard") || detailInner;
    const recordingView = document.getElementById("recordingInlineView");
    const titleEl = detailInner.querySelector(".note-heading h1");
    const durationEl = detailInner.querySelector(".note-time span:first-child");
    const dateEl = detailInner.querySelector(".note-time span:nth-child(2)");
    const sourceEl = detailInner.querySelector(".note-source-value");
    const noteSourceTrigger = document.getElementById("noteSourceTrigger");
    const noteOriginSwitch = document.getElementById("noteOriginSwitch");
    const noteSourceView = document.getElementById("noteSourceView");
    const noteNotesView = document.getElementById("noteNotesView");
    const sourceOutlineList = document.getElementById("sourceOutlineList");
    const sourceTranscriptList = document.getElementById("sourceTranscriptList");
    const sourceWaveform = document.getElementById("sourceWaveform");
    const sourceWaveformPlayhead = document.getElementById("sourceWaveformPlayhead");
    const sourceAudioCurrent = document.getElementById("sourceAudioCurrent");
    const sourceAudioTotal = document.getElementById("sourceAudioTotal");
    const sourcePlayBtn = document.getElementById("sourcePlayBtn");
    const sourcePlayIcon = document.getElementById("sourcePlayIcon");
    const sourceRewindBtn = document.getElementById("sourceRewindBtn");
    const sourceForwardBtn = document.getElementById("sourceForwardBtn");
    const sourceSpeedBtn = document.getElementById("sourceSpeedBtn");
    const tabNav = detailInner.querySelector(".note-tabs");
    const speakerBanner = detailInner.querySelector(".speaker-banner");
    const noteContentHost = detailInner.querySelector(".note-content");
    const noteTemplatePicker = document.getElementById("noteTemplatePicker");
    const noteTemplateTrigger = document.getElementById("noteTemplateTrigger");
    const noteTemplateMenu = document.getElementById("noteTemplateMenu");
    const noteTemplateGenerate = document.getElementById("noteTemplateGenerate");
    const noteFindReplaceBtn = document.getElementById("noteFindReplaceBtn");
    const noteFindBar = document.getElementById("noteFindBar");
    const noteFindInput = document.getElementById("noteFindInput");
    const noteReplaceInput = document.getElementById("noteReplaceInput");
    const noteFindClose = document.getElementById("noteFindClose");
    const filterOptions = document.querySelectorAll(".filter-option");
    const createOptions = document.querySelectorAll(".create-option");
    const addToLibraryBtn = document.getElementById("addToLibraryButton");

    let selectedId = qs("note") || "figma-review";
    let activeTab = "summary";
    let selectedTemplateId = SUMMARY_TEMPLATES[0].id;
    let noteDetailView = "notes";
    let sourceDurationSeconds = 0;
    let sourceCurrentSeconds = 0;
    let sourcePlaying = false;
    let sourceSpeed = 1;
    let sourceTimer = null;
    let sourceWaveBars = [];
    let sourceViewOpened = false;
    let recordingTimer = null;
    let recordingSeconds = 0;
    let recordingPaused = false;
    let transcriptIndex = 0;

    const noteSyncPill = document.getElementById("noteSyncPill");
    const noteSyncLabel = document.getElementById("noteSyncLabel");
    const noteAutomationBackdrop = document.getElementById("noteAutomationBackdrop");
    const noteAutomationName = document.getElementById("noteAutomationName");
    const noteAutomationWorkspace = document.getElementById("noteAutomationWorkspace");
    const noteAutomationPrompt = document.getElementById("noteAutomationPrompt");
    const noteAutomationMeta = document.getElementById("noteAutomationMeta");
    let noteSyncEnabled = false;
    let noteAutomationPaused = false;

    function buildDefaultAutomationPrompt(note) {
      return `Keep this recording fresh by pulling the latest updates related to "${note.title}". Crawl trusted sources, summarize new developments, and append the most relevant findings back into this note.`;
    }

    function setNoteSyncState(enabled, { paused = false } = {}) {
      noteSyncEnabled = enabled;
      noteAutomationPaused = paused;
      if (!noteSyncPill || !noteSyncLabel) return;

      noteSyncPill.classList.toggle("is-off", !enabled);
      noteSyncPill.setAttribute("aria-pressed", String(enabled));
      noteSyncLabel.textContent = enabled
        ? paused
          ? "Auto-sync paused"
          : "Auto-sync · Active"
        : "Auto-sync off";
    }

    function enabledMetaHtml(enabled, paused) {
      if (!enabled) {
        return `<span>Not connected</span>`;
      }
      if (paused) {
        return `<span>Started 2026/7/7</span><span>·</span><span>2 runs</span><span>·</span><span>Paused</span>`;
      }
      return `<span>Started 2026/7/7</span><span>·</span><span>2 runs</span><span>·</span><span class="status-pill"><span class="sync-dot"></span>Active</span>`;
    }

    function openNoteAutomationModal(note) {
      if (!noteAutomationBackdrop) return;
      if (noteAutomationName) noteAutomationName.value = `${note.title} sync`;
      if (noteAutomationWorkspace) noteAutomationWorkspace.textContent = `${note.id} ✕`;
      if (noteAutomationPrompt) noteAutomationPrompt.value = buildDefaultAutomationPrompt(note);
      if (noteAutomationMeta) {
        noteAutomationMeta.innerHTML = enabledMetaHtml(noteSyncEnabled, noteAutomationPaused);
      }
      noteAutomationBackdrop.classList.add("is-open");
      noteAutomationBackdrop.setAttribute("aria-hidden", "false");
    }

    function closeNoteAutomationModal() {
      noteAutomationBackdrop?.classList.remove("is-open");
      noteAutomationBackdrop?.setAttribute("aria-hidden", "true");
    }

    const demoTranscript = [
      { speaker: "You", text: "Starting a quick capture for the product review." },
      { speaker: "You", text: "Let's note the key library navigation improvements we need." },
      { speaker: "You", text: "Cards should preview the library, then open the workbench." }
    ];

    function updateSourcePlayerUi() {
      if (sourceAudioCurrent) sourceAudioCurrent.textContent = formatTimer(sourceCurrentSeconds);
      if (sourceAudioTotal) sourceAudioTotal.textContent = formatTimer(sourceDurationSeconds);
      const progress = sourceDurationSeconds ? sourceCurrentSeconds / sourceDurationSeconds : 0;
      if (sourceWaveformPlayhead) sourceWaveformPlayhead.style.left = `${Math.min(progress, 1) * 100}%`;
      const playedCount = Math.floor(progress * sourceWaveBars.length);
      sourceWaveBars.forEach((bar, index) => bar.classList.toggle("is-played", index <= playedCount));
      if (sourcePlayIcon) {
        sourcePlayIcon.innerHTML = sourcePlaying
          ? '<path d="M8 6h3v12H8zm5 0h3v12h-3z" />'
          : '<path d="M8 5v14l11-7z" />';
      }
    }

    function stopSourcePlayback() {
      sourcePlaying = false;
      if (sourceTimer) window.clearInterval(sourceTimer);
      sourceTimer = null;
      updateSourcePlayerUi();
    }

    function seekSourceAudio(seconds) {
      sourceCurrentSeconds = Math.max(0, Math.min(sourceDurationSeconds, seconds));
      updateSourcePlayerUi();
    }

    function buildSourceWaveform(seed) {
      if (!sourceWaveform) return;
      sourceWaveform.innerHTML = "";
      sourceWaveBars = Array.from({ length: 120 }, (_, index) => {
        const bar = document.createElement("span");
        const wave = Math.abs(Math.sin((index + seed) * 0.42)) * 0.65 + Math.abs(Math.cos((index + seed) * 0.18)) * 0.35;
        bar.style.height = `${Math.round(18 + wave * 38)}px`;
        sourceWaveform.appendChild(bar);
        return bar;
      });
    }

    function renderSourceView(note) {
      if (!noteSourceView || !sourceOutlineList || !sourceTranscriptList) return;
      sourceDurationSeconds = parseDurationToSeconds(note.duration);
      sourceCurrentSeconds = 0;
      sourceSpeed = 1;
      stopSourcePlayback();
      if (sourceSpeedBtn) sourceSpeedBtn.textContent = "1x";
      buildSourceWaveform(note.id.length + sourceDurationSeconds);

      const outline = note.outline?.length
        ? note.outline
        : buildOutlineFromTranscript(note.tabs?.transcript);
      sourceOutlineList.innerHTML = outline.map((item) => `
        <li class="source-outline-item">
          <button type="button" data-source-seek="${parseTimeTokenToSeconds(item.time)}">${item.time}</button>
          <span>${item.label}</span>
        </li>`).join("");

      const transcript = Array.isArray(note.tabs?.transcript) ? note.tabs.transcript : [];
      sourceTranscriptList.innerHTML = transcript.length
        ? transcript.map((line) => `
            <article class="source-transcript-block">
              <time datetime="${line.time || ""}">${line.time || "00:00:00"}</time>
              <p>${line.text || ""}</p>
            </article>`).join("")
        : `<article class="source-transcript-block"><p class="muted-copy">No transcript available yet.</p></article>`;

      sourceOutlineList.querySelectorAll("[data-source-seek]").forEach((button) => {
        button.addEventListener("click", () => seekSourceAudio(Number(button.dataset.sourceSeek)));
      });
      updateSourcePlayerUi();
    }

    function setNoteDetailView(view) {
      noteDetailView = view;
      const isSource = view === "source";
      if (isSource) sourceViewOpened = true;
      noteOriginSwitch?.toggleAttribute("hidden", !sourceViewOpened);
      noteSourceView?.toggleAttribute("hidden", !isSource);
      noteNotesView?.toggleAttribute("hidden", isSource);
      noteOriginSwitch?.querySelectorAll("[data-note-view]").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.noteView === view);
      });
    }

    function bindSourceView() {
      if (noteSourceTrigger?.dataset.bound) return;
      if (noteSourceTrigger) noteSourceTrigger.dataset.bound = "true";

      noteSourceTrigger?.addEventListener("click", () => {
        const note = NOTES[selectedId];
        if (!note || !note.type.includes("recording")) return;
        renderSourceView(note);
        noteOriginSwitch?.removeAttribute("hidden");
        setNoteDetailView("source");
      });

      noteOriginSwitch?.querySelectorAll("[data-note-view]").forEach((tab) => {
        tab.addEventListener("click", () => {
          if (tab.dataset.noteView === "source") {
            renderSourceView(NOTES[selectedId]);
          } else {
            stopSourcePlayback();
          }
          setNoteDetailView(tab.dataset.noteView);
        });
      });

      sourcePlayBtn?.addEventListener("click", () => {
        if (!sourceDurationSeconds) return;
        sourcePlaying = !sourcePlaying;
        if (!sourcePlaying) {
          stopSourcePlayback();
          return;
        }
        if (sourceTimer) window.clearInterval(sourceTimer);
        sourceTimer = window.setInterval(() => {
          sourceCurrentSeconds += sourceSpeed;
          if (sourceCurrentSeconds >= sourceDurationSeconds) {
            sourceCurrentSeconds = sourceDurationSeconds;
            stopSourcePlayback();
            return;
          }
          updateSourcePlayerUi();
        }, 1000);
        updateSourcePlayerUi();
      });

      sourceRewindBtn?.addEventListener("click", () => seekSourceAudio(sourceCurrentSeconds - 15));
      sourceForwardBtn?.addEventListener("click", () => seekSourceAudio(sourceCurrentSeconds + 15));
      sourceSpeedBtn?.addEventListener("click", () => {
        const speeds = [1, 1.25, 1.5, 2];
        const index = speeds.indexOf(sourceSpeed);
        sourceSpeed = speeds[(index + 1) % speeds.length];
        sourceSpeedBtn.textContent = `${sourceSpeed}x`;
      });
    }

    function ensureTabPanels() {
      if (!noteContentHost || noteContentHost.dataset.panelsReady) return;
      noteContentHost.dataset.panelsReady = "true";
      noteContentHost.innerHTML = TAB_KEYS.map((key) =>
        `<div class="note-tab-panel${key === activeTab ? " active" : ""}" data-tab-panel="${key}"></div>`
      ).join("");
    }

    function clearFindHighlights() {
      noteContentHost?.querySelectorAll(".note-find-match").forEach((node) => {
        const text = document.createTextNode(node.textContent);
        node.replaceWith(text);
      });
    }

    function applyFindHighlights(query) {
      clearFindHighlights();
      if (!query || !noteContentHost) return 0;
      const panel = noteContentHost.querySelector(`[data-tab-panel="${activeTab}"]`);
      if (!panel) return 0;
      const walker = document.createTreeWalker(panel, NodeFilter.SHOW_TEXT);
      let matches = 0;
      const textNodes = [];
      while (walker.nextNode()) textNodes.push(walker.currentNode);
      const lowerQuery = query.toLowerCase();
      textNodes.forEach((node) => {
        const value = node.nodeValue;
        if (!value || !value.toLowerCase().includes(lowerQuery)) return;
        const fragment = document.createDocumentFragment();
        let cursor = 0;
        let index = value.toLowerCase().indexOf(lowerQuery, cursor);
        while (index !== -1) {
          if (index > cursor) fragment.appendChild(document.createTextNode(value.slice(cursor, index)));
          const mark = document.createElement("mark");
          mark.className = "note-find-match";
          mark.textContent = value.slice(index, index + query.length);
          fragment.appendChild(mark);
          matches += 1;
          cursor = index + query.length;
          index = value.toLowerCase().indexOf(lowerQuery, cursor);
        }
        if (cursor < value.length) fragment.appendChild(document.createTextNode(value.slice(cursor)));
        node.parentNode?.replaceChild(fragment, node);
      });
      return matches;
    }

    function replaceFirstMatch(query, replacement) {
      const mark = noteContentHost?.querySelector(".note-find-match");
      if (!mark) return false;
      mark.replaceWith(document.createTextNode(replacement));
      return true;
    }

    function renderTemplateMenu() {
      if (!noteTemplateMenu) return;
      noteTemplateMenu.innerHTML = SUMMARY_TEMPLATES.map((template) => `
        <button class="note-template-option${template.id === selectedTemplateId ? " is-active" : ""}" type="button" data-template-id="${template.id}">
          <strong>${template.label}</strong>
          <span>${template.lead}</span>
        </button>`).join("");
      noteTemplateMenu.querySelectorAll("[data-template-id]").forEach((option) => {
        option.addEventListener("click", () => {
          selectedTemplateId = option.dataset.templateId;
          const template = SUMMARY_TEMPLATES.find((item) => item.id === selectedTemplateId);
          if (noteTemplateTrigger && template) {
            noteTemplateTrigger.setAttribute("aria-label", `Customize summary template: ${template.label}`);
          }
          noteTemplateMenu.hidden = true;
          noteTemplateTrigger?.setAttribute("aria-expanded", "false");
          renderTemplateMenu();
        });
      });
    }

    function generateSummaryFromTemplate(note) {
      const template = SUMMARY_TEMPLATES.find((item) => item.id === selectedTemplateId);
      if (!template || !note) return;
      note.tabs.summary = {
        lead: `${template.lead} Generated from the ${note.title} transcript.`,
        points: [...template.points]
      };
      activeTab = "summary";
      renderTabs(note);
    }

    function bindTemplatePicker() {
      if (!noteTemplatePicker || noteTemplatePicker.dataset.bound) return;
      noteTemplatePicker.dataset.bound = "true";
      renderTemplateMenu();
      noteTemplateTrigger?.addEventListener("click", (event) => {
        event.stopPropagation();
        const open = noteTemplateMenu?.hidden !== false;
        noteTemplateMenu.hidden = !open;
        noteTemplateTrigger.setAttribute("aria-expanded", String(open));
      });
      noteTemplateGenerate?.addEventListener("click", () => {
        generateSummaryFromTemplate(NOTES[selectedId]);
      });
      document.addEventListener("click", (event) => {
        if (!noteTemplatePicker.contains(event.target)) {
          if (noteTemplateMenu) noteTemplateMenu.hidden = true;
          noteTemplateTrigger?.setAttribute("aria-expanded", "false");
        }
      });
    }

    function bindFindReplace() {
      if (!noteFindReplaceBtn || noteFindReplaceBtn.dataset.bound) return;
      noteFindReplaceBtn.dataset.bound = "true";
      noteFindReplaceBtn.addEventListener("click", () => {
        const open = noteFindBar?.hidden !== false;
        if (noteFindBar) noteFindBar.hidden = !open;
        noteFindReplaceBtn.classList.toggle("is-active", open);
        if (open) noteFindInput?.focus();
        if (!open) clearFindHighlights();
      });
      noteFindClose?.addEventListener("click", () => {
        if (noteFindBar) noteFindBar.hidden = true;
        noteFindReplaceBtn.classList.remove("is-active");
        clearFindHighlights();
      });
      noteFindInput?.addEventListener("input", () => applyFindHighlights(noteFindInput.value.trim()));
      document.getElementById("noteFindNext")?.addEventListener("click", () => {
        const count = applyFindHighlights(noteFindInput?.value.trim() || "");
        if (!count && noteFindInput?.value.trim()) {
          noteFindInput.setCustomValidity("No matches");
          noteFindInput.reportValidity();
          window.setTimeout(() => noteFindInput.setCustomValidity(""), 1200);
        }
      });
      document.getElementById("noteReplaceOne")?.addEventListener("click", () => {
        const query = noteFindInput?.value.trim();
        if (!query) return;
        if (!noteContentHost.querySelector(".note-find-match")) applyFindHighlights(query);
        replaceFirstMatch(query, noteReplaceInput?.value || "");
        applyFindHighlights(query);
      });
    }

    function renderTabs(note) {
      ensureTabPanels();
      if (!tabNav) return;
      tabNav.innerHTML = TAB_LABELS.map((label, index) => {
        const key = TAB_KEYS[index];
        return `<button class="note-tab${key === activeTab ? " active" : ""}" type="button" data-note-tab="${key}">${label}</button>`;
      }).join("");

      TAB_KEYS.forEach((key) => {
        const panel = noteContentHost.querySelector(`[data-tab-panel="${key}"]`);
        if (panel) {
          panel.innerHTML = buildTabPanel(note, key);
          panel.hidden = key !== activeTab;
          panel.classList.toggle("active", key === activeTab);
        }
      });

      tabNav.querySelectorAll("[data-note-tab]").forEach((tab) => {
        tab.addEventListener("click", () => {
          activeTab = tab.dataset.noteTab;
          tabNav.querySelectorAll(".note-tab").forEach((item) => item.classList.toggle("active", item === tab));
          noteContentHost.querySelectorAll(".note-tab-panel").forEach((panel) => {
            const isActive = panel.dataset.tabPanel === activeTab;
            panel.classList.toggle("active", isActive);
            panel.hidden = !isActive;
          });
          if (noteFindInput?.value.trim()) applyFindHighlights(noteFindInput.value.trim());
        });
      });
    }

    function renderNoteDetail(noteId) {
      const note = NOTES[noteId];
      if (!note) return;
      if (noteId !== selectedId) {
        noteDetailView = "notes";
        sourceViewOpened = false;
        stopSourcePlayback();
      }
      selectedId = noteId;
      document.body.classList.remove("recording-active");

      detailInner.classList.add("is-updating");
      window.setTimeout(() => detailInner.classList.remove("is-updating"), 140);

      noteList.querySelectorAll(".note-row").forEach((row) => {
        row.classList.toggle("active", row.dataset.noteId === noteId);
      });

      if (titleEl) titleEl.textContent = note.title;
      if (durationEl) {
        const svg = durationEl.querySelector("svg")?.outerHTML || "";
        durationEl.innerHTML = `${svg} ${note.duration}`;
      }
      if (dateEl) {
        const svg = dateEl.querySelector("svg")?.outerHTML || "";
        dateEl.innerHTML = `${svg} ${note.date}`;
      }
      if (sourceEl) sourceEl.textContent = note.source;
      if (noteSourceTrigger) {
        const isRecording = note.type.includes("recording");
        noteSourceTrigger.hidden = !isRecording;
        noteSourceTrigger.style.display = isRecording ? "" : "none";
      }
      if (!note.type.includes("recording")) {
        stopSourcePlayback();
        sourceViewOpened = false;
        setNoteDetailView("notes");
      } else if (noteDetailView === "source") {
        renderSourceView(note);
        setNoteDetailView("source");
      } else {
        setNoteDetailView("notes");
      }
      if (speakerBanner) speakerBanner.hidden = note.type === "text";
      if (noteSyncPill) noteSyncPill.hidden = note.type === "text";

      const scope = document.getElementById("notesAiScope");
      if (scope) scope.textContent = note.title;

      renderTabs(note);
      setNoteSyncState(Boolean(note.live), { paused: false });
      history.replaceState(null, "", buildUrl("Mindar_notes.html", { note: noteId }));
    }

    function rebuildNoteList(filter) {
      noteList.innerHTML = Object.values(NOTES)
        .filter((note) => {
          if (filter === "recording") return note.type.includes("recording");
          if (filter === "created") return note.type === "text";
          return true;
        })
        .map((note) => {
          const icon = note.type.includes("recording")
            ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="3.5" width="6" height="11" rx="3" /><path d="M5.8 11.5a6.2 6.2 0 0 0 12.4 0M12 17.7V21" stroke-linecap="round" /></svg>`
            : note.type === "recording-active"
              ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="13" rx="2" /><path d="M9 21h6M12 18v3" stroke-linecap="round" /></svg>`
              : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 4h8l4 4v12H6V4Z" stroke-linejoin="round" /><path d="M9 13h6M9 16h4" stroke-linecap="round" /></svg>`;
          return `<a class="note-row${note.id === selectedId ? " active" : ""}" href="${buildUrl("Mindar_notes.html", { note: note.id })}" data-note-id="${note.id}" data-no-transition>
            <span class="note-type">${icon}</span>
            <span><span class="note-title">${note.title}</span><span class="note-meta">${note.meta}</span></span>
          </a>`;
        })
        .join("");

      noteList.querySelectorAll(".note-row").forEach((row) => {
        row.addEventListener("click", (event) => {
          event.preventDefault();
          renderNoteDetail(row.dataset.noteId);
        });
      });
    }

    function updateRecordingUi() {
      const timerEl = document.getElementById("recordingTimer");
      const dotEl = document.getElementById("recordingDot");
      const waveEl = document.getElementById("recordingWave");
      const pauseBtn = document.getElementById("recordingPauseBtn");
      if (timerEl) timerEl.textContent = formatTimer(recordingSeconds);
      if (dotEl) dotEl.classList.toggle("is-paused", recordingPaused);
      if (waveEl) waveEl.classList.toggle("is-paused", recordingPaused);
      if (pauseBtn) pauseBtn.innerHTML = recordingPaused
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="8,5 19,12 8,19" /></svg> Resume`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 5h3v14H8zM13 5h3v14h-3z" /></svg> Pause`;
    }

    function appendTranscriptLine(line) {
      const host = document.getElementById("recordingTranscript");
      if (!host) return;
      const block = document.createElement("p");
      block.innerHTML = `<strong>${line.speaker}</strong> · ${formatTimer(recordingSeconds)}<br>${line.text}`;
      host.appendChild(block);
      host.scrollTop = host.scrollHeight;
    }

    function startRecordingMode() {
      document.body.classList.add("recording-active");
      recordingSeconds = 0;
      recordingPaused = false;
      transcriptIndex = 0;
      updateRecordingUi();

      const host = document.getElementById("recordingTranscript");
      if (host) host.innerHTML = "<p><em>Listening… live transcript will appear here.</em></p>";

      if (recordingTimer) window.clearInterval(recordingTimer);
      recordingTimer = window.setInterval(() => {
        if (recordingPaused) return;
        recordingSeconds += 1;
        updateRecordingUi();
        if (recordingSeconds % 8 === 0 && transcriptIndex < demoTranscript.length) {
          appendTranscriptLine(demoTranscript[transcriptIndex]);
          transcriptIndex += 1;
        }
      }, 1000);

      history.replaceState(null, "", buildUrl("Mindar_notes.html", { record: "1" }));
    }

    function stopRecordingMode(save) {
      if (recordingTimer) window.clearInterval(recordingTimer);
      recordingTimer = null;
      document.body.classList.remove("recording-active");
      if (save) {
        selectedId = "figma-review";
        rebuildNoteList("all");
        renderNoteDetail("figma-review");
      }
      history.replaceState(null, "", buildUrl("Mindar_notes.html", { note: selectedId }));
    }

    function openLibrarySheet() {
      let backdrop = document.getElementById("librarySheetBackdrop");
      let sheet = document.getElementById("librarySheet");
      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.id = "librarySheetBackdrop";
        backdrop.className = "library-sheet-backdrop";
        sheet = document.createElement("aside");
        sheet.id = "librarySheet";
        sheet.className = "library-sheet";
        sheet.innerHTML = `<div class="library-sheet-head"><strong>Save to Library</strong><button class="icon-button" type="button" id="librarySheetClose" aria-label="Close">×</button></div><div class="library-sheet-body"></div>`;
        document.body.append(backdrop, sheet);
        backdrop.addEventListener("click", closeLibrarySheet);
        sheet.querySelector("#librarySheetClose").addEventListener("click", closeLibrarySheet);
      }

      const body = sheet.querySelector(".library-sheet-body");
      body.innerHTML = Object.values(LIBRARIES)
        .slice(0, 6)
        .map((library) => `<button class="library-sheet-option" type="button" data-save-kb="${library.id}"><span class="owned-library-avatar">${library.avatar}</span><span><strong>${library.title}</strong><span>${library.meta}</span></span></button>`)
        .join("");

      body.querySelectorAll("[data-save-kb]").forEach((button) => {
        button.addEventListener("click", () => {
          closeLibrarySheet();
          navigate(`${library.workbench}?kb=${button.dataset.saveKb}`);
        });
      });

      backdrop.classList.add("open");
      sheet.classList.add("open");
    }

    function closeLibrarySheet() {
      document.getElementById("librarySheetBackdrop")?.classList.remove("open");
      document.getElementById("librarySheet")?.classList.remove("open");
    }

    noteList.querySelectorAll(".note-row").forEach((row, index) => {
      const ids = Object.keys(NOTES);
      row.dataset.noteId = ids[index] || "figma-review";
      row.setAttribute("data-no-transition", "");
      row.href = buildUrl("Mindar_notes.html", { note: row.dataset.noteId });
      row.setAttribute("data-no-transition", "");
      row.addEventListener("click", (event) => {
        event.preventDefault();
        renderNoteDetail(row.dataset.noteId);
      });
    });

    filterOptions.forEach((option) => {
      option.addEventListener("click", () => {
        filterOptions.forEach((item) => item.classList.remove("active"));
        option.classList.add("active");
        const label = option.textContent.trim().split(/\s+/)[0].toLowerCase();
        const filter = label === "recording" ? "recording" : label === "created" ? "created" : "all";
        rebuildNoteList(filter);
      });
    });

    createOptions.forEach((option) => {
      option.addEventListener("click", () => {
        const label = option.textContent.trim().toLowerCase();
        if (label.includes("record")) startRecordingMode();
        else if (label.includes("new note")) {
          selectedId = "mvp-delivery";
          rebuildNoteList("all");
          renderNoteDetail("mvp-delivery");
        }
      });
    });

    addToLibraryBtn?.addEventListener("click", openLibrarySheet);

    noteSyncPill?.addEventListener("click", () => {
      const note = NOTES[selectedId];
      if (note) openNoteAutomationModal(note);
    });

    document.getElementById("noteAutomationCancel")?.addEventListener("click", closeNoteAutomationModal);
    document.getElementById("noteAutomationBackdrop")?.addEventListener("click", (event) => {
      if (event.target === noteAutomationBackdrop) closeNoteAutomationModal();
    });

    document.getElementById("noteAutomationSave")?.addEventListener("click", () => {
      if (NOTES[selectedId]) NOTES[selectedId].live = true;
      setNoteSyncState(true, { paused: false });
      closeNoteAutomationModal();
    });

    document.getElementById("noteAutomationPause")?.addEventListener("click", () => {
      if (!noteSyncEnabled) return;
      noteAutomationPaused = !noteAutomationPaused;
      setNoteSyncState(true, { paused: noteAutomationPaused });
      if (noteAutomationMeta) {
        noteAutomationMeta.innerHTML = enabledMetaHtml(noteSyncEnabled, noteAutomationPaused);
      }
    });

    document.getElementById("noteAutomationDelete")?.addEventListener("click", () => {
      if (NOTES[selectedId]) NOTES[selectedId].live = false;
      setNoteSyncState(false);
      closeNoteAutomationModal();
    });

    document.getElementById("noteAutomationTest")?.addEventListener("click", () => {
      closeNoteAutomationModal();
      navigate("Mind-Automation.html");
    });

    noteAutomationBackdrop?.querySelectorAll("[data-schedule-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        noteAutomationBackdrop.querySelectorAll(".schedule-tab").forEach((item) => {
          item.classList.toggle("active", item === tab);
        });
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && noteAutomationBackdrop?.classList.contains("is-open")) {
        closeNoteAutomationModal();
      }
    });

    document.getElementById("recordingPauseBtn")?.addEventListener("click", () => {
      recordingPaused = !recordingPaused;
      updateRecordingUi();
    });
    document.getElementById("recordingStopBtn")?.addEventListener("click", () => stopRecordingMode(true));
    document.getElementById("recordingDiscardBtn")?.addEventListener("click", () => stopRecordingMode(false));

    if (qs("record") === "1") startRecordingMode();
    else renderNoteDetail(selectedId);

    bindTemplatePicker();
    bindFindReplace();
    bindSourceView();
    initNotesAssistant();
  }

  function libraryCategoryLabel(category) {
    if (category === "private") return "私人";
    if (category === "team") return "团队";
    return "公共";
  }

  function renderLibraryCard(library) {
    const ownerLabel = libraryCategoryLabel(library.category);
    return `
      <a class="owned-library-card" href="${library.workbench}?kb=${library.id}" data-kb-id="${library.id}" data-no-transition style="--cover:url('${library.cover}')">
        <div class="owned-library-body">
          <div class="owned-library-meta">
            <span class="owned-library-avatar">${library.avatar}</span>
            <span class="owned-library-owner">${ownerLabel}</span>
          </div>
          <h3>${library.title}</h3>
          <p>${library.meta}</p>
        </div>
      </a>`;
  }

  function initLibraryPage() {
    const catalog = document.getElementById("libraryCatalog");
    if (!catalog) return;

    const kb = qs("kb");
    if (kb && LIBRARIES[kb]) {
      navigate(`${LIBRARIES[kb].workbench}?kb=${kb}`);
      return;
    }

    catalog.innerHTML = LIBRARY_CATEGORIES.map(({ key, title, desc }) => {
      const items = Object.values(LIBRARIES).filter((library) => library.category === key);
      if (!items.length) return "";

      return `
        <section class="library-category" data-category="${key}">
          <header class="library-category-head">
            <div class="library-category-copy">
              <h2>${title}</h2>
              <p>${desc}</p>
            </div>
            <span class="library-category-count">${items.length}</span>
          </header>
          <div class="library-card-grid">
            ${items.map(renderLibraryCard).join("")}
          </div>
        </section>`;
    }).join("");

    catalog.querySelectorAll(".owned-library-card").forEach((card) => {
      card.addEventListener("click", (event) => {
        event.preventDefault();
        const library = LIBRARIES[card.dataset.kbId];
        if (library) navigate(`${library.workbench}?kb=${library.id}`);
      });
    });
  }

  function initWorkbenchPage() {
    const kbId = qs("kb") || "ai-cro";
    const library = LIBRARIES[kbId] || LIBRARIES["ai-cro"];
    const title = document.querySelector(".kb-title-line h1");
    const identity = document.querySelector(".library-panel-header");

    if (title) title.textContent = library.title;
    if (identity && !document.getElementById("workbenchBackLink")) {
      const back = document.createElement("a");
      back.id = "workbenchBackLink";
      back.className = "workbench-back-link";
      back.href = buildUrl("Mindar-Library.html", { kb: library.id });
      back.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round" /></svg> Back to Library`;
      identity.prepend(back);
    }

    try {
      localStorage.setItem("mindar-active-recent-library", "ai-cro-workspace-v3");
    } catch {
      // Ignore storage failures in the demo shell.
    }
  }

  injectTransitionStyles();
  bindPageTransitions();

  const page = location.pathname.split("/").pop() || "";
  if (page === "Mindar_notes.html") initNotesPage();
  if (page === "Mindar-Library.html") initLibraryPage();
  if (page.startsWith("Mindar-KB-Workbench")) initWorkbenchPage();

  window.MindarDemo = { NOTES, LIBRARIES, LIBRARY_CATEGORIES, navigate, buildUrl };
})();
