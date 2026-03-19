"use strict";var b=Object.create;var u=Object.defineProperty;var w=Object.getOwnPropertyDescriptor;var k=Object.getOwnPropertyNames;var x=Object.getPrototypeOf,$=Object.prototype.hasOwnProperty;var C=(e,t)=>{for(var o in t)u(e,o,{get:t[o],enumerable:!0})},h=(e,t,o,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of k(t))!$.call(e,n)&&n!==o&&u(e,n,{get:()=>t[n],enumerable:!(s=w(t,n))||s.enumerable});return e};var f=(e,t,o)=>(o=e!=null?b(x(e)):{},h(t||!e||!e.__esModule?u(o,"default",{value:e,enumerable:!0}):o,e)),K=e=>h(u({},"__esModule",{value:!0}),e);var j={};C(j,{activate:()=>N,deactivate:()=>E});module.exports=K(j);var d=f(require("vscode"));function p(e,t,o,s){if(!(e===null||typeof e!="object")){if(Array.isArray(e)){e.forEach((n,c)=>p(n,t,`${o}[${c}]`,s));return}for(let[n,c]of Object.entries(e)){let i=o?`${o}.${n}`:n,r=s.get(n);r?(r.count++,r.depths.includes(t)||r.depths.push(t),r.paths.push(i)):s.set(n,{key:n,count:1,depths:[t],paths:[i]}),p(c,t+1,i,s)}}}function v(e,t){let o=JSON.parse(e),s=new Map;p(o,0,"",s);let n=[...s.values()];if(t&&t.length>0){let r=new Set(t.map(a=>a.trim().toLowerCase()));n=n.filter(a=>r.has(a.key.toLowerCase()))}n.sort((r,a)=>a.count-r.count);let c=n.reduce((r,a)=>r+a.count,0),i=n.reduce((r,a)=>Math.max(r,...a.depths),0);return{total:c,uniqueKeys:n.length,maxDepth:i,entries:n}}var l=f(require("vscode")),m=class e{constructor(){this.panel=l.window.createWebviewPanel("countJsonKeys","JSON Key Counts",l.ViewColumn.Beside,{enableScripts:!1,retainContextWhenHidden:!0}),this.panel.onDidDispose(()=>{e.instance=void 0})}static show(t,o){e.instance||(e.instance=new e),e.instance.update(t,o),e.instance.panel.reveal(l.ViewColumn.Beside,!0)}update(t,o){this.panel.webview.html=S(t,o)}};function S(e,t){let o=e.entries.map(n=>{let c=[...new Set(n.depths)].sort((r,a)=>r-a).map(r=>`<span class="badge">depth ${r}</span>`).join(" "),i=n.paths.map(r=>`<li><code>${g(r)}</code></li>`).join("");return`
      <tr>
        <td class="key">${g(n.key)}</td>
        <td class="count">${n.count}</td>
        <td>${c}</td>
        <td>
          <details>
            <summary>${n.paths.length} path${n.paths.length!==1?"s":""}</summary>
            <ul>${i}</ul>
          </details>
        </td>
      </tr>`}).join(""),s=e.entries.length===0?'<p class="empty">No matching keys found.</p>':"";return`<!DOCTYPE html>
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
  <span class="source">${g(t)}</span>
  <strong>${e.total}</strong> total occurrence${e.total!==1?"s":""} &middot;
  <strong>${e.uniqueKeys}</strong> unique key${e.uniqueKeys!==1?"s":""} &middot;
  max depth <strong>${e.maxDepth}</strong>
</div>
${s}
${e.entries.length>0?`<table>
  <thead><tr><th>Key</th><th>Count</th><th>Depth(s)</th><th>Paths</th></tr></thead>
  <tbody>${o}</tbody>
</table>`:""}
</body>
</html>`}function g(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function N(e){e.subscriptions.push(d.commands.registerCommand("count-json-keys.countAll",()=>y(void 0)),d.commands.registerCommand("count-json-keys.countSpecific",async()=>{let t=await d.window.showInputBox({prompt:"Enter key names to count (comma-separated)",placeHolder:"e.g.  id, name, type"});if(t===void 0)return;let o=t.split(",").map(s=>s.trim()).filter(Boolean);y(o.length?o:void 0)}))}function O(e){let t=e.selection;return t.isEmpty?{text:e.document.getText(),label:e.document.fileName}:{text:e.document.getText(t),label:`Selection \u2014 lines ${t.start.line+1}\u2013${t.end.line+1} of ${e.document.fileName}`}}function y(e){let t=d.window.activeTextEditor;if(!t){d.window.showErrorMessage("No active editor.");return}let{text:o,label:s}=O(t),n;try{n=v(o,e)}catch(i){d.window.showErrorMessage(`Invalid JSON: ${i instanceof Error?i.message:String(i)}`);return}if(n.entries.length===0){d.window.showInformationMessage(e?`None of the specified keys found: ${e.join(", ")}`:"No keys found in the JSON.");return}let c=e?` (filter: ${e.join(", ")})`:"";m.show(n,`${s}${c}`)}function E(){}0&&(module.exports={activate,deactivate});
//# sourceMappingURL=extension.js.map
