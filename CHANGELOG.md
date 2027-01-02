# Changelog

All notable changes to Enarratio (named Abscissa until 0.1.0-alpha.7) are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/). Before 1.0.0, a minor version may
change the public API; every such change is listed here.

## [Unreleased]

## [0.20.1] - 2027-01-02

### Fixed

- `placeMap` no longer prints a name over another place. When a name has no clear side (a phone drawing of places close together), every name moves to a numbered key under the map.

## [0.20.0] - 2027-01-02

### Added

- `placeMap` in `enarratio/map`: named places, numbered in order, each with its name beside it, over the caller's streets; routes between places printed with their straight-line distance; and a scale bar. `units: "imperial"` gives feet and miles. The table lists each place with its note and position ([record 0044](docs/design/0044-place-maps.md)).
- A basemap layer takes `tone: "water"`: rivers and canals are drawn as broad bands and lakes as areas, in the new optional `--enarratio-water` property (by default the grid color).

## [0.19.0] - 2027-01-01

### Changed

- The toolbar's controls always show as icons alone, and Download has no chevron. Each word stays as the control's accessible name and hover title.

### Removed

- The `iconControls` option (the icons are now the only look), and the `--enarratio-gap-icon` property.

### Fixed

- A bar chart that thins its x axis no longer cuts the labels it prints with an ellipsis: the labels that stay each have room for the longest name, so "Fall 2006" no longer reads "Fall 20…" on a phone.

## [0.18.0] - 2026-12-16

### Added

- `iconControls` option: the toolbar's Sound, Range and Download controls show as icons alone. Each keeps its word as its accessible name and now carries it as a hover title.

## [0.17.4] - 2026-12-16

### Fixed

- `genomeTrack` draws features on a scale from 0.5 to length + 0.5, so end bases sit inside the frame and a length of 1 has width.
- `histogram` with `density: true` throws when the bins are not all the same width, instead of scaling the curve by the first bin.
- `sparkline` counts the values present, not the gaps, in its text.
- `kaplanMeier` leaves `lower` and `upper` off a step where the log-log interval is undefined (survival 0), as R's survfit gives NA; the survival chart shows no band there and the table says none. Both fields are now optional on `SurvivalStep`.
- `sankey` throws when a column's padding leaves no height, instead of dropping every link.
- `networkChart` counts a self-loop as one connection and lists the node once.
- The `stylesheet` docs no longer say per-chart colors are checked for contrast.
- A table chart's header row no longer grows when script turns its headings into sort buttons: its line is 24 px tall from the first paint, so the page below it does not move (a layout shift the chart audit reported on the Portal's demo).
- A highlighted range's label moves to another corner of the range instead of landing on a bar's value label.

## [0.17.3] - 2026-11-25

### Fixed

- `update()` and the phone redraw drop a `fill`, `stroke`, `filter`, `clip-path`, `mask`, `cursor` or marker value whose `url()` points outside the document.
- CSV export prefixes a cell that starts with a tab or carriage return, or a space before a signed formula.
- The shadcn/ui, Radix and Material label colors pick black or white by contrast, not OKLCH lightness, so a saturated fill near lightness 0.56 gets white text.
- The gallery pages no longer open with a restating intro or a caption under each chart name; the accessibility test covers every gallery page.
- `redrawAttribute` writes the spec in single quotes, so the JSON's quotes and `<` are not turned into `&quot;` and `&lt;`: a page of 51 charts with phone drawings shrank by 250 KB (2.25 MB to 2.0 MB of HTML), back under the 2 MB Googlebot reads. The gallery's streamgraph example samples every two weeks instead of weekly, taking each page to 1.93 MB. `npm run gallery` now fails if a page passes 2,000,000 bytes (scripts/html-limit.mjs).

### Changed

- Large source files split into smaller modules (gallery script, text, base stylesheet, line, bar and figure models, timeline, dot, line plot), and the enhancement layer's chart class (`src/enhance/chart.ts`, 1,110 lines) into modules for the points and keyboard, range brush, tooltip, toolbar and plot wiring. No behavior change; the layer stays under its 12 kB limit.
- Shorter source comments and doc comments (comment lines 4,474 to 3,867), and 19 tests removed that pinned design or repeated other tests, plus 5 light chart parity cases in `test/lite.test.ts`. No behavior change.
- `base.css` no longer carries the explanatory comments from its source (the stylesheet is about 5.8 kB smaller). Rules are unchanged.

### Removed

- `scripts/screenshots.ts`, a manual review script nothing ran. No change to the package.

## [0.17.2] - 2026-11-23

Also carries 0.17.1, which was never approved on npm: its changes are listed below it.

### Fixed

- A CSV cell that starts with `+` or `-` and is not wholly a number, or a space before `=`, gets the leading apostrophe, so a downloaded file cannot run a formula such as `+1+cmd|...`.
- `enarratio/redraw` sanitizes a narrow drawing from the page's `data-enarratio-redraw` attribute before adopting it, as `update()` does for its markup, and ignores an attribute whose JSON is not a spec instead of stopping every later chart.
- The enhancement layer's sanitizer keeps a timeline's `ol` and `strong`, so `update()` no longer drops the event list.
- A box, density or small-multiples chart whose domain names a value no row has throws an error naming it, and a dumbbell leaves it out, not a TypeError.
- A heatmap with `"a|b"` and `"a"` category labels no longer reports a false duplicate cell; its thresholds must be four finite numbers.
- An uptime or heat strip with more slots than pixels draws its unknown cells with a width of zero at the least, not a negative one.
- An area chart with `percent: true` refuses negative values whose x total is not positive.
- Forest rows with the same label and genome features with the same name and start no longer share a key.
- Large charts (scatter, streamgraph, area, time ticks, logistic fit, GeoJSON bounds) no longer overflow the stack with 125,000 or more values.
- The gallery's survival and genome examples cite their sources instead of calling the data made up, the radar alt text says 50 to 55 points, and a malformed `#` in a shared link no longer stops the gallery script.

### Added

- `sanitize` is exported from `enarratio/enhance`.

## [0.17.1] - 2026-11-21

### Fixed

- The label on a fill in `labels.css` switches between black and white at the lightness where both reach the same contrast (0.56), not at 0.65, where white on a mid-tone fill read about 3:1. The Radix Colors adapter now uses it in place of white on steps 9 and 10, which reached 2.5 to 3.3:1 on its brighter hues.
- A chord diagram's ribbons are drawn at 97% opacity, not 55%, so each reaches 3:1 against the page.
- A ridgeline plot is sampled at 80 points a row, not 100, so a twelve-row drawing stays under 100 kB.
- The shadcn/ui adapter's ramp reaches its fourth step at 90% of `--chart-1`, so that step reaches 3:1 on white.
- The gallery's charts all name a source, and each adapter page draws on its design system's own background, so the chart audit passes on every page.

## [0.17.0] - 2026-11-21

### Changed

- Puppeteer, which the visual tests drive, moves from 25.16.0 to 25.18.1 (Chrome 157); the Linux visual baselines are re-rendered in CI's Chromium. Charts are unchanged.
- Observable Plot moves from 0.6.17 to 0.6.19, in the dev dependency and the peer range. Plot 0.6.18 keeps a missing value as a gap in a stacked area, so that series' band and edge break there while the bands above still stack as if it added nothing; `enarratio/lite` draws the same, and its stacked area charts match `enarratio/plot` again.
- The exact peer version of `d3-force` follows the dev dependency, 3.0.1.

### Fixed

- `CITATION.cff` named 0.7.0; it now names 0.16.1, and the release steps say to update it with each version.

### Added

- Adapters for other design systems: `enarratio/adapters/shadcn.css`, `radix.css` and `material.css` set every color property from shadcn/ui's, Radix Colors' or Material Design 3's own variables, so charts follow that system's theme, light and dark, with no `Theme` object. `enarratio/adapters/labels.css` picks the label on each fill for an adapter of your own. They are unmeasured mappings, like `base.css`; [docs/adapters.md](docs/adapters.md) says what each maps, how each system's defaults measure, and how to write one (record 0043). The gallery has a page for each.
- The gallery reports its errors to Sentry (site-runtime `./sentry`) when the `SENTRY_DSN` secret is set. The Sentry SDK takes the gallery Worker from 36 to about 231 KiB (78 KiB gzipped), so its size budget is set to that. The npm package is unchanged.

## [0.16.1] - 2026-11-20

### Changed

- The exact peer versions match the dev versions the tests run against (linkedom 0.18.15). The weekly update had moved the dev versions only, so a site on the newer ones could not refresh its lockfile. A test now fails when they differ.
- The category axis label helper `slotLabel` is now `axisLabel` (internal), so it no longer shares a name with Capsomer's schedule `slotLabel`, which does a different job.

### Added

- A browser test draws each of the six newest charts at 360 px, in light and dark, and checks that every text stays inside the drawing, draws at 12 px or more and clears the other text.

## [0.16.0] - 2026-11-18

### Added

- Six chart types for time and distributions, in `enarratio/plot`: step 3 of [record 0038](docs/design/0038-more-chart-types.md). Each is a full figure: toolbar (with Range on its time or value axis where it has one), hidden data table, generated overview and summary, keyboard reading, the one-card tooltip and the quiet look, and each has a phone drawing checked at 360 px in light and dark.
  - `ganttChart`: tasks as bars from start to end on a time axis, milestones (no end) as diamonds, and a dashed line for `today`. Names sit beside the bars, or above them on a narrow drawing. `group` colors teams or phases, with their textures, since groups are named only in the legend.
  - `candlestickChart`: open, high, low and close per period. Rising candles are hollow in the first series color and falling ones solid in the second, so they differ by fill as well as hue; the legend's rising swatch is hollow to match. A row whose open or close lies outside its low and high throws.
  - `calendarHeatmap`: one cell per day, weeks by weekdays, on the sequential ramp, months named above. A day with no value is outlined dashed, never colored as zero. Weeks start on the locale's first day, Monday when no locale is given. When the weeks are too many for usable cells (a year on a phone) the calendar turns upright.
  - `streamgraph`: series as layers on Byron and Wattenberg's wiggle baseline in inside-out order (d3's `stackOffsetWiggle` and `stackOrderInsideOut`, in `src/render/stream.ts`), with no value axis. Each layer is named where it is thickest, if its name fits; one that cannot be named takes its texture.
  - `violinPlot`: each group's kernel density mirrored and trimmed to its range, with a quartile bar and a median dot inside. Each violin is as wide as the others at its widest. Groups with fewer than 30 values also show their points, and group names wrap to fit their column.
  - `ridgelinePlot`: one density per row on a shared x and a shared density scale, overlapping by `overlap` rows (default 0.5), in the order given. The summary gives each row's median.
- The terms `task`, `milestone`, `today`, `durationDays`, `days`, `open`, `high`, `low`, `close`, `weekOf` and `bandwidth` in `strings.terms`.

### Fixed

- **A bar chart's summary states the axis it draws.** A counted bar chart (no `y`, or `wholeNumbers`) draws its value axis to the last whole-number tick, past the tallest stack, but its screen-reader overview named the tallest stack: "Y axis, Entries: 0 to 11" over an axis that ends at 12. The overview now ends at the last tick. Only counted bars change, and only when the tallest stack is not itself a tick.
- The gallery's stacked-bar example said 2024 was the busiest year with 10 entries; its data makes 2022 the busiest with 11. The example now counts the busiest year from its rows. Not in the package.

### Changed

- The gallery is on Capsomer v0.155.2, so names in the gallery index wrap between words on a phone instead of mid-word, and a long fact drops to its own line. Not in the package.
- The gallery is on site-runtime v0.158.0, whose registry entry drops cloudflareinsights.com from connect-src: the gallery's beacon is the automatic one and reports to its own /cdn-cgi/rum, so `connect-src 'self'` covers it. Not in the package.
- The gallery is on Capsomer v0.152.1, Prelum v0.61.0, site-runtime v0.159.0 and devkit v0.50.1 (hast-util-from-html 2.1.0, the floor Prelum's markdown copy asks for). Capsomer's site header now loads its search, shortcuts sheet and dialog drag on demand; the gallery inlines them into gallery.js (`codeSplitting: false`), so each page script stays one file with one integrity hash. Not in the package.

## [0.15.0] - 2026-11-13

### Added

- `enarratio/lite/sparkline` (also `sparkline` from `enarratio/lite`) draws the bare SVG of `sparkline({ inline: true })`, byte for byte, in about 2 kB bundled, minified and gzipped instead of the 9.5 kB the core entry weighs ([record 0042](docs/design/0042-lite-sparkline.md)). It takes the options that shape the drawing (including `locale` for the numbers) and generates the same English sentence unless `alt` is given; `strings` stays with the core entry.

### Changed

- **Home and End work in the Download menu.** The menu's key handler stepped to the first or last item and then returned before focusing it, so both keys did nothing. The bar-marks walk reads a tag's match without a cast, and a dead reset is gone. No chart's markup changes.
- devkit is v0.43.0 (workflow pins, dev dependency and no-bloat baseline). Not in the package.

- **`validateFigure` takes the chart's rows.** An optional third argument, `data`, makes it throw "kind: data is empty" on no rows, the check every chart of rows now makes through it. Existing calls are unchanged.
- **The chart builders share their setup instead of copying it.** Options shared by several charts are one interface each (flow diagrams, treemap and sunburst, parallel coordinates and radar, charts on x and y axes), and the steps they repeated are one helper each: the share format, the legend parts, the circle with names at its rim, a map's size, the five-step ramp's legend, a line or area chart's margins and a hierarchy chart's setup. Every chart's markup is byte-identical to 0.13.1's for the 51 gallery examples at five sizes, and each refuses empty data with the same message. The documentation of a few inherited options now reads the same across charts. jscpd finds 1 clone (from 32). devkit-no-bloat is a failing check (devkit 0.37.1).
- **The gallery enforces Trusted Types.** site-runtime 0.132.0 (dev dependency) makes the gallery's registry entry enforce `require-trusted-types-for 'script'`, so `_headers` and the Worker's responses carry it in the enforced Content-Security-Policy instead of the Report-Only one. The charts' parser already goes through its `enarratio` policy. Not part of the package.

## [0.13.1] - 2026-11-11

0.13.1 replaces 0.13.0 for sites: it carries 0.13.0's chart types and these fixes.

### Fixed

- Every chart fits a phone's 228-unit drawing ([record 0041](docs/design/0041-phone-width-drawings.md)). A sweep of the gallery's five pages at five widths, from 320 to 1280 pixels, found text overlapping or running past the drawing on fourteen chart types; it now finds none.
  - Axis titles are centered under the drawing when they do not fit under the plot, else wrap onto two lines, the second cut short; the bottom margin grows to hold them. On the light renderers too.
  - A numeric x axis on a plot under 200 units prints one tick per 50 units; month ticks on a plot under 240 units step by 1, 2, 3, 4, 6 or 12 months to what fits (Plot and light renderers alike).
  - Waterfall: step names wrap onto up to three lines; where a word or value is wider than its slot, the steps run across as horizontal bars, names beside them, instead of rotated names. The gallery's waterfall now draws across at 640 units as well.
  - Forest plot: on a narrow drawing each row's name and estimate go above its interval, with a halo over the line of no effect, and the favors words sit at the plot's edges.
  - Slope chart, donut and pie, Kaplan-Meier, facets and small multiples, scatter size legend, funnel, dose-response midpoint labels, box and titer group names, histogram density peaks, timeline axis labels and the phylogenetic tree's distance axis each move their text to where there is room.
  - Annotation notes and range labels turn inward rather than run off the drawing.
  - Line charts' reference, marker and forecast labels have a halo in the background color, so a line under one does not cut through it.
  - Grouped bars name two series over the last group only when each name fits half a group; otherwise the legend and textures name them.
- The gallery's phone drawings were 944 units tall since 0.12.2: it read a toolbar icon's `viewBox` as the chart's. It reads the chart's own drawing now.

- Bar charts drawn narrow (a phone's 228-unit drawing) keep room for their bars. Stacked bars name their series beside the last stack only while those names take at most a quarter of the width; otherwise the legend names them and the textures come back. Labels under vertical bars are fitted to the plot's real width, and `maxXTicks` is now the most labels to print, as on line charts, so a phone never prints more than fit. Before, "Entries per year, 2005 to 2026" drew 2-unit bars under eight overlapping years ([record 0040](docs/design/0040-narrow-bars-keep-their-plot.md)).

## [0.13.0] - 2026-11-11

### Added

- Five chart types for parts and flows, in `enarratio/plot` ([record 0038](docs/design/0038-more-chart-types.md)). Each is a full figure: toolbar, hidden data table, generated overview and summary, keyboard reading, the one-card tooltip and the quiet look.
  - `treemap`: parts of a whole as squarified tiles, in one to four levels (`path`), each top-level group in its own color under a header with its total.
  - `sunburst`: the same hierarchy as rings, named inside the arcs where the name fits, the whole in the hole.
  - `funnelChart`: stages of a process, with each stage's share of the first and the share of the previous stage that carried on. On a narrow drawing the stage names move above the bars.
  - `sankeyDiagram`: flows from stage to stage (`from`, `to`, `value`), bands as thick as their values, nodes placed to cut crossings. A cycle throws.
  - `chordDiagram`: flows among up to eight groups as ribbons, `directed` or shared, with the flow matrix as its table. On a phone the group names go centered over the rim and the drawing gets shorter, as on the radar chart.
- Gallery examples for each, and the terms they print (`stage`, `shareOfFirst`, `shareOfPrevious`, `ofFirst`, `ofPrevious`, `source`, `target`, `flow`, `flows`, `incoming`, `outgoing`) in `strings.terms`.
- Four chart types for comparing measures, full figures in the same way:
  - `radarChart`: a few series' profiles over three to twelve measures on one scale, each an outline with a light fill, the second on dashed. More than four series is reported as an issue.
  - `gaugeChart`: one reading against its scale as a 240° arc, with up to five qualitative bands in one hue (darkest is worst, `lowerIsBetter` reverses them) and a target tick.
  - `bulletChart`: Few's bullet graph, one row per measure: a bar for the value, a line for the target, and qualitative bands behind it, the same for every row or set per row. Each row has its own scale unless `sharedScale`.
  - `parallelCoordinates`: many items over three to twelve measures, one axis each, with groups in colors and `highlight` to bring items forward and fade the rest. Up to ten lines, or the highlighted ones, are named.
- The `QualitativeBand` type, the terms `targetValue` and `band` in `strings.terms`, and `strings.spread` for the parallel coordinates summary.

### Changed

- The plot-wide pointer picks the mark whose shape is under it before the nearest box, so overlapping rings, ribbons and bands answer where they are drawn, and measures distance to an unfilled line along its length rather than to its box, so the nearest line answers on parallel coordinates. This holds on every chart.
- The pie's arc geometry moved to `src/render/arc.ts`, shared with the sunburst, chord diagram, radar chart and gauge. Its drawing is unchanged.

## [0.12.2] - 2026-11-11

### Fixed

- The toolbar icons show on pages whose Content Security Policy is `img-src 'self'`. They were CSS masks made from `data:` URLs, which such a policy blocks. Each icon is now an inline `<svg class="enarratio-icon">` stroked in the button's color, built from elements by the enhancement layer, so no policy change and no Trusted Types policy is needed ([record 0039](docs/design/0039-inline-toolbar-icons.md)).
- A primitive's figure (sparkline, uptime strip, heat strip, progress ring, timeline) has the same Download menu as every chart: "Download CSV", "Download SVG", "Download PNG", "Download tactile SVG" and, with an id, "Copy embed". `enhance()` now picks up these figures and builds only their toolbar; they still get no points, Sound, Range or Expand (record 0037).

### Changed

- The toolbar's icons are `<svg>` elements, not empty `<span data-icon>` elements. A host selector that picks the drawing with `.enarratio svg` should use `.enarratio-frame > svg`. The `--enarratio-icon` custom property is gone.

## [0.12.1] - 2026-11-11

### Fixed

- npm's `latest` tag points at the newest release again. 0.11.0 was approved on npm after 0.12.0, so it took `latest`; this release is 0.12.0 unchanged, published again so `npm install enarratio` gets it. `docs/releasing.md` now says to approve only the newest staged version and reject older ones.

## [0.12.0] - 2026-11-11

### Changed

- Quiet charts ([record 0036](docs/design/0036-quiet-charts.md), replacing item 4 of record 0022). Bars and areas are solid: series are named on the chart instead of told apart by texture. Stacked bars name each series beside the last column, grouped bars with two series name them over the last group, stacked areas name each band at its right end, and lines keep their end labels. Textures stay under `prefers-contrast: more`, forced colors and print, and on a chart whose series cannot all be named, which carries `data-enarratio-textured`.
- `directLabels` is on by default whenever there are `series`, for bar, line and area charts, and now means names on the chart as above. `directLabels: true` on grouped bars no longer throws.
- Small multiples of bars get the same rounded tops, 40-unit width cap and values at the tips, with headroom under each panel's name; with several series they keep the textures, since their panels have no room to name the series.
- Every bar prints its value (a stack its total) at its tip when all of them fit and there are no error bars.
- Bars are at most 40 units wide, with a 2px background-colored gap between bars and segments (`--enarratio-bar-gap`, was 1px and grid-colored) and the outer end rounded at 4 units, the base square.
- Axes have no tick marks and no y-axis line. The y title sits above the y labels, unrotated, and no x title is drawn under a date or year axis; the data table and the description still use it.
- Area fills are lighter, with a 2px line along each band's top.
- The whole plot answers the pointer. On bars, lines and areas the nearest column is picked: bars fade the other columns, lines and areas draw a crosshair with a dot on each series. Other charts pick the nearest mark within 40 px.
- The tooltip is one card: the column's heading, then a row per series with its color, its value first and its name (`--enarratio-tooltip-min-width` 8em, padding 0.5em 0.65em, radius 0.5em). A column's card sits past the pointer and hides while a mouse drags a range.
- Hovering or focusing a legend entry dims the other series (`data-enarratio-spotlight` on the figure) while no filter is on. Other series fade to `--enarratio-opacity-faded` 0.35 (was 0.5).
- On touch, a drag across the drawing moves the card (`touch-action: pan-y`, so vertical swipes still scroll). The mouse brush still picks a range.
- `npm run size` holds the enhancement layer to 12 kB (was 10 kB): the plot-wide pointer and the bar tween bring it to 11.5 kB (record 0036).
- `update()` tweens the rounded bars, which are paths, from their old shape to the new one.
- Marks write `data-enarratio-at` (their column's heading) and `data-enarratio-shown` (their value as printed), which the card reads.

### Removed

- Series names printed inside stacked bars, their halo and `--enarratio-halo-width`.

## [0.11.0] - 2026-11-11

### Changed

- One toolbar above the drawing, under the head: Sound, Range and Download, each an icon and a word, on one row that never wraps, phones included ([record 0035](docs/design/0035-chart-toolbar.md)). It is a WAI-ARIA toolbar with one tab stop and arrow keys. Range opens its From and To form, and Download opens a menu with "Download CSV" first, then "Download SVG", "Download PNG", "Download tactile SVG" and "Copy embed", in panels over the chart that never move the page. Escape, a click outside or focus leaving closes them. On a narrower phone the buttons tighten and Download drops its word (icon and chevron stay); at 200% text every control shows its icon alone. A hidden word stays as screen-reader text.
- The data table is visually hidden, always, right after the drawing, for screen readers and AI agents. Sighted readers get the values from hover and focus details, the summary and "Download CSV". If a row header is a link, the table shows while focus is in it.
- Sound and Expand are toggles with `aria-pressed` and a name that stays the same ("Sound", "Expand"), not "Play as sound" and "Stop sound" or "Close expanded view".
- "Download CSV" moved from the source line into the toolbar's Download menu, a native disclosure, so it still works without script. The source line holds only the source and byline.
- The `table` enhance option sorts a table chart's table; the hidden table gets no sort buttons.
- `npm run size` holds the enhancement layer to 10 kB (was 9.5 kB): the toolbar brings it to 9.6 kB (record 0035).

### Removed

- The `dataTable` option, and with it the "Show data" disclosure: the strings `showData` and `hideData`.
- The "Show table" switch: the strings `showTable` and `showChart`. Also `play`, `stop` and `collapse`; the new strings are `controls`, `sound` and `download`, and `range` is now "Range".
- `PrimitiveTableOptions`, the companions' second argument; `dataTableBlock` takes only the table and its caption.

### Fixed

- `update()` keeps the "Download CSV" link's `data:text/csv` address; its sanitizer used to drop it.

## [0.10.0] - 2026-11-07

### Added

- A `lang` option on every chart and primitive writes the figure's `lang` attribute, so a screen reader reads translated generated text, controls and table in the right voice on a page in another language (WCAG 2.2 SC 3.1.2). It is checked as a BCP 47 tag.

### Fixed

- The range form's "From" and "To" fields are required, so a blank or unreadable field gets the browser's own error and focus instead of Apply doing nothing without a word (WCAG 2.2 SC 3.3.1).
- A density plot's tails are written in scientific notation below 0.001 (`3.81E-22`), not as 21 zeros, and its sampled x values to four significant digits (`23.13`, not `23.128571`), in its table, hover details and summary, where a screen reader read them digit by digit. A `formatValue` still wins.

## [0.9.2] - 2026-11-07

### Fixed

- A table chart that is wider than its column scrolls in its own wrapper, which is now a named, keyboard-focusable region (axe `scrollable-region-focusable`). A host rule that made the table itself the scroller is overridden, so there is one scroll region.
- The data table behind "Show data" does the same: it sits in a named, keyboard-focusable scroll region (`.enarratio-table`), so a table wider than a narrow screen scrolls inside the figure instead of widening the page (WCAG 2.2 SC 1.4.10) or trapping a keyboard reader outside it (SC 2.1.1). Found by axe at 320 CSS pixels with the table open, which the 1280-pixel audit did not reach. The focus ring now also covers the table regions and the "Show data" summary.

## [0.9.1] - 2026-11-07

### Fixed

- A page that stages or enforces Trusted Types (`require-trusted-types-for 'script'`) no longer gets a Chrome DevTools CSP issue from `update()`, `enarratio/redraw` or `enarratio/redraw/narrow`: the chart markup they parse goes through one policy named `enarratio` (`src/parse.ts`) before `DOMParser`. The markup is still parsed into an inert document and `update()` still sanitizes it. A page whose `trusted-types` list omits the name gets plain strings, as before.

## [0.9.0] - 2026-11-07

### Added

- `enarratio/redraw` exports `enhanceCharts(root?, options?)` and `watchCharts(options?)`: enhance every chart on the page, drawing again those with a redraw spec, and watch for charts added later. The `frame` option names the element around each chart, so a design system's frame decides which charts are touched. Capsomer and Prelum each kept their own copy; both can now call this one.

### Removed

- `escapeHtml` is no longer exported from `enarratio`. Escaping is the platform's job and site-runtime owns the shared one (`@dustinedwards/site-runtime/html`); Enarratio keeps its own copy internally so it stays free of runtime dependencies. Escape text yourself before putting it in `element()` children. Breaking for a caller that imported it, as the pre-1.0 rule allows.

### Changed

- The internal date reader `toDate` (`render/data`) is `parseDateValue`, so devkit's overlap check no longer finds the name in Prelum too. It is not exported from the package. No behavior change.
- The gallery's sitemap carries a lastmod on every page (the date of the latest release). The package is unchanged. The pages show no breadcrumb trail: Prelum draws one only for a page inside a section, and every gallery page is one level below the home page.
- The gallery serves the family icon set (`/favicon.ico`, `/icon.svg`, the apple-touch icon and the manifest), a Markdown copy of each page, and `/llms-full.txt`. Every indexed page carries its WebPage in JSON-LD, and its title and description are cut to what a search result shows. The package is unchanged.

## [0.8.0] - 2026-11-07

### Added

- `barChart` takes `wholeNumbers: true` for bars with `y`: the value axis keeps whole-number ticks, as counted bars do, for counts you already totaled. Sites no longer expand a total into one row per count to get whole ticks.

### Fixed

- The embed snippet in the export controls escaped only `&`, `<` and `"`; it now uses the package's `escapeHtml` (which also escapes `>` and `'`) instead of a private copy.

### Repository

- The gallery site's Worker (site-runtime 0.87.0) answers the shared 503 maintenance page while its `MAINTENANCE` var is on, and its `/404` answers 404, not 200. Not in the package.
- The Claude Code hooks (`no-em-dash.sh`, `scoped-git-add.sh`) run from devkit v0.23.0, which ships them once, instead of a copy in `.claude/hooks/`. Not in the package.
- Every pull request check runs in one job, devkit's `pr.yml` (v0.26.1), in place of the separate checks, review, worker-size and workflow-audit callers; the dependency scan keeps only its daily run, and the code map and Scorecard run nightly instead of on every push. CI's push to main stays, since it deploys the gallery. Not in the package.
- Lint moves from Biome to devkit's shared Oxlint config, type-aware (devkit v0.26.1), and formatting to its shared Oxfmt config, with a format check in CI. The lint fixes keep behavior: `Array.from` for `new Array(n)`, no spread or empty fallback where none was needed, and the export and play buttons mark the promise they start with `void`. Not in the package's API.

### Gallery

- The gallery is on Capsomer 0.73.0, the network's type: Inter for the interface (preloaded), Overpass for the footer
  links and Medium headings. The package is unchanged.
- The gallery is on Capsomer 0.74.4 (titles Light, headings Medium, breadcrumb links Bold), and its contents label
  is Medium like the other headings, where it was 600. The package is unchanged.
- The gallery is on Capsomer 0.75.0, its lighter Inter (the text cut, 46 KB) and Overpass (plain English characters,
  15 KB) files; it preloads Inter by its new name. The package is unchanged.
- The gallery no longer moves on a phone as its charts load (D5, [0034](docs/design/0034-gallery-swaps-without-shift.md)):
  the live check measured 0.040 at 320 px. Each narrow drawing is drawn at the height the wide drawing shows on a
  phone (240 px, not 320, for a 640 x 320 chart), and a chart whose rows set its height (horizontal bars, slope,
  genome map, tree) keeps its own, which the stylesheet reserves under 30rem. A map keeps its own shape and height at
  228 wide, and under 30rem its wide drawing scales into the column at that height, so there is no blank space below
  it and no sideways scroll. The pending control row carries Expand,
  which the gallery's `enhance({ expand: true })` adds, so it no longer wraps from one line to two.

### Repository

- site-runtime 0.62.1 to 0.73.0 (the gallery's headers and Worker), which the shared pin check now asks for. The Worker grows from 26.4 to 29.1 KiB (11.7 KiB gzip), so its budget in `.worker-size.json` is reset to about 10% over that, 32 and 13 KiB.

### Documentation

- `narrowChart` says what height to draw a narrow drawing at so the swap does not move the page.

## [0.7.3] - 2026-11-03

Charts no longer move the page when the enhancement layer loads (D5, [0033](docs/design/0033-no-shift-on-load.md)).

### Fixed

- `enarratio/redraw` draws a chart again at the height the server's drawing showed in that frame, not at the drawing's
  own height, so a phone no longer sees the chart grow as it is redrawn: on dustinedwards.info/cv at 320 px a chart
  shown 165 px tall was redrawn 215 px tall (a 0.10 layout shift there, 0.094 on Foxhound's dashboard).
- A legend entry has its button's padding, border and height before `enhance()` makes it a button, so the legend no
  longer grows (47 to 58 px on a phone) when the layer arrives.

### Added

- The figure writes the controls `enhance()` adds with its default options (Show table, Play as sound, Pick a range,
  Download SVG, PNG and tactile SVG, and Copy embed for a figure with an `id`) into its markup, inert, and the layer
  swaps in the working ones, so the control row and the downloads beside the CSV link no longer push the summary and
  source down. With scripts off (`scripting: none`) they are hidden. The new `controls: false` figure option leaves them
  out, for a page that never enhances or turns those controls off.

### Repository

- Pull requests get an automatic advisory review: `.github/workflows/review.yml` calls devkit's shared reviewer,
  which writes a `review verdict` check and never blocks a merge during its four-week trial.

## [0.7.2] - 2026-11-03

### Fixed

- The timeline's text no longer renders under 12 px as its drawing shrinks toward 30rem, where its list takes over
  (B3). It drew at the mark size whatever its width, so a 640-unit drawing in a 565 px frame showed 10.6 px text
  (the Portal's /demos/queue). Its SVG now carries the same `font-size` as every other chart, and the lane labels
  and the time axis make room for the larger text.

## [0.7.1] - 2026-11-02

No reading-grade rule ([0031](docs/design/0031-no-reading-grade-rule.md)).

### Removed

- The `reading-level` issue: a chart no longer scores its `alt`, `subtitle` or `caption` for reading grade, so `strict: true` no longer fails a build on wording. `ChartIssue["code"]` loses `"reading-level"`. `readingGrade` stays exported as a measure; nothing checks text against it.

### Gallery

- The gallery takes Capsomer v0.62.0: the 404 page and the Astro page no longer scroll sideways at 320 px (a written-out address wraps), so the accessibility statement drops its one limitation. The Capsomer theme page loads `capsomer/enarratio.css`, as the network's sites do, so a figure's source and Download links are in the link color there instead of Enarratio's own muted gray (the Default and Example pages keep Enarratio's look).

### Fixed

- Gallery: on a phone every chart shows its narrow drawing as soon as the page loads, not when its turn to be enhanced comes, so a reader scrolling fast never meets a 480 px drawing in a 231 px frame (C12) and the page does not shift as charts swap. The Astro page's sample chart gets a narrow drawing too.
- Releases: the stage job makes the folder `npm pack` writes into (0.7.0's stage failed at Pack), and Run workflow on `main` stages a version that was tagged but never reached npm, from the tagged commit.

## [0.7.0] - 2026-11-01

Maps, the tactile export and legends that match their marks ([0028](docs/design/0028-maps.md),
[0030](docs/design/0030-tactile-export-and-forced-colors-record.md)).

### Added

- `enarratio/map`, a new entry with no dependencies (A15): `dotMap` sizes points by value (by
  area) over the caller's own streets or coastlines, with landmarks as squares and one
  highlighted; `choroplethMap` shades regions in the five labeled steps of the sequential ramp,
  prints each region's value where it fits and outlines a region with no data. Both take GeoJSON
  in longitude and latitude (Enarratio ships no boundaries), name their basemap's streets along
  them, give a summary, a data table and a keyboard walk from north to south, and never show a
  value by color alone.
- "Download tactile SVG" beside "Download SVG" and "Download PNG" (B55; `tactile`, on by
  default): the drawing in black on white on an 11 by 11.5 inch page for a braille embosser or
  swell paper, following BANA's tactile graphics guidelines where a drawing can: gridlines left
  out, raised lines at least 0.7 mm, series told apart by texture and dash, labels level and
  kept as text for braille software. `downloadTactile` is a new `EnhanceStrings` entry.

### Changed

- The SVG, PNG and tactile downloads are made by `dist/enhance/image.js` (1.8 kB gzipped), which
  the layer imports on the first press, as it imports `sound.js` on Play. The layer's first load
  drops from 9.5 to 9.0 kB. A page that serves `dist/enhance/index.js` as a file serves
  `image.js` beside it; a page under Integrity-Policy preloads it with its integrity.
- Legend swatches take their marks' form (B57): a short line on line, density, survival,
  dose-response and slope charts, dashed in forced colors as the line is; and the series' symbol
  on scatter plots, dot plots, trees and networks. In forced colors the legends were identical
  black squares. The legend carries `data-enarratio-legend="line"` or `"symbol"`.
- The network chart gives each group a symbol as well as a color, so groups stay apart in forced
  colors (B57).

### Gallery

- The gallery takes Capsomer v0.60.0's link system (`link.css`): links are semibold in the link color with no underline,
  and a link to another site carries ↗ (`rel="external"` on the hand-written ones). It serves its accessibility
  statement at `/accessibility` (Prelum v0.31.1's `accessibilityStatement`), linked from the footer and in the sitemap.
- New examples: "Dot map" and "Choropleth map", on sample data. The gallery preloads `image.js`
  with its integrity, beside `sound.js`.

### Release

- Each release's `npm pack` tarball gets a GitHub artifact attestation beside npm's provenance, so
  `gh attestation verify enarratio-<version>.tgz --repo DrDustinEdwards/enarratio` checks a download. CI pins devkit
  v0.21.0, and `visual-snapshots.yml` grants its write permissions at the job instead of the top.

## [0.6.1] - 2026-11-01

### Changed

- `numberFormat`, `dateFormat` and the other number and date formats live in their own module, `render/format.ts`, which
  `render/text.ts` re-exports. A page that imports only a format from `enarratio` (a site's own dates or counts, with no
  chart) now bundles about 0.6 KB gzip of it instead of the 3.8 KB strings chunk: Foxing's notifications page grew 4 KB
  when it moved to `dateFormat`. The API is the same.

### Gallery

- The "Primitives as tables" example puts the sparkline and the heat strip each in a figure whose caption gives a visible
  title and the finding, worked out from the same values ("Entries rose from 3 in the first year to 11 in year 5, then
  fell to 9."; "Requests peaked at 44 at 11:00; 14:00 has no reading."). The live chart check had flagged the pair for no
  visible title, finding or caption (B18) on all three gallery pages. No package change.

## [0.6.0] - 2026-11-01

Phone drawings, wrapped bar labels and Play as sound ([0029](docs/design/0029-phone-drawings-and-sound.md)).

### Added

- "Play as sound" on every enhanced chart with two or more marks (B54): each series in turn, one note per mark, higher for a
  higher value and panned with its place on the x axis; the live region names each series and the tooltip follows the
  note. "Stop sound" or Escape stops it. The code is `dist/enhance/sound.js` (0.9 kB gzipped), imported only when pressed,
  so the layer stays within its 9.5 kB. `sound: false` turns it off; `play`, `stop` and `playing` are new `EnhanceStrings`.
- `enarratio/redraw/narrow`: `narrowChart(host, narrow, options)`, the narrow-drawing half of `enarratio/redraw` without the
  light renderers.

### Changed

- Horizontal bar labels take at most two fifths of the drawing (72 to 220 px) and break onto two lines at a space, so a bar
  chart drawn narrow keeps room for its bars. Both renderers.
- Below vertical bars, every category keeps its label while its slot holds four characters: a long one breaks onto a second
  line at a space and is cut there, instead of a neighbor's label being dropped (a three-bar chart in a 273 px column named
  only two). Narrower slots thin as before. Both renderers.

### Release

- Releases publish under npm's `latest` tag (`publishConfig.tag`), so `npm install enarratio` gets the newest version.
  Before this, they went to `next` and `latest` still pointed at 0.1.0-alpha.8.

### Gallery

- The pages enhance a chart when it comes within two screens of the viewport, nearest first and one to a task, and at once the chart a `#hash` names or a shared link's filter or range, instead of all thirty-five at load. On a phone the home page spent about 0.4 s in two long tasks, which put Lighthouse's TBT at 250 to 1,170 ms and the score at 75 to 97. The charts are drawn and read the same without it; `enhance()` itself is unchanged.
- Each page preloads its own stylesheet (`/example.css`, `/capsomer-theme.css`) in its `Link` header and Early Hints, in place of the home page's `/index.css` on all of them; `scripts/gallery.ts` refuses a page that links a stylesheet its entry leaves out.
- Deployed by devkit's shared deploy (worker-deploy.yml v0.20.18), a `deploy` job in ci.yml after the checks and browser
  tests, in place of gallery.yml. It deploys with `DEPLOY_SHA`, waits for `/health` (site-runtime 0.60.0's `staticSite`) to
  report the commit, checks the home page and rolls back on a refusal; IndexNow runs after it. No package change.
- Headers come from the gallery's entry in site-runtime's site registry: the Worker is `staticSite({ site: enarratio })` and `npm run gallery` writes `_headers` with `site-runtime-headers` (with the TDMRep header), so `scripts/security-headers.ts` and its header test are gone. The registry adds COEP with `report-to`, `Integrity-Policy-Report-Only` and a Report-Only policy with `require-trusted-types-for 'script'`. site-runtime v0.62.1, whose Workers carry only the registry's values, keeps the gallery's Worker inside its 27/11 KiB budget (26.4/10.7).
- Every chart is also drawn at 228 px and swapped in under 30rem, so a phone reads 12 px text (C12).
- `theme.js` and `gallery.js` carry a sha384 `integrity` and `crossorigin`, and a `modulepreload` with its own integrity fetches `enhance.js`, the module gallery.js imports, so all three pass Integrity-Policy.

## [0.5.0] - 2026-10-31

Contrast, theming, export and embed from the area 10 verification ([0027](docs/design/0027-contrast-export-and-roles.md)).

### Upgrading from 0.4

- Series names written on the background (direct labels, survival curve labels, at-risk rows) are drawn in each series' new label shade, `--enarratio-series-label-N`, at 4.5:1 (was the series color). A site that sets `--enarratio-*` itself (`base.css`) gets a mix of the series and text colors until it defines them.
- Sequential ramp steps under 3:1 on the background get a 1px edge, `--enarratio-sequential-edge-N`, on heatmap and heat strip cells and ramp legend swatches. On `base.css` alone, steps 1 to 3 get the muted text color as their edge.
- `checkTheme` (and so `stylesheet()`) adds three checks: `series-label-contrast`, `sequential-edge`, and `status.unknown` at 3:1. A theme with a given `seriesLabels` or `sequentialEdges` that falls short now fails; derived ones always pass. A theme whose unknown color is under 3:1 now fails.
- Theme colors are typed `ThemeColor` (hex, or `var(--token, #hex)`), not `HexColor`; code that reads a theme's colors as `HexColor` widens its type. `CheckIssue.colors` stays hex.
- `enhance()` adds "Download SVG" and "Download PNG" beside "Download CSV", and "Copy embed" on a figure with an `id`. Pass `download: false` or `embed: false` to leave them out. New strings: `downloadSvg`, `downloadPng`, `copyEmbed`, `embedCopied`, `exportFailed`.
- The default theme's light unknown gray is #818a94 (was #8c959f, 2.99:1).

### Added

- Theme colors may be a site's own custom property with a hex fallback, `var(--site-token, #hex)`: the stylesheet writes it as given, and `checkTheme` measures the fallback.
- `ColorScheme.seriesLabels` and `ColorScheme.sequentialEdges`, optional: the shades for series names on the background and for the edges of pale ramp steps. Left out, `stylesheet()` derives them.
- `readableShade(color, background, minimum)`: the least darkening or lightening of a color that reaches a contrast.
- `--enarratio-cell-edge-width` (default `1px`).
- Export (C3): "Download SVG" (the drawing with its computed colors and fonts, and the background) and "Download PNG" (the same, on a canvas at twice its size), from the enhancement layer, with no new dependency.
- `maxXTicks` on line and area charts, as on bar charts.
- Embed (C4): "Copy embed" copies `<a href="{page}#{id}">{title}</a>` for a figure with an `id`.
- `enarratio/redraw`: draws a server's bar, line or area chart again at its frame's width in the browser (with `enarratio/lite`), or swaps in a narrow server drawing for any other chart under 30rem, and enhances each drawing. Moved from Prelum's `render/chart-enhance`, so Prelum and Capsomer share one copy: `redrawAttribute(spec)` on the server, `redrawCharts()` in the page.

### Enhancement layer

- Charts read layout together. Each chart used to measure its marks right after the chart before it changed the page, so a page of charts was laid out once per chart; the gallery spent about 450 ms in one task on a throttled phone. Every chart now queues its reads (pointer targets, the points over the marks, line lengths for the entrance) and they run together after the next frame is drawn, when layout is already done, and then all the writes. One resize observer serves every chart, so charts resized together share one layout too. The longest task on the gallery fell to about 170 ms. The pointer targets and the points' places arrive a frame after `enhance()` returns; the marks answer the pointer from the start. No API change.

### Gallery

- The gallery's Worker is site-runtime v0.52.0's `staticSite` in place of its own code (no package change). The https redirect and the report endpoint are the same; every page now carries `Speculation-Rules: "/speculation-rules.json"` (the site's own prefetch rules, in place of Cloudflare's generic ones), `Server-Timing`, and a preload `Link` header for Capsomer's stylesheet, the home page's and Schibsted Grotesk, which Early Hints answers with a 103 (`PAGE_PRELOADS` in `scripts/security-headers.ts`; `scripts/gallery.ts` refuses a build where the home page links a stylesheet it leaves out). The 404 page and a page asked for with a cookie are `private, no-store`, where the 404 was `public, max-age=300`. The fonts no longer run the Worker. `test/worker.test.ts` and the Worker cases in `test/security-headers.test.ts` are removed: the Worker is site-runtime's, tested there. The home page looks the same: screenshots before and after are identical.

### Fixed

- Contrast (B1): network links draw at full strength (were at half opacity, 2.1 to 2.9:1); the donut's hole is painted in the background, and its center label has a background halo, so the label is never read against a slice.
- An axis title that already names its unit is not repeated: `yLabel: "reads"` with `yUnit: "reads"` reads "reads", not "reads (reads)".
- Tick labels use proportional figures (Plot's `font-variant="tabular-nums"` is removed, and the base rules no longer set tabular figures on tick labels): in faces whose tabular figures include a figure-width comma, such as Schibsted Grotesk, "1,600" read as "1 , 600". Table cells and other numbers keep tabular figures.
- At narrow widths, a numeric y axis's widest tick label and its rotated title no longer overlap, nor do the x tick labels (two lines on a time axis) and the x title: each chart's left and bottom margins grow to fit them, at the size the text reaches as the drawing shrinks, in both renderers.
- Direct labels on line charts are spread by a gap that grows with the text, and the right margin fits the longest series name, so close end values (225 and 195 in a 440-wide chart drawn in a narrow column) no longer collide or run off the edge.
- A linear y axis (and a vertical bar's value axis) is rounded to the step of the ticks drawn, not to d3's default of ten ticks, so it ends on a tick: data reaching 23 on a 0, 5, ..., 20 axis now end at a 25 tick, not at 24 above the last one. Both renderers. An x axis keeps d3's finer rounding, so a narrow scatter of doses 1 to 5 runs 1 to 5, not 0 to 10.
- A wide drawing (480 or more) that scrolls in a column under 30rem shows a shadow at the edge that has more, without script.
- Scatter plots inset their points from the axes, so the first point no longer sits on the axes over a tick label at narrow widths.
- Scatter plots widen each linear axis by a twentieth of its span before rounding it, so the lowest and highest points fall between ticks, not on the end tick beside its label ("2" under the lowest point of a 320 px dot chart).
- The x axis title sits one and a half ems below its tick labels' last line, in both renderers, instead of at the foot of a bottom margin sized for text grown in a narrow column: on a 440-wide line chart shown at its own size the title stood far below "24 Oct". A time axis counts a second line of tick label only when a tick uses one.
- Line and area charts thin their x tick labels to fit the width, in both renderers, so year or day labels no longer run together on a narrow chart (Prelum, a two-series line chart at 239 px). Every label prints when they fit (2020 to 2023 at 288 px), and a thinned axis keeps its first and last ticks when an even step allows.
- Category labels under vertical bars are thinned by the same rule as line charts' x ticks when they would come within the least gap at the width drawn, so seven day names at 254 px print every other one (Thu, Sat, Mon, Wed) instead of touching; `maxXTicks` still sets the count. A time axis thins by that rule too, so it may print one label fewer than before when no even step reaches the last.
- Direct labels' right margin is sized to the labels at the width drawn: under 480 it no longer keeps the desktop's 96, in both renderers.
- The timeline's plain list on narrow screens indents 2.25em (was 1.25em), so its markers ("1.", "10.") are not clipped by the frame.
- A summary capitalizes a sentence that opens with a lowercase word ("posts rose" reads "Posts rose"), but not one that opens with a domain or identifier: "carrel.app rose" stays as written.
- `enhance` reads every mark's size before it writes anything: the pointer targets, the point layer and the line lengths for the entrance. Measuring between writes laid the whole page out once per mark. On the gallery (40 charts, 10,000 elements) that cost 7.7 s of blocking time on a throttled phone, and it now costs 70 ms.

### Changed

- `npm run size` holds the enhancement layer to 9.5 kB (was 9 kB): export, embed and layout batching bring it to 9.2 kB, and it stays one file with no imports (0027).
- The renderers drop their unused `role="group"` option: every chart's SVG is `role="img"`, enhanced or not (B28, recorded in 0027 with the WAI-ARIA and APG reasons).
- Gallery: its pages, sitemap, icon, security.txt and 404 page name `charset=utf-8` (`headersFile` with `charset: true`, and the Worker sends every file through `applyHeaderSet`, on site-runtime v0.49.0). Not part of the package, which is unchanged.
- Gallery: the co-authorship network example uses a made-up name (Rivera) in place of a real one, and a link-safety test uses example.com instead of a real site. Not part of the package, which is unchanged.

## [0.4.1] - 2026-10-31

Fixes found rolling 0.4.0 out to the sites ([0026](docs/design/0026-rollout-fixes.md)).

### Upgrading from 0.4.0

- A bar chart with `href` draws its SVG as `role="img"` (was a named group) with no links inside it: each category in its data table is the link, and each bar is a plain mark carrying it in `data-enarratio-href` (was an `<a href>`), so without script a bar is not clickable. Enhanced, a bar that does not filter (`filter: false`) follows its link on a click, and its point is that link; `update()` checks that link like any other. Styles or tests aimed at `role="group"`, `aria-roledescription="chart"` or the bars' `<a>` no longer apply.
- The 1px edge between adjacent bars and stacked segments is drawn in `--enarratio-grid` (was `--enarratio-background`).

### Added

- `hoverTitles: false` on every chart leaves out the browser's hover title (`<title>`) on each mark, for a site that shows no hover tooltips. Each mark's details move to `data-enarratio-label`, which `enhance()` still names its points with; the data stay in the table.

### Fixed

- The computed summary starts with a capital letter when a series is named from a lowercase field ("Posts rose from 3 ...", was "posts rose ...").
- A range annotation from a value to itself (`from` equal to `to`) draws a dashed line there; it drew nothing.
- A range annotation reads naturally in the chart's text alternative: with the axis's unit ("Target: 500 to 630 words"), or after its label ("Target: Words 500 to 630"), not the raw axis name ("Target: y 500 to 630"). A range from a value to itself is said as one value.
- Line and area charts of whole-day data tick by the date where the axis ticked by the hour ("12 AM", "12 PM") between them, as with a few days drawn 720 pixels wide; both renderers agree.
- Contrast (B1): textured bars were measured by their background-colored edge, which a contrast check reads at 1:1 because it cannot see a pattern's color; the edge is now decoration in the grid color, so the check reads the bar by its fill.
- A bar chart with `href` was the one chart whose SVG was not `role="img"` (B28).

### Changed

- CI: devkit v0.20.3, with its workflow and dependency audits. The release job turns off setup-node's package cache, and no checkout keeps its credentials.
- Gallery: each example sits in Capsomer's chart frame (`frameHtml`), as on the family's sites, and a new page, /capsomer, shows every chart in `capsomerTheme` (with `capsomerMoreTheme` for more contrast). The gallery loads `capsomer/base.css`, writes `_headers` with site-runtime's `headersFile`, and pins Capsomer v0.53.0, Prelum v0.21.0, site-runtime v0.46.0 and devkit v0.20.4. Not part of the package, which is unchanged.

## [0.4.0] - 2026-10-31

### Upgrading from 0.3

- `stylesheet()` throws on a theme whose series colors are too close to tell apart (a `checkTheme` error); retune those colors.
- Primitives return a whole figure; pass `inline: true` for the bare SVG, as before.
- A chart's `colors` override (and a primitive's `color`) is a `data-enarratio-colors` attribute: add `colorStyles(html)` to the page's CSS.
- `enhance()` lays native point buttons over the marks: the SVG's `role="button"` marks and `.enarratio-focus-ring` are gone, so styles aimed at them no longer apply.
- Left and Right stay on the focused series.
- `alt` is optional: a chart without one is named from its data and reports `alt-missing`. Pass `strict: true` to keep failing on it.
- The caption moved to a `<p class="enarratio-caption">` under the chart; the `figcaption` is now the head.
- The data disclosure reads "Show data" and "Hide data" (was "Data table"), and `dataTableBlock` takes the strings as a fourth argument.
- A bar `href` with a user or password before the host now throws, like a `javascript:` link.

### Added

- `enhance()` lays a native button (or, where a mark does not filter, a named image) over each mark, grouped as an application and described by a key hint that also shows while a point has focus, so screen readers read the chart as its image, hint and table in browse mode and switch to focus mode only inside it ([0021](docs/design/0021-native-points-and-reader-controls.md)). Each point says its place in its series ("Year 2019, Talks: 1, 1 of 5"), and focus or hover fades the other series (`--enarratio-opacity-faded`).
- More keys, the same on every chart: Left and Right move along a series, Up and Down between series, Home and End to the ends of the series, Page Up and Page Down by ten, Backspace back to the last point. Keys with Alt, Control or Command pass through.
- The data table sorts by any column (a button in each header, `aria-sort`), a table chart's table too, and a "Show table" button swaps the chart for the table and back (option `table`, on by default).
- A "Pick a range" form (from and to) on charts with a brush, so a range never needs a pointer.
- Opt-in options: `expand` (an "Expand" button that fills the window; Escape closes it) and `url` (the filter and range kept in the address, and read back from a shared link).
- `strings` (and `ENHANCE_STRINGS`, the English defaults) translates every string the layer writes.
- `update()` is announced ("Chart updated"), and keeps the range and the table view.
- Escape hides a hovered tooltip wherever focus is.
- `npm run size` checks the enhancement layer against a 9 kB budget, bundled, minified and gzipped (7.9 kB, from 5.3 kB).
- Every chart's figure says what it shows in text, with scripts off: a `figcaption` with the title, a new `subtitle` and the `alt` shown as the finding (B2, B17, B18, B51); a screen reader overview before the chart, with its type, series and points, and each axis's label and range, its numbers written like the axis ticks ("0 to 1", not "0.000 to 1.000") (B53); and a summary computed from the data, under the chart: each series' trend with any peak or low that stands out, the highest and lowest values, values far from the rest and the last interval drawn, at grade 9 or below (B39, B24, B19). The science charts add their own: `titerPlot` each group's geometric mean titer with its 95% interval and the limit of detection, `genomeTrack` its features' lengths, strands and overlaps, and `networkChart` its nodes, links, most connected nodes and separate parts. `summary` replaces it or, `false`, leaves it out.
- `notes`, `source` (`{ name, href }`) and `byline`, and a "Download CSV" link on every figure, built on the server from the table's rows as a `data:` URL (C1, C2). `csv: false` drops it; `csvHref` links a file the site serves, built with the new `toCsv`.
- Issues a reader would meet are reported as a chart renders: no `alt` (the chart then names itself from its data, B52), no title, an unlabeled axis with no title (B25), more than 6 series or 1,000 points (B21), author text above grade 9 (B19) and a CSV too large to inline. They go to `onIssue` or `console.warn`; `strict: true` throws, so a build fails. New types `ChartIssue`, `IssueOptions`.
- `locale` and `strings` on every chart and primitive: generated numbers and dates follow the locale, and every generated string can be translated (B40, B56): hover details, table headers, legends and summaries on every chart, and the primitives' text alternatives, tables and hover details (`strings.terms` holds the words, such as `noData`, `forecast` and the statuses; the option's type is `StringOverrides`). `numberFormat` (decimal, percent, currency, compact, SI, unit, `maximumSignificantDigits`), `dateFormat` (dates written out, time zone named with a time), `readingGrade`, `ENGLISH` and the `Strings`, `At` and `AxisRange` types are exported (C10, C11).
- `xUnit` and `yUnit` on bar, line, area and scatter charts, titer plots and every new chart with axes, added to the axis label and table header (B23).
- `labelColor` is exported from the core: the text color the stylesheet prints on a mark, the scheme's text or background color when it reaches 4.5:1, else black or white.
- `ChartDescription`, `SummarySeries`, `SummaryPoint`, `StringOverrides` and `Terms` are exported, and `FigureParts` takes `description`, `limits`, `method` and `tableMarkup`, so a chart built on `figure()` describes itself as the library's do.
- `datasetJsonLd`, a schema.org `Dataset` entry for data a site wants indexed (C14).
- Every primitive (sparkline, progress ring, uptime strip, heat strip, timeline) takes `PrimitiveFigureOptions`.
- New charts in `enarratio/plot`, each server-rendered with an alt generated when none is given, an overview and summary computed from its data, a data table and keyed marks, and series told apart by more than color: `divergingBarChart` (signed values about zero), `waterfallChart`, `smallMultiples` (bar and line panels on shared scales), `histogram` and `densityPlot`, `boxPlot` and `stripPlot` (beeswarm or jitter), `dotPlot`, `rangePlot` and `dumbbellPlot`, `slopeChart`, and `pieChart` (and donut), which reports more than six slices as an issue (`strict` throws it) and refuses more than eight. Records [0024](docs/design/0024-more-chart-types.md) and [0025](docs/design/0025-new-charts-on-the-figure.md).
- `areaChart` stacks to 100% with `percent: true`, in `enarratio/lite` too.
- `scatterPlot` draws bubbles (`size`, `sizeLabel`) with a size legend.
- Error bars (`errorBars: { lower, upper, label }`) on `barChart` (in `enarratio/lite` too, with the same SVG) and `scatterPlot`, and intervals on `dotPlot`, from fields you compute. The data table and hover details carry them.
- Annotations (`annotations`: text notes with an arrow, highlighted x or y ranges) on bar, line, area and scatter charts (bar, line and area in `enarratio/lite` too) and most new ones, also added to the text alternative.
- `tableChart` in the core: one table with inline bars, heat cells and sparklines, its numbers printed as text: the visible table is the figure's data table, so screen readers read it and `enhance()` sorts it.
- Lab figures in `enarratio/science`: `doseResponse` (four-parameter logistic, fitted or given, EC50 marked), `survivalPlot` (Kaplan-Meier with censor marks, confidence bands and the number at risk), `forestPlot` (pooled fixed or random effects) and `phylogeneticTree` (Newick, rectangular layout). Their statistics are exported: `fitLogistic`, `logistic`, `kaplanMeier`, `poolEstimates` and `parseNewick`.
- **Textures for filled series** (B5, B49): bars and areas fill series 2 to 8 with an SVG pattern, the series color under a texture, and legend swatches show the same texture; series 1 stays solid. Stacked segments and bars get a 1px background-colored gap (B6), and names printed on bars a halo of their bar's color. New properties `--enarratio-opacity-texture`, `--enarratio-bar-gap` and `--enarratio-halo-width`.
- **`highContrastTheme`** in `enarratio/themes`, and `stylesheet(theme, { highContrast })` to use its colors under `prefers-contrast: more` (B43, B49). The gallery does.
- **Forced colors, more contrast and print** in the base rules (B43, B57, C5, D3): system colors under `forced-colors: active`, with series told apart by textures, line dashes, symbols and labels; full textures, wider gaps and stronger gridlines under `prefers-contrast: more`; and a print stylesheet (light scheme, no scroll, one page, the table open, no tooltip, focus ring or brush). The gallery's visual test gains forced-colors images.
- **`colorStyles(html)`**: the CSS rules for the per-chart color overrides in some chart markup, for the page's own stylesheet (D4).
- Line charts' direct labels that end close together are moved apart, so they never overlap (B8).
- Design record [0022](docs/design/0022-readable-for-every-reader.md).
- 22 gallery examples, one per new chart or option.
- **The gallery's head and machine files come from Prelum** (`@drdustinedwards/site-helpers`, a gallery devDependency; the npm package does not use it). Every page now sends Open Graph and Twitter tags with a share card (`site/og-card.png`), and the gallery pages describe the library as structured data. robots.txt follows the family bot policy, and a new `/ai.txt` and the `tdm-reservation: 1` header reserve training rights while welcoming citation.
- **The gallery has a page for Astro and EmDash** (`/astro`), on the separate enarratio-astro and enarratio-emdash packages, with structured data naming them. The gallery now also serves `sitemap.xml`, `robots.txt` (pointing to the sitemap) and `llms.txt`, and every page names its canonical address. Gallery only: the package is unchanged.

### Changed

- Line and area charts write x dates out for the locale in the table, hover details and summary ("January 6, 2025", "January 1, 2026 at 12:00 AM UTC"). Mark keys, `data-enarratio-x` and filter events keep ISO dates.
- Long category labels on bar axes are cut with an ellipsis; the table, hover details and bar names keep them whole. Values from a million up get compact tick labels (2.5M). A value axis whose values are all zero runs from 0 to 1, so the Plot bar chart no longer fills the frame (B41).
- Text in the drawing is `0.75rem` (`--enarratio-font-size-mark`, was `12px`), so it follows the browser's text size, and each chart's SVG carries a `font-size` that grows as the drawing shrinks, so text never renders under 12px at default zoom, down to a 320px screen (B3, B47). Bar direct labels lose their fixed 11px and the progress ring's value is at least `0.75rem`. The chart frame is a size container.
- No animation runs longer than 5 seconds, whatever its duration property says (B44).
- The gallery moves to Capsomer v0.37.0 (exact times in American English), with site-runtime v0.27.0 and devkit v0.17.0's workflows, the newest releases.
- The gallery moves to Capsomer v0.35.0: in dark, muted text, links and borders are stronger, and with "Increase contrast" on it takes Capsomer's stronger set.
- The gallery moves to Capsomer v0.34.1, so a short page keeps the scrollbar's room and its letterhead sits on the same pixels as a long page's.
- The gallery moves to Capsomer v0.34.0. Home starts at the same place as on every family site, x 496 at 1536px, whatever the site's name.
- The gallery moves to Capsomer v0.32.0: the family's 1280px page (now on the Astro page too, which was missing `.cap-page`), its faces from `capsomer/fonts.css` with Capsomer's own font files (one variable file each for Schibsted Grotesk and Martian Mono, so the footer's bold name is the same face as on every family site), the family footer in a plain `.cap-page` wrapper, and the family's 17px body from `.cap-page`. The `@fontsource/schibsted-grotesk` and `@fontsource/martian-mono` dev dependencies are gone.
- devkit v0.15.0, the newest release (its family check now also fails a site that loads the family's faces itself).
- The gallery wears the family letterhead (Capsomer v0.28.1, `letterheadHtml`): the rose stripe over the band, the mark with "Dustin Edwards" over Enarratio, the theme button, and the page links (Home first) in a second row, pinned at the top. It replaces the old one-row header and the running head sign.
- The gallery's page is Capsomer's family column (Capsomer v0.29.0, `.cap-page`), so its letterhead, charts and footer line up with every other family site. Its own 1180px width and `--header-max` are gone, and the chart list sits above the charts in two columns instead of in a narrow column beside them.
- The gallery's footer is Capsomer's family footer as it ships (Capsomer v0.30.0), the same on every family site. Its own `.site-foot` padding is gone, and the gallery keeps only its top padding.
- devkit v0.14.0, the newest release (its family check now also flags a site's own value for a Capsomer token).
- The old gallery address, abscissa.dustinedwards.info, no longer redirects; the gallery answers only at enarratio.dustinedwards.info.
- The gallery's Worker is named `enarratio`, after its site, as every family Worker serving a product's site is.
- The gallery takes the NASA manual theme the family's public sites share, in its own color, rose (Capsomer v0.27.0, record [0020](docs/design/0020-gallery-in-the-manual-theme.md)): a running head sign, the facts in form boxes, each chart numbered with a leader index beside them, and the family footer with Enarratio in its strip of sites.
- The gallery moves to Capsomer v0.22.0 and Prelum v0.15.0, the newest releases.
- devkit v0.13.3, site-runtime v0.24.0 and Capsomer v0.23.0, the newest releases.
- The repository runs devkit's no-bloat report in CI (`npm run bloat`: unused files, exports and dependencies, and duplicated blocks), as a warning.
- The gallery serves `/.well-known/security.txt` (security@dustinedwards.info) and its IndexNow key file (site-runtime builds security.txt), and the gallery deploy pings IndexNow with Prelum. A failed ping is only a warning.
- The family check (devkit) runs in CI; `.family.json` records its exceptions.
- American spelling in docs and comments. No exported name changes.
- site-runtime (a gallery dev dependency) is at v0.12.1; the package is unchanged.
- **The gallery's `Reporting-Endpoints` header comes from site-runtime v0.12.0's `reportingEndpoints`** in place of a hand-written string; the header and the policy are unchanged. Gallery only: site-runtime stays a dev dependency, and the package is unchanged. The gallery Worker grows to 11.6 KiB (5.0 KiB gzip), so its budget is reset to 10% over that.
- **The gallery's page is Capsomer's.** Capsomer's fonts, tokens, site header, page head, panels and disclosures around the charts, and its theme button in place of the gallery's "Dark" button. Each chart sits on its own theme's background. Gallery only: `capsomer` and two `@fontsource` faces are dev dependencies, and the package is unchanged (record 0019).
- Internal helpers that no subpath exports are no longer exported from their modules: the primitives' `prepare*` steps and their value types, `extent`, `markerPoints`, `tag`, and the gallery Worker's `HOST` and `OLD_HOST`. The public API does not change. One unit test that repeated the package test for `dist/base.css` is gone.
- The enhancement layer's source is split into modules (`src/enhance/`); the build bundles them, so the published `enhance/index.js` is still one file with no imports. No change in behaviour.
- The default chart size (640 by 320) and the enhancement layer's timings and gaps are named constants instead of numbers repeated across files. A shared `toDate` replaces two copies of the date parsing. Biome now fails on promises that are neither awaited nor handled. No change in behaviour.
- CI fails on a high `npm audit` advisory, and bump-consumers runs only by hand, after the npm approval, never on a tag push. `.gitignore` covers `.env`, `.mcp.json` and `.dev.vars`.
- The shared devkit workflows are pinned to devkit v0.7.0, and devkit is a dev dependency. The gallery Worker is minified with its source maps uploaded, and a new `worker-size` check holds its bundle to a budget in `.worker-size.json`.
- **Releases tag themselves.** Merging a version bump to `main` tags it, publishes the GitHub release and stages the package; nobody pushes a tag (`docs/releasing.md`).
- **A code map for the Capsid system explorer.** After each push to `main`, devkit's code-map workflow publishes each module's imports and each function's complexity, coverage and CRAP to the `code-map` branch; a weekly run adds Stryker mutation scores. Not part of the package.
- **The gallery's security headers come from site-runtime.** `scripts/security-headers.ts` builds them with `@dustinedwards/site-runtime` (a devDependency, now pinned to `v0.7.0`) and the gallery build writes `_headers`; the hand-written `site/_headers` is gone. The gallery now also refuses framing, sends the cross-origin opener and resource policies, `object-src 'none'`, a two-year HSTS, `Referrer-Policy: no-referrer` and the full Permissions-Policy, and reports policy violations to `/csp-report`, where its Worker logs them. The Worker's redirects carry the same headers. A test runs site-runtime's check on them. Not part of the package, which is unchanged (record 0018).
- **The gallery's report sink is site-runtime's shared receiver.** The Worker's own `/csp-report` handler is replaced by `receiveCspReport` from `@dustinedwards/site-runtime/csp-report`: every POST now gets 204, an oversized or malformed body included (an error status makes browsers resend), the body is read to 16 KB and no further, and OPTIONS is answered. Not part of the package.
- **The gallery's https redirect keeps a POST a POST.** A plain-http request other than GET or HEAD now gets 308 instead of 301 (a 301 lets a browser resend a POST as a GET without its body), and the redirect is never cached, the rule dustinedwards.info uses. Not part of the package.

### Removed and breaking

- **Primitives return a whole figure by default**: title (their `label`), finding, drawing, summary, CSV link and data table (B30, B51). Pass `inline: true` for the bare word-sized SVG, as before. `enhance()` skips these figures (`data-enarratio-static`).
- **`alt` is optional**: a chart without one is named from its overview and summary and reports `alt-missing`, instead of throwing. Pass `strict: true` to keep failing on it.
- The data table's disclosure reads "Show data", and "Hide data" when open (was "Data table"); `dataTableBlock` takes the strings as a fourth argument.
- The caption is a `<p class="enarratio-caption">` under the chart; the figure's `figcaption` is now its head.
- `checkTheme` reports series colors closer than 10 CIEDE2000 units (typical vision, protanopia, deuteranopia or tritanopia) as an error, not a warning, and `stylesheet()` throws on a theme with any error (B7). `defaultTheme`'s light series 7 is `#574d00` (was `#4f5500`, 6.0 units from series 8 under tritanopia), and the gallery's example theme is retuned to pass.
- A chart's `colors` override (and a primitive's `color`) is written as `data-enarratio-colors`, never a `style` attribute, so charts need no `style-src-attr 'unsafe-inline'` (D4). Add `colorStyles(html)` to the page's CSS to apply them. `update()` now drops every `style` attribute and keeps `<pattern>`. The gallery's policy no longer allows style attributes.
- Enhanced: the SVG is one image again (links, if any, become the points), and its marks keep no ARIA of their own. The focus ring is the point's own outline, drawn above every mark, in place of the ring drawn into the SVG, and Enter and Space are the buttons' own. Left and Right now stay on the focused series instead of returning to the bottom of the next category.
- **Security:** a bar `href` with a user or password before the host (`https://trusted.example@other.example/`) now throws, like a `javascript:` link. `update()` drops such links too, along with `ping`, any `form*` attribute and `button` elements, none of which the server emits.
- Removed docs/AI_USAGE.md.
- Removed the remaining AI-use mentions, including the paper's disclosure section.
- Removed the dated test baseline (`docs/research/`) and its report script (`scripts/report-mutation.mjs`); the code-map workflow keeps the mutation results now.

## [0.3.1] - 2026-10-14

### Changed

- **Narrow ticks keep a gap.** `uptimeStrip` and `heatStrip` left no space between ticks
  narrower than 5px, so a long strip (84 two-hour periods in 336px, say) read as one solid
  bar. A tick of 3px or more now keeps a 1px gap and one of 2px a half-pixel gap.
- **Area charts are lighter, with an edge.** Bands are filled at 0.3 opacity instead of
  0.85, with a 2px line along each band's top edge, in `enarratio/plot` and
  `enarratio/lite` alike, so gridlines show through and a stack reads as layers.

## [0.3.0] - 2026-10-11

### Added

- **Light bar, line and area charts for the browser: `enarratio/lite`.** `barChart`,
  `lineChart` and `areaChart` drawn without Observable Plot, linkedom or a DOM, from the
  same options and to the same SVG as the charts in `enarratio/plot` (a test compares
  them element by element on every gallery example and a matrix of options; the two
  exceptions, where the Plot chart is wrong, are in the design record). Each also
  has its own entry: `enarratio/lite/bar`, `enarratio/lite/line`, `enarratio/lite/area`.
  Bundled for the browser, minified and gzipped they are 7.3, 9.2 and 8.8 kB (12.7 kB
  together), against about 90 kB for the Plot versions without linkedom. The Plot
  charts are unchanged. Design record 0017.

### Fixed

- A wide drawing's frame (480 pixels or wider, which keeps 30rem and scrolls sideways on a narrow
  screen, A13) could not be reached by keyboard, so a keyboard user could not scroll it. The frame
  now carries `tabindex="0"`, `role="group"` and `aria-label="{title}, scrolls sideways"` ("Chart"
  when there is no title, since the SVG inside already reads the alt), and `base.css` gives it the
  same `:focus-visible` outline as the chart. Markup cannot know whether a frame overflows, so
  every wide frame gets them; narrower frames, which never scroll, get none. `enhance()` removes
  the frame's tab stop once the marks take focus (a focused mark scrolls itself into view), and
  `destroy()` gives it back.

### Changed

- CI tests Node.js 24 and 26, and the tooling jobs run on Node.js 26 (`.nvmrc`). `engines` is
  unchanged (`>=22`); Node.js 22 is no longer in the CI matrix.
- Node.js 20 (end of life) is dropped: `engines` is now `>=22`, CI tests Node.js 22 and 24, and the
  README says so. The Node version for the tooling jobs (browser tests, gallery build, visual
  snapshots) is set once, in `.nvmrc`.

### Development

- `npm run size` also bundles each `enarratio/lite` entry for the browser with rolldown
  (now a pinned dev dependency), minifies and gzips it, and fails above 40 kB, or if a
  light entry imports anything outside the package.
- The reading and checking of bar, line and area chart options moved out of the Plot
  renderer into `src/render/bar-model.ts` and `src/render/line-model.ts`, shared by both
  renderers. The Plot charts' output is byte for byte what it was.
- Releases are staged on npm from GitHub Actions (`.github/workflows/release.yml`) when a `v*`
  tag is pushed, using npm trusted publishing (no stored npm token) with provenance, and go live
  only after a maintainer approves them on npm. The steps are in `docs/releasing.md`.
- A test baseline (`docs/research/baseline.md`): suite counts and runtimes, a
  StrykerJS mutation score per file, and a per-test kill matrix
  (`docs/research/kill-matrix.json`) with removal candidates and the
  design-pinning tests listed separately. Measurement only: no test or source
  changed. The chunked Stryker config (`stryker.config.mjs`,
  `vitest.stryker.config.ts`) and the merge script
  (`scripts/report-mutation.mjs`) are committed; Stryker itself is not a
  dependency and is installed per run.

## [0.2.0] - 2026-10-02

Design records 0011 to 0016 explain each decision.

### Breaking

- **The root import is core only.** Every chart moved to a subpath; markup,
  class names, custom properties, options and return values are unchanged, so
  stored rendered charts stay valid and only import lines change:

  ```ts
  // before
  import { barChart, lineChart, areaChart, scatterPlot, heatmap } from "enarratio";
  // after
  import { barChart, lineChart, areaChart, scatterPlot, heatmap } from "enarratio/plot";

  // before
  import { genomeTrack, titerPlot, geometricSummary, networkChart } from "enarratio";
  // after
  import { genomeTrack, titerPlot, geometricSummary, networkChart } from "enarratio/science";

  // before
  import { defaultTheme } from "enarratio";
  // after
  import { defaultTheme } from "enarratio/themes";
  ```

  The types moved with their functions (`BarChartOptions` with `barChart`,
  `LineChartOptions`, `SeriesChartOptions`, `ReferenceLine` and `EventMarker` with
  `lineChart`, `GenomeFeature` with `genomeTrack`, and so on). `sparkline`,
  `progressRing`, `uptimeStrip`, `stylesheet`, `defineTheme`, `checkTheme`, the
  color functions, the theme types and `enhance` stay where they were.

- **`@observablehq/plot`, `d3-force` and `linkedom` are optional peer
  dependencies, not dependencies.** Install what the entries you import need:
  `enarratio/plot` needs `@observablehq/plot` and `linkedom`; `enarratio/science`
  needs `@observablehq/plot`, `d3-force` and `linkedom`. A site using only core
  installs none of them. The versions tested are ranges `^0.6.17`, `^3.0.0` and
  `^0.18.13`.

### Changed

- `stylesheet()` output: the base rules now use `var(--enarratio-*, <value>)`
  for every size, weight, radius and timing, with a leading comment, the
  timeline's rules and `max-width: 100%; height: auto` on `svg.enarratio`.
  Computed values are unchanged for any page that sets no property, so no stored
  markup or image changed; a primitive wider than its container now shrinks to
  fit instead of overflowing. This is the only default that changed.
- `barChart`'s `x` field may also be a `Date` when `xType` is `"time"`.
- The gallery's second page is `/example` (was `/dustinedwards`), and its
  rendering and image tests use it.
- New options' defaults: `interval: "day"`, `forecastLabel: "Forecast"`,
  `timeline` `width: 640`, `heatStrip` `width: 240` and `height: 24`. A band is
  drawn at 18% opacity behind its line. A missing value reads `no data` in the
  companion tables (chart tables keep blank cells).

### Removed

- **`dustinedwardsTheme`**, with its export and its API section, because
  dustinedwards.info is being redesigned (design record 0016). A site that used
  it should keep its own theme object; the removed theme was a `Theme` like any
  other. The gallery's second page, `/dustinedwards`, is now `/example`, a
  neutral worked example theme (`examples/themes/example.ts`).

### Added

- `lineChart` `band` (`lower` and `upper` fields drawn as a shaded area behind
  each line), `forecastFrom` (the line dashed after an x, points hollow, a
  labelled rule at the boundary) and `forecastLabel`. The data table marks
  forecast rows in a `Forecast` column and carries the band's bounds as
  columns. The caller computes the forecast; Enarratio only draws it (design
  record 0013).
- `barChart` time axis: `xType: "time"` with `interval` (`hour`, `day`, `week`,
  `month`, `year`) and `formatX`. One bar slot per interval from the first row
  to the last, labelled automatically; works for stacked, grouped and
  horizontal bars.
- `timeline` (core): an event timeline with a lane for each site or agent,
  spans and point events over a time window, status by color and shape, and a
  plain list that replaces the drawing under 30rem of room. `heatStrip` (core):
  a one-row, no-axis strip on the sequential ramp, a sibling of `uptimeStrip`
  (design record 0014).
- Companion functions for every primitive: `sparklineTable`, `uptimeStripTable`,
  `progressRingTable`, `timelineTable` and `heatStripTable`, each taking the
  primitive's options and returning `{ summary, table, markup }` computed from
  the same values as the drawing, so the table cannot disagree with the picture.
  The primitives return exactly what they did (design record 0015). Also
  `dataTableBlock`, the table markup figures carry.
- `enarratio/plot`, `enarratio/science` and `enarratio/themes` entry points.
- `baseStylesheet()` and `enarratio/base.css`: the theme-free rules.
- Every fixed size, weight, radius and animation timing in the CSS is a custom
  property with today's value as its fallback (`--enarratio-font-size-mark`,
  `--enarratio-font-size`, `--enarratio-radius`, `--enarratio-duration-*` and
  the rest); the contract is in docs/api.md and design record 0011. Rendered
  output is unchanged for anyone who sets none.
- Core exports the pieces charts are built from: `escapeHtml`, `element`,
  `figure`, `validateFigure`, `slotStyle` and their types.
- A `browser` export condition drops `linkedom` where a real document exists;
  Worker, Node.js, Deno and Bun builds keep it (design record 0012).
- CI: `npm run size` reports each entry's gzipped size and fails if core gains
  a runtime dependency.

## [0.1.0-alpha.8] - 2026-09-29

### Changed

- The rename reaches the code and the markup (design record 0010). Every
  name that carried `abscissa` now carries `enarratio`; a page that styles or
  listens for the old names needs the new ones:
  - the figure's `class="enarratio"` and its `data-enarratio` chart type;
  - every `data-abscissa-*` attribute, now `data-enarratio-*` (for example
    `data-enarratio-mark`, `data-enarratio-key`, `data-enarratio-x`,
    `data-enarratio-series`, `data-enarratio-enhanced`);
  - every `abscissa-*` class, now `enarratio-*` (for example
    `enarratio-frame`, `enarratio-legend`, `enarratio-tooltip`,
    `enarratio-visually-hidden`), and the `enarratio-grow`, `enarratio-draw`
    and `enarratio-fade` animations;
  - every `--abscissa-*` custom property, now `--enarratio-*`;
  - the `abscissa:select` and `abscissa:brush` events, now `enarratio:select`
    and `enarratio:brush`.
    No exported function or type changed its name.
- The repository is `DrDustinEdwards/enarratio` and the gallery is at
  `https://enarratio.dustinedwards.info`; the old gallery address redirects to
  the new one with a 301. The code of conduct's contact is
  `enarratio@dustinedwards.info`.

## [0.1.0-alpha.7] - 2026-09-29

### Changed

- Renamed from Abscissa to Enarratio. The npm package is now `enarratio`;
  `abscissa` is unpublished. Enarratio is the Roman
  grammarian's reading aloud and explanation of a text, which is what the
  toolkit does for a figure: it renders it on the server and explains it to
  people, screen readers and AI agents. This release is the alpha.6 code under
  the new package name, published first to reserve it; the names inside the
  code (the `data-abscissa-*` attributes, CSS classes and custom properties)
  and the rest of the repository are renamed in the next release.

## [0.1.0-alpha.6] - 2026-09-28

Fixes for the findings of two independent AI reviews of pull request #1
(Fable 5.1: A1 to A17; Claude Opus 5.5: F1 to F23). Each fix has a
regression test named for its finding; design record 0009 explains the
decisions. F21, A17 and F23 (JOSS history and the paper) are deferred.

### Added

- `barChart` `directLabels`: series names inside the stacked segments they
  fit in (A1).
- `EnhancedChart.options`: the options a chart was enhanced with (F18).
- `alt` on `progressRing` and `uptimeStrip`, as on every chart and on
  `sparkline`; `label` becomes optional when `alt` is given (F18).
- A range can be picked by clicking the plot twice, without dragging (A4).
- Invisible 24 CSS pixel pointer targets around small marks (A5).
- `checkTheme` measures the contrast of labels printed on every series and
  ramp color (`label-contrast`) (F8).
- The gallery: an http-to-https redirect in its own Worker,
  `Strict-Transport-Security`, `Permissions-Policy`, and a split `style-src`
  (A14, F16). Hosted at https://abscissa.dustinedwards.info, with a
  Content-Security-Policy, a 404 page, `npm run deploy:gallery`, and a
  workflow that deploys on pushes to `main`. Its policy allows Cloudflare Web
  Analytics, which the zone injects.
- CI runs the unit tests on Node.js 20, 22 and 24 (A16).

### Changed

- The default theme's series palette: series 1 to 6 now differ by at least 10
  CIEDE2000 units under every simulated color vision, in light and dark (A1).
- Mark keys are JSON arrays (`["2022","Talks"]`) and are opaque (A9, F14).
- Marks carry `data-abscissa-col` and `data-abscissa-row`, and keyboard order
  follows them rather than SVG geometry (F9).
- Labels on marks use black or white when neither the scheme's text nor its
  background color reaches 4.5:1 (F8).
- The focus ring is two rings, background inside focus color, drawn around the
  focused mark (F7).
- Escape hides the tooltip as well as clearing; the tooltip stays while the
  pointer is over it (F6).
- `update()` parses its markup inertly and keeps only what Abscissa emits (F11).
- Calling `enhance()` again with different options re-applies them (F18).
- Axis groups are `aria-hidden` (A12).
- Wide charts keep at least 30rem and scroll sideways on narrow screens, inside
  a new `div.abscissa-frame` around the SVG (A13).
- Count axes end at their last whole-number tick (A2).
- Local-midnight Dates are read as calendar dates (A3); sub-daily time series
  work and their labels include the UTC time (F3); years print without a
  thousands separator (F4).
- A progress ring past its total prints its real percentage and says so (A7).
- A number and its text (2022 and "2022") are one category (A8).
- Gallery pages link their stylesheet and script as files; the scheme button
  starts in the state shown (F17).

### Fixed

- Clicking a mark on a line, area or scatter chart with a real pointer did
  nothing (F1).
- A log-axis line chart silently dropped values of zero or less; it now throws
  (F2).
- Area chart gaps were drawn and described as zero (F5).
- A label containing the warning glyph made a chart throw (F13).
- Theme names, fonts and scheme selectors could break out of the stylesheet
  (F10, A10).
- `update()` could run script from the markup it was given (F11).
- Protocol-relative `//host` links were accepted by `href` (A11).
- Empty bar data, all-empty series, non-positive sizes, prototype-named uptime
  statuses and dilution factors too fine for an axis are now errors; very long
  sparklines no longer overflow the stack (A7, F15).
- The render tests' timeout suits a cold start (A15); visual tests are skipped,
  not failed, on platforms with no stored images (F20).

### Deprecated

- Nothing was renamed: `label` keeps its meaning on the primitives (what is
  measured), and `alt` is added as the text alternative everywhere (F18).

### Documentation

- The API reference covers `xType: "time"` for epoch milliseconds, heatmap
  filtering by row, the single-series names used by `colors`, key opacity,
  the `update()` markup contract, and pointer behavior (A16, F18, F11).
- The README's five-minute page sets `color-scheme`, explains loading the
  enhancement layer without a bundler, and marks Deno and Bun as untested
  (F19, A16).
- The AI usage record and the paper's disclosure give the true order of
  events and the exact models (F22).

## [0.1.0-alpha.5] - 2026-09-28

From the interactive CV's integration of alpha.4.

### Fixed

- A filter on the series field (from `setFilter` or a legend entry) on a
  `filterBy: "x"` chart dimmed every bar. It now emphasizes that series and
  presses its legend entry.
- `update()` dropped keyboard focus, so Escape then did nothing. It now keeps
  the tab stop and focus on the mark with the same key, or the first mark of
  the same category, or the nearest one.

## [0.1.0-alpha.4] - 2026-09-28

From the first customer's integration (the interactive CV).

### Added

- `barChart` `filterBy: "x"` filters by a bar's category (its year) instead of
  its series.
- `barChart` `href` makes each bar a link when scripts are off; enhanced, it
  filters instead and keeps the link in `data-abscissa-href`.
- `barChart` `maxXTicks` thins category labels for small drawings.
- `EnhancedChart.setFilter()` shows a filter the page chose.

### Changed

- `update()` and `clear()` no longer fire `abscissa:select` or
  `abscissa:brush`: calls the page makes are not echoed back to it. Escape,
  pressed by a reader, still fires them.

## [0.1.0-alpha.3] - 2026-09-28

The first complete version, for review.

### Added

- Charts: `lineChart` (time or numeric x, gaps, reference lines, event
  markers, direct labels, log y), `areaChart` (stacked), `scatterPlot` (log
  axes, symbols per series, regression with 95% band), `heatmap` (sequential
  ramp, labelled bins, printed values, outlined empty cells) and
  `networkChart` (deterministic force layout with d3-force).
- Scientific charts: `titerPlot` (dilution axis, GMT with 95% CI, limit of
  detection) and `genomeTrack` (strand arrows, tracks, lane packing), with
  `geometricSummary` exported.
- Primitives: `progressRing` and `uptimeStrip`.
- Themes: a sequential ramp and status colors in every scheme, and readable
  text colors for labels printed on marks.
- Tests: stored server output of every example, axe-core audits of the
  gallery with and without scripts, visual comparison, brush and update tests,
  a documentation completeness test, and CIEDE2000 against published pairs.
- Documentation: the API reference, design records, AI usage record,
  contributing guide, code of conduct, security policy, citation metadata and
  a draft JOSS paper.

## [0.1.0-alpha.2] - 2026-09-28

### Fixed

- The package builds itself when installed from git (`prepare` replaces
  `prepack`, and still runs before `npm pack` and `npm publish`).

## [0.1.0-alpha.1] - 2026-09-28

### Added

- `abscissa/enhance`: the enhancement layer. `enhance()` adds hover and focus
  details, keyboard navigation (arrow keys by column and through a stack,
  Home, End, Enter, Space, Escape), click-to-filter from marks and legend
  entries (`abscissa:select` events), a range brush on continuous axes
  (`abscissa:brush`), animated `update()`, an entrance animation and a live
  region for screen readers. Motion is off under `prefers-reduced-motion`.
- The gallery (`npm run gallery`) and browser tests of the enhancement layer.

### Changed

- Bar chart value axes are labelled along the axis; count axes use whole
  numbers.

## [0.1.0-alpha.0] - 2026-09-28

First release, published to reserve the package name while the first version
is built. In active development: the API will change.

### Added

- `barChart`: server-rendered bar chart, single series or stacked or grouped
  series, vertical or horizontal, counting rows when no value field is given.
- `sparkline`: word-sized line chart with a generated text alternative.
- Themes: the `Theme` type, `defineTheme`, `stylesheet`, `defaultTheme` and
  `dustinedwardsTheme`.
- `checkTheme`: WCAG contrast and color-vision-deficiency checks for a theme.

[Unreleased]: https://github.com/DrDustinEdwards/abscissa/compare/v0.1.0-alpha.6...HEAD
[0.1.0-alpha.6]: https://github.com/DrDustinEdwards/abscissa/compare/v0.1.0-alpha.5...v0.1.0-alpha.6
[0.1.0-alpha.5]: https://github.com/DrDustinEdwards/abscissa/compare/v0.1.0-alpha.4...v0.1.0-alpha.5
[0.1.0-alpha.4]: https://github.com/DrDustinEdwards/abscissa/compare/v0.1.0-alpha.3...v0.1.0-alpha.4
[0.1.0-alpha.3]: https://github.com/DrDustinEdwards/abscissa/compare/v0.1.0-alpha.2...v0.1.0-alpha.3
[0.1.0-alpha.2]: https://github.com/DrDustinEdwards/abscissa/compare/v0.1.0-alpha.1...v0.1.0-alpha.2
[0.1.0-alpha.1]: https://github.com/DrDustinEdwards/abscissa/compare/v0.1.0-alpha.0...v0.1.0-alpha.1
[0.1.0-alpha.0]: https://github.com/DrDustinEdwards/abscissa/releases/tag/v0.1.0-alpha.0
