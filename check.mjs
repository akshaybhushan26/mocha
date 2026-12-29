import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const wk = process.env.WK;
const browser = await (wk ? webkit : chromium).launch({
  executablePath: wk ? process.env.WK : process.env.CHROME,
});
try {
  const origin = "http://localhost:" + (process.env.PORT || 3210);
  const p = await browser.newPage({
    baseURL: origin,
    reducedMotion: process.env.MOTION ? "no-preference" : "reduce",
    hasTouch: true,
  });
  p.setDefaultTimeout(4500);
  p.on("pageerror", (err) => console.error(err.message));
  p.on("console", (msg) => {
    console.log(msg.text().slice(0, 160));
  });
  const el = (s) => p.locator(s),
    click = (s) => el(s).first().click(),
    snap = async (name) =>
      process.env.SNAP && p.screenshot({ path: "/tmp/" + name + ".png" });
  await p.goto("/");
  await p.waitForLoadState("networkidle");
  assert(!(await p.content()).includes("Akshita"));
  assert.equal((await p.request.get("/media/photo0.jpg")).status(), 401);
  for (const [width, height] of [
    [1350, 840],
    [390, 844],
    [320, 568],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForTimeout(250);
    await snap("gate" + width);
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await click(".hint");
  await click('[aria-label="Show password"]');
  await el("input").fill("incorrect");
  await click(".primary");
  await el("[role=alert]").waitFor();
  await el("input").fill(
    process.env.SITE_PASSWORD ||
      readFileSync(".env.local", "utf8").match(/^SITE_PASSWORD=(.+)$/m)[1],
  );
  await click(".primary");
  await el(".lock").waitFor();
  await p.reload();
  await el(".lock").waitFor();
  await p.waitForTimeout(process.env.MOTION ? 7600 : 450);
  await snap("inside");
  console.log(
    "authenticated",
    await p.evaluate(() => document.documentElement.scrollWidth),
  );
  const scroll = async (selector, name) => {
    await el(selector)
      .first()
      .evaluate((node) =>
        node.scrollIntoView({ block: "center", behavior: "instant" }),
      );
    await p.waitForTimeout(process.env.MOTION ? 950 : 260);
    if (name) await snap(name);
  };
  if (process.env.GIFT) {
    assert(!/\[[A-Z]/.test(await el("body").innerText()));
    assert.equal(await el(".noteGrid").count(), 0);
    assert.equal(await el(".names").count(), 0);
    await scroll(".print", "photo");
    assert.equal(
      (await p.request.get(await el(".print img").first().getAttribute("src"))).status(),
      200,
    );
    const range = await p.request.get("/media/film.mp4", {
      headers: { Range: "bytes=0-100" },
    });
    assert.equal(range.status(), 206);
    assert.equal((await range.body()).length, 101);
    assert(await el("audio").evaluate((a) => a.paused));
    await click('[aria-label="Play music"]');
    await el('[aria-label="Pause music"]').waitFor();
    await click('[aria-label="Mute"]');
    await click('[aria-label="Unmute"]');
    await click('[aria-label="Pause music"]');
    await el('[aria-label="Play music"]').waitFor();
    await click('[aria-label="Play music"]');
    await scroll(".screen", "poster");
    await click(".poster button");
    await p.waitForFunction(
      () =>
        !document.querySelector("video").paused &&
        document.querySelector("audio").paused,
    );
    await el(".credits").waitFor();
    await el('[aria-label="Pause music"]').waitFor();
    await click('[aria-label="Pause music"]');
    await p.waitForTimeout(500);
    await el("video").evaluate((v) => v.play());
    await p.waitForTimeout(3400);
    assert(await el("audio").evaluate((a) => a.paused));
    await click(".letter button");
    assert(!/\[[A-Z]/.test(await el("body").innerText()));
    console.log("gift, range, film, music and physical modes passed");
  } else {
    await click(".scroll");
    await scroll(".sheet", "message");
    await scroll(".print", "album");
    await click(".print");
    await el("dialog").dispatchEvent("touchstart", {
      touches: [{ identifier: 1, clientX: 260, clientY: 100 }],
    });
    await el("dialog").dispatchEvent("touchend", {
      changedTouches: [{ identifier: 1, clientX: 60, clientY: 100 }],
    });
    await el("dialog").getByText("2 / 12", { exact: true }).waitFor();
    await click('[aria-label="Previous"]');
    await el("dialog").getByText("1 / 12", { exact: true }).waitFor();
    await click('[aria-label="Next"]');
    await el("dialog").getByText("2 / 12", { exact: true }).waitFor();
    await el(".close").focus();
    await p.keyboard.press("ArrowRight");
    await el("dialog").getByText("3 / 12").waitFor();
    await p.keyboard.press("Escape");
    await scroll(".counter", "timeline");
    for (const b of await el(".events button").all()) await b.click();
    await click(".tags button");
    await click('[aria-label="Coffee"]');
    await click(".close");
    await scroll(".noteGrid", "notes");
    for (const b of await el(".noteGrid button").all()) {
      await b.click();
      await click(".close");
    }
    await el(".notes .hand").waitFor();
    await p.reload();
    await p.waitForFunction(
      () => document.querySelectorAll(".opened").length === 30,
    );
    await scroll(".poster", "film");
    for (const width of [320, 390, 768, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      const rect = await el(".screen").boundingBox();
      assert(rect.x >= 0 && rect.x + rect.width <= width + 1);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await click(".letter button");
    await scroll(".letter article", "letter");
    await scroll(".ending", "end");
    for (let i = 0; i < 5; i++) await click(".monogram");
    await click(".close");
    await click('[aria-label="Little star"]');
    await click(".close");
    await click("footer button");
    await click(".again");
    console.log("preview interactions passed");
  }
  await click(".lock");
  await el(".gate").waitFor();
  assert.equal((await p.request.get("/media/film.mp4")).status(), 401);
  console.log("lock passed");
} finally {
  await browser.close();
}
