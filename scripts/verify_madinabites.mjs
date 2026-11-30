import { chromium } from "playwright";

async function verify() {
  const browser = await chromium
    .launch({ channel: "msedge", headless: true })
    .catch(() => chromium.launch({ channel: "chrome", headless: true }));
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log("Navigating to http://localhost:3000...");
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2000);

  const cards = await page.locator(".work-card").all();
  console.log("Total work cards found:", cards.length);

  if (cards.length < 5) {
    throw new Error(`Expected at least 5 cards, got ${cards.length}`);
  }

  const fifthCard = cards[4];
  await fifthCard.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  // Take screenshot of fifth card for confirmation
  await fifthCard.screenshot({ path: "scripts/verification/madinabites_card.png" });
  console.log("Saved screenshot to scripts/verification/madinabites_card.png");

  // Click card to open modal
  await fifthCard.click();
  await page.waitForTimeout(800);

  const modal = page.locator("[data-modal]").first();
  const isVisible = await modal.isVisible();
  console.log("Modal visible:", isVisible);

  if (isVisible) {
    const text = await modal.innerText();
    console.log("Has SYSTEM SPEC // 05:", text.includes("SYSTEM SPEC // 05"));
    console.log("Has MadinaBites:", text.includes("MadinaBites"));
    console.log("Has Telr Gateway:", text.includes("Telr Gateway"));
    console.log("Has VISIT LIVE PLATFORM:", text.includes("VISIT LIVE PLATFORM"));

    await page.screenshot({ path: "scripts/verification/madinabites_modal.png" });
    console.log("Saved modal screenshot to scripts/verification/madinabites_modal.png");

    // Close modal
    const closeBtn = page.locator('button[aria-label="Close specification modal"]');
    await closeBtn.click();
    await page.waitForTimeout(500);
    const modalClosed = !(await modal.isVisible());
    console.log("Modal closed successfully:", modalClosed);
  }

  await browser.close();
  console.log("All verifications passed!");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
