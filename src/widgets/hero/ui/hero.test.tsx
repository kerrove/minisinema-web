import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { Hero } from "../index";
import { PeopleSection } from "../../people";

describe("page framing", () => {
  test("hero explains the studio and exposes primary navigation", () => {
    const html = renderToStaticMarkup(<Hero />);

    assert.match(html, /<h1/);
    assert.match(html, /Продюсерский центр/);
    assert.match(html, /href="#projects"/);
    assert.match(html, /href="#contact"/);
    assert.match(html, /href="\/snimi-cinema-presentation\.pdf"/);
  });

  test("people section names the team and provides the collaboration phone", () => {
    const html = renderToStaticMarkup(<PeopleSection />);

    assert.match(html, /id="people"/);
    assert.match(html, /Татьяна Тренина/);
    assert.match(html, /Роман Вегеле/);
    assert.match(html, /href="tel:\+79059671110"/);
  });
});
