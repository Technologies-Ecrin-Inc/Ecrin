// Gives both native apps the wallet's version (extension/manifest.json), so the stores always show the same number
// as the Chrome extension: 0.30.19 becomes version 0.30.19, build 3019 (major·10000 + minor·100 + patch).
import fs from "node:fs";
const v = JSON.parse(fs.readFileSync("../extension/manifest.json", "utf8")).version, [a, b, c] = v.split(".").map(Number), code = a * 10000 + b * 100 + c;
// The Google Play store build (ECRIN_STORE=1) needs its own version code, above every test build of the same version
// already uploaded: 1,000,000 + build (0.30.146 → 1003146). Later store builds keep rising.
const aCode = process.env.ECRIN_STORE === "1" ? 1_000_000 + code : code;
const g = "android/app/build.gradle";
if (fs.existsSync(g)) fs.writeFileSync(g, fs.readFileSync(g, "utf8").replace(/versionCode \d+/, `versionCode ${aCode}`).replace(/versionName "[^"]*"/, `versionName "${v}"`));
const x = "ios/App/App.xcodeproj/project.pbxproj";
if (fs.existsSync(x)) fs.writeFileSync(x, fs.readFileSync(x, "utf8").replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${v};`).replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${code};`));
console.log(`native apps → ${v} (build ${code}${aCode !== code ? `, Android store ${aCode}` : ""})`);
