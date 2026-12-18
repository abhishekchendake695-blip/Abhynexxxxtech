// Rebuilds the folder structure from flat file names (a__b__c.ts -> a/b/c.ts).
const fs = require("fs"), path = require("path");
for (const f of fs.readdirSync(".")) {
  if (!f.includes("__") || !fs.statSync(f).isFile()) continue;
  const dest = f.split("__").join("/");
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(f, dest);
}
