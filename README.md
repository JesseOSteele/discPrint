<p align="center">
  <img src="assets/banner.png" alt="discPrint: design and print CD labels and jewel case inserts" width="100%">
</p>

<p align="center">
  <a href="https://github.com/JesseOSteele/discPrint/releases"><img alt="Latest release" src="https://img.shields.io/github/v/release/JesseOSteele/discPrint?include_prereleases&color=0a6cff&label=release"></a>
  <a href="LICENSE"><img alt="Licence: GPL-3.0-or-later" src="https://img.shields.io/badge/licence-GPL--3.0--or--later-0a6cff"></a>
</p>

<p align="center">
  <a href="#features"><b>Features</b></a> &nbsp;·&nbsp;
  <a href="#download"><b>Download</b></a> &nbsp;·&nbsp;
  <a href="#printing"><b>Printing</b></a> &nbsp;·&nbsp;
  <a href="#templates"><b>Templates</b></a> &nbsp;·&nbsp;
  <a href="https://jesseosteele.github.io/openBench/"><b>openBench</b></a>
</p>

discPrint is a small app for making your own CD labels and jewel case inserts on HERMA and Labels4U paper.
Pick a theme, add your pictures and track list, then print it or save a PDF.
It is free software. Your designs stay on your own computer.

<p align="center">
  <img src="docs/discs.png" alt="Designing a disc label with the Festive theme" width="49%">
  <img src="docs/case.png" alt="The whole case insert sheet" width="49%">
</p>
<p align="center">
  <img src="docs/case-dark.png" alt="A front insert, in dark mode" width="49%">
  <img src="docs/phone.png" alt="On a narrow screen" width="23%">
</p>

<a id="features"></a>

<h2><img src="assets/h-features.png" alt="Features" width="100%"></h2>

| | |
| --- | --- |
| **Disc labels** | Two per A4 sheet, with a different design on each. Print just one to use up a part-used sheet. |
| **Case inserts** | Front, back with track list, and your own text down both sides. |
| **Themes** | Nine to start from, restyling the discs and case in one tap. |
| **Templates** | Ready-made layouts, starting with Anniversary Disc. |
| **Your own style** | Fonts (including TTF, OTF or WOFF files), sizes, colours, patterns and pictures. Drag text to move it. |
| **Saved designs** | Keep them in the app, or download a backup file to move to another computer. |
| **Printing** | Print straight from the desktop app, or save a PDF. |
| **Alignment** | A test page and millimetre nudges for printers that are a little off. |

<a id="download"></a>

<h2><img src="assets/h-download.png" alt="Download" width="100%"></h2>

Download the newest version from the [Releases page](https://github.com/JesseOSteele/discPrint/releases).

| You have | Download |
| --- | --- |
| Windows 10 or 11 | `discPrint-…-win-x64.exe` |
| Intel Mac | `discPrint-…-mac-x64.dmg` |
| Linux (64-bit Intel or AMD) | `discPrint-…-linux-x86_64.AppImage` |

**Opening the app the first time.** The apps aren't signed, so Windows and macOS are cautious about them.

- **Windows:** if you see "Windows protected your PC", click **More info**, then **Run anyway**.
- **Mac:** try to open it once, then go to **System Settings → Privacy & Security** and click **Open Anyway**.
- **Linux:** run `chmod +x discPrint-*.AppImage`, then open it.

<a id="printing"></a>

<h2><img src="assets/h-printing.png" alt="Printing" width="100%"></h2>

| For | Paper |
| --- | --- |
| Disc labels | Labels4U CD/DVD labels, 117 mm with 17 mm centre, 2 per A4 sheet |
| Case inserts | HERMA 5036 jewel case inlay card, 151 x 118 mm |

> **Early testing:** the positions on the sheet haven't been checked against real paper yet.
> Print the test page on plain paper first.

### How to print

1. In the desktop app, click **Print**. Or click **Save PDF** and print the file.
2. Print at **100% / Actual size** on A4 with borderless printing turned off.
3. If it's out, open the **Print** tab, save the test page and enter how far to move.

<a id="templates"></a>

<h2><img src="assets/h-templates.png" alt="Templates" width="100%"></h2>

**Anniversary Disc** is built in: title, date, a framed photo and your track list.

### Share your own

1. Design it, swapping any names, dates and songs for placeholders.
2. Open **Saved**, name it and click **Save template file**.
3. Click **Submit it on GitHub** and attach the file.

Accepted templates appear in a later release. See [templates](templates/README.md).

## Contributing

Issues and pull requests are welcome. To run it from source you need Node.js:

```bash
npm ci
npm start       # run the app
npm run dist    # build for the computer you're on
```

To make a release, change `version` in `package.json`, then either push a matching tag or run **Build apps** on the
Actions page. GitHub builds the three apps and publishes them as a pre-release.

## Licence

Copyright (C) 2026 Jesse Steele. discPrint is free software: you can redistribute it and/or modify it under the terms of the
GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or
(at your option) any later version. See [LICENSE](LICENSE). The bundled fonts and jsPDF keep their own licences.

<p align="center">
  <a href="https://jesseosteele.github.io/openBench/"><img src="assets/openbench.png" alt="discPrint is part of openBench. See all the apps." width="100%"></a>
  <a href="https://github.com/JesseOSteele/jobBench"><img src="assets/also-jobbench.png" alt="Also in openBench: jobBench, repair job tracker" width="100%"></a>
  <a href="https://github.com/JesseOSteele/wayPrint"><img src="assets/also-wayprint.png" alt="Also in openBench: wayPrint, wayfinding signs and labels" width="100%"></a>
</p>
