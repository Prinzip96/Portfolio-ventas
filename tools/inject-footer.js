/**
 * Inyecta partials/site-footer.html en todos los HTML con marcadores
 * <!--site-footer:start--> … <!--site-footer:end-->
 * y partials/icon-sprite.html (sprite de iconos pixel art) con marcadores
 * <!--icon-sprite:start--> … <!--icon-sprite:end-->
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const partial = fs.readFileSync(path.join(root, "partials", "site-footer.html"), "utf8").trim();
const start = "<!--site-footer:start-->";
const end = "<!--site-footer:end-->";
const block = `${start}\n${partial}\n${end}`;

const sprite = fs.readFileSync(path.join(root, "partials", "icon-sprite.html"), "utf8").trim();
const spriteStart = "<!--icon-sprite:start-->";
const spriteEnd = "<!--icon-sprite:end-->";
const spriteBlock = `${spriteStart}\n${sprite}\n${spriteEnd}`;

const skip = new Set(["node_modules", ".git", "partials"]);

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (skip.has(name)) continue;
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (name.endsWith(".html")) out.push(full);
  }
  return out;
}

let n = 0;
for (const file of walk(root)) {
  let html = fs.readFileSync(file, "utf8");
  let next = html;
  if (next.includes(start) && next.includes(end)) {
    next = next.replace(new RegExp(`${start}[\\s\\S]*?${end}`), () => block);
  }
  if (next.includes(spriteStart) && next.includes(spriteEnd)) {
    next = next.replace(new RegExp(`${spriteStart}[\\s\\S]*?${spriteEnd}`), () => spriteBlock);
  }
  if (next !== html) {
    fs.writeFileSync(file, next);
    n += 1;
    console.log("inyectado →", path.relative(root, file));
  }
}

console.log(`Footer / sprite actualizado en ${n} archivo(s).`);
