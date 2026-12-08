import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

test("accueils FR et EN générés", () => {
  assert.ok(existsSync("dist/fr/index.html"));
  assert.ok(existsSync("dist/en/index.html"));
});

test("racine redirige vers /fr/", () => {
  const html = readFileSync("dist/index.html", "utf8");
  assert.match(html, /<meta[^>]*http-equiv="refresh"[^>]*\/fr\//i);
  assert.match(html, /<a[^>]*href="\/Portfolio_Bastien_Conrad\/fr\/"/i);
});

test("SkinomiX orthographié correctement", () => {
  const walk = (d) =>
    readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`],
    );
  for (const f of walk("dist").filter((f) => f.endsWith(".html"))) {
    assert.doesNotMatch(readFileSync(f, "utf8"), /skinomyx/i, f);
  }
});

const home = (l) => readFileSync(`dist/${l}/index.html`, "utf8");

test("accueil FR : message et rôles", () => {
  const h = home("fr");
  for (const s of ["Chef de projet, avec une vraie base technique", "Product owner", "du besoin au déploiement"])
    assert.ok(h.includes(s), s);
});

test("CV de la bonne langue", () => {
  for (const l of ["fr", "en"])
    assert.match(home(l), new RegExp(`<a[^>]*data-cv-primary[^>]*href="/Portfolio_Bastien_Conrad/cv/CV_Bastien_Conrad_${l}\.pdf"`));
});

test("contacts", () => {
  for (const l of ["fr", "en"]) {
    const h = home(l);
    assert.ok(h.includes("mailto:bastien.conrad@epfedu.fr"));
    assert.ok(h.includes("linkedin.com/in/bastien-conrad-b5a148318"));
    assert.ok(h.includes('href="https://github.com/Shinigamy12"'));
    assert.doesNotMatch(h, /0[67]( ?\d{2}){4}/);
  }
});

test("aperçus de lien accueil", () => {
  for (const l of ["fr", "en"]) {
    const h = home(l);
    assert.match(h, new RegExp(`property="og:url" content="https://shinigamy12.github.io/Portfolio_Bastien_Conrad/${l}/"`));
    assert.match(h, /property="og:image" content="https:\/\/shinigamy12\.github\.io\//);
  }
});

test("projets phares dans l'ordre", () => {
  const h = home("fr").slice(home("fr").indexOf('id="projets"'));
  const i = ["Tower defense", "SkinomiX", "EPF Core", "Outil de veille"].map((s) => h.indexOf(s));
  assert.ok(i[0] >= 0 && i[0] < i[1] && i[1] < i[2] && i[2] < i[3], i.join());
});

const SLUGS = ["tower-defense", "skinomix", "outil-veille", "epf-core", "ventilation", "devopsapp", "dailynews"];
const page = (l, s) => readFileSync(`dist/${l}/${l === "fr" ? "projets" : "projects"}/${s}/index.html`, "utf8");

test("7 pages projet par langue", () => {
  for (const s of SLUGS) {
    assert.ok(existsSync(`dist/fr/projets/${s}/index.html`), s);
    assert.ok(existsSync(`dist/en/projects/${s}/index.html`), s);
  }
});

test("sélecteur de langue sur page projet", () => {
  assert.ok(page("fr", "tower-defense").includes('href="/Portfolio_Bastien_Conrad/en/projects/tower-defense/"'));
  assert.ok(page("en", "tower-defense").includes('href="/Portfolio_Bastien_Conrad/fr/projets/tower-defense/"'));
});

test("GitHub seulement si présent", () => {
  assert.ok(page("fr", "tower-defense").includes("github.com/Shinigamy12/ProjectVideoGame_TowerDefense_EPF_2026-2027"));
  const s = page("fr", "skinomix");
  assert.ok(!s.includes("Voir le projet sur GitHub"));
  assert.ok(!s.includes('href=""'));
});

test("SkinomiX en cours", () => {
  const s = page("fr", "skinomix");
  assert.ok(s.includes(">Apports</h2>"));
  assert.ok(s.includes("En cours"));
});

test("aperçus de lien projet", () => {
  assert.match(page("fr", "tower-defense"), /property="og:url" content="https:\/\/shinigamy12\.github\.io\/Portfolio_Bastien_Conrad\/fr\/projets\/tower-defense\/"/);
});

test("colonne des projets, projet courant en surbrillance", () => {
  for (const [l, base] of [["fr", "/Portfolio_Bastien_Conrad/fr/projets/"], ["en", "/Portfolio_Bastien_Conrad/en/projects/"]]) {
    const p = page(l, "epf-core");
    const nav = p.slice(p.indexOf('class="project-nav"'));
    for (const s of SLUGS) assert.ok(nav.includes(`href="${base}${s}/"`), `${l} ${s}`);
    assert.match(nav, new RegExp(`href="${base}epf-core/" aria-current="page"`), l);
    assert.equal((nav.match(/aria-current="page"/g) || []).length, 1, l);
    assert.ok(nav.includes(`href="/Portfolio_Bastien_Conrad/${l}/#projets"`), l);
    assert.ok(!p.includes('class="pager"'), l);
  }
});

test("racine : aperçu de lien absolu", () => {
  const h = readFileSync("dist/index.html", "utf8");
  assert.match(h, /property="og:url" content="https:\/\/shinigamy12\.github\.io\/Portfolio_Bastien_Conrad\/"/);
  assert.match(h, /property="og:image" content="https:\/\/shinigamy12\.github\.io\//);
  assert.match(h, /rel="canonical" href="https:\/\/shinigamy12\.github\.io\/Portfolio_Bastien_Conrad\/fr\/"/);
});

test("og:image et og:locale par langue", () => {
  assert.match(home("en"), /property="og:image" content="[^"]*\/og-en\.png"/);
  assert.match(home("en"), /property="og:locale" content="en_GB"/);
  assert.match(home("fr"), /property="og:image" content="[^"]*\/og-fr\.png"/);
});

test("pas d'aria-label français sous /en", () => {
  const walk = (d) =>
    readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`],
    );
  for (const f of walk("dist/en").filter((f) => f.endsWith(".html")))
    assert.ok(!readFileSync(f, "utf8").includes('aria-label="Projets"'), f);
});

test("404 bilingue", () => {
  assert.ok(existsSync("dist/404.html"));
  const h = readFileSync("dist/404.html", "utf8");
  assert.match(h, /href="\/Portfolio_Bastien_Conrad\/fr\/"/);
  assert.match(h, /href="\/Portfolio_Bastien_Conrad\/en\/"/);
});

test("photo et profil sur l'accueil", () => {
  for (const [l, h2] of [["fr", "Profil"], ["en", "Profile"]]) {
    const h = home(l);
    assert.match(h, /<img[^>]+alt="Bastien Conrad"/, l);
    assert.ok(h.includes(`<h2>${h2}</h2>`), l);
    assert.ok(h.indexOf(`<h2>${h2}</h2>`) < h.indexOf('id="projets"'), l);
  }
});

test("ordre : expériences, formation, compétences ; pas de section contact", () => {
  for (const [l, h2] of [["fr", "Compétences"], ["en", "Skills"]]) {
    const h = home(l);
    const ids = ["experiences", "formation", "competences"].map((id) => h.indexOf(`id="${id}"`));
    assert.ok(ids.every((x, n) => x > 0 && (n === 0 || x > ids[n - 1])), `${l}: ${ids}`);
    assert.ok(h.includes("EPF"), l);
    assert.ok(h.includes(`<h2>${h2}</h2>`) && h.includes("Spring Boot"), l);
    assert.ok(h.includes(`href="/Portfolio_Bastien_Conrad/${l}/#competences"`), l);
    assert.ok(h.includes(`href="/Portfolio_Bastien_Conrad/${l}/#formation"`), l);
    assert.ok(h.includes(`href="/Portfolio_Bastien_Conrad/${l}/#profil"`), l);
    assert.ok(!h.includes('id="contact"') && !h.includes("#contact"), l);
  }
});

test("thème sombre par défaut, bouton de bascule", () => {
  for (const l of ["fr", "en"]) {
    const h = home(l);
    assert.ok(h.includes('localStorage.getItem("theme") || "dark"'), l);
    assert.ok(h.includes("data-theme-toggle"), l);
  }
});

test("cartes projet cliquables sans lien « Voir le projet »", () => {
  const h = home("fr");
  assert.ok(!h.includes("Voir le projet →") && !h.includes('class="more"'));
  assert.equal((h.match(/<article class="card/g) || []).length, 7);
});

test("aucun lien interne sans la base /Portfolio_Bastien_Conrad", () => {
  const files = ["index.html", "404.html", "fr/index.html", "en/index.html", "fr/projets/epf-core/index.html", "en/projects/epf-core/index.html"];
  for (const f of files) {
    const h = readFileSync(`dist/${f}`, "utf8");
    const bad = [...h.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map((m) => m[1]).filter((u) => !u.startsWith("/Portfolio_Bastien_Conrad/"));
    assert.deepEqual(bad, [], f);
  }
});

test("e-mail affiché à gauche et en fin de page", () => {
  for (const l of ["fr", "en"]) {
    const h = home(l);
    const side = h.slice(h.indexOf('class="side"'), h.indexOf('class="main"'));
    assert.match(side, />bastien\.conrad@epfedu\.fr</, l);
    const end = h.slice(h.indexOf('class="end"'));
    assert.match(end, /href="mailto:bastien\.conrad@epfedu\.fr"[^>]*>bastien\.conrad@epfedu\.fr</, l);
  }
});
