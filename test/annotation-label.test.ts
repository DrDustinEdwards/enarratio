import { describe, expect, it } from "vitest";
import { annotationShapes, type AnnotationScale } from "../src/render/annotation.js";

// A y range from 500 to 710 on a 220-high drawing, as the writing-progress chart draws its target.
const band: AnnotationScale = {
  type: "band",
  range: [0, 300],
  bandwidth: 40,
  apply: () => 0,
};
const linear: AnnotationScale = {
  type: "linear",
  range: [200, 20],
  apply: (v) => 200 - (Number(v) / 800) * 180,
};
const scaleOf = (axis: "x" | "y") => (axis === "x" ? band : linear);
const range = [{ type: "range", axis: "y", from: 500, to: 710, label: "Target" }] as const;

const textOf = (avoid: readonly { x: number; y: number; width: number; height: number }[]) => {
  const { behind } = annotationShapes("barChart", range, scaleOf, false, 320, avoid);
  return behind.find((s) => s.tag === "text")?.attrs;
};

describe("a range's label", () => {
  it("sits at the range's top left with nothing in the way", () => {
    const t = textOf([]);
    expect(t?.["text-anchor"]).toBe("start");
    expect(Number(t?.["x"])).toBeLessThan(10);
  });

  it("moves to another corner rather than land on the chart's own text", () => {
    const first = textOf([]);
    const onIt = { x: Number(first?.["x"]), y: Number(first?.["y"]) - 7, width: 40, height: 14 };
    const moved = textOf([onIt]);
    expect(`${moved?.["x"]},${moved?.["y"]},${moved?.["text-anchor"]}`).not.toBe(
      `${first?.["x"]},${first?.["y"]},${first?.["text-anchor"]}`,
    );
  });
});

describe("a range's label with every corner taken", () => {
  it("finds a gap along the range", () => {
    // Text down the whole height of the range at both ends, with a gap between.
    const left = { x: 0, y: 0, width: 80, height: 220 };
    const right = { x: 200, y: 0, width: 120, height: 220 };
    const t = textOf([left, right]);
    expect(Number(t?.["x"])).toBeGreaterThanOrEqual(80);
  });
});

describe("the light bar chart", () => {
  it("passes its bars to the label, so a range's label does not sit on one", async () => {
    const { barChart } = await import("../src/lite/index.js");
    const { parse } = await import("./helpers.js");
    // Twelve tall bars: the first stands where the range's label would go.
    const data = Array.from({ length: 12 }, (_, i) => ({
      day: `D${i + 1}`,
      words: i < 2 ? 700 : 300,
    }));
    const options = {
      data,
      x: "day",
      y: "words",
      alt: "Words",
      annotations: [{ type: "range", axis: "y", from: 500, to: 690, label: "Target" }],
    } as const;
    const place = (markup: string) => {
      const fig = parse(markup);
      const label = [...fig.querySelectorAll('[data-enarratio-mark="range annotation"] text')].find(
        (t) => t.textContent === "Target",
      );
      const x = Number(label?.getAttribute("x"));
      const y = Number(label?.getAttribute("y"));
      const left = label?.getAttribute("text-anchor") === "end" ? x - 40 : x;
      const bars = [...fig.querySelectorAll('[data-enarratio-mark="bar"] path')].flatMap((p) => {
        const m = /^M([\d.]+),([\d.]+)V([\d.]+)A[^H]*H([\d.]+)/.exec(p.getAttribute("d") ?? "");
        return m
          ? [
              {
                left: Number(m[1]),
                top: Number(m[3]) - 4,
                base: Number(m[2]),
                right: Number(m[4]) + 4,
              },
            ]
          : [];
      });
      expect(bars.length).toBe(12);
      return bars.filter(
        (b) => left < b.right && left + 40 > b.left && y + 6 > b.top && y - 6 < b.base,
      );
    };
    // The label sits on a bar when nothing is passed, and clear of them all as the chart draws it.
    expect(place(barChart(options))).toEqual([]);
  });
});
