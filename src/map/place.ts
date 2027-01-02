import { el, num, svgRoot, text } from "../lite/svg.js";
import { markKey } from "../render/data.js";
import { datumAttributes } from "../render/datum.js";
import { type FigureOptions, figure, validateFigure } from "../render/figure.js";
import { charWidth, DEFAULT_WIDTH, textGrowth } from "../render/size.js";
import { numberFormat, stringsFor } from "../render/text.js";
import { type BasemapLayer, clipped, drawBasemap } from "./draw.js";
import {
  extentOf,
  fitMap,
  type GeoExtent,
  type Projection,
  positionsOf,
  readGeoJson,
} from "./geo.js";

/** A named place on a place map: a house, a bridge, a square. Places are numbered in the order given. */
export interface MapPlace {
  readonly name: string;
  readonly longitude: number;
  readonly latitude: number;
  /** A few words about the place, for the table and hover details. */
  readonly note?: string;
}

/** A straight line between two places, measured: "as the crow flies". */
export interface MapRoute {
  /** The names of the two places it joins. */
  readonly from: string;
  readonly to: string;
  /** What to print beside the line; by default the distance between the places. */
  readonly label?: string;
}

/** Options for {@link placeMap}. */
export interface PlaceMapOptions extends FigureOptions {
  /** The places, in the order they are numbered. */
  readonly data: readonly MapPlace[];
  /** Lines between places, each printed with its distance. */
  readonly routes?: readonly MapRoute[];
  /** Context drawn quietly under the places: streets, and water with `tone: "water"`. */
  readonly basemap?: readonly BasemapLayer[];
  /** The table's header for the names (default "Place"). */
  readonly placeHeader?: string;
  /** The units of the scale bar and of measured routes (default `"metric"`). */
  readonly units?: "metric" | "imperial";
  /** The box to show, `[[west, south], [east, north]]`; by default the places, with room round them. */
  readonly extent?: GeoExtent;
  /** How longitude and latitude are drawn (default `"equirectangular"`, for small areas). */
  readonly projection?: Projection;
}

interface Box {
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
}

const KIND = "placeMap";
const EARTH_RADIUS = 6_371_008.8;
const METERS_PER_FOOT = 0.3048;
const METERS_PER_MILE = 1609.344;

const overlaps = (a: Box, b: Box): boolean =>
  a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

/** The distance between two positions over the earth's surface, in meters (haversine). */
function metersBetween(a: readonly [number, number], b: readonly [number, number]): number {
  const rad = (degrees: number): number => (degrees * Math.PI) / 180;
  const dLat = rad(b[1] - a[1]);
  const dLon = rad(b[0] - a[0]);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS * Math.asin(Math.sqrt(h));
}

/** The longest round length that fits the room: 1, 2 or 5 times a power of ten. */
function roundLength(room: number): number {
  const power = 10 ** Math.floor(Math.log10(room));
  return ([5, 2, 1].find((step) => step * power <= room) as number) * power;
}

/**
 * A map of named places, numbered in the order given, over the caller's own streets and water.
 * Every place prints its name beside its number, or, where the names would cover one another (on a
 * phone, say), in a key under the map. A route between two places prints its distance, and a scale
 * bar gives the map's size. The table lists each place with its position. With
 * `enarratio/enhance` the places are walked by keyboard in their numbered order.
 *
 * Enarratio ships no streets: pass GeoJSON in longitude and latitude.
 *
 * @example
 * placeMap({ data: [{ name: "The garret", longitude: 30.311, latitude: 59.9278 },
 *   { name: "The pawnbroker's flat", longitude: 30.3031, latitude: 59.9248 }],
 *   routes: [{ from: "The garret", to: "The pawnbroker's flat" }],
 *   basemap: [{ geometry: streets }, { geometry: canals, tone: "water" }], alt: "..." });
 */
export function placeMap(options: PlaceMapOptions): string {
  return drawPlaces(options, false) ?? (drawPlaces(options, true) as string);
}

/** The map with its names beside their numbers, or in a key under it; undefined when a name has no clear side. */
function drawPlaces(options: PlaceMapOptions, keyed: boolean): string | undefined {
  const places = options.data;
  validateFigure(KIND, options, places);
  const strings = stringsFor(options.strings);
  const { terms } = strings;
  const locale = options.locale ? { locale: options.locale } : {};
  const coordinate = numberFormat({ ...locale, maximumFractionDigits: 6 });
  const whole = numberFormat({ ...locale, maximumFractionDigits: 0 });
  const tenth = numberFormat({ ...locale, maximumFractionDigits: 1 });
  const imperial = options.units === "imperial";

  const names = new Set<string>();
  places.forEach((p, i) => {
    if (
      !Number.isFinite(p.longitude) ||
      !Number.isFinite(p.latitude) ||
      Math.abs(p.longitude) > 180 ||
      Math.abs(p.latitude) > 90
    ) {
      throw new Error(`${KIND}: place ${i + 1} (${p.name}) is not at a longitude and latitude`);
    }
    if (!p.name.trim()) throw new Error(`${KIND}: place ${i + 1} has no name`);
    if (names.has(p.name)) throw new Error(`${KIND}: two places are named "${p.name}"`);
    names.add(p.name);
  });
  const placeNamed = (name: string, n: number): MapPlace => {
    const found = places.find((p) => p.name === name);
    if (!found) throw new Error(`${KIND}: route ${n + 1} names "${name}", which is not a place`);
    return found;
  };
  /** A length as a reader says it: meters then kilometers, or feet then miles. */
  const distance = (meters: number): string => {
    if (imperial) {
      const miles = meters / METERS_PER_MILE;
      return miles < 0.2
        ? `${whole(Math.round(meters / METERS_PER_FOOT / 50) * 50)} ft`
        : `${tenth(miles)} mi`;
    }
    return meters < 1000
      ? `${whole(Math.round(meters / 10) * 10)} m`
      : `${tenth(meters / 1000)} km`;
  };
  const routes = (options.routes ?? []).map((r, n) => {
    const from = placeNamed(r.from, n);
    const to = placeNamed(r.to, n);
    const measured = distance(
      metersBetween([from.longitude, from.latitude], [to.longitude, to.latitude]),
    );
    return { from, to, measured, label: r.label?.trim() || measured };
  });

  const width = options.width ?? DEFAULT_WIDTH;
  const grow = textGrowth(width);
  const ch = charWidth(width) * 1.08;
  const line = 12 * grow;
  const radius = 9 * grow;
  const gap = 4 * grow;

  const extent =
    options.extent ??
    extentOf(
      places.map((p) => [p.longitude, p.latitude] as [number, number]),
      0.2,
    );
  const pad = radius + 2;
  // The key under the map: a numbered circle and a name to a row, in as many columns as fit.
  const row = 2 * radius + gap;
  const nameAt = 2 * radius + gap;
  const keyWidth = nameAt + Math.max(...places.map((p) => p.name.length)) * ch + 2 * gap;
  const columns = Math.max(1, Math.min(places.length, Math.floor(width / keyWidth)));
  const perColumn = Math.ceil(places.length / columns);
  const { project, frame, height } = fitMap(options.projection, extent, {
    width,
    height: options.height,
    pad,
    below: keyed ? 2 * gap + perColumn * row : 0,
  });
  const fits = (b: Box): boolean =>
    b.x0 >= frame.left &&
    b.y0 >= frame.top &&
    b.x1 <= frame.left + frame.width &&
    b.y1 <= frame.top + frame.height;

  const at = places.map((p) => project(p.longitude, p.latitude));
  const taken: Box[] = at.map(([x, y]) => ({
    x0: x - radius,
    y0: y - radius,
    x1: x + radius,
    y1: y + radius,
  }));
  const halo = {
    stroke: "var(--enarratio-background)",
    "stroke-width": num(4 * grow),
    "stroke-linejoin": "round",
    "paint-order": "stroke",
  };

  // The scale bar, bottom left: a round length no longer than a quarter of the map.
  const [west, south] = extent[0];
  const [east] = extent[1];
  const acrossMeters = metersBetween([west, south], [east, south]);
  const acrossUnits = Math.abs(project(east, south)[0] - project(west, south)[0]);
  let scale = "";
  if (acrossMeters > 0 && acrossUnits > 0) {
    const unit = imperial
      ? acrossMeters / 4 >= METERS_PER_MILE / 2
        ? METERS_PER_MILE
        : METERS_PER_FOOT
      : 1;
    const length = roundLength(acrossMeters / 4 / unit);
    const barMeters = length * unit;
    const bar = (barMeters / acrossMeters) * acrossUnits;
    const label = imperial
      ? `${whole(length)} ${unit === METERS_PER_MILE ? "mi" : "ft"}`
      : barMeters >= 1000
        ? `${whole(barMeters / 1000)} km`
        : `${whole(barMeters)} m`;
    const x = 2 * gap;
    const y = frame.height - 2 * gap;
    taken.push({
      x0: x - gap,
      y0: y - line - 2 * gap,
      x1: x + Math.max(bar, label.length * ch) + gap,
      y1: y + gap,
    });
    scale = el(
      "g",
      { "data-enarratio-mark": "map scale", "aria-hidden": "true" },
      el("path", {
        d: `M${num(x)},${num(y)}H${num(x + bar)}`,
        stroke: "var(--enarratio-text)",
        "stroke-width": num(2 * grow),
      }) +
        el(
          "text",
          { x: num(x), y: num(y - gap - line / 2), dy: "0.32em", "text-anchor": "start", ...halo },
          text(label),
        ),
    );
  }

  // Each route's words sit at its middle, beside the line.
  const routeMarks = routes
    .map((r) => {
      const [x0, y0] = project(r.from.longitude, r.from.latitude);
      const [x1, y1] = project(r.to.longitude, r.to.latitude);
      const w = r.label.length * ch;
      const mx = (x0 + x1) / 2;
      const my = (y0 + y1) / 2;
      // Left of a line that climbs to the right, right of one that falls, so the words clear it.
      const left = (y1 - y0) * (x1 - x0) < 0;
      const tx = left ? mx - gap - line / 2 : mx + gap + line / 2;
      const box = { x0: left ? tx - w : tx, y0: my - line, x1: left ? tx : tx + w, y1: my };
      const words = fits(box) && !taken.some((t) => overlaps(t, box));
      if (words) taken.push(box);
      return (
        el("path", {
          d: `M${num(x0)},${num(y0)}L${num(x1)},${num(y1)}`,
          fill: "none",
          stroke: "var(--enarratio-series-1)",
          "stroke-width": num(2 * grow),
          "stroke-dasharray": `${num(6 * grow)} ${num(5 * grow)}`,
        }) +
        (words
          ? el(
              "text",
              {
                x: num(tx),
                y: num(my - line / 2),
                dy: "0.32em",
                "text-anchor": left ? "end" : "start",
                ...halo,
              },
              text(r.label),
            )
          : "")
      );
    })
    .join("");

  const number = (i: number, x: number, y: number): string =>
    el("circle", {
      cx: num(x),
      cy: num(y),
      r: num(radius),
      fill: "var(--enarratio-series-1)",
      stroke: "var(--enarratio-background)",
      "stroke-width": num(1.5 * grow),
    }) +
    el(
      "text",
      {
        x: num(x),
        y: num(y),
        dy: "0.32em",
        "font-weight": "700",
        fill: "var(--enarratio-series-text-1)",
      },
      String(i + 1),
    );

  // A place's name goes right of its number, else left, above or below: the first that is clear.
  let nameMarks = "";
  for (const [i, p] of places.entries()) {
    const words = { dy: "0.32em", "font-weight": "600" };
    if (keyed) {
      const x = Math.floor(i / perColumn) * (width / columns);
      const y = frame.height + 2 * gap + ((i % perColumn) + 0.5) * row;
      nameMarks +=
        number(i, x + radius + gap / 4, y) +
        el(
          "text",
          { x: num(x + nameAt), y: num(y), "text-anchor": "start", ...words },
          text(p.name),
        );
      continue;
    }
    const [x, y] = at[i] as [number, number];
    const w = p.name.length * ch;
    const reach = radius + gap;
    const side = [
      { anchor: "start", tx: x + reach, ty: y, x0: x + reach, y0: y - line / 2 },
      { anchor: "end", tx: x - reach, ty: y, x0: x - reach - w, y0: y - line / 2 },
      { anchor: "middle", tx: x, ty: y - reach - line / 2, x0: x - w / 2, y0: y - reach - line },
      { anchor: "middle", tx: x, ty: y + reach + line / 2, x0: x - w / 2, y0: y + reach },
    ]
      .map((s) => ({ ...s, box: { x0: s.x0, y0: s.y0, x1: s.x0 + w, y1: s.y0 + line } }))
      .find((s) => fits(s.box) && !taken.some((t) => overlaps(t, s.box)));
    if (!side) return undefined;
    taken.push(side.box);
    nameMarks += el(
      "text",
      { x: num(side.tx), y: num(side.ty), "text-anchor": side.anchor, ...words, ...halo },
      text(p.name),
    );
  }

  const basemap = drawBasemap(KIND, options.basemap ?? [], project, width, taken);
  for (const layer of options.basemap ?? [])
    positionsOf(readGeoJson(KIND, "basemap", layer.geometry));

  const describe = (p: MapPlace, i: number): string =>
    `${i + 1}. ${p.name}${p.note ? `: ${p.note}` : ""}`;
  const markers = places
    .map((p, i) => {
      const [x, y] = at[i] as [number, number];
      return el(
        "g",
        Object.fromEntries(
          datumAttributes({ key: markKey(p.name, p.longitude, p.latitude), column: i, row: 0 }),
        ),
        el("title", {}, text(describe(p, i))) + number(i, x, y),
      );
    })
    .join("");

  const svg = svgRoot(
    width,
    height,
    options.alt,
    "img",
    [
      clipped(frame, `${basemap.svg}${basemap.labels}`),
      routeMarks ? el("g", { "data-enarratio-mark": "route" }, routeMarks) : "",
      el("g", { "data-enarratio-mark": "place" }, markers),
      el("g", { "data-enarratio-mark": "place label", "aria-hidden": "true" }, nameMarks),
      scale,
    ].join(""),
  );

  const noted = places.some((p) => p.note);
  return figure(options, {
    kind: "place-map",
    svg,
    description: {
      sentence: strings.places(
        places.map((p) => p.name),
        routes.map((r) => ({ from: r.from.name, to: r.to.name, distance: r.measured })),
      ),
    },
    table: {
      columns: [
        terms.number,
        options.placeHeader ?? terms.place,
        ...(noted ? [terms.note] : []),
        terms.longitude,
        terms.latitude,
      ],
      rows: places.map((p, i) => [
        String(i + 1),
        p.name,
        ...(noted ? [p.note ?? ""] : []),
        coordinate(p.longitude),
        coordinate(p.latitude),
      ]),
    },
  });
}
