(function () {
  const page = location.pathname.split("/").pop() || "Mindar_notes.html";

  const navItems = [
    {
      key: "notes",
      href: "Mindar_notes.html",
      label: "Notes",
      count: "27",
      icon: '<span class="nav-symbol">✎</span>'
    },
    {
      key: "library",
      href: "Mindar-Library.html",
      label: "Library",
      count: "11",
      icon: `
        <span class="nav-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="1.75">
            <rect x="4.5" y="5" width="4" height="14" rx="1.2" />
            <rect x="9.7" y="5" width="4" height="14" rx="1.2" />
            <path d="M15 5.4 17.4 5a1.2 1.2 0 0 1 1.4 1l2 10.9a1.2 1.2 0 0 1-1 1.4l-2.4.4L15 5.4Z" stroke-linejoin="round" />
          </svg>
        </span>
      `
    },
    {
      key: "assistant",
      href: "Mind-Assistant.html",
      label: "Assistant",
      icon: '<span class="nav-symbol">✦</span>'
    },
    {
      key: "automation",
      href: "Mind-Automation.html",
      label: "Automation",
      icon: `
        <span class="nav-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8">
            <path d="M7 8h10M7 16h10M8 4v4M16 4v4M8 16v4M16 16v4" stroke-linecap="round" />
            <rect x="5" y="8" width="14" height="8" rx="2" />
          </svg>
        </span>
      `
    },
    {
      key: "discover",
      href: "mind-discover.html",
      label: "Discover",
      icon: `
        <span class="nav-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="12" r="8" /><path d="m14.8 9.2-2 5-4.8 1.6 2-5 4.8-1.6Z" /></svg>
        </span>
      `
    }
  ];

  const activeByPage = {
    "Mindar_notes.html": "notes",
    "Mindar-Library.html": "library",
    "Mindar-Knowledge-Map.html": "library",
    "Mindar-Files.html": "library",
    "Mindar-KB-Workbench-v3.html": "library",
    "Mind-Assistant.html": "assistant",
    "Mind-Automation.html": "automation",
    "Mind-Automation-Templates.html": "automation",
    "mind-discover.html": "discover"
  };

  const recentLibraries = [
    { key: "ai-cro-workspace-v3", tone: "p3", icon: "A", label: "AI CRO Workspace", href: "Mindar-KB-Workbench-v3.html" }
  ];

  function getActiveRecentKey() {
    const pageMatches = recentLibraries.filter((item) => item.href === page);
    if (!pageMatches.length) return "";

    try {
      const saved = localStorage.getItem("mindar-active-recent-library") || "";
      if (pageMatches.some((item) => item.key === saved)) return saved;
    } catch {
      // Fall back to the first library configured for this page.
    }

    return pageMatches[0].key;
  }

  function injectSharedStyles() {
    if (document.getElementById("mindar-shared-layout-styles")) return;
    const style = document.createElement("style");
    style.id = "mindar-shared-layout-styles";
    style.textContent = `

      .brand-bar {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 12px !important;
        padding: 14px 14px 10px !important;
      }

      .brand {
        display: inline-flex !important;
        align-items: center !important;
        gap: 10px !important;
        min-width: 0 !important;
        color: inherit !important;
        text-decoration: none !important;
      }

      .brand-actions {
        display: inline-flex !important;
        align-items: center !important;
        gap: 4px !important;
      }

      .brand-logo {
        width: 28px !important;
        height: 28px !important;
        border-radius: 8px !important;
        object-fit: contain !important;
      }

      .brand-name {
        font-size: 17px !important;
        font-weight: 700 !important;
        letter-spacing: -0.01em !important;
      }

      .icon-button {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: 30px !important;
        height: 30px !important;
        border: 0 !important;
        border-radius: 9px !important;
        color: #656b75 !important;
        background: transparent !important;
        cursor: pointer !important;
      }

      .icon-button:hover {
        background: var(--hover, #eceef1) !important;
      }

      .expand-mark,
      .toggle-logo {
        display: none;
      }

      .toggle-logo {
        width: 24px !important;
        height: 24px !important;
        border-radius: 7px !important;
        object-fit: contain !important;
      }

      .quick-actions {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 10px !important;
        padding: 10px 14px 14px !important;
        border-bottom: 1px solid var(--line, #e6e7ea) !important;
      }

      .quick-action {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        min-height: 44px !important;
        border: 1px solid var(--line, #e6e7ea) !important;
        border-radius: 12px !important;
        background: #fff !important;
        color: #424852 !important;
        text-decoration: none !important;
      }

      .quick-action:hover {
        background: #fafafa !important;
        border-color: var(--line-strong, #d9dce1) !important;
      }

      .quick-icon {
        width: 20px !important;
        height: 20px !important;
      }

      body.sidebar-collapsed .brand-bar {
        justify-content: center !important;
        padding: 12px 8px 8px !important;
      }

      body.sidebar-collapsed .brand {
        display: none !important;
      }

      body.sidebar-collapsed .brand-actions {
        justify-content: center !important;
      }

      body.sidebar-collapsed .brand-name,
      body.sidebar-collapsed .brand-logo,
      body.sidebar-collapsed .nav-label,
      body.sidebar-collapsed .count-badge,
      body.sidebar-collapsed .group-title,
      body.sidebar-collapsed .group-title-row .icon-button {
        display: none !important;
      }

      body.sidebar-collapsed .collapse-mark {
        display: none !important;
      }

      body.sidebar-collapsed #sidebarToggle svg {
        display: none !important;
      }

      body.sidebar-collapsed #sidebarToggle .toggle-logo {
        display: block !important;
      }

      body.sidebar-collapsed #sidebarToggle:hover .toggle-logo,
      body.sidebar-collapsed #sidebarToggle:focus-visible .toggle-logo {
        display: none !important;
      }

      body.sidebar-collapsed #sidebarToggle:hover svg,
      body.sidebar-collapsed #sidebarToggle:focus-visible svg,
      body.sidebar-collapsed #sidebarToggle:hover .expand-mark,
      body.sidebar-collapsed #sidebarToggle:focus-visible .expand-mark {
        display: block !important;
      }

      body.sidebar-collapsed .quick-actions {
        grid-template-columns: 1fr !important;
        gap: 8px !important;
        padding: 8px 10px 12px !important;
      }

      body.sidebar-collapsed .quick-action {
        min-height: 40px !important;
      }
      .hint-button,
      .quick-action[data-tooltip] {
        position: relative;
      }

      .hint-button::after,
      .quick-action[data-tooltip]::after {
        position: absolute;
        left: 50%;
        bottom: -38px;
        z-index: 80;
        padding: 7px 10px;
        border: 1px solid rgba(26, 28, 34, 0.1);
        border-radius: 8px;
        background: #17181c;
        color: #fff;
        box-shadow: 0 10px 24px rgba(24, 27, 34, 0.16);
        content: attr(data-tooltip);
        font-size: 12px;
        font-weight: 650;
        line-height: 1;
        opacity: 0;
        pointer-events: none;
        transform: translate(-50%, 4px);
        transition: opacity 140ms ease, transform 140ms ease;
        white-space: nowrap;
      }

      .hint-button:hover::after,
      .hint-button:focus-visible::after,
      .quick-action[data-tooltip]:hover::after,
      .quick-action[data-tooltip]:focus-visible::after {
        opacity: 1;
        transform: translate(-50%, 0);
      }

      .support-button svg,
      #sidebarToggle svg {
        color: currentColor;
      }

      .quick-action.audio-action .quick-icon {
        color: currentColor !important;
      }

      .left-scroll {
        flex: 1 !important;
        min-height: 0 !important;
        overflow: auto !important;
        padding: 12px 10px !important;
      }

      .left .group {
        margin: 0 0 18px !important;
        padding-top: 0 !important;
        border-top: 0 !important;
      }

      .group-title-row {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        padding: 0 8px 7px !important;
      }

      .nav-list {
        display: grid !important;
        gap: 2px !important;
        padding: 0 !important;
        margin: 0 !important;
        list-style: none !important;
      }

      .nav-item {
        display: flex !important;
        align-items: center !important;
        gap: 10px !important;
        min-height: 38px !important;
        padding: 0 10px !important;
        border-radius: 10px !important;
        color: #4d535c !important;
        font-size: 14px !important;
        font-weight: 400 !important;
        line-height: normal !important;
        text-decoration: none !important;
      }

      .nav-item.active {
        background: var(--active, #e4e7ec) !important;
        color: #15171b !important;
        font-weight: 650 !important;
      }

      .nav-symbol,
      .nav-icon {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: 20px !important;
        height: 20px !important;
        flex: 0 0 auto !important;
        color: #585f6b !important;
        font-size: 14px !important;
        font-weight: 400 !important;
        line-height: normal !important;
      }

      .nav-icon svg {
        width: 19px !important;
        height: 19px !important;
        stroke: currentColor !important;
      }

      body.sidebar-collapsed .primary-group .nav-item {
        justify-content: center !important;
        gap: 0 !important;
        padding: 0 !important;
      }

      .nav-label {
        min-width: 0 !important;
        flex: 0 1 auto !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        white-space: nowrap !important;
        font-size: 14px !important;
        font-weight: inherit !important;
        line-height: normal !important;
      }

      .count-badge {
        min-width: 22px !important;
        margin-left: auto !important;
        padding: 2px 7px !important;
        border-radius: 999px;
        background: var(--badge, #e7e9ed) !important;
        color: #6f7580 !important;
        font-size: 11px !important;
        font-weight: 650 !important;
        line-height: normal !important;
        text-align: center !important;
      }

      .project-icon {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: 20px !important;
        height: 20px !important;
        border-radius: 7px !important;
        color: #fff !important;
        font-size: 11px !important;
        font-weight: 700 !important;
        line-height: normal !important;
        flex: 0 1 auto !important;
      }

      .project-icon.p1 { background: #6f63d8 !important; }
      .project-icon.p2 { background: #d06a8b !important; }
      .project-icon.p3 { background: #2d9b7b !important; }
      .project-icon.p4 { background: #c88335 !important; }

      .recent-library-row {
        position: relative;
      }

      .recent-library-row .nav-item {
        padding-right: 38px !important;
      }

      .recent-pin {
        position: absolute;
        top: 50%;
        right: 8px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: #7b808a;
        cursor: pointer;
        opacity: 0;
        transform: translateY(-50%);
        transition: opacity 140ms ease, background 140ms ease, color 140ms ease;
      }

      .recent-library-row:hover .recent-pin,
      .recent-library-row .recent-pin:focus-visible {
        opacity: 1;
      }

      .recent-pin:hover {
        background: var(--hover, #eceef1);
        color: #242831;
      }

      .recent-pin svg {
        width: 16px;
        height: 16px;
      }

      .recents-group .group-title {
        color: #8a9099 !important;
        font-size: 11px !important;
        font-weight: 650 !important;
        letter-spacing: 0;
        text-transform: none;
      }

      .recents-toggle svg {
        transition: transform 140ms ease;
      }

      .recents-group.is-collapsed {
        margin-bottom: 10px !important;
      }

      .recents-group.is-collapsed .recents-list {
        display: none !important;
      }

      .recents-group.is-collapsed .recents-toggle svg {
        transform: rotate(-90deg);
      }

      .left-footer {
        display: grid;
        gap: 5px;
        border-top: 0 !important;
        padding: 7px 12px 9px;
      }

      .share-earn-button {
        display: grid;
        grid-template-columns: 24px minmax(0, 1fr) 14px;
        align-items: center;
        gap: 9px;
        min-height: 34px;
        width: 100%;
        padding: 3px 8px;
        border: 0;
        border-radius: 10px;
        background: transparent;
        color: var(--text, #1d1f24);
        cursor: pointer;
        text-align: left;
      }

      .share-earn-button:hover {
        background: rgba(24, 27, 34, 0.035);
      }

      .share-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        color: #d84b4b;
      }

      .share-copy strong,
      .account-name {
        display: block;
        overflow: hidden;
        color: var(--text, #1d1f24);
        font-size: 13px;
        font-weight: 660;
        line-height: 1.15;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .share-copy span {
        display: block;
        margin-top: 3px;
        overflow: hidden;
        color: #969ba5;
        font-size: 11.5px;
        font-weight: 500;
        line-height: 1.15;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .share-chevron {
        color: #c5c9d0;
      }

      .account-card {
        display: grid;
        grid-template-columns: 30px minmax(0, 1fr) auto;
        align-items: center;
        gap: 9px;
        min-height: 40px;
        padding: 3px 8px;
      }

      .account-card .user-avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        border-radius: 999px;
        background: var(--blue, #3b6fdc);
        box-shadow: none;
        color: #fff;
        font-size: 13px;
        font-weight: 700;
      }

      .account-icon {
        display: none;
      }

      .upgrade-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 28px;
        padding: 0 12px;
        border: 0;
        border-radius: 999px;
        background: var(--blue, #3b6fdc);
        color: #fff;
        cursor: pointer;
        font: inherit;
        font-size: 12px;
        font-weight: 660;
        white-space: nowrap;
      }

      .upgrade-button:hover {
        background: #315fc1;
      }

      body.sidebar-collapsed .support-button,
      body.sidebar-collapsed .account-copy,
      body.sidebar-collapsed .upgrade-button,
      body.sidebar-collapsed .recent-pin {
        display: none !important;
      }

      body.sidebar-collapsed .left-footer {
        justify-items: center;
        gap: 8px;
        padding: 8px 10px 10px;
      }

      body.sidebar-collapsed .share-earn-button {
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
        width: 40px;
        min-height: 40px;
        padding: 0;
        border-radius: 11px;
      }

      body.sidebar-collapsed .share-copy,
      body.sidebar-collapsed .share-chevron {
        display: none !important;
      }

      body.sidebar-collapsed .share-icon {
        width: 20px;
        height: 20px;
      }

      body.sidebar-collapsed .account-card {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        min-height: 40px;
        padding: 0;
        border-radius: 11px;
      }

      body.sidebar-collapsed .account-card:hover {
        background: rgba(24, 27, 34, 0.035);
      }

      body.sidebar-collapsed .account-card .user-avatar {
        width: 20px;
        height: 20px;
        border-radius: 0;
        background: transparent;
        color: #8b929e;
        font-size: 0;
      }

      body.sidebar-collapsed .account-card .avatar-letter {
        display: none;
      }

      body.sidebar-collapsed .account-card .account-icon {
        display: block;
        width: 19px;
        height: 19px;
      }

      .notes-ai-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        padding: 14px 16px 12px;
        border-bottom: 1px solid rgba(24, 27, 34, 0.08);
        background: #fff;
      }

      .notes-ai-heading { min-width: 0; }

      .notes-ai-eyebrow {
        margin: 0;
        color: #0f766e;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .notes-ai-title {
        margin: 2px 0 0;
        font-size: 15px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }

      .notes-ai-scope {
        margin: 4px 0 0;
        overflow: hidden;
        color: #7b808a;
        font-size: 12px;
        line-height: 1.35;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .notes-ai-body {
        flex: 1;
        min-height: 0;
        overflow: auto;
        background: #fff;
      }

      .notes-ai-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 28px 20px 18px;
        text-align: center;
      }

      .notes-ai-avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 72px;
        height: 72px;
        margin-bottom: 12px;
        border-radius: 999px;
        background: linear-gradient(180deg, #f4fbf9 0%, #e7f5f1 100%);
        color: #0f766e;
        font-size: 28px;
        box-shadow: inset 0 0 0 1px rgba(15, 118, 110, 0.08);
      }

      .notes-ai-empty h3 {
        margin: 0;
        font-size: 15px;
        font-weight: 700;
      }

      .notes-ai-empty > p {
        max-width: 260px;
        margin: 8px 0 18px;
        color: #7b808a;
        font-size: 13px;
        line-height: 1.55;
      }

      .notes-ai-prompts {
        display: grid;
        gap: 8px;
        width: 100%;
      }

      .notes-ai-prompt {
        width: 100%;
        padding: 12px 14px;
        border: 1px solid rgba(24, 27, 34, 0.08);
        border-radius: 14px;
        background: #fbfbfc;
        color: #17181c;
        cursor: pointer;
        font: inherit;
        font-size: 13px;
        font-weight: 650;
        text-align: left;
      }

      .notes-ai-prompt:hover { background: #f1f2f4; }

      .notes-ai-thread {
        display: grid;
        gap: 12px;
        padding: 16px;
      }

      .notes-ai-message {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-width: 92%;
      }

      .notes-ai-message.is-user { margin-left: auto; align-items: flex-end; }
      .notes-ai-message.is-ai { align-items: flex-start; }

      .notes-ai-bubble {
        padding: 12px 14px;
        border-radius: 18px;
        font-size: 13px;
        line-height: 1.55;
      }

      .notes-ai-message.is-user .notes-ai-bubble {
        border-bottom-right-radius: 6px;
        background: #52525b;
        color: #fff;
      }

      .notes-ai-message.is-ai .notes-ai-bubble {
        border: 1px solid rgba(24, 27, 34, 0.08);
        border-bottom-left-radius: 6px;
        background: #fff;
        box-shadow: 0 1px 2px rgba(24, 27, 34, 0.04);
      }

      .notes-ai-footer {
        flex: 0 0 auto;
        padding: 10px 12px 12px;
        border-top: 1px solid rgba(24, 27, 34, 0.08);
        background: #fff;
      }

      .notes-ai-auto-apply {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        margin-bottom: 8px;
        color: #7b808a;
        font-size: 12px;
      }

      .notes-ai-switch {
        position: relative;
        width: 28px;
        height: 16px;
        border: 0;
        border-radius: 999px;
        background: #d4d4d8;
        cursor: pointer;
      }

      .notes-ai-switch.is-on { background: #10b981; }

      .notes-ai-switch::after {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #fff;
        transition: transform 160ms ease;
      }

      .notes-ai-switch.is-on::after { transform: translateX(12px); }

      .notes-ai-composer {
        padding: 12px 12px 10px;
        border: 1px solid rgba(24, 27, 34, 0.12);
        border-radius: 16px;
        background: #fff;
      }

      .notes-ai-composer textarea {
        width: 100%;
        min-height: 44px;
        border: 0;
        resize: none;
        background: transparent;
        color: #17181c;
        font: inherit;
        font-size: 14px;
        line-height: 1.5;
        outline: none;
      }

      .notes-ai-composer textarea::placeholder { color: #9aa0aa; }

      .notes-ai-composer-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 8px;
      }

      .notes-ai-composer-left { display: flex; gap: 6px; }

      .notes-ai-icon-btn,
      .notes-ai-send {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: 0;
        background: transparent;
        color: #707682;
        cursor: pointer;
      }

      .notes-ai-icon-btn {
        width: 28px;
        height: 28px;
        border-radius: 8px;
        font-size: 16px;
      }

      .notes-ai-icon-btn:hover { background: #f1f2f4; }

      .notes-ai-send {
        width: 32px;
        height: 32px;
        border-radius: 999px;
        background: #17181c;
        color: #fff;
      }

      .composer-wrap {
        flex: 0 0 auto;
        padding: 14px 12px 12px;
        border-top: 1px solid rgba(24, 27, 34, 0.08);
        background: #fff;
      }

      .chat-composer {
        border: 1px solid #dfe4ec;
        border-radius: 16px;
        background: #fff;
        box-shadow: 0 10px 24px rgba(24, 27, 34, 0.06), 0 1px 0 rgba(255, 255, 255, 0.9) inset;
      }

      .chat-composer .composer-input {
        min-height: 52px;
        padding: 14px 14px 4px;
        color: #9aa0aa;
        font-size: 14px;
        line-height: 1.5;
      }

      .composer-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 40px;
        padding: 0 10px 10px 14px;
        color: #8b929e;
        font-size: 11px;
        font-weight: 650;
        letter-spacing: 0.01em;
      }

      .composer-context {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 24px;
        padding: 0 8px;
        border-radius: 999px;
        background: #f2f5fa;
        color: #66707e;
      }

      .composer-context-dot {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: #4caf7d;
      }

      .chat-composer .send-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border: 0;
        border-radius: 999px;
        background: var(--blue, #3b6fdc);
        color: #fff;
        cursor: pointer;
        box-shadow: 0 6px 14px rgba(59, 111, 220, 0.28);
        transition: background 160ms ease, box-shadow 160ms ease, transform 160ms ease;
      }

      .chat-composer .send-button:hover {
        background: #3568d4;
        box-shadow: 0 8px 18px rgba(59, 111, 220, 0.32);
        transform: translateY(-1px);
      }

      .chat-composer .send-button:active {
        transform: translateY(0);
      }

      .assistant-home .chat-composer {
        margin-top: 8px;
      }
    `;
    document.head.appendChild(style);
  }

  function renderLeftNav() {
    const active = activeByPage[page] || "";
    const activeRecent = getActiveRecentKey();
    return `
      <div class="brand-bar">
        <a href="index.html" class="brand" aria-label="Mindar home">
          <img class="brand-logo" src="./logo/logo.webp" alt="Mindar logo" />
          <span class="brand-name">Mindar</span>
        </a>
        <div class="brand-actions">
          <button class="icon-button hint-button support-button" type="button" aria-label="Search" data-tooltip="Search">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4 4" stroke-linecap="round" />
            </svg>
          </button>
          <button class="icon-button hint-button" id="sidebarToggle" type="button" aria-label="Collapse sidebar" aria-pressed="false" data-tooltip="Collapse sidebar">
            <img class="toggle-logo" src="./logo/logo.webp" alt="" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke-width="1.8">
              <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" />
              <path class="collapse-mark" d="M9 4v16M15 9l-3 3 3 3" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
              <path class="expand-mark" d="M9 4v16M12 9l3 3-3 3" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div class="quick-actions">
        <a class="quick-action" href="Mindar_notes.html?note=mvp-delivery" aria-label="New Note" data-tooltip="New Note">
          <svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85">
            <path d="M12 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11A2.5 2.5 0 0 0 20 17.5V12" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M16.2 4.8a1.9 1.9 0 0 1 2.7 2.7l-7.6 7.6-3.3.9.9-3.3 7.3-7.9Z" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
        <a class="quick-action audio-action" href="Mindar_notes.html?record=1" aria-label="Record" data-tooltip="Record">
          <svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
            <rect x="9" y="3.5" width="6" height="11" rx="3" />
            <path d="M5.8 11.5a6.2 6.2 0 0 0 12.4 0M12 17.7V21M8.8 21h6.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
        <a class="quick-action" href="Mindar-Library.html" aria-label="New library" data-tooltip="New library">
          <svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="4.5" y="5" width="4" height="14" rx="1.2" />
            <rect x="9.7" y="5" width="4" height="14" rx="1.2" />
            <path d="M15 5.4 17.4 5a1.2 1.2 0 0 1 1.4 1l2 10.9a1.2 1.2 0 0 1-1 1.4l-2.4.4L15 5.4Z" stroke-linejoin="round" />
            <path d="M18.5 8.5v5M16 11h5" stroke-linecap="round" />
          </svg>
        </a>
      </div>

      <div class="left-scroll">
        <section class="group primary-group">
          <ul class="nav-list">
            ${navItems
              .map(
                (item) => `
                  <li>
                    <a href="${item.href}" class="nav-item${active === item.key ? " active" : ""}">
                      ${item.icon}
                      <span class="nav-label">${item.label}</span>
                      ${item.count ? `<span class="count-badge">${item.count}</span>` : ""}
                    </a>
                  </li>
                `
              )
              .join("")}
          </ul>
        </section>

        <section class="group recents-group">
          <div class="group-title-row">
            <div class="group-title">Recent libraries</div>
            <button class="icon-button recents-toggle" type="button" aria-label="Collapse recent libraries" aria-expanded="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </div>
          <ul class="nav-list recents-list">
            ${recentLibraries.map(({ key, tone, icon, label, href }) => `
              <li class="recent-library-row">
                <a href="${href}" class="nav-item${activeRecent === key ? " active" : ""}" data-recent-library="${key}"><span class="project-icon ${tone}">${icon}</span><span class="nav-label">${label}</span></a>
                <button class="recent-pin" type="button" aria-label="Pin ${label}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M12 17v5" stroke-linecap="round" />
                    <path d="M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V17h14v-1.8a2 2 0 0 0-1.1-1.7l-1.8-.9a2 2 0 0 1-1.1-1.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1v3.8Z" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>
              </li>
            `).join("")}
          </ul>
        </section>
      </div>

      <div class="left-footer">
        <button class="share-earn-button" type="button" aria-label="Share and earn credits">
          <span class="share-icon" aria-hidden="true">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55">
              <path d="M20 12v8H4v-8M3 8h18v4H3V8ZM12 20V8M12 8H8.5A2.5 2.5 0 1 1 12 5.5V8ZM12 8h3.5A2.5 2.5 0 1 0 12 5.5V8Z" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span class="share-copy">
            <strong>Share & Earn</strong>
            <span>Get 1,000 Credits each</span>
          </span>
          <svg class="share-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="m9 6 6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <div class="account-card">
          <div class="user-avatar">
            <span class="avatar-letter">N</span>
            <svg class="account-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
              <circle cx="12" cy="8" r="3.2" />
              <path d="M5.8 19a6.2 6.2 0 0 1 12.4 0" stroke-linecap="round" />
            </svg>
          </div>
          <div class="account-copy">
            <div class="account-name">nova eve</div>
          </div>
          <button class="upgrade-button" type="button">Upgrade</button>
        </div>
      </div>
    `;
  }

  function renderNotesAssistant() {
    return `
      <div class="notes-ai-header">
        <div class="notes-ai-heading">
          <p class="notes-ai-eyebrow">Notes</p>
          <h2 class="notes-ai-title">AI writing</h2>
          <p class="notes-ai-scope" id="notesAiScope">Figma collaboration platform efficiency review</p>
        </div>
        <div class="top-actions">
          <button class="icon-button" type="button" aria-label="New chat" id="notesAiNewChat">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M4 5h16v11H8l-4 4V5Z" stroke-linejoin="round" />
              <path d="M12 8v5M9.5 10.5h5" stroke-linecap="round" />
            </svg>
          </button>
          <button class="icon-button" type="button" aria-label="History" id="notesAiHistory">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M5 12a7 7 0 1 0 2-4.9L5 9" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M5 5v4h4M12 8v4l3 2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button class="icon-button" id="assistantToggle" type="button" aria-label="Collapse assistant" aria-pressed="false">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path d="M15 4v16M9 9l3 3-3 3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div class="notes-ai-body" id="notesAiBody">
        <div class="notes-ai-empty" id="notesAiEmpty">
          <div class="notes-ai-avatar" aria-hidden="true">✦</div>
          <h3>Hi, I'm Mindar</h3>
          <p>Refine this note, expand bullet points, or pull action items without leaving the page.</p>
          <div class="notes-ai-prompts">
            <button class="notes-ai-prompt" type="button" data-ai-prompt="Polish the summary and make it more concise.">Polish this note</button>
            <button class="notes-ai-prompt" type="button" data-ai-prompt="Expand the summary into structured bullet points.">Expand into bullets</button>
            <button class="notes-ai-prompt" type="button" data-ai-prompt="Extract action items with owners and next steps.">Extract action items</button>
            <button class="notes-ai-prompt" type="button" data-ai-prompt="Turn this note into a follow-up email draft.">Draft follow-up email</button>
          </div>
        </div>
        <div class="notes-ai-thread" id="notesAiThread" hidden></div>
      </div>

      <div class="notes-ai-footer">
        <label class="notes-ai-auto-apply">
          <button class="notes-ai-switch is-on" type="button" role="switch" aria-checked="true" id="notesAiAutoApply"></button>
          <span>Auto-apply to note</span>
        </label>
        <div class="notes-ai-composer">
          <textarea id="notesAiInput" rows="2" placeholder="Refine this note or ask for a rewrite…"></textarea>
          <div class="notes-ai-composer-bar">
            <div class="notes-ai-composer-left">
              <button class="notes-ai-icon-btn" type="button" aria-label="Attach file">＋</button>
              <button class="notes-ai-icon-btn" type="button" aria-label="Mention library">@</button>
            </div>
            <button class="notes-ai-send" type="button" id="notesAiSend" aria-label="Send">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5M5 12l7-7 7 7" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderAssistant() {
    return `
      <div class="right-topbar">
        <div class="chat-title">
          <span class="nav-symbol">✦</span>
          <span>Assistant</span>
        </div>
        <div class="top-actions">
          <button class="icon-button" type="button" aria-label="New chat">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M4 5h16v11H8l-4 4V5Z" stroke-linejoin="round" />
              <path d="M12 8v5M9.5 10.5h5" stroke-linecap="round" />
            </svg>
          </button>
          <button class="icon-button" type="button" aria-label="History">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M5 12a7 7 0 1 0 2-4.9L5 9" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M5 5v4h4M12 8v4l3 2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button class="icon-button" id="assistantToggle" type="button" aria-label="Collapse assistant" aria-pressed="false">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path d="M15 4v16M9 9l3 3-3 3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div class="assistant-body">
        <div class="knowledge-overview">
          <div class="knowledge-card">
            <div class="knowledge-card-head">
              <div class="knowledge-card-title">
                Knowledge Overview
                <span class="spark">✦</span>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <path d="m7 14 5-5 5 5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="knowledge-card-body">
              Knowledge overview is not available yet. Try asking Assistant.
            </div>
          </div>

          <div class="knowledge-summary-tile">
            <span class="knowledge-summary-icon">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <path d="M6 4h9l3 3v13H6V4Z" stroke-linejoin="round" />
                <path d="M15 4v4h4M9 12h6M9 15h4" stroke-linecap="round" />
              </svg>
            </span>
            Knowledge Summary
          </div>
        </div>

        <h3 class="side-section-title">Suggestions</h3>
        <div class="prompt-list">
          <div class="prompt-card">
            <strong>Find decisions</strong>
            <span>Extract product, design, and workflow decisions from this recording.</span>
          </div>
          <div class="prompt-card">
            <strong>Create action items</strong>
            <span>Turn the discussion into owners, tasks, and next steps.</span>
          </div>
          <div class="prompt-card">
            <strong>Add to Library</strong>
            <span>Save the relevant insights into a selected knowledge library.</span>
          </div>
        </div>
      </div>

      <div class="composer-wrap">
        <div class="chat-composer">
          <div class="composer-input">Plan, summarize, or organize knowledge...</div>
          <div class="composer-footer">
            <span class="composer-context"><span class="composer-context-dot" aria-hidden="true"></span>Workspace</span>
            <button class="send-button" type="button" aria-label="Send"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
          </div>
        </div>
      </div>
    `;
  }

  injectSharedStyles();

  const left = document.querySelector("[data-shared-left]");
  if (left) {
    left.innerHTML = renderLeftNav();
  }

  const right = document.querySelector("[data-shared-assistant]");
  if (right) {
    right.innerHTML = page === "Mindar_notes.html" ? renderNotesAssistant() : renderAssistant();
  }

  const fabHost = document.querySelector("[data-shared-assistant-fab]");
  if (fabHost) {
    fabHost.outerHTML = `
      <button class="assistant-fab" id="assistantFab" type="button" aria-label="Open assistant">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M15 4v16M12 9l-3 3 3 3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    `;
  }

  const recentsToggle = document.querySelector(".recents-toggle");
  if (recentsToggle) {
    recentsToggle.addEventListener("click", () => {
      const group = recentsToggle.closest(".recents-group");
      if (!group) return;

      const collapsed = group.classList.toggle("is-collapsed");
      recentsToggle.setAttribute("aria-expanded", String(!collapsed));
      recentsToggle.setAttribute("aria-label", collapsed ? "Expand recent libraries" : "Collapse recent libraries");
    });
  }

  document.querySelectorAll("[data-recent-library]").forEach((item) => {
    item.addEventListener("click", () => {
      try {
        localStorage.setItem("mindar-active-recent-library", item.dataset.recentLibrary || "");
      } catch {
        // Keep the prototype usable when storage is unavailable.
      }

      document.querySelectorAll(".primary-group .nav-item, .recents-list .nav-item").forEach((navItem) => {
        navItem.classList.toggle("active", navItem === item);
      });
    });
  });

  function bindShellControls() {
    const sidebarToggle = document.getElementById("sidebarToggle");
    if (sidebarToggle && !sidebarToggle.dataset.shellBound) {
      sidebarToggle.dataset.shellBound = "1";
      sidebarToggle.addEventListener("click", () => {
        const collapsed = document.body.classList.toggle("sidebar-collapsed");
        sidebarToggle.setAttribute("aria-pressed", String(collapsed));
        sidebarToggle.setAttribute(
          "aria-label",
          collapsed ? "Expand sidebar" : "Collapse sidebar"
        );
      });
    }

    const assistantToggle = document.getElementById("assistantToggle");
    if (assistantToggle && !assistantToggle.dataset.shellBound) {
      assistantToggle.dataset.shellBound = "1";
      assistantToggle.addEventListener("click", () => {
        document.body.classList.add("assistant-collapsed");
        document.body.classList.remove("assistant-open");
        assistantToggle.setAttribute("aria-pressed", "true");
      });
    }

    const assistantFab = document.getElementById("assistantFab");
    if (assistantFab && !assistantFab.dataset.shellBound) {
      assistantFab.dataset.shellBound = "1";
      assistantFab.addEventListener("click", () => {
        document.body.classList.add("assistant-open");
        document.body.classList.remove("assistant-collapsed");
        assistantToggle?.setAttribute("aria-pressed", "false");
      });
    }
  }

  bindShellControls();
})();
