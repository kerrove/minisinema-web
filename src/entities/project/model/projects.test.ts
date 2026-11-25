import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { projects } from "./projects";

describe("projects content contract", () => {
  test("exposes five films and three short-form projects", () => {
    assert.equal(projects.length, 8);
    assert.equal(projects.filter((project) => project.kind === "film").length, 5);
    assert.equal(projects.filter((project) => project.kind === "short-form").length, 3);
  });

  test("keeps stable unique anchors for navigation", () => {
    const ids = projects.map((project) => project.id);

    assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual(ids, [
      "mayak-marusi",
      "quest-fatherhood",
      "glass-miracle",
      "neduri",
      "ocean-without-borders",
      "who-am-i",
      "who-am-i-verbatim",
      "first-about-first",
    ]);
  });

  test("preserves source credits and factual format details", () => {
    const lighthouse = projects.find((project) => project.id === "mayak-marusi");
    const quest = projects.find((project) => project.id === "quest-fatherhood");
    const neduri = projects.find((project) => project.id === "neduri");
    const microdrama = projects.find((project) => project.id === "who-am-i");
    const educational = projects.find((project) => project.id === "first-about-first");

    assert.ok(lighthouse?.credits.some((credit) => credit.includes("Фёдор Добронравов")));
    assert.match(quest?.logline ?? "", /мулате/);
    assert.ok(neduri?.credits.some((credit) => credit.includes("Эмилия Сибилева")));
    assert.match(microdrama?.note ?? "", /2026/);
    assert.match(educational?.note ?? "", /20 выпусков · 1–2 минуты · 14\+/);
  });

  test("provides meaningful Russian copy for every project", () => {
    for (const project of projects) {
      assert.ok(project.title.length > 3);
      assert.ok(project.logline.length > 40);
      assert.ok(project.status.length > 3);
    }
  });
});
