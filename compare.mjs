// src の各ファイルを node と oxnode で実行し、結果を表にする
import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";

const files = readdirSync("src").filter((f) => /\.tsx?$/.test(f));
const runners = {
  node: (f) => ["node", [f]],
  oxnode: (f) => ["node_modules/.bin/oxnode", [f]],
};

const result = (r) => {
  if (r.status === 0) return `OK: ${r.stdout.trim()}`;
  const code = r.stderr.match(/(ERR_[A-Z_]+)/)?.[1];
  const line = r.stderr.split("\n").find((l) => /Error/.test(l))?.trim();
  return `NG: ${code ?? line ?? `exit ${r.status}`}`;
};

console.log(`Node.js ${process.version}\n`);
console.log(`| ファイル | ${Object.keys(runners).join(" | ")} |`);
console.log(`| --- | ${Object.keys(runners).map(() => "---").join(" | ")} |`);
for (const f of files) {
  const cells = Object.values(runners).map((runner) => {
    const [cmd, args] = runner(`src/${f}`);
    return result(spawnSync(cmd, args, { encoding: "utf8" })).replaceAll("|", "\\|");
  });
  console.log(`| \`${f}\` | ${cells.join(" | ")} |`);
}
