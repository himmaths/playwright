const { test, expect } = require('@playwright/test');

test("Autosuggestion", async ({ page }) => {
  await page.goto('https://www.google.com/');

  // Type search query
  await page.locator("//textarea[@name='q']").type('Mukesh Otwani');

  // Get all autosuggestions using locator
  const allelements = await page.locator("//div[@class='gDtRnb']//li").all();

  for (let i = 0; i < allelements.length; i++) {
    const myelement = await allelements[i].textContent();
    if (myelement && myelement.includes('Youtube')) {
      await allelements[i].click();
      break; // stop after clicking the match
    }
  }
});
