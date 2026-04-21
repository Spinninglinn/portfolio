export type ProjectAccent = 'cyan' | 'pink' | 'lime';
export type ProjectCategorySlug = 'spill' | 'ux' | 'hobby';

export interface ProjectCategory {
	slug: ProjectCategorySlug;
	name: string;
	label: string;
	description: string;
	title: string;
	intro: string;
	accent: ProjectAccent;
}

export interface Project {
	slug: string;
	categorySlug: ProjectCategorySlug;
	title: string;
	category: string;
	teaser: string;
	tagline: string;
	overview: string;
	year: string;
	status: string;
	role: string;
	stack: string[];
	highlights: string[];
	deliverables: string[];
	outcomes: string[];
	accent: ProjectAccent;
}

export const categories: ProjectCategory[] = [
	{
		slug: 'spill',
		name: 'Spill',
		label: 'World 01',
		description: 'Game worlds, interfaces, systems, and visual experiments. Click through to the sector reserved for play.',
		title: 'Prosjekter innen spill, UI og systemtenkning.',
		intro:
			'Denne kategorien samler spillrelaterte prosjekter med fokus på HUD, interaksjon, systemspråk og rytmen mellom handling og informasjon.',
		accent: 'cyan',
	},
	{
		slug: 'ux',
		name: 'UX',
		label: 'World 02',
		description: 'User flows, structure, interface decisions, and the logic behind the surface. Enter the grid for product thinking.',
		title: 'UX-prosjekter som viser struktur, valg og tydelig flyt.',
		intro:
			'Her ligger case studies og produktarbeid der informasjonsarkitektur, brukerreiser og beslutningsgrunnlag er viktigere enn dekor alene.',
		accent: 'pink',
	},
	{
		slug: 'hobby',
		name: 'Hobby',
		label: 'World 03',
		description: 'Side projects, strange prototypes, and personal builds that do not need permission to exist.',
		title: 'Egne prosjekter, eksperimenter og rare idéer med retning.',
		intro:
			'Denne delen er for sideprosjekter og kreative tester som gir rom for mer lek, men fortsatt med tydelig presentasjon og gjennomført uttrykk.',
		accent: 'lime',
	},
];

export const projects: Project[] = [
	{
		slug: 'checkpoint-zero',
		categorySlug: 'spill',
		title: 'Checkpoint Zero',
		category: 'Game UI & systems',
		teaser:
			'Combat HUD, progression loops, and interface beats designed to stay readable when the game gets loud.',
		tagline: 'A game-interface case built around clarity, tempo, and tactical feedback.',
		overview:
			'Checkpoint Zero collects the interface layer for a fast action game: moment-to-moment HUD signals, readable reward loops, and a visual system that supports decision-making without draining momentum.',
		year: '2026',
		status: 'Concept case',
		role: 'UI design, interaction systems, visual direction',
		stack: ['Figma', 'Design systems', 'HUD flows', 'Motion principles'],
		highlights: [
			'Readable combat states with strong icon, color, and spacing hierarchy',
			'Modular UI kit for menus, upgrade screens, and mission briefings',
			'Feedback patterns tuned for quick recognition instead of visual noise',
		],
		deliverables: ['HUD explorations', 'UI component set', 'Navigation map', 'Interaction principles'],
		outcomes: [
			'Stronger visual rhythm between gameplay and menus',
			'Clearer player feedback during high-pressure moments',
			'A reusable foundation for future interface screens',
		],
		accent: 'cyan',
	},
	{
		slug: 'rift-operator',
		categorySlug: 'spill',
		title: 'Rift Operator',
		category: 'Game menus & onboarding',
		teaser:
			'A layered mission and onboarding flow that introduces complexity without overwhelming the player on first contact.',
		tagline: 'A menu and onboarding system designed to feel crisp, legible, and game-native.',
		overview:
			'Rift Operator focuses on the softer edge of a game UI: setup, mission selection, onboarding, and the transition from first launch to confident play. The work balances atmosphere with instructional clarity.',
		year: '2025',
		status: 'Prototype',
		role: 'UX flow, interface design, onboarding structure',
		stack: ['Figma', 'Flows', 'Information hierarchy', 'UI states'],
		highlights: [
			'Chunked onboarding into shorter, more confidence-building steps',
			'Created menu states that preserve atmosphere without sacrificing clarity',
			'Established a reusable structure for mission and equipment selection',
		],
		deliverables: ['Onboarding flow', 'Mission screens', 'Menu state library', 'Interaction notes'],
		outcomes: [
			'Faster first-session comprehension',
			'Lower friction in setup and mission entry',
			'A more cohesive front-end shell around gameplay',
		],
		accent: 'cyan',
	},
	{
		slug: 'signal-atlas',
		categorySlug: 'ux',
		title: 'Signal Atlas',
		category: 'UX strategy & product flows',
		teaser:
			'A calmer planning experience shaped through service mapping, clearer states, and a stronger information model.',
		tagline: 'A UX case focused on reducing friction in complex planning work.',
		overview:
			'Signal Atlas is a product-thinking case that turns a messy planning workflow into a clearer sequence of decisions. The project centres on structure: what users need first, what can wait, and how the interface should guide momentum without becoming heavy.',
		year: '2026',
		status: 'Portfolio-ready',
		role: 'UX strategy, information architecture, interface direction',
		stack: ['Research synthesis', 'User flows', 'Wireframes', 'Interface patterns'],
		highlights: [
			'Restructured task flow to make priorities visible earlier',
			'Simplified dense screens through layered disclosure and better grouping',
			'Built a narrative from insight to recommendation for case-study presentation',
		],
		deliverables: ['Journey map', 'Service blueprint', 'Key screens', 'Decision framework'],
		outcomes: [
			'A clearer path from overview to action',
			'Reduced ambiguity in handoff and progress states',
			'A sharper story for explaining UX decisions to stakeholders',
		],
		accent: 'pink',
	},
	{
		slug: 'northstar-board',
		categorySlug: 'ux',
		title: 'Northstar Board',
		category: 'Dashboard UX',
		teaser:
			'A dashboard redesign that turns noisy reporting into a more deliberate overview with stronger cues for what matters now.',
		tagline: 'A decision-support interface shaped for scanning, not hunting.',
		overview:
			'Northstar Board reorganises a dashboard around prioritisation instead of raw density. The project explores hierarchy, filtering behaviour, and overview patterns that help users identify the next action faster.',
		year: '2025',
		status: 'In progress',
		role: 'UX design, hierarchy work, dashboard patterns',
		stack: ['Wireframes', 'Data views', 'UX writing', 'Interaction design'],
		highlights: [
			'Reduced visual noise through stronger layout grouping',
			'Designed filter and state logic around user intent',
			'Improved scanability of alerts, metrics, and ownership cues',
		],
		deliverables: ['Dashboard concept', 'Priority model', 'State behaviour', 'UI rationale'],
		outcomes: [
			'Faster orientation on entry',
			'More obvious next actions for users',
			'A cleaner foundation for future dashboard growth',
		],
		accent: 'pink',
	},
	{
		slug: 'night-shift-lab',
		categorySlug: 'hobby',
		title: 'Night Shift Lab',
		category: 'Experimental side project',
		teaser:
			'A loose but intentional playground for motion studies, interface sketches, and visual experiments after hours.',
		tagline: 'A personal lab for testing ideas before they need to be sensible.',
		overview:
			'Night Shift Lab is where unfinished ideas get room to breathe: playful prototypes, unusual navigation concepts, motion experiments, and fragments that might eventually become something larger. The goal is exploration without losing craft.',
		year: '2026',
		status: 'Ongoing sandbox',
		role: 'Creative coding, visual prototyping, art direction',
		stack: ['Astro', 'Tailwind', 'Motion studies', 'Creative prototyping'],
		highlights: [
			'Quick concept loops that favour iteration over polish-first thinking',
			'Visual experiments used to test typography, contrast, and pacing',
			'Small builds that can later feed more serious portfolio work',
		],
		deliverables: ['Prototype fragments', 'Motion tests', 'Visual directions', 'Mini concepts'],
		outcomes: [
			'A reliable space for experimentation without client constraints',
			'Faster validation of aesthetic and interaction ideas',
			'A broader visual range across the overall portfolio',
		],
		accent: 'lime',
	},
	{
		slug: 'afterglow-posters',
		categorySlug: 'hobby',
		title: 'Afterglow Posters',
		category: 'Visual exploration',
		teaser:
			'A self-initiated poster series exploring type, contrast, and composition through a more graphic and expressive lens.',
		tagline: 'A visual side project built to stretch tone, rhythm, and restraint.',
		overview:
			'Afterglow Posters is a series of small visual studies using typography, neon-inspired contrast, and layered shapes to test how far the portfolio language can bend while staying readable and coherent.',
		year: '2025',
		status: 'Series',
		role: 'Art direction, composition, visual experimentation',
		stack: ['Poster studies', 'Typography', 'Color systems', 'Layout exploration'],
		highlights: [
			'Used poster constraints to test hierarchy and pacing',
			'Pushed color contrast while preserving readability',
			'Explored graphic variation without losing authorship',
		],
		deliverables: ['Poster set', 'Color studies', 'Typographic explorations', 'Layout tests'],
		outcomes: [
			'Stronger confidence in visual direction choices',
			'A richer pool of reusable motifs and compositions',
			'More breadth across the personal portfolio',
		],
		accent: 'lime',
	},
];

export const projectsByCategory = new Map(
	categories.map((category) => [
		category.slug,
		projects.filter((project) => project.categorySlug === category.slug),
	]),
);
