import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const pdf = (l) => `public/cv/CV_Bastien_Conrad_${l}.pdf`;
const text = (l) => execFileSync("pdftotext", ["-enc", "UTF-8", pdf(l), "-"], { encoding: "utf8" });

const pages = (l) => {
  try {
    return Number(execFileSync("pdfinfo", [pdf(l)], { encoding: "utf8" }).match(/^Pages:\s+(\d+)/m)[1]);
  } catch {
    // pdftotext ends each page with a form feed
    return text(l).split("\f").length - 1;
  }
};

test("une page", () => {
  for (const l of ["fr", "en"]) assert.equal(pages(l), 1, l);
});

test("coordonnées sans téléphone", () => {
  for (const l of ["fr", "en"]) {
    const t = text(l);
    assert.ok(t.includes("bastien.conrad@epfedu.fr"), l);
    for (const s of ["LinkedIn", "GitHub", "Portfolio"]) assert.ok(t.includes(s), `${l}: ${s}`);
    assert.doesNotMatch(t, /0[67]( ?\d{2}){4}/, l);
  }
});

test("ordre de lecture", () => {
  for (const [l, veille] of [["fr", "Outil de veille"], ["en", "Job-search"]]) {
    const t = text(l);
    const idx = ["Tower defense", "SkinomiX AI", "EPF Core", veille].map((s) => t.indexOf(s));
    assert.ok(idx.every((i) => i >= 0), `${l}: ${idx}`);
    for (let i = 1; i < idx.length; i++) assert.ok(idx[i] > idx[i - 1], `${l}: ${idx}`);
    assert.ok(!t.slice(idx[0], idx[3]).includes("TOEIC"), l);
  }
});

test("EN en anglais", () => {
  const t = text("en");
  assert.ok(t.includes("Project manager"));
  assert.ok(!t.includes("Chef de projet"));
});

test("CV présents dans dist", () => {
  for (const l of ["fr", "en"]) assert.ok(existsSync(`dist/cv/CV_Bastien_Conrad_${l}.pdf`), l);
});
