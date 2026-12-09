import { expect, test } from "@playwright/test";

// Dominios de clientes reales aprobados para enlazar desde Casos.
const ALLOWED_CASE_HOSTS: string[] = [
	"klingo.co",
	"mundouniformes.com.co",
	"genmail.pages.dev",
];

test("casos reales con enlace seguro al sitio publicado", async ({ page }) => {
	await page.goto("/");
	const cases = page.locator("#casos .case");
	await expect(cases).toHaveCount(ALLOWED_CASE_HOSTS.length);

	const links = page.locator("#casos .case-link");
	await expect(links).toHaveCount(ALLOWED_CASE_HOSTS.length);
	const hosts: string[] = [];
	for (const link of await links.all()) {
		const href = await link.getAttribute("href");
		expect(href).not.toBeNull();
		const url = new URL(href ?? "");
		expect(url.protocol).toBe("https:");
		hosts.push(url.hostname);
		await expect(link).toHaveAttribute("target", "_blank");
		await expect(link).toHaveAttribute("rel", /noopener/);
	}
	expect(hosts).toEqual(ALLOWED_CASE_HOSTS);
});

test("cada caso muestra su miniatura local con texto alternativo", async ({
	page,
}) => {
	await page.goto("/");
	const thumbs = page.locator("#casos img.thumb");
	await expect(thumbs).toHaveCount(ALLOWED_CASE_HOSTS.length);
	for (const thumb of await thumbs.all()) {
		await thumb.scrollIntoViewIfNeeded();
		await expect(thumb).toHaveAttribute("src", /^\/images\/cases\/.+\.webp$/);
		await expect(thumb).toHaveAttribute("alt", /.{10,}/);
		await expect
			.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth))
			.toBeGreaterThan(0);
	}
});
