import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public/cv", { recursive: true });
for (const l of ["fr", "en"]) {
  // execFileSync throws (non-zero exit) if latexmk fails
  execFileSync("latexmk", ["-xelatex", "-interaction=nonstopmode", "-cd", `cv/cv-${l}.tex`], { stdio: "inherit" });
  copyFileSync(`cv/cv-${l}.pdf`, `public/cv/CV_Bastien_Conrad_${l}.pdf`);
}
