export default function Styles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@400;500;600;700&display=swap');

      :root {
        --ink: #1a1817;
        --ink-soft: #4a4541;
        --ink-mute: #8a847e;
        --cream: #f6f1ea;
        --cream-deep: #ede5d8;
        --paper: #fbf8f3;
        --line: #e0d6c4;
        --line-strong: #c8bba3;
        --accent: #B88C63;
        --accent-deep: #8d6843;
        --accent-soft: rgba(184, 140, 99, 0.12);
        --success: #4a7c59;
        --warn: #b85c3a;
      }
      * { box-sizing: border-box; }
      .app {
        min-height: 100vh;
        background: var(--paper);
        color: var(--ink);
        font-family: 'Inter', -apple-system, system-ui, sans-serif;
        font-feature-settings: 'ss01', 'cv11';
        font-size: 14px;
      }
      .boot { display: flex; align-items: center; gap: 8px; padding: 40px; color: var(--ink-mute); }
      .spin { animation: spin 0.8s linear infinite; }
      @keyframes spin { to { transform: rotate(360deg); } }

      /* TOPBAR */
      .topbar {
        display: flex; align-items: center; justify-content: space-between;
        padding: 16px 28px;
        border-bottom: 1px solid var(--line);
        background: var(--cream);
        position: sticky; top: 0; z-index: 20;
      }
      .brand { display: flex; align-items: center; gap: 12px; }
      .brand-mark {
        width: 36px; height: 36px;
        background: linear-gradient(135deg, var(--ink) 0%, #2a2521 100%);
        color: var(--paper);
        display: flex; align-items: center; justify-content: center;
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 20px; font-style: italic; font-weight: 600;
        border-radius: 4px;
      }
      .brand-name {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 19px; font-weight: 600; letter-spacing: -0.01em;
      }
      .brand-sub { font-size: 11px; color: var(--ink-mute); letter-spacing: 0.04em; text-transform: uppercase; }
      .topbar-right { display: flex; align-items: center; gap: 10px; }
      .navbtn {
        display: flex; align-items: center; gap: 6px;
        padding: 7px 12px; background: transparent;
        border: 1px solid transparent; border-radius: 6px;
        color: var(--ink-soft); cursor: pointer;
        font-size: 13px; font-weight: 500; font: inherit;
        transition: all 0.15s ease;
      }
      .navbtn:hover { background: rgba(0,0,0,0.04); }
      .navbtn.on { background: var(--ink); color: var(--paper); }
      .author-tag {
        display: flex; align-items: center; gap: 6px;
        padding: 6px 10px;
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 999px; color: var(--ink-soft);
      }
      .author-input {
        background: none; border: none; outline: none;
        font: inherit; color: var(--ink); width: 90px; font-size: 12px;
      }

      /* MAIN */
      .main { max-width: 1400px; margin: 0 auto; padding: 32px 28px 80px; }

      /* PAGE HEADERS */
      .list-header {
        display: flex; justify-content: space-between; align-items: flex-end;
        margin-bottom: 24px;
      }
      .page-title {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 38px; font-weight: 600;
        letter-spacing: -0.02em; line-height: 1.1; margin: 0;
      }
      .page-sub { color: var(--ink-mute); margin: 6px 0 0; font-size: 14px; }

      /* BUTTONS */
      .btn-primary {
        display: inline-flex; align-items: center; gap: 7px;
        padding: 9px 16px;
        background: var(--ink); color: var(--paper);
        border: none; border-radius: 6px;
        font: inherit; font-size: 13px; font-weight: 500;
        cursor: pointer; transition: all 0.15s ease;
      }
      .btn-primary:hover:not(:disabled) { background: #2f2823; transform: translateY(-1px); }
      .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }
      .btn-secondary {
        display: inline-flex; align-items: center; gap: 7px;
        padding: 8px 14px;
        background: var(--paper); color: var(--ink);
        border: 1px solid var(--line-strong); border-radius: 6px;
        font: inherit; font-size: 13px; font-weight: 500;
        cursor: pointer; transition: all 0.15s ease;
      }
      .btn-secondary:hover:not(:disabled) { background: var(--cream); border-color: var(--ink); }
      .btn-secondary:disabled { opacity: 0.4; cursor: not-allowed; }
      .btn-ghost {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 8px 12px; background: transparent;
        border: none; color: var(--ink-soft);
        font: inherit; font-size: 13px; cursor: pointer; border-radius: 4px;
      }
      .btn-ghost:hover { background: var(--cream); color: var(--ink); }
      .btn-small {
        display: inline-flex; align-items: center; gap: 5px;
        padding: 6px 10px; background: var(--paper);
        border: 1px solid var(--line); border-radius: 5px;
        font: inherit; font-size: 12px; cursor: pointer;
        transition: all 0.15s ease;
      }
      .btn-small:hover:not(:disabled) { background: var(--cream); border-color: var(--ink-soft); }
      .btn-small:disabled { opacity: 0.4; cursor: not-allowed; }
      .icon-btn {
        padding: 6px; background: transparent; border: none;
        color: var(--ink-mute); cursor: pointer; border-radius: 4px;
        transition: all 0.15s ease;
      }
      .icon-btn:hover { background: var(--cream); color: var(--ink); }

      /* KANBAN */
      .kanban {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
        height: calc(100vh - 220px);
        min-height: 300px;
      }
      .kanban-col {
        background: var(--cream);
        border-radius: 10px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        min-height: 0;
        transition: background 0.15s ease, box-shadow 0.15s ease;
      }
      .kanban-col-over {
        background: var(--cream-deep);
        box-shadow: inset 0 0 0 2px var(--accent);
      }
      .kanban-col-header {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 4px 12px;
        border-bottom: 1px solid var(--line);
        margin-bottom: 12px;
      }
      .kanban-col-dot {
        width: 8px; height: 8px;
        border-radius: 50%;
      }
      .status-dot-brouillon { background: var(--ink-mute); }
      .status-dot-valide { background: var(--success); }
      .status-dot-publie { background: var(--accent-deep); }
      .status-dot-archive { background: #999; }
      .kanban-col-title {
        font-size: 13px;
        font-weight: 600;
        color: var(--ink);
      }
      .kanban-col-count {
        font-size: 11px;
        color: var(--ink-mute);
        background: var(--paper);
        padding: 1px 7px;
        border-radius: 10px;
        font-weight: 500;
      }
      .kanban-col-body {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-height: 0;
        overflow-y: auto;
        padding-right: 4px;
      }
      .kanban-col-body::-webkit-scrollbar {
        width: 4px;
      }
      .kanban-col-body::-webkit-scrollbar-track {
        background: transparent;
      }
      .kanban-col-body::-webkit-scrollbar-thumb {
        background: var(--line);
        border-radius: 4px;
      }
      .kanban-col-body::-webkit-scrollbar-thumb:hover {
        background: var(--ink-mute);
      }
      .kanban-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 32px 12px;
        color: var(--ink-mute);
        font-size: 12px;
      }
      .kanban-card {
        position: relative;
        background: var(--paper);
        border: 1px solid var(--line);
        border-radius: 8px;
        overflow: hidden;
        cursor: grab;
        flex-shrink: 0;
        transition: all 0.15s ease;
      }
      .kanban-card:hover {
        border-color: var(--accent);
        box-shadow: 0 4px 12px -4px rgba(0,0,0,0.1);
      }
      .kanban-card:active { cursor: grabbing; }
      .kanban-card-dragging {
        opacity: 0.4;
        transform: rotate(2deg);
      }
      .kanban-card-thumb {
        height: 80px;
        background-size: cover;
        background-position: center;
        border-bottom: 1px solid var(--line);
      }
      .kanban-card-body {
        padding: 10px 12px 12px;
      }
      .kanban-card-title {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 14px;
        font-weight: 500;
        margin: 0 0 8px;
        line-height: 1.3;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .kanban-card-meta {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        color: var(--ink-mute);
      }
      .kanban-card-meta span {
        display: inline-flex;
        align-items: center;
        gap: 3px;
      }
      .kanban-card-delete {
        position: absolute;
        top: 6px;
        right: 6px;
        padding: 4px;
        background: var(--paper);
        border: 1px solid var(--line);
        border-radius: 4px;
        color: var(--ink-mute);
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.15s ease;
      }
      .kanban-card:hover .kanban-card-delete { opacity: 1; }
      .kanban-card-delete:hover { color: #c0392b; border-color: #c0392b; }

      .post-card-targets { display: flex; gap: 4px; margin-bottom: 8px; min-height: 20px; }
      .target-pill {
        width: 20px; height: 20px;
        display: flex; align-items: center; justify-content: center;
        border-radius: 4px; color: #fff;
      }

      .status {
        font-size: 10px; letter-spacing: 0.06em; text-transform: uppercase;
        font-weight: 600; padding: 3px 8px; border-radius: 3px;
      }
      .status-brouillon { background: var(--cream-deep); color: var(--ink-soft); }
      .status-valide { background: rgba(74, 124, 89, 0.15); color: var(--success); }
      .status-publie { background: var(--accent-soft); color: var(--accent-deep); }
      .status-archive { background: rgba(0,0,0,0.06); color: var(--ink-mute); }

      @media (max-width: 900px) {
        .kanban {
          grid-template-columns: 1fr 1fr;
        }
      }
      @media (max-width: 600px) {
        .kanban {
          grid-template-columns: 1fr;
        }
      }

      /* EMPTY */
      .empty {
        text-align: center; padding: 80px 20px;
        background: var(--cream); border: 1px dashed var(--line-strong);
        border-radius: 8px; color: var(--ink-mute);
      }
      .empty-title {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 22px; color: var(--ink); margin-top: 16px;
      }
      .empty-sub { margin: 6px 0 20px; }
      .empty-inline {
        padding: 40px; text-align: center;
        color: var(--ink-mute); background: var(--cream);
        border-radius: 8px; border: 1px dashed var(--line);
      }

      /* EDITOR */
      .editor-topbar {
        display: flex; align-items: center; gap: 16px;
        padding-bottom: 20px; border-bottom: 1px solid var(--line);
        margin-bottom: 24px;
      }
      .editor-title-wrap { flex: 1; }
      .editor-title {
        width: 100%; background: none; border: none; outline: none;
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 28px; font-weight: 600; color: var(--ink);
        letter-spacing: -0.02em;
      }
      .editor-title::placeholder { color: var(--ink-mute); font-style: italic; font-weight: 400; }
      .editor-actions { display: flex; gap: 10px; align-items: center; }
      .status-select {
        padding: 7px 10px; background: var(--paper);
        border: 1px solid var(--line); border-radius: 5px;
        font: inherit; font-size: 12px; color: var(--ink);
        cursor: pointer;
      }

      /* STEP RAIL */
      .step-rail {
        display: flex; gap: 8px; margin-bottom: 24px;
        padding: 6px; background: var(--cream); border-radius: 8px;
      }
      .step {
        flex: 1; display: flex; align-items: center; gap: 10px;
        padding: 10px 16px; background: transparent;
        border: none; border-radius: 5px; cursor: pointer;
        font: inherit; color: var(--ink-soft); text-align: left;
        transition: all 0.15s ease;
      }
      .step:hover { background: rgba(0,0,0,0.03); }
      .step-on { background: var(--paper); color: var(--ink); box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
      .step-num {
        width: 24px; height: 24px; border-radius: 50%;
        background: var(--ink); color: var(--paper);
        display: flex; align-items: center; justify-content: center;
        font-size: 12px; font-weight: 600; flex-shrink: 0;
      }
      .step-on .step-num { background: var(--accent); }
      .step-label { font-size: 13px; font-weight: 500; }

      /* PANEL */
      .panel {
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 10px; padding: 32px;
      }
      .panel-grid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 32px;
        align-items: stretch;
      }
      .panel-grid > div {
        display: flex; flex-direction: column;
      }
      .panel-footer {
        display: flex; justify-content: space-between; align-items: center;
        margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--line);
      }
      .section-title {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 22px; font-weight: 600;
        margin: 0 0 6px; letter-spacing: -0.01em;
      }
      .section-sub { color: var(--ink-mute); margin: 0 0 20px; font-size: 13px; }

      /* SOURCE TABS */
      .source-header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 14px; }
      .source-tabs { display: flex; gap: 4px; }
      .source-tab {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 8px 14px; background: transparent;
        border: 1px solid var(--line); border-radius: 6px;
        font: inherit; font-size: 13px; color: var(--ink-soft);
        cursor: pointer; transition: all 0.15s ease;
      }
      .source-tab:hover { border-color: var(--ink-soft); }
      .source-tab.on { background: var(--ink); color: var(--paper); border-color: var(--ink); }

      /* INPUTS */
      .textarea-big, .textarea-small, .input-line, .num-input {
        width: 100%; padding: 12px 14px;
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 6px; outline: none;
        font: inherit; font-size: 13px; color: var(--ink);
        font-family: 'Inter', sans-serif;
        transition: border-color 0.15s ease;
        resize: vertical;
      }
      .textarea-big { min-height: 240px; flex: 1; }
      .textarea-small { min-height: 70px; }
      .num-input { width: 100%; padding: 8px 10px; }
      .textarea-big:focus, .textarea-small:focus, .input-line:focus, .num-input:focus {
        border-color: var(--accent);
      }
      .inline-input {
        background: var(--paper); border: 1px solid var(--line);
        padding: 4px 8px; border-radius: 4px;
        font: inherit; outline: none;
      }

      /* PDF zone */
      .pdf-drop {
        display: flex; flex-direction: column; align-items: center;
        gap: 10px; padding: 30px;
        background: var(--cream); border: 1px dashed var(--line-strong);
        border-radius: 6px; cursor: pointer; color: var(--ink-soft);
        transition: all 0.15s ease;
      }
      .pdf-drop:hover { background: var(--cream-deep); border-color: var(--accent); }

      /* IMAGE ZONE */
      .image-zone { display: flex; flex-direction: column; gap: 14px; margin-top: 16px; }
      .image-placeholder {
        height: 200px; display: flex; align-items: center; justify-content: center;
        background: var(--cream); border: 1px dashed var(--line-strong);
        border-radius: 6px; color: var(--ink-mute);
      }
      .image-preview { position: relative; }
      .image-preview img {
        width: 100%; height: 200px; object-fit: cover;
        border-radius: 6px; border: 1px solid var(--line);
      }
      .image-remove {
        position: absolute; top: 8px; right: 8px;
        padding: 6px; background: rgba(0,0,0,0.7); color: #fff;
        border: none; border-radius: 4px; cursor: pointer;
      }
      .image-actions { display: flex; flex-direction: column; gap: 10px; }
      .image-actions label.btn-secondary { justify-content: center; cursor: pointer; }
      .divider-or {
        display: flex; align-items: center; gap: 12px;
        color: var(--ink-mute); font-size: 11px; letter-spacing: 0.08em;
        text-transform: uppercase; margin: 4px 0;
      }
      .divider-or::before, .divider-or::after {
        content: ''; flex: 1; height: 1px; background: var(--line);
      }

      /* TARGETS */
      .target-grid {
        display: grid; grid-template-columns: repeat(3, 1fr);
        gap: 14px;
      }
      .target-card {
        position: relative;
        display: flex; flex-direction: column; align-items: center;
        gap: 12px; padding: 24px 20px;
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 8px; cursor: pointer;
        transition: all 0.15s ease;
        font: inherit;
      }
      .target-card:hover { border-color: var(--ink-soft); transform: translateY(-1px); }
      .target-card.on { border-color: var(--ink); background: var(--cream); }
      .target-card-icon {
        width: 56px; height: 56px;
        display: flex; align-items: center; justify-content: center;
        transition: all 0.15s ease;
      }
      .target-card-name { font-size: 14px; font-weight: 500; }
      .target-check {
        position: absolute; top: 10px; right: 10px;
        background: var(--ink); color: var(--paper);
        border-radius: 50%; padding: 3px; box-sizing: content-box;
      }

      /* PLATFORM CONFIG */
      .pc-card {
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 8px; overflow: hidden;
      }
      .pc-header {
        display: flex; align-items: center; gap: 8px;
        padding: 12px 18px; background: var(--cream);
        border-bottom: 1px solid var(--line);
      }
      .pc-name { font-weight: 600; font-size: 14px; }
      .pc-body { padding: 18px; display: flex; flex-direction: column; gap: 16px; }
      .pc-field { display: flex; flex-direction: column; gap: 8px; }
      .pc-label {
        font-size: 11px; font-weight: 600; letter-spacing: 0.06em;
        text-transform: uppercase; color: var(--ink-soft);
      }
      .tone-row { display: flex; flex-wrap: wrap; gap: 6px; }
      .tone-chip {
        display: inline-flex; align-items: center; gap: 5px;
        padding: 6px 10px; background: var(--paper);
        border: 1px solid var(--line); border-radius: 4px;
        font: inherit; font-size: 12px; cursor: pointer;
        transition: all 0.15s ease;
      }
      .tone-chip:hover { border-color: var(--ink-soft); }
      .presets { display: flex; gap: 6px; }
      .preset {
        flex: 1; padding: 7px 10px;
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 4px; font: inherit; font-size: 12px;
        cursor: pointer; transition: all 0.15s ease;
      }
      .preset:hover { border-color: var(--ink-soft); }
      .preset.on { background: var(--ink); color: var(--paper); border-color: var(--ink); }
      .slider {
        width: 100%; -webkit-appearance: none; appearance: none;
        height: 4px; background: var(--cream-deep); border-radius: 2px; outline: none;
      }
      .slider::-webkit-slider-thumb {
        -webkit-appearance: none; appearance: none;
        width: 16px; height: 16px; background: var(--accent);
        border-radius: 50%; cursor: pointer; border: 2px solid var(--paper);
        box-shadow: 0 1px 3px rgba(0,0,0,0.2);
      }
      .slider::-moz-range-thumb {
        width: 16px; height: 16px; background: var(--accent);
        border-radius: 50%; cursor: pointer; border: 2px solid var(--paper);
      }
      .pc-options {
        display: flex; flex-wrap: wrap; gap: 16px; align-items: center;
        padding-top: 8px; border-top: 1px solid var(--line);
      }
      .opt-toggle {
        display: inline-flex; align-items: center; gap: 6px;
        font-size: 12px; color: var(--ink-soft); cursor: pointer;
      }
      .opt-toggle input[type=checkbox] { cursor: pointer; }
      .opt-jargon { display: inline-flex; align-items: center; gap: 5px; }
      .jchip {
        padding: 4px 9px; background: var(--paper);
        border: 1px solid var(--line); border-radius: 3px;
        font: inherit; font-size: 11px; cursor: pointer; color: var(--ink-soft);
      }
      .jchip.on { background: var(--ink); color: var(--paper); border-color: var(--ink); }

      /* COLUMNS / GENERATION */
      .generate-bar {
        display: flex; justify-content: space-between; align-items: center;
        margin-bottom: 20px;
      }
      .columns {
        display: grid; gap: 16px;
      }
      .column {
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 8px; overflow: hidden;
      }
      .column-header {
        display: flex; justify-content: space-between; align-items: center;
        padding: 12px 14px; background: var(--cream);
        border-top: 3px solid; border-bottom: 1px solid var(--line);
      }
      .column-platform {
        display: inline-flex; align-items: center; gap: 7px;
        font-weight: 600; font-size: 13px;
      }
      .column-tone {
        font-size: 11px; padding: 3px 8px;
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 999px; color: var(--ink-soft);
      }
      .column-actions {
        display: flex; gap: 6px; padding: 10px 14px;
        background: var(--cream); border-bottom: 1px solid var(--line);
      }

      /* COLLAPSIBLE PARAMS */
      .params-toggle {
        width: 100%; display: flex; justify-content: space-between;
        align-items: center; padding: 9px 14px;
        background: var(--paper); border: none;
        border-bottom: 1px solid var(--line);
        font: inherit; font-size: 12px; color: var(--ink-soft);
        cursor: pointer; text-align: left;
        transition: background 0.15s ease;
      }
      .params-toggle:hover { background: var(--cream); }
      .params-toggle-left {
        display: inline-flex; align-items: center; gap: 6px;
        flex: 1; min-width: 0;
      }
      .params-summary {
        color: var(--ink-mute); font-size: 11px; margin-left: 6px;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .params-panel {
        padding: 14px;
        background: var(--cream);
        border-bottom: 1px solid var(--line);
        animation: slideDown 0.18s ease;
      }
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .ipc { display: flex; flex-direction: column; gap: 12px; }
      .ipc-field { display: flex; flex-direction: column; gap: 6px; }
      .ipc-options {
        display: flex; gap: 12px; flex-wrap: wrap; align-items: center;
        padding-top: 8px; border-top: 1px solid var(--line);
      }
      .ipc-jargon {
        display: flex; align-items: center; gap: 5px; flex-wrap: wrap;
      }

      /* RICH EDITOR */
      .ed-shell { display: flex; flex-direction: column; }
      .rich-ed {
        min-height: 280px; padding: 16px;
        outline: none; font-size: 13px; line-height: 1.6; color: var(--ink);
        white-space: pre-wrap; word-wrap: break-word;
        font-family: 'Inter', sans-serif;
      }
      .rich-ed:focus { outline: none; }
      .rich-ed.is-empty::before {
        content: attr(data-placeholder);
        color: var(--ink-mute);
        font-style: italic;
        pointer-events: none;
        position: absolute;
      }
      .ed-meta {
        padding: 10px 14px; background: var(--cream);
        border-top: 1px solid var(--line);
        display: flex; flex-direction: column; gap: 6px;
      }
      .ed-meta-row {
        display: flex; justify-content: space-between;
        font-size: 11px; color: var(--ink-mute);
      }
      .ed-count { font-weight: 600; color: var(--ink-soft); }
      .ed-progress {
        height: 3px; background: var(--cream-deep);
        border-radius: 2px; overflow: hidden;
      }
      .ed-progress-bar { height: 100%; transition: width 0.3s ease, background 0.2s ease; }

      /* MODAL */
      .modal-overlay {
        position: fixed; inset: 0; z-index: 100;
        background: rgba(20, 17, 14, 0.55);
        backdrop-filter: blur(3px);
        display: flex; align-items: stretch; justify-content: flex-end;
        animation: fadeIn 0.18s ease;
      }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      .modal-sheet {
        width: min(860px, 92vw);
        height: 100vh;
        background: var(--paper);
        box-shadow: -12px 0 48px rgba(0,0,0,0.18);
        display: flex; flex-direction: column;
        animation: slideIn 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        overflow: hidden;
      }
      @keyframes slideIn { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
      .config-view {
        display: flex; flex-direction: column;
        height: 100%;
        overflow: hidden;
      }
      .config-modal-header {
        display: flex; align-items: flex-start; justify-content: space-between;
        padding: 28px 32px 20px;
        border-bottom: 1px solid var(--line);
        flex-shrink: 0;
      }
      .modal-close-btn {
        display: flex; align-items: center; justify-content: center;
        width: 34px; height: 34px;
        background: transparent; border: 1px solid var(--line);
        border-radius: 6px; color: var(--ink-mute);
        cursor: pointer; transition: all 0.15s ease; flex-shrink: 0;
      }
      .modal-close-btn:hover { background: var(--cream); color: var(--ink); border-color: var(--ink-soft); }
      .config-tabs {
        display: flex; gap: 0;
        padding: 0 32px;
        border-bottom: 1px solid var(--line);
        flex-shrink: 0;
      }
      .config-tab {
        padding: 12px 18px;
        background: transparent; border: none;
        border-bottom: 2px solid transparent;
        color: var(--ink-mute); font: inherit; font-size: 13px; font-weight: 500;
        cursor: pointer; transition: all 0.15s ease;
        margin-bottom: -1px;
      }
      .config-tab:hover { color: var(--ink); }
      .config-tab.on { color: var(--ink); border-bottom-color: var(--ink); }
      .config-body {
        flex: 1; overflow-y: auto;
        padding: 28px 32px 40px;
      }

      /* CONFIG: tones */
      .tone-stack { display: flex; flex-direction: column; gap: 14px; }
      .tone-card {
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 8px; padding: 16px 20px;
      }
      .tone-card-header { display: flex; justify-content: space-between; align-items: center; }
      .tone-card-name {
        display: flex; align-items: center; gap: 10px;
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 17px; font-weight: 500;
      }
      .tone-card-bullet {
        width: 28px; height: 28px;
        display: flex; align-items: center; justify-content: center;
        border-radius: 50%; color: #fff;
      }
      .tone-card-actions { display: flex; gap: 4px; }
      .tone-card-preview {
        margin: 12px 0 0; color: var(--ink-soft);
        font-size: 13px; line-height: 1.5;
      }
      .tone-edit { margin-top: 14px; display: flex; flex-direction: column; gap: 12px; }
      .tone-edit-row {
        display: flex; gap: 16px; align-items: center; flex-wrap: wrap;
      }
      .tone-edit-row > div { display: flex; flex-direction: column; gap: 4px; }

      /* CONFIG: templates */
      .template-stack { display: flex; flex-direction: column; gap: 16px; }
      .template-card {
        background: var(--paper); border: 1px solid var(--line);
        border-radius: 8px; overflow: hidden;
      }
      .template-header {
        display: flex; align-items: center; gap: 10px;
        padding: 14px 20px; border-left: 4px solid;
        background: var(--cream);
      }
      .template-name {
        font-family: 'Playfair Display', Georgia, serif;
        font-size: 18px; font-weight: 600;
      }
      .template-body {
        padding: 20px; display: flex; flex-direction: column; gap: 6px;
      }
      .preset-grid {
        display: grid; grid-template-columns: repeat(6, 1fr);
        gap: 10px; margin-top: 14px;
      }
      .preset-grid > div { display: flex; flex-direction: column; gap: 4px; }

      .muted { color: var(--ink-mute); font-weight: normal; }
      .muted-tiny { color: var(--ink-mute); font-size: 11px; }

      @media (max-width: 900px) {
        .panel-grid { grid-template-columns: 1fr; }
        .target-grid { grid-template-columns: 1fr; }
        .columns { grid-template-columns: 1fr !important; }
        .preset-grid { grid-template-columns: repeat(3, 1fr); }
        .topbar { padding: 12px 16px; }
        .modal-sheet { width: 100vw; }
        .page-title { font-size: 28px; }
        .editor-title { font-size: 22px; }
        .library-grid { grid-template-columns: repeat(2, 1fr); }
        .library-picker-grid { grid-template-columns: repeat(2, 1fr); }
      }

      /* ---- Image Library (Config) ---- */
      .library-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 16px;
      }
      .library-card {
        border: 1px solid var(--line);
        border-radius: 10px;
        overflow: hidden;
        background: var(--paper);
        transition: box-shadow 0.2s ease;
      }
      .library-card:hover {
        box-shadow: 0 2px 12px rgba(0,0,0,0.06);
      }
      .library-card-img {
        aspect-ratio: 1;
        overflow: hidden;
        background: var(--cream-deep);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .library-card-img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .library-card-info {
        padding: 10px 12px;
      }
      .library-card-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .library-card-meta {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      .library-card-name {
        font-size: 12px;
        font-weight: 500;
        color: var(--ink);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .library-card-tags {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 11px;
        color: var(--ink-mute);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .library-card-actions {
        display: flex;
        gap: 4px;
        flex-shrink: 0;
      }
      .library-card-edit {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .library-tags-edit {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .library-tags-list {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .library-tag {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 2px 8px;
        border-radius: 10px;
        background: var(--accent-soft);
        color: var(--accent-deep);
        font-size: 11px;
        font-weight: 500;
      }
      .library-tag button {
        background: none;
        border: none;
        cursor: pointer;
        padding: 0;
        color: var(--accent-deep);
        display: flex;
        align-items: center;
        opacity: 0.6;
      }
      .library-tag button:hover { opacity: 1; }

      /* ---- Image Library Picker (Editor) ---- */
      .library-picker-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.5);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        animation: fadeIn 0.15s ease;
      }
      .library-picker {
        background: var(--paper);
        border-radius: 14px;
        width: 100%;
        max-width: 640px;
        max-height: 80vh;
        display: flex;
        flex-direction: column;
        box-shadow: 0 16px 48px rgba(0,0,0,0.15);
      }
      .library-picker-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px;
        border-bottom: 1px solid var(--line);
      }
      .library-picker-header h3 {
        font-size: 15px;
        font-weight: 600;
        color: var(--ink);
        margin: 0;
      }
      .library-picker-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
        padding: 20px;
        overflow-y: auto;
      }
      .library-picker-item {
        background: none;
        border: 2px solid var(--line);
        border-radius: 10px;
        overflow: hidden;
        cursor: pointer;
        padding: 0;
        display: flex;
        flex-direction: column;
        transition: border-color 0.15s ease, transform 0.15s ease;
      }
      .library-picker-item:hover {
        border-color: var(--accent);
        transform: scale(1.02);
      }
      .library-picker-item img {
        width: 100%;
        aspect-ratio: 1;
        object-fit: cover;
      }
      .library-picker-item-name {
        padding: 6px 8px;
        font-size: 11px;
        color: var(--ink-soft);
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `}</style>
  );
}
