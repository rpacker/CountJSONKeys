import * as vscode from "vscode";
import { countKeys } from "./jsonCounter";
import { ResultsPanel } from "./resultsPanel";

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand("count-json-keys.countAll", () =>
      runCount(undefined)
    ),
    vscode.commands.registerCommand(
      "count-json-keys.countSpecific",
      async () => {
        const input = await vscode.window.showInputBox({
          prompt: "Enter key names to count (comma-separated)",
          placeHolder: "e.g.  id, name, type",
        });
        if (input === undefined) return;
        const filter = input
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        runCount(filter.length ? filter : undefined);
      }
    )
  );
}

function getJsonText(
  editor: vscode.TextEditor
): { text: string; label: string } {
  const selection = editor.selection;
  if (!selection.isEmpty) {
    return {
      text: editor.document.getText(selection),
      label: `Selection — lines ${selection.start.line + 1}–${
        selection.end.line + 1
      } of ${editor.document.fileName}`,
    };
  }
  return {
    text: editor.document.getText(),
    label: editor.document.fileName,
  };
}

function runCount(filter: string[] | undefined): void {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showErrorMessage("No active editor.");
    return;
  }

  const { text, label } = getJsonText(editor);

  let result;
  try {
    result = countKeys(text, filter);
  } catch (err) {
    vscode.window.showErrorMessage(
      `Invalid JSON: ${err instanceof Error ? err.message : String(err)}`
    );
    return;
  }

  if (result.entries.length === 0) {
    vscode.window.showInformationMessage(
      filter
        ? `None of the specified keys found: ${filter.join(", ")}`
        : "No keys found in the JSON."
    );
    return;
  }

  const filterLabel = filter ? ` (filter: ${filter.join(", ")})` : "";
  ResultsPanel.show(result, `${label}${filterLabel}`);
}

export function deactivate(): void {}
