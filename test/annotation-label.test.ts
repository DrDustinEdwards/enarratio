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
