/**
 * Content for the inner pages. Sources: the brief supplied by the chapter and the
 * previous RAS INSAT website (github.com/IEEE-INSAT/IEEE-INSAT-RAS-Chapter-Website).
 * `toConfirm: true` = kept as source information, never rendered until verified.
 */
import chapterGroup from "@/assets/ras/chapter-group.webp";
import trophy from "@/assets/ras/trophy.png";
import ieeeLogo from "@/assets/ras/ieee-logo.png";
import rasSocietyLogo from "@/assets/ras/ras-society-logo.png";
import tb2 from "@/assets/ras/tb-2.webp";
import tb4 from "@/assets/ras/tb-4.webp";
import tb6 from "@/assets/ras/tb-6.webp";
import tb9 from "@/assets/ras/tb-9.webp";
import tb17 from "@/assets/ras/tb-17.webp";
import { photos, type Photo } from "./site";
import bureau1 from "@/assets/ras/bureau/photo-1.webp";
import bureau2 from "@/assets/ras/bureau/photo-2.webp";
import bureau3 from "@/assets/ras/bureau/photo-3.webp";
import bureau4 from "@/assets/ras/bureau/photo-4.webp";
import bureau5 from "@/assets/ras/bureau/photo-5.webp";
import bureau6 from "@/assets/ras/bureau/photo-6.webp";
import bureau7 from "@/assets/ras/bureau/photo-7.webp";

/** Individual bureau portraits supplied by the chapter (Dec 2026), numbered as received. */
const bureauPortraits = { 1: bureau1, 2: bureau2, 3: bureau3, 4: bureau4, 5: bureau5, 6: bureau6, 7: bureau7 } as const;
export type PortraitNo = keyof typeof bureauPortraits;
export const portraitSrc = (n: PortraitNo) => bureauPortraits[n];

export const extraMedia = { trophy: trophy, ieeeLogo: ieeeLogo, rasSocietyLogo: rasSocietyLogo };

export const morePhotos = {
  chapterGroup: { src: chapterGroup, alt: "Around thirty chapter members posing with a certificate at the Orange Digital Center", caption: "The chapter at Orange Digital Center", orientation: "landscape" },
  tb2: { src: tb2, alt: "Blindfolded members walking in a line, hands on each other's shoulders", caption: "Team building", orientation: "landscape" },
  tb4: { src: tb4, alt: "Two members crouching face to face during an outdoor game", caption: "Team building", orientation: "landscape" },
  tb6: { src: tb6, alt: "Members playing a balloon game in a park", caption: "Team building", orientation: "landscape" },
  tb9: { src: tb9, alt: "Members sitting on the grass playing cards", caption: "Down time", orientation: "landscape" },
  tb17: { src: tb17, alt: "Members walking along a tree-lined park path", caption: "Team building", orientation: "landscape" },
} satisfies Record<string, Photo>;

export type GalleryTag = "NRW" | "Competitions" | "Workshops" | "Community";
export const allPhotos: (Photo & { tag: GalleryTag })[] = [
  { ...photos.nrw8Community, tag: "NRW" },
  { ...photos.nxpRobots, tag: "Competitions" },
  { ...photos.membersWithRobot, tag: "Community" },
  { ...photos.summer3d, tag: "Workshops" },
  { ...photos.nrw7Celebration, tag: "NRW" },
  { ...photos.internalRobots, tag: "Competitions" },
  { ...photos.openWorkDay, tag: "Workshops" },
  { ...morePhotos.chapterGroup, tag: "Community" },
  { ...photos.speakerBicchi, tag: "NRW" },
  { ...photos.integrationIeee, tag: "Community" },
  { ...photos.eurobotTeam, tag: "Competitions" },
  { ...photos.solidworks, tag: "Workshops" },
  { ...photos.ss1, tag: "Workshops" },
  { ...photos.internalTeam, tag: "Competitions" },
  { ...photos.ieeeday, tag: "Community" },
  { ...photos.nxpTeam, tag: "Competitions" },
  { ...photos.workshopSession, tag: "Workshops" },
  { ...photos.integrationRas, tag: "Community" },
  { ...photos.ss2, tag: "Workshops" },
  { ...photos.raspberry, tag: "Workshops" },
  { ...photos.internalCrowd, tag: "Competitions" },
  { ...photos.teamGroup, tag: "Community" },
  { ...photos.tb1, tag: "Community" },
  { ...morePhotos.tb9, tag: "Community" },
  { ...photos.tb5, tag: "Community" },
  { ...morePhotos.tb2, tag: "Community" },
];

/** History, starting with the founding. Ordered by date. */
export const history: { year: string; title: string; body: string; tone: "ieee" | "amber" | "crimson" | "purple" | "navy"; toConfirm?: boolean }[] = [
  { year: "2015", title: "The chapter is born", body: "IEEE RAS INSAT Student Branch Chapter is established in March 2015 at the National Institute of Applied Science and Technology, Tunis.", tone: "ieee" },
  { year: "2017", title: "First recognition", body: "Best RAS Student Chapter Poster Award at IEEE TSYP, Sousse.", tone: "amber" },
  { year: "2018", title: "Outstanding chapter", body: "Outstanding Student Branch Chapter Award from the IEEE Tunisia Section, and Runner-Up in Region 8 Educational Activities.", tone: "crimson" },
  { year: "2019", title: "Chapter of the Year, Region 8", body: "IEEE Region 8 Student Branch Chapter of the Year, large chapter category — Valencia.", tone: "purple" },
  { year: "2020", title: "Innovation under pressure", body: "Winner of the 24h Innovation Challenge at ENICarthage. Summer School brings members together for intensive hands-on training.", tone: "amber" },
  { year: "2022", title: "EUROBOT begins", body: "First participation in the EUROBOT qualifications — a yearly commitment ever since. TICAD Best Project Award.", tone: "ieee" },
  { year: "2023–24", title: "National Robotics Week grows", body: "Bronze (NRW 4.0, 2023) then Silver (NRW 5.0, 2024) Darrel Chong Student Activity Awards. 2024 Tunisia RAS SBC Award of the Year.", tone: "crimson" },
  { year: "2025", title: "Bringing the NXP Cup to Tunisia", body: "The chapter organises the NXP Cup Tunisian Qualifications — a national qualification it brought to Tunisia and ran two years in a row. 2025 Tunisia RAS Student Branch Chapter Award of the Year.", tone: "navy" },
  { year: "2026", title: "On the world stage", body: "Best IEEE RAS Student Branch Chapter Award at ICRA 2026, Vienna. National Robotics Week reaches its 8th edition, and the chapter organises Tunisia's first Micromouse competition as part of NRW 8.0.", tone: "amber" },
];

export const awards: { year: string; title: string; by: string; kind: "Chapter" | "Event" | "Project"; toConfirm?: boolean; flagship?: boolean }[] = [
  { year: "2026", title: "Best IEEE RAS Student Branch Chapter Award", by: "ICRA 2026, Vienna", kind: "Chapter", flagship: true },
  { year: "2025", title: "Tunisia RAS SBC Award of the Year", by: "IEEE RAS Tunisia", kind: "Chapter" },
  { year: "2024", title: "Tunisia RAS SBC Award of the Year", by: "IEEE RAS Tunisia", kind: "Chapter" },
  { year: "2024", title: "Silver Darrel Chong Award — NRW 5.0", by: "IEEE Student Activities", kind: "Event" },
  { year: "2023", title: "Bronze Darrel Chong Award — NRW 4.0", by: "IEEE Student Activities", kind: "Event" },
  { year: "2022", title: "TICAD Best Project Award", by: "TICAD", kind: "Project" },
  { year: "2020", title: "Winner — 24h Innovation Challenge", by: "ENICarthage", kind: "Project" },
  { year: "2019", title: "Student Branch Chapter of the Year", by: "IEEE Region 8", kind: "Chapter" },
  { year: "2018", title: "Outstanding Student Branch Chapter Award", by: "IEEE Tunisia Section", kind: "Chapter" },
  { year: "2018", title: "Runner-Up, Region 8 Educational Activities", by: "IEEE Region 8", kind: "Chapter" },
  { year: "2017", title: "Best RAS Student Chapter Poster Award", by: "IEEE TSYP, Sousse", kind: "Chapter" },
];

/** `role` is explicit about organising vs competing. Only verified years are in `years`. */
export const competitions: { name: string; role: string; detail: string; tone: string; years: string; photo?: Photo; yearsToConfirm?: string }[] = [
  { name: "NXP Cup", role: "Organiser — Tunisian qualification", detail: "We brought the NXP Cup qualification to Tunisia and organised the national qualification for two consecutive years.", tone: "bg-ieee text-paper", years: "Two consecutive editions, incl. 2025", yearsToConfirm: "Which other year besides 2025?", photo: photos.nxpTeam },
  { name: "EUROBOT", role: "Competitor — every year since 2022", detail: "Our teams design autonomous robots for each season's new rules, take part and qualify every year.", tone: "bg-amber text-ink", years: "2022 → today", photo: photos.eurobotTeam },
  { name: "Micromouse", role: "Organiser — Tunisia's first", detail: "We organised the first Micromouse competition in Tunisia at NRW 8.0: tiny robots mapping an unknown maze and racing to its centre. The next edition will be announced soon.", tone: "bg-crimson text-paper", years: "NRW 8.0 · 2026", photo: photos.micromouse },
];

export type Flagship = { slug: string; name: string; tagline: string; body: string; facts: string[]; tone: string; toConfirm?: boolean };
export const flagships: Flagship[] = [
  { slug: "nrw", name: "National Robotics Week", tagline: "Tunisia's robotics congress", body: "Organised by IEEE RAS INSAT every June in Tunis, NRW gathers around 350 students for competitions, hands-on workshops, conferences and keynote sessions. Edition 3.1 ran under the theme “Robots beyond the limits”; NRW 4.0 and 5.0 earned Bronze and Silver Darrel Chong Awards.", facts: ["Competitions", "Workshops", "Conferences", "Keynotes"], tone: "bg-purple text-paper" },
  // Internal only — names known, but no description, format or dates supplied yet. Not rendered.
  { slug: "odyssey", name: "RAS Odyssey", tagline: "Initiative", body: "", facts: [], tone: "bg-navy text-paper", toConfirm: true },
  { slug: "robocraft", name: "RoboCraft", tagline: "Initiative", body: "", facts: [], tone: "bg-amber text-ink", toConfirm: true },
  { slug: "innoweek", name: "InnoWeek", tagline: "Initiative", body: "", facts: [], tone: "bg-crimson text-paper", toConfirm: true },
];

/** NRW editions with verified details only. */
export const nrwEditions: { edition: string; detail: string }[] = [
  { edition: "3.1", detail: "“Robots beyond the limits”" },
  { edition: "4.0", detail: "Bronze Darrel Chong Award · 2023" },
  { edition: "5.0", detail: "Silver Darrel Chong Award · 2024" },
  { edition: "8.0", detail: "8th edition · 2026 · Tunisia's first Micromouse" },
];

/** Distinguished NRW speakers named by the chapter. Titles/affiliations deliberately omitted. */
export const nrwSpeakers: Photo[] = [photos.speakerKoubaa, photos.speakerKhatib, photos.speakerBicchi];

/**
 * Current executive bureau — names and positions exactly as supplied by the chapter.
 * `expanded` only spells out the abbreviation; it adds no responsibilities.
 * `photo`: add the real bureau group photograph here when available, e.g.
 *   import bureauPhoto from "@/assets/ras/photos/bureau.webp";
 *   photo: { src: bureauPhoto, alt: "The 2026 executive bureau of IEEE RAS INSAT", caption: "Executive bureau" }
 */
export const currentBoard: { mandate: string; photo?: Photo; members: { name: string; role: string; expanded?: string; portrait?: PortraitNo }[] } = {
  mandate: "Current executive bureau",
  members: [
    { name: "Mohamed Baccouche", role: "RAS SBC Chair", portrait: 6 },
    { name: "Yasmin Loukil", role: "RAS SBC VCTA", expanded: "Vice Chair, Technical Activities", portrait: 7 },
    { name: "Tasnim Daly", role: "RAS SBC VCMA", expanded: "Vice Chair, Membership Activities", portrait: 4 },
    { name: "Senda Derouiche", role: "RAS Secretary", portrait: 2 },
    { name: "Fatma Messai", role: "RAS SBC CTreso", expanded: "Chapter Treasurer", portrait: 5 },
    { name: "Loua Klai", role: "RAS SBC Logistics Manager", portrait: 3 },
    { name: "Belkis Ghedir", role: "RAS SBC Media", portrait: 1 },
  ],
};

/** Board shown on the previous website (2021/2022 mandate). Archive only — not the current board. */
export const pastBoard = {
  mandate: "2021–2022",
  members: [
    { name: "Mohamed Taher Bazzazi", role: "Chairman" },
    { name: "Emna Ben Othmen", role: "Vice Chairwoman" },
    { name: "Ahmed Barnat", role: "Training Manager" },
    { name: "Donia Hamada", role: "Media Manager" },
    { name: "Rim Besbes", role: "Treasurer & Sponsoring Manager" },
    { name: "Rim Chihi", role: "General Secretary" },
    { name: "Meryem Soltani", role: "Human Resources Manager" },
  ],
};

export const projectsPortfolio = [
  { name: "24h Innovation Challenge entry", kind: "Autonomous robotics", body: "Autonomous robotics project that won the ENICarthage Innovation Challenge in 2020." },
  { name: "EUROBOT robots", kind: "Mobile robotics", body: "A new autonomous robot every season since 2022, designed from scratch for that year's rules.", photo: photos.eurobotTeam },
  { name: "Line-follower robots", kind: "Internal competition", body: "Built by members for the chapter's internal competitions — sensors, motors and a lot of jumper wires.", photo: photos.internalRobots },
  // Internal only — award is listed in Achievements; project details not supplied. Not rendered.
  { name: "TICAD Best Project", kind: "Project", body: "", toConfirm: true },
] as { name: string; kind: string; body: string; image?: string; photo?: Photo; toConfirm?: boolean }[];

export const partnershipOptions = [
  { k: "Sponsorship", d: "Support National Robotics Week and our flagship events, with visibility to hundreds of engineering students." },
  { k: "Technical collaboration", d: "Co-develop projects or prototypes with our teams on real problems from your field." },
  { k: "Workshops & talks", d: "Run a training session or keynote and meet motivated future engineers early." },
  { k: "Challenges", d: "Sponsor or design a competition challenge around your technology." },
  { k: "Equipment", d: "Provide boards, sensors, tools or components that go straight into student robots." },
  { k: "Event partnership", d: "Partner on competitions such as Micromouse, NXP Cup qualifications or EUROBOT preparation." },
];
