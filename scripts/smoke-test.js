// Smoke test: verify i18n metadata and language rendering.
const check = async (url, tests) => {
  const r = await fetch("http://localhost:3000" + url);
  const html = await r.text();
  for (const [name, re] of tests) console.log(url, name, re.test(html) ? "OK" : "FAIL");
};
(async () => {
  await check("/ja", [
    ["alternates", /rel="alternate"/],
    ["html lang", /<html lang="ja"/],
    ["ja meta title", /民泊運営代行/],
  ]);
  await check("/zh", [
    ["html lang zh-CN", /<html lang="zh-CN"/],
    ["zh translated copy", /代房东进行民宿与客房的日常运营管理/],
    ["zh og locale", /zh_CN/],
  ]);
  await check("/en", [
    ["og:title", /og:title/],
    ["canonical", /rel="canonical"/],
    ["skip link", /Skip to main content/],
    ["twitter card", /summary_large_image/],
    ["pause label EN", /Ⅱ Pause/],
  ]);
  const r = await fetch("http://localhost:3000/en");
  const h = await r.text();
  console.log("en pause JA leak absent:", !h.includes("Ⅱ 一時停止") ? "OK" : "FAIL");
})();
