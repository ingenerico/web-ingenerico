import { TICKER_ITEMS } from "../../data/site.ts";

export interface HeroComponent {
	readonly root: HTMLElement;
	destroy(): void;
}

function buildTicker(allowMotion: boolean): void {
	const track = document.querySelector(".ticker-track");
	const ticker = track?.closest(".ticker") ?? null;
	if (track === null || ticker === null) {
		return;
	}
	const spans = TICKER_ITEMS.map((text) => {
		const span = document.createElement("span");
		span.textContent = text;
		return span;
	});
	track.append(...spans);
	if (allowMotion) {
		track.append(...spans.map((span) => span.cloneNode(true)));
		ticker.classList.add("is-looping");
	}
}

export function renderHero(): HeroComponent {
	const root: HTMLElement | null = document.querySelector("#inicio");
	if (root === null) {
		throw new Error("Missing #inicio mount point");
	}
	const reduceMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	).matches;
	buildTicker(!reduceMotion);

	return {
		root,
		destroy(): void {},
	};
}
