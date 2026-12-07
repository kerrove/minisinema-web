import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import Home from "./page";

test("the hero keeps its edge line and heading in the same constrained block", () => {
  const html = renderToStaticMarkup(<Home />);
  const hero = html.match(/<section[^>]*id="top"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";

  assert.match(hero, /^<section[^>]*class="[^"]*\bsite-width\b/);
  assert.match(hero, /<span[^>]*class="hero__edge"[^>]*aria-hidden="true"/);
  assert.match(hero, /<h1[^>]*>.*Большие истории/);
  assert.match(hero, /Фильмы .*Сериалы .*Микродрамы/);
  assert.doesNotMatch(html, /style="[^"]*opacity:0(?:;|")/);
});

test("the homepage follows the customer deck's order", () => {
  const html = renderToStaticMarkup(<Home />);
  const anchors = [
    "top",
    "who-am-i",
    "neduri",
    "quest-fatherhood",
    "ocean-without-borders",
    "mayak-marusi",
    "contact",
  ];
  const positions = anchors.map((id) => html.indexOf(`id="${id}"`));

  assert(positions.every((position) => position >= 0), "All seven frames have anchors");
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  assert.equal((html.match(/<img[^>]+src="\/images\/portfolio\//g) ?? []).length, 5);
  assert.match(html, /23 эпизода/);
});

test("primary navigation resolves to sections and the contact is actionable", () => {
  const html = renderToStaticMarkup(<Home />);

  for (const id of ["projects", "contact"]) {
    assert(html.includes(`href="#${id}"`), `Missing link to ${id}`);
    assert(html.includes(`id="${id}"`), `Missing target ${id}`);
  }
  assert.doesNotMatch(html, /(?:id="about"|href="#about"|href="tel:")/);
  assert.doesNotMatch(html, /Именно такое кино мы хотим создавать/);
  assert.match(html, /href="\/snimi-cinema-presentation\.pdf"/);
});

test("the revised synopses and viewing links appear on their project frames", () => {
  const html = renderToStaticMarkup(<Home />);
  const frames = new Map(
    Array.from(html.matchAll(/<article[^>]*id="([^"]+)"[^>]*>[\s\S]*?<\/article>/g),
      ([frame, id]) => [id, frame] as const),
  );
  const whoAmI = frames.get("who-am-i") ?? "";

  assert.match(whoAmI, /Очнувшись после болезни, Анна/);
  assert.match(whoAmI, /href="https:\/\/vkvideo\.ru\/playlist\/-237875568_3"/);
  assert.match(whoAmI, /href="https:\/\/rutube\.ru\/plst\/1818203\/"/);
  assert.match(frames.get("quest-fatherhood") ?? "", /23-летний Гоша Кабила/);
  assert.match(frames.get("ocean-without-borders") ?? "", /Юный Ван Син/);
  assert.match(frames.get("mayak-marusi") ?? "", /Большая история маленького человека/);
});
