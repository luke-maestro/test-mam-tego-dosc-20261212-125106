import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const ENV = { OBEJSCIE: "sekret-testowy" };

async function pobierz(zapytanie) {
  const url = new URL("https://przyklad.invalid/");
  if (zapytanie !== undefined) url.searchParams.set("rodzaj", zapytanie);
  const odpowiedz = await worker.fetch(new Request(url, { headers: { "x-obejscie": ENV.OBEJSCIE } }), ENV);
  assert.equal(odpowiedz.status, 200);
  return odpowiedz.text();
}

test("szukanie: rodzaj bieg pokazuje bieg i nie pokazuje roweru", async () => {
  const strona = await pobierz("bieg");
  assert.match(strona, /· bieg ·/);
  assert.doesNotMatch(strona, /· rower ·/);
  assert.match(strona, /name="rodzaj" value="bieg"/);
});

test("szukanie: bez rodzaju i z pustym rodzajem lista jest pełna", async () => {
  for (const strona of [await pobierz(undefined), await pobierz("")]) {
    assert.match(strona, /· bieg ·/);
    assert.match(strona, /· rower ·/);
  }
});

test("szukanie: nieznany rodzaj daje stronę bez treningów", async () => {
  const strona = await pobierz("plywanie");
  assert.doesNotMatch(strona, /<li>/);
});

test("szukanie: wpisane słowo wraca jako tekst, nie jako HTML", async () => {
  const strona = await pobierz('"><script>x</script>');
  assert.ok(strona.includes("&quot;&gt;&lt;script&gt;x&lt;/script&gt;"));
  assert.doesNotMatch(strona, /<script>/);
});
