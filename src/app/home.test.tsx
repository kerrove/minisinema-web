import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import Home from "./page";

test("the hero renders a decorative edge line and readable copy before hydration", () => {
  const html = renderToStaticMarkup(<Home />);

  assert.match(html, /<span[^>]*class="hero__edge"[^>]*aria-hidden="true"/);
  assert.match(html, /<h1[^>]*>.*Большие истории/);
  assert.doesNotMatch(html, /style="[^"]*opacity:0(?:;|")/);
});

test("the homepage follows the customer deck's order", () => {
  const html = renderToStaticMarkup(<Home />);
  const anchors = [
    "top",
    "about",
    "who-am-i",
    "neduri",
    "quest-fatherhood",
    "ocean-without-borders",
    "mayak-marusi",
    "contact",
  ];
  const positions = anchors.map((id) => html.indexOf(`id="${id}"`));

  assert(positions.every((position) => position >= 0), "All eight frames have anchors");
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  assert.equal((html.match(/<img[^>]+src="\/images\/portfolio\//g) ?? []).length, 5);
  assert.match(html, /23 эпизода/);
});

test("primary navigation resolves to sections and the contact is actionable", () => {
  const html = renderToStaticMarkup(<Home />);

  for (const id of ["about", "projects", "contact"]) {
    assert(html.includes(`href="#${id}"`), `Missing link to ${id}`);
    assert(html.includes(`id="${id}"`), `Missing target ${id}`);
  }
  assert.match(html, /href="tel:\+79059671110"/);
  assert.match(html, /href="\/snimi-cinema-presentation\.pdf"/);
});
