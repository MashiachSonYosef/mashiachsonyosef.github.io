// pointing.mjs: the lines of the page's pointing grade v5 (reader/tools/pointing-grade-v1.mjs), letter for letter. check-grades-v13.mjs holds them against the page's own module.
export const vowelForm = (t) => String(t ?? "")
  .replace(/\u034F/g, "")
  .normalize("NFKD")
  .replace(/\u05C7/g, "\u05B8")
  .replace(/[\u0591-\u05AF\u05BD\u05BE\u05BF\u05C0\u05C3\u05C4\u05C5\u05C6\u05C7]/g, "")
  .replace(/[^\u05B0-\u05BC\u05C1\u05C2\u05D0-\u05EA]/g, "")
  .replace(/^([\u05D1\u05D2\u05D3\u05DB\u05E4\u05EA][\u05B0-\u05BB\u05C1\u05C2]*)\u05BC/u, "$1");
export const textForm = (t) => vowelForm(t)
  .replace(/^([\u05D0-\u05D3\u05D6-\u05EA][\u05B0-\u05BB\u05C1\u05C2]*)\u05BC/u, "$1");
export const isPointed = (t) => /[\u05B0-\u05BB]|\u05D5\u05BC/.test(String(t ?? "").normalize("NFKD"));
