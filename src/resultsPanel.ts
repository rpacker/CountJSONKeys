import * as vscode from "vscode";
import { CountResult } from "./jsonCounter";

export class ResultsPanel {
  private static instance: ResultsPanel | undefined;
  private readonly panel: vscode.WebviewPanel;

  private constructor() {
    this.panel = vscode.window.createWebviewPanel(
      "countJsonKeys",
      "JSON Key Counts",
      vscode.ViewColumn.Beside,
      { enableScripts: false, retainContextWhenHidden: true }
    );
    this.panel.onDidDispose(() => {
      ResultsPanel.instance = undefined;
    });
  }

  static show(result: CountResult, label: string): void {
    if (!ResultsPanel.instance) {
      ResultsPanel.instance = new ResultsPanel();
    }
    ResultsPanel.instance.update(result, label);
    ResultsPanel.instance.panel.reveal(vscode.ViewColumn.Beside, true);
  }

  private update(result: CountResult, label: string): void {
    this.panel.webview.html = buildHtml(result, label);
  }
}

function buildHtml(result: CountResult, label: string): string {
  const rows = result.entries
    .map((e) => {
      const depthBadges = [...new Set(e.depths)]
        .sort((a, b) => a - b)
        .map((d) => `<span class="badge">depth ${d}</span>`)
        .join(" ");
      const pathList = e.paths
        .map((p) => `<li><code>${escHtml(p)}</code></li>`)
        .join("");
      return `
      <tr>
        <td class="key">${escHtml(e.key)}</td>
        <td class="count">${e.count}</td>
        <td>${depthBadges}</td>
        <td>
          <details>
            <summary>${e.paths.length} path${e.paths.length !== 1 ? "s" : ""}</summary>
            <ul>${pathList}</ul>
          </details>
        </td>
      </tr>`;
    })
    .join("");

  const filterNote =
    result.entries.length === 0
      ? `<p class="empty">No matching keys found.</p>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';">
<title>JSON Key Counts</title>
<style>
  body {
    font-family: var(--vscode-font-family);
    color: var(--vscode-foreground);
    background: var(--vscode-editor-background);
    padding: 1rem 1.25rem;
    margin: 0;
  }
  h2 { margin: 0 0 0.2rem; font-size: 1.1rem; }
  .meta {
    color: var(--vscode-descriptionForeground);
    font-size: 0.85em;
    margin-bottom: 1rem;
    line-height: 1.6;
  }
  .meta .source {
    display: block;
    font-style: italic;
    margin-bottom: 0.1rem;
    word-break: break-all;
  }
  table {
    border-collapse: collapse;
    width: 100%;
    font-size: 0.92em;
  }
  th, td {
    text-align: left;
    padding: 0.35rem 0.6rem;
    border-bottom: 1px solid var(--vscode-panel-border, #444);
    vertical-align: top;
  }
  th {
    font-weight: 600;
    color: var(--vscode-panelTitle-activeForeground, inherit);
    background: var(--vscode-editor-background);
    position: sticky;
    top: 0;
  }
  tr:hover td { background: var(--vscode-list-hoverBackground, rgba(128,128,128,0.1)); }
  .key { font-weight: 500; word-break: break-all; }
  .count {
    font-variant-numeric: tabular-nums;
    min-width: 3rem;
    font-weight: 600;
    color: var(--vscode-charts-blue, #4fc3f7);
  }
  .badge {
    background: var(--vscode-badge-background, #4d4d4d);
    color: var(--vscode-badge-foreground, #fff);
    border-radius: 3px;
    padding: 1px 5px;
    font-size: 0.78em;
    margin-right: 3px;
    white-space: nowrap;
  }
  details summary {
    cursor: pointer;
    color: var(--vscode-textLink-foreground, #4fc3f7);
    font-size: 0.85em;
    user-select: none;
  }
  details ul {
    margin: 0.3rem 0 0.1rem 0.5rem;
    padding: 0;
    list-style: none;
  }
  details li { padding: 0.1rem 0; }
  code {
    font-family: var(--vscode-editor-font-family, monospace);
    font-size: 0.85em;
    word-break: break-all;
  }
  .empty { color: var(--vscode-descriptionForeground); font-style: italic; }
</style>
</head>
<body>
<h2>JSON Key Counts</h2>
<div class="meta">
  <span class="source">${escHtml(label)}</span>
  <strong>${result.total}</strong> total occurrence${result.total !== 1 ? "s" : ""} &middot;
  <strong>${result.uniqueKeys}</strong> unique key${result.uniqueKeys !== 1 ? "s" : ""} &middot;
  max depth <strong>${result.maxDepth}</strong>
</div>
${filterNote}
${
  result.entries.length > 0
    ? `<table>
  <thead><tr><th>Key</th><th>Count</th><th>Depth(s)</th><th>Paths</th></tr></thead>
  <tbody>${rows}</tbody>
</table>`
    : ""
}
</body>
</html>`;
}

function escHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
