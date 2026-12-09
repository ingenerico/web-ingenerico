import { formatCOP } from "../../core/format.ts";
import {
	buildDiagnosisMessage,
	buildWhatsAppUrl,
} from "../../core/whatsapp.ts";
import { SERVICES, type Service, WHATSAPP_NUMBER } from "../../data/site.ts";

export interface ServicesComponent {
	readonly root: HTMLElement;
	destroy(): void;
}

function priceLabel(service: Service, planIndex: number): string | undefined {
	const plan = service.plans[planIndex];
	if (plan === undefined || plan.price === undefined) {
		return undefined;
	}
	return `desde ${formatCOP(plan.price)}`;
}

function contactUrl(service: Service, planIndex: number): string {
	const plan = service.plans[planIndex];
	if (plan === undefined) {
		throw new RangeError(`Missing plan ${planIndex} in ${service.id}`);
	}
	return buildWhatsAppUrl(
		WHATSAPP_NUMBER,
		buildDiagnosisMessage(
			service.name,
			plan.name,
			priceLabel(service, planIndex),
		),
	);
}

function buildInfo(service: Service): HTMLElement {
	const info = document.createElement("div");
	info.className = "info";

	const title = document.createElement("h3");
	title.textContent = service.name;

	const para = document.createElement("p");
	para.className = "para";
	para.textContent = service.audience;

	const list = document.createElement("ul");
	list.className = "ent";
	for (const item of service.deliverables) {
		const li = document.createElement("li");
		li.textContent = item;
		list.appendChild(li);
	}

	const timeline = document.createElement("dl");
	timeline.className = "plazo";
	const term = document.createElement("dt");
	term.textContent = "Plazo";
	const detail = document.createElement("dd");
	detail.textContent = service.timeline;
	timeline.append(term, detail);

	info.append(title, para, list, timeline);
	return info;
}

function buildSpec(service: Service, selectedPlan: number): HTMLElement {
	const spec = document.createElement("div");
	spec.className = "spec";

	const title = document.createElement("p");
	title.className = "title";
	title.textContent = "Elige por dónde empezar";
	// El título va primero, igual que en la plantilla estática.
	spec.appendChild(title);

	const link = document.createElement("a");
	link.className = "btn btn-yellow full";
	link.textContent = "Agendar →";

	const updateLink = (planIndex: number): void => {
		link.href = contactUrl(service, planIndex);
	};

	service.plans.forEach((plan, planIndex) => {
		const label = document.createElement("label");
		label.className = "opt";

		const radio = document.createElement("input");
		radio.type = "radio";
		radio.name = `plan-${service.id}`;
		radio.value = String(planIndex);
		radio.checked = planIndex === selectedPlan;
		radio.addEventListener("change", () => {
			updateLink(planIndex);
		});

		const box = document.createElement("span");
		const name = document.createElement("b");
		name.textContent = plan.name;
		const price = document.createElement("em");
		const labelText = priceLabel(service, planIndex);
		price.textContent = labelText ?? "A cotizar";
		name.appendChild(price);
		const description = document.createElement("small");
		description.textContent = plan.description;
		box.append(name, description);
		label.append(radio, box);
		spec.appendChild(label);
	});

	updateLink(selectedPlan);
	spec.appendChild(link);
	return spec;
}

export function renderServices(): ServicesComponent {
	const root: HTMLElement | null = document.querySelector("#servicios");
	if (root === null) {
		throw new Error("Missing #servicios mount point");
	}
	const index: HTMLElement | null = root.querySelector(".index");
	const panel: HTMLElement | null = root.querySelector(".panel");
	if (index === null || panel === null) {
		throw new Error("Missing services index or panel");
	}
	const tabs: HTMLElement[] = [...index.querySelectorAll<HTMLElement>(".tab")];
	const controller = new AbortController();
	const { signal } = controller;
	let current = 0;

	// En móvil las pestañas pasan a acordeón: el panel va justo debajo
	// del servicio activo, así título, ficha y descripción quedan juntos.
	const mobileQuery = window.matchMedia("(width <= 900px)");

	const applyLayout = (): void => {
		const mobile = mobileQuery.matches;
		const service = SERVICES[current];
		if (mobile) {
			index.removeAttribute("role");
			index.removeAttribute("aria-label");
			panel.setAttribute("role", "region");
			panel.setAttribute("aria-label", service?.name ?? "Servicio");
		} else {
			index.setAttribute("role", "tablist");
			index.setAttribute("aria-label", "Servicios");
			panel.setAttribute("role", "tabpanel");
			panel.removeAttribute("aria-label");
		}
		tabs.forEach((tab, tabIndex) => {
			const active = tabIndex === current;
			if (mobile) {
				tab.removeAttribute("role");
				tab.removeAttribute("aria-selected");
				tab.setAttribute("aria-expanded", String(active));
				tab.setAttribute("aria-controls", panel.id);
				tab.tabIndex = 0;
			} else {
				tab.setAttribute("role", "tab");
				tab.setAttribute("aria-selected", String(active));
				tab.removeAttribute("aria-expanded");
				tab.removeAttribute("aria-controls");
				tab.tabIndex = active ? 0 : -1;
			}
		});
		const activeTab = tabs[current];
		if (mobile && activeTab !== undefined) {
			activeTab.after(panel);
		} else {
			index.after(panel);
		}
	};

	const select = (serviceIndex: number, focusTab: boolean): void => {
		const service = SERVICES[serviceIndex];
		if (service === undefined) {
			return;
		}
		current = serviceIndex;
		panel.replaceChildren(buildInfo(service), buildSpec(service, 0));
		applyLayout();
		const activeTab = tabs[serviceIndex];
		if (activeTab === undefined) {
			return;
		}
		if (focusTab) {
			activeTab.focus();
		}
	};

	mobileQuery.addEventListener("change", applyLayout, { signal });

	index.addEventListener(
		"click",
		(event) => {
			const tab = (event.target as HTMLElement).closest(".tab");
			if (tab === null) {
				return;
			}
			select(tabs.indexOf(tab as HTMLElement), false);
			if (mobileQuery.matches) {
				const reduce = window.matchMedia(
					"(prefers-reduced-motion: reduce)",
				).matches;
				tab.scrollIntoView({
					block: "start",
					behavior: reduce ? "auto" : "smooth",
				});
			}
		},
		{ signal },
	);

	index.addEventListener(
		"keydown",
		(event) => {
			if (
				mobileQuery.matches ||
				(event.key !== "ArrowRight" &&
					event.key !== "ArrowLeft" &&
					event.key !== "Home" &&
					event.key !== "End")
			) {
				return;
			}
			event.preventDefault();
			if (event.key === "Home") {
				select(0, true);
				return;
			}
			if (event.key === "End") {
				select(SERVICES.length - 1, true);
				return;
			}
			const step = event.key === "ArrowRight" ? 1 : -1;
			select((current + step + SERVICES.length) % SERVICES.length, true);
		},
		{ signal },
	);

	select(0, false);

	return {
		root,
		destroy(): void {
			controller.abort();
		},
	};
}
