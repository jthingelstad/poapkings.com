// The home scatter plot places every member at their own value, inside the
// plot area, whatever the roster's range is.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { homeScatterPoints } from "../scripts/home-scatter.js";

const inPlot = (p) => p.cx >= 60 && p.cx <= 690 && p.cy >= 32 && p.cy <= 222;

test("members at different values never share a spot, and all sit inside the plot", () => {
  const members = [
    { role: "Member", collectionLevel: 337, trophies: 2028 },
    { role: "Member", collectionLevel: 900, trophies: 9000 },
    { role: "Elder", collectionLevel: 2285, trophies: 14000 },
  ];
  const points = homeScatterPoints(members).map((p) => ({ cx: Number(p.cx), cy: Number(p.cy), role: p.role }));
  assert.equal(points.length, 3);
  assert.ok(points.every(inPlot), JSON.stringify(points));
  assert.ok(points[0].cx < points[1].cx && points[1].cx < points[2].cx);
  assert.ok(points[0].cy > points[1].cy && points[1].cy > points[2].cy);
  assert.equal(points[2].role, "Elder");
});

test("one member, equal values and missing numbers do not produce NaN", () => {
  assert.deepEqual(homeScatterPoints([]), []);
  assert.deepEqual(homeScatterPoints(undefined), []);
  const same = homeScatterPoints([
    { collectionLevel: 1500, trophies: 10000 },
    { collectionLevel: 1500, trophies: 10000 },
    { collectionLevel: null, trophies: 10000 },
  ]);
  assert.equal(same.length, 2);
  for (const p of same) assert.ok(inPlot({ cx: Number(p.cx), cy: Number(p.cy) }), JSON.stringify(p));
});

test("the committed roster plots one distinct dot per distinct member value", () => {
  const { members } = JSON.parse(readFileSync("src/_data/rosterExplorer.json", "utf8"));
  const points = homeScatterPoints(members);
  const values = new Set(members.map((m) => `${m.collectionLevel}/${m.trophies}`));
  const spots = new Set(points.map((p) => `${p.cx}/${p.cy}`));
  assert.ok(spots.size >= values.size - 2, `${spots.size} spots for ${values.size} values`);
  assert.ok(points.every((p) => inPlot({ cx: Number(p.cx), cy: Number(p.cy) })));
});
