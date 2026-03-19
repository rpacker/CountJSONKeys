# Count JSON Keys

A VS Code extension that counts key occurrences in a JSON document, with support for selection scoping and key filtering. Results open in a side panel showing counts, depths, and full paths for every key.

## Features

- **Count all keys** — scans the entire document (or a selection) and reports every key with its occurrence count, depth levels, and dot-notation paths.
- **Count specific keys** — prompts for a comma-separated list of key names and reports only those.
- **Selection support** — highlight any portion of a JSON file before running a command to analyze only that fragment.
- **Results panel** — opens beside the editor with a sortable table; reuses the same panel on subsequent runs.

## Usage

Open a `.json` or `.jsonc` file and either:

- **Right-click** in the editor to access both commands from the context menu, or
- Open the **Command Palette** (`Ctrl+Shift+P` / `Cmd+Shift+P`) and search for:
  - `Count JSON Keys` — count all keys
  - `Count Specific JSON Keys` — filter by key name(s)

### Filtering by key name

When prompted, enter one or more key names separated by commas:

```
id, name, type
```

The match is case-insensitive. Only the specified keys will appear in the results panel.

## Results Panel

| Column | Description |
|--------|-------------|
| **Key** | The JSON key name |
| **Count** | Number of times the key appears |
| **Depths** | Nesting levels at which the key was found (0 = top level) |
| **Paths** | Expandable list of every dot-notation path where the key occurs |

Summary statistics (total occurrences, unique keys, max depth) are shown at the top of the panel.

## Requirements

VS Code `1.85.0` or later.

## Extension Commands

| Command | ID |
|---------|----|
| Count JSON Keys | `count-json-keys.countAll` |
| Count Specific JSON Keys | `count-json-keys.countSpecific` |
