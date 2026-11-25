import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { CredibilitySection } from "../../credibility";
import { FormatsSection } from "../../formats";
import { ProjectsSection } from "../index";

describe("portfolio sections", () => {
  test("renders every main film with navigable project anchors", () => {
    const html = renderToStaticMarkup(<ProjectsSection />);

    assert.match(html, /id="projects"/);
    assert.match(html, /id="mayak-marusi"/);
    assert.match(html, /Океан без границ/);
    assert.equal((html.match(/data-project-kind="film"/g) ?? []).length, 5);
    assert.equal((html.match(/src="\/images\/projects\/[^"]+\.webp"/g) ?? []).length, 5);
  });

  test("renders every short-form concept", () => {
    const html = renderToStaticMarkup(<FormatsSection />);

    assert.match(html, /id="formats"/);
    assert.match(html, /Кто я\?/);
    assert.match(html, /Кто я\?\.\. Дословно/);
    assert.match(html, /Первые о самых первых/);
  });

  test("links the evidence section to the downloadable presentation", () => {
    const html = renderToStaticMarkup(<CredibilitySection />);

    assert.match(html, /id="support"/);
    assert.match(html, /href="\/snimi-cinema-presentation\.pdf"/);
    assert.match(html, /download=""/);
    assert.equal((html.match(/\/images\/support\/support-[1-3]\.webp/g) ?? []).length, 3);
    assert.match(html, /рассмотреть информационную поддержку/);
  });
});
