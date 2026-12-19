# MDReader

Markdown reader and editor for Windows.

Browse multiple Markdown files in a formatted state, and create new ones with a simple WYSIWYG editor.

![MDReader reading mode](MDReader_screen.png)

## Features
- Open and view Markdown files
- Edit Markdown with a live preview (WYSIWYG)
- Render Mermaid diagrams and mathematical formulas in reading mode
- Toggle dark mode and table of contents
- Optional hard line breaks
- Print the current document (`File → Print` or `Ctrl+P`)

## Installation
Download the latest release from Github
Unzip the downloaded file and run `MDReader.app.exe` to start the application.

[Zip for Windows x64](https://github.com/AvidGameFan/MDReader/blob/main/ZipOutput/MDReader-Release-win-x64.zip)
[Zip for Windows ARM](https://github.com/AvidGameFan/MDReader/blob/main/ZipOutput/MDReader-Release-win-ARM64.zip)

**Requirement:** Microsoft Edge WebView2 Runtime. Most Windows 10 and 11 installs include it; if it's missing, MDReader will prompt you to install it.

## Editing and formatting

Reading is lossless — MDReader renders your Markdown as-is. Reformatting only happens when you edit and save, because the editor round-trips through HTML. If you need to preserve exact formatting, edit with another application and use MDReader for viewing only.

Editing may work best with files created with this tool.

## Notes

This application is built using .NET 10 and Windows Presentation Foundation (WPF). It is designed to run on Windows 10 and later versions. If you encounter any 
issues or have suggestions for improvements, please feel free to open an issue on the GitHub repository.

## Mermaid and formulas

Put Mermaid diagrams between triple-backtick fences, with `mermaid` immediately after the opening fence:

````markdown
```mermaid
flowchart LR
    A[Start] --> B[Finish]
```
````

For inline formulas, surround the expression with single dollar signs, without spaces just inside them:

```markdown
The equation is $E = mc^2$.
```

For a display formula, put `$$` on separate lines before and after the expression:

```markdown
$$
\frac{a}{b} = c
$$
```

Diagrams and formulas render in reading mode and remain editable as source in edit mode. Invalid Mermaid diagrams remain visible as source with an error message.

To test rendering and source round-tripping, open `MDReader.Tests\VisualRenderingTests.html` in a browser.

## Dependencies

### App/runtime
- .NET 10 (Windows target)
- Markdig (`0.44.0`) for Markdown parsing/rendering
- Microsoft.Web.WebView2 (`1.0.3719.77`) for embedded browser rendering
- Microsoft Edge WebView2 Runtime (required to run the application)
- Turndown (bundled at `MDReader.App/Assets/turndown.js`) for HTML-to-Markdown conversion in edit mode
- Mermaid (`11.12.2`) and MathJax (`3.2.2`), bundled for offline diagram and formula rendering

### Packaging/build
- Microsoft.Windows.SDK.BuildTools (`10.0.26100.1742`) in the WAP packaging project
- WiX Toolset (required only for MSI build via `build-msi.ps1`)

### Test project
- xUnit (`2.9.3`)
- xUnit runner for Visual Studio (`3.1.4`)
- Microsoft.NET.Test.Sdk (`17.14.1`)
- coverlet.collector (`6.0.4`)

## Building

### Zip Archive (primary)
#### EZ Build
Run `.\build-all.bat` (or double-click it) to build self-contained Windows x64 and ARM64 release zips. It stops if either build fails and replaces the corresponding archives in `ZipOutput`.

#### Individual builds
Run `.\build-zip.bat` to build a self-contained Windows x64 release zip. A code-signing certificate is not needed to build the zip.

For an ARM64 release zip from repo root:
`build-zip.bat Release ARM64 true`

Optional fourth argument selects target OS (`win` or `linux`):
`build-zip.bat Release x64 true win`

Linux currently returns a clear error because this app targets WPF (`net10.0-windows`) and WebView2, which are Windows-only.

Results will be found in ZipOutput.

### MSIX Package (alternative)

Run `.\build.ps1` to build the MSIX package. This requires Visual Studio MSBuild and the Windows packaging tools.
The project builds an unsigned package; installing it requires signing it with a trusted certificate.

### MSI Installer (alternative)

Run `.\build-msi.ps1` to build an MSI installer using WiX Toolset v3.14. Requires WiX Toolset installed from https://wixtoolset.org/releases/.

## Versioning

The repository version is stored in [Version.props](Version.props) as `MDReaderVersion`.

- Manual edit: update `MDReaderVersion` (format `Major.Minor.Patch.Revision`, e.g. `1.0.0.0`).
- Auto increment: run [bump-version.ps1](bump-version.ps1)
	- `./bump-version.ps1` (increments revision)
	- `./bump-version.ps1 -Increment Patch`
	- `./bump-version.ps1 -Increment Minor`
	- `./bump-version.ps1 -Increment Major`
	- `./bump-version.ps1 -Version 1.2.0.0`

This version is used by the app assembly metadata, MSIX package version, and MSI package version.

## Contributing

Found a bug or have a suggestion? [Open an issue](https://github.com/AvidGameFan/MDReader/issues).

## License

MIT
