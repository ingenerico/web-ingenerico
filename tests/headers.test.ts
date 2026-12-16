import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

// Cabeceras que Cloudflare Pages sirve desde `public/_headers`.
function readHeaders(): Map<string, string> {
	const raw: string = readFileSync(
		new URL("../public/_headers", import.meta.url),
		"utf-8",
	);
	const headers = new Map<string, string>();
	for (const line of raw.split("\n")) {
		const match: RegExpMatchArray | null = line.match(/^\s+([\w-]+):\s*(.+)$/);
		if (match?.[1] !== undefined && match[2] !== undefined) {
			headers.set(match[1].toLowerCase(), match[2].trim());
		}
	}
	return headers;
}

function readMetaPolicy(): string {
	const html: string = readFileSync(
		new URL("../index.html", import.meta.url),
		"utf-8",
	);
	const match: RegExpMatchArray | null = html.match(
		/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/,
	);
	assert.ok(match?.[1] !== undefined, "index.html must keep a meta CSP");
	return match[1];
}

describe("security headers", () => {
	const headers: Map<string, string> = readHeaders();

	it("applies to every path", () => {
		const raw: string = readFileSync(
			new URL("../public/_headers", import.meta.url),
			"utf-8",
		);
		assert.match(raw, /^\/\*$/m);
	});

	it("blocks framing", () => {
		assert.match(
			headers.get("content-security-policy") ?? "",
			/frame-ancestors 'none'/,
		);
		assert.equal(headers.get("x-frame-options"), "DENY");
	});

	it("forces HTTPS for at least a year", () => {
		const hsts: string = headers.get("strict-transport-security") ?? "";
		const maxAge: number = Number(hsts.match(/max-age=(\d+)/)?.[1] ?? 0);
		assert.ok(maxAge >= 31536000);
	});

	it("keeps every meta CSP directive in the header policy", () => {
		const headerPolicy: string = headers.get("content-security-policy") ?? "";
		for (const directive of readMetaPolicy().split(";")) {
			assert.ok(
				headerPolicy.includes(directive.trim()),
				`missing directive: ${directive.trim()}`,
			);
		}
	});

	it("disallows unsafe script sources", () => {
		const policy: string = headers.get("content-security-policy") ?? "";
		assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval|blob:|data:/);
	});

	it("sends nosniff and a strict referrer", () => {
		assert.equal(headers.get("x-content-type-options"), "nosniff");
		assert.equal(
			headers.get("referrer-policy"),
			"strict-origin-when-cross-origin",
		);
	});
});
