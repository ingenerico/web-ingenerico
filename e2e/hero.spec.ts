import { expect, test } from "@playwright/test";

test("portada con titular, subtítulo y llamado, sin ojo", async ({ page }) => {
	await page.goto("/");
	const hero = page.locator("#inicio");
	await expect(hero.locator("h1")).toBeVisible();
	await expect(hero.locator(".hero-lede")).toBeVisible();
	await expect(hero.locator('a[href="#servicios"]')).toBeVisible();
	await expect(hero.locator("svg")).toHaveCount(0);
});

test("la cinta se arma desde datos", async ({ page }) => {
	await page.goto("/");
	await expect(page.locator(".ticker")).toHaveClass(/is-looping/);
	await expect(page.locator(".ticker-track > span")).toHaveCount(14);
});

test("respeta el movimiento reducido", async ({ browser }) => {
	const context = await browser.newContext({ reducedMotion: "reduce" });
	const page = await context.newPage();
	await page.goto("/");
	await expect(page.locator(".ticker")).not.toHaveClass(/is-looping/);
	await expect(page.locator(".ticker-track > span")).toHaveCount(7);
	await context.close();
});
