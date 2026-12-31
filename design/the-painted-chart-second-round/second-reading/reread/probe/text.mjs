import fs from "node:fs";
const D = "/Users/ahl/CodeProjects/Vellum/out/1616-second-plates";
const o = JSON.parse(fs.readFileSync(`${D}/data/phone.json`)), n = JSON.parse(fs.readFileSync(`${D}/reread/data/phone.json`));
for (const p of Object.keys(n).sort()) {
  if (!o[p]) { console.log(p, "(new page)"); continue; }
  const t = (x) => x.own.map((e) => e.t), a = t(o[p]), b = t(n[p]);
  const minus = a.filter((s) => !b.includes(s)), plus = b.filter((s) => !a.includes(s));
  const tg = (x) => x.pics.map((q) => q.tags.join("+")), x = tg(o[p]), y = tg(n[p]);
  console.log(`${p}\n  -${JSON.stringify(minus)}\n  +${JSON.stringify(plus)}${x.join("|") === y.join("|") ? "" : `\n  tags ${JSON.stringify(x)} -> ${JSON.stringify(y)}`}`);
}
