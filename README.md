# discPrint

CD disc printing software for HERMA and Labels4U printing paper. Design and print disc labels and jewel case inserts.

## Paper
- Labels4U 117 mm CD labels (2 per A4 sheet)
- Herma 5036 jewel case inlays (151 x 118 mm)

## Printing
Save the PDF, then print at 100% / Actual size with borderless printing off.
Use the test page under Print to check alignment first. Positions are still being checked against real sheets.

## Install (pre-release)
The apps are not code signed.
- macOS (Intel): open the app once, then go to System Settings > Privacy & Security > Open Anyway.
- Windows: on the SmartScreen warning choose More info > Run anyway.
- Linux: `chmod +x discPrint-*.AppImage` and run it.

## Run from source
    npm ci
    npm start

## Licence
GPL-3.0, see [LICENSE](LICENSE). The bundled fonts and jsPDF keep their own licences.
