import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#1e1033", "#f5f3ff"],
  ["#1e1033", "#ffffff"],
  ["#4c3a69", "#f5f3ff"],
  ["#4c3a69", "#ffffff"],
  ["#5b21b6", "#f5f3ff"],
  ["#5b21b6", "#ffffff"],
  ["#ffffff", "#5b21b6"],
  ["#f5f3ff", "#160a2e"],
  ["#f5f3ff", "#241243"],
  ["#d8ccf5", "#160a2e"],
  ["#d8ccf5", "#241243"],
  ["#c4b5fd", "#160a2e"],
  ["#c4b5fd", "#241243"],
  ["#160a2e", "#c4b5fd"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("coachingagent-agent theme contrast tests passed");
