// Defects found in review, each locked in so a wrong value cannot come back.
import { describe, expect, it } from "vitest";
import { histogram } from "../src/plot/index.js";
import { sankeyLayout } from "../src/render/flow.js";
import { sparkline } from "../src/index.js";
import { genomeTrack, networkChart } from "../src/science/index.js";
import { kaplanMeier } from "../src/science/kaplan-meier.js";
import { parse } from "./helpers.js";

describe("genomeTrack", () => {
  const xs = (html: string): number[] =>
    [...html.matchAll(/<polygon points="([^"]+)"/g)].flatMap((m) =>
      (m[1] ?? "").split(" ").map((p) => Number(p.split(",")[0])),
    );
  it("draws a feature spanning the whole sequence inside the plot, and gives a length of 1 a width", () => {
    const all = xs(
      genomeTrack({
        length: 10,
        features: [{ name: "A", start: 1, end: 10, type: "Gene" }],
        alt: "a",
        title: "t",
      }),
    );
    expect(Math.min(...all)).toBeGreaterThanOrEqual(0);
    const one = xs(
      genomeTrack({
        length: 1,
        features: [{ name: "A", start: 1, end: 1, type: "Gene" }],
        alt: "a",
        title: "t",
      }),
    );
    expect(Math.max(...one)).toBeGreaterThan(Math.min(...one));
  });
});

describe("histogram density", () => {
  const data = [1, 2, 2, 3, 3, 3, 4, 8, 9].map((x) => ({ x }));
  it("refuses a density curve over bins of unequal width", () => {
    expect(() =>
      histogram({ data, x: "x", thresholds: [0, 2, 3, 10], density: true, alt: "a" }),
    ).toThrow(/equal width/);
    expect(() => histogram({ data, x: "x", thresholds: [0, 2, 3, 10], alt: "a" })).not.toThrow();
    expect(() =>
      histogram({ data, x: "x", thresholds: [0, 5, 10], density: true, alt: "a" }),
    ).not.toThrow();
  });
});

describe("sparkline", () => {
  it("counts the values present, not the gaps", () => {
    const label = parse(sparkline({ values: [1, null, 3], label: "n", inline: true })).getAttribute(
      "aria-label",
    );
    expect(label).toMatch(/2 values/);
  });
});

describe("kaplanMeier", () => {
  it("gives no interval where the log-log transform is undefined", () => {
    const km = kaplanMeier([1, 2, 3, 4], [true, true, true, true]);
    const last = km.steps[km.steps.length - 1];
    expect(last?.survival).toBe(0);
    expect(last).not.toHaveProperty("lower");
    expect(last).not.toHaveProperty("upper");
    expect(km.steps[0]?.lower).toBeGreaterThan(0);
  });
});

describe("sankey", () => {
  it("throws when a column's padding leaves no height", () => {
    const names = Array.from({ length: 22 }, (_, i) => `n${i}`);
    const flows = names
      .slice(1)
      .map((_, i) => ({ index: i, source: "n0", target: `n${i + 1}`, value: 1 }));
    expect(() => sankeyLayout("sankey", names, flows, 100, 10)).toThrow(/more height/);
  });
});

describe("networkChart", () => {
  it("counts a self-loop as one connection and lists the node once", () => {
    const html = networkChart({
      nodes: [{ id: "a" }, { id: "b" }],
      links: [{ source: "a", target: "a" }],
      alt: "a",
    });
    expect(html).toMatch(/a: 1 connection[^s]/);
  });
});
