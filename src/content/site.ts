/**
 * Central, editable content for the IEEE RAS INSAT website.
 *
 * Publishing rule: anything flagged `toConfirm` / `resultsToConfirm` / `internal` is kept here
 * as source information only and is NEVER rendered on the public site. To publish it, verify
 * it with the chapter and remove the flag.
 */
import heroVideo from "@/assets/ras/hero.mp4";
import ieeeday from "@/assets/ras/ieeeday.webp";
import raspberry from "@/assets/ras/raspberry-workshop.webp";
import ss1 from "@/assets/ras/summer-school-1.webp";
import ss2 from "@/assets/ras/summer-school-2.webp";
import teamGroup from "@/assets/ras/team-group.webp";
import teamBg from "@/assets/ras/team-bg.webp";
import tb1 from "@/assets/ras/tb-1.webp";
import tb3 from "@/assets/ras/tb-3.webp";
import tb5 from "@/assets/ras/tb-5.webp";
import tb8 from "@/assets/ras/tb-8.webp";
import tb12 from "@/assets/ras/tb-12.webp";
import a2017 from "@/assets/ras/award-2017.webp";
import a2018 from "@/assets/ras/award-2018.webp";
import a2019 from "@/assets/ras/award-2019.webp";
import a2020 from "@/assets/ras/award-2020.webp";
import rasLogoWhite from "@/assets/ras/ras-logo-white.png";
import rasLogo from "@/assets/ras/ras-logo.png";
import nrwLogo from "@/assets/ras/nrw-logo.png";

// Photos supplied by the chapter (Nov 2026), optimised copies of the originals.
import icra2026 from "@/assets/ras/photos/icra-2026.webp";
import eurobotTeam from "@/assets/ras/photos/eurobot-team.webp";
import nxpTeam from "@/assets/ras/photos/nxp-cup-2025-team.webp";
import nxpRobots from "@/assets/ras/photos/nxp-cup-2025-robots.webp";
import nrw8Community from "@/assets/ras/photos/nrw8-community.webp";
import nrw7Celebration from "@/assets/ras/photos/nrw7-celebration.webp";
import nrw8Logo from "@/assets/ras/photos/nrw8-logo.webp";
import koubaa from "@/assets/ras/photos/speaker-anis-koubaa.webp";
import khatib from "@/assets/ras/photos/speaker-oussama-khatib.webp";
import bicchi from "@/assets/ras/photos/speaker-antonio-bicchi.webp";
import membersWithRobot from "@/assets/ras/photos/members-with-robot.webp";
import internalTeam from "@/assets/ras/photos/internal-competition-team.webp";
import internalCrowd from "@/assets/ras/photos/internal-competition-crowd.webp";
import internalRobots from "@/assets/ras/photos/internal-competition-robots.webp";
import integrationRas from "@/assets/ras/photos/integration-day-ras.webp";
import integrationIeee from "@/assets/ras/photos/integration-day-ieee.webp";
import openWorkDay from "@/assets/ras/photos/open-work-day.webp";
import solidworks from "@/assets/ras/photos/solidworks-workshop.webp";
import summer3d from "@/assets/ras/photos/summer-school-3d-printing.webp";
import workshopSession from "@/assets/ras/photos/workshop-session.webp";
import micromouse from "@/assets/ras/photos/micromouse-nrw8.webp";
import rasLogoColor from "@/assets/ras/ras-insat-logo-color.png";

export const media = {
  heroVideo: heroVideo,
  heroPoster: raspberry,
  rasLogoWhite: rasLogoWhite,
  rasLogo: rasLogo,
  rasLogoColor,
  nrwLogo: nrwLogo,
  nrw8Logo,
};

/** `orientation` lets layouts pick an aspect ratio that never crops people out. */
export type Photo = { src: string; alt: string; caption: string; orientation?: "portrait" | "landscape" | "square" };

export const photos = {
  teamGroup: { src: teamGroup, alt: "Around thirty IEEE RAS INSAT members posing together at Orange Digital Center", caption: "The chapter at Orange Digital Center", orientation: "landscape" },
  /** Nearly all-black frame — kept as an asset, not used on the site. */
  teamBg: { src: teamBg, alt: "", caption: "", orientation: "landscape" },
  ieeeday: { src: ieeeday, alt: "Members smiling inside an Instagram photo frame on IEEE Day", caption: "IEEE Day", orientation: "portrait" },
  raspberry: { src: raspberry, alt: "Instructor leading a Raspberry Pi workshop in a classroom", caption: "Raspberry Pi workshop, 2019", orientation: "landscape" },
  ss1: { src: ss1, alt: "Students working around tables during Summer School", caption: "Summer School", orientation: "landscape" },
  ss2: { src: ss2, alt: "Members presenting a robotics stand with trophies", caption: "Summer School showcase", orientation: "landscape" },
  tb1: { src: tb1, alt: "Members playing a blindfold game outdoors", caption: "Team building", orientation: "landscape" },
  tb3: { src: tb3, alt: "Members during a blindfolded challenge under the trees", caption: "Team building", orientation: "landscape" },
  tb5: { src: tb5, alt: "Two members facing each other during an outdoor game", caption: "Team building", orientation: "landscape" },
  tb8: { src: tb8, alt: "A line of blindfolded members guided through a park", caption: "Trust exercise", orientation: "landscape" },
  tb12: { src: tb12, alt: "Members gathered in a circle on the grass", caption: "Team building", orientation: "landscape" },

  icra2026: { src: icra2026, alt: "Four IEEE RAS INSAT members at ICRA 2026 in Vienna holding the award plaque and the Tunisian flag", caption: "ICRA 2026 · Vienna", orientation: "square" },
  eurobotTeam: { src: eurobotTeam, alt: "The EUROBOT team in matching black shirts holding two Tunisian flags in an airport departures hall", caption: "EUROBOT team, ready to fly", orientation: "landscape" },
  nxpTeam: { src: nxpTeam, alt: "Three participants smiling, one holding an autonomous robot car with a camera mast", caption: "NXP Cup Tunisian Qualifications 2025", orientation: "landscape" },
  nxpRobots: { src: nxpRobots, alt: "A row of competition robot cars lined up on a table, each with its team name card", caption: "NXP Cup 2025 robots, ready for inspection", orientation: "portrait" },
  nrw8Community: { src: nrw8Community, alt: "Large group photo of participants holding prize cheques in front of the NRW 8.0 screen", caption: "NRW 8.0 · challenge winners and participants", orientation: "landscape" },
  nrw7Celebration: { src: nrw7Celebration, alt: "Participants cheering and clapping as a result is announced at National Robotics Week", caption: "NRW 7.0 · the moment results are announced", orientation: "square" },
  speakerKoubaa: { src: koubaa, alt: "Anis Koubaa speaking at a lectern on the National Robotics Week stage", caption: "Anis Koubaa", orientation: "square" },
  speakerKhatib: { src: khatib, alt: "Oussama Khatib seated on stage during a National Robotics Week session", caption: "Oussama Khatib", orientation: "landscape" },
  speakerBicchi: { src: bicchi, alt: "Antonio Bicchi giving a keynote in front of a slide about embodied intelligence", caption: "Antonio Bicchi", orientation: "landscape" },
  membersWithRobot: { src: membersWithRobot, alt: "Six members posing together, two of them holding up a small robot", caption: "Members and their robot", orientation: "landscape" },
  internalTeam: { src: internalTeam, alt: "Three members posing in front of a brick wall with their spider-themed robot", caption: "Internal competition", orientation: "portrait" },
  internalCrowd: { src: internalCrowd, alt: "Members watching a robot run on the competition track", caption: "Internal competition · watching the run", orientation: "portrait" },
  internalRobots: { src: internalRobots, alt: "Line-follower robots lined up on a table, the closest one labelled RAW3A", caption: "Internal competition robots", orientation: "portrait" },
  integrationRas: { src: integrationRas, alt: "Chapter members introducing themselves on stage at Integration Day", caption: "Integration Day", orientation: "portrait" },
  integrationIeee: { src: integrationIeee, alt: "A full amphitheatre of new students during Integration Day", caption: "Integration Day · a full amphitheatre", orientation: "portrait" },
  openWorkDay: { src: openWorkDay, alt: "Members discussing an electronics project around a table", caption: "Open Work Day", orientation: "landscape" },
  solidworks: { src: solidworks, alt: "Students following a SolidWorks session on their laptops", caption: "SolidWorks workshop", orientation: "portrait" },
  summer3d: { src: summer3d, alt: "A member presenting a 3D printer to seated participants", caption: "Summer School · 3D printing", orientation: "portrait" },
  micromouse: { src: micromouse, alt: "A competitor kneeling beside the Micromouse maze as his robot runs, a race timer on the big screen behind", caption: "Micromouse · NRW 8.0, 2026", orientation: "landscape" },
  workshopSession: { src: workshopSession, alt: "Three participants smiling at the camera during a laptop workshop", caption: "Hands-on workshop", orientation: "landscape" },
} satisfies Record<string, Photo>;

/** Figures shown on the previous ras-insat.ieee.tn site. UNVERIFIED — internal only, never rendered. */
export const stats = [
  { value: 100, prefix: "+", label: "Competitions", note: "Participations across national & international contests", toConfirm: true },
  { value: 70, prefix: "+", label: "Workshops", note: "Hands-on technical sessions", toConfirm: true },
  { value: 20, prefix: "+", label: "Awards", note: "Chapter & team recognitions", toConfirm: true },
];

/** Public figures — each one is supplied by the chapter or visible on a supplied document. */
export const keyFigures = [
  { value: 2015, label: "Founded", note: "March 2015, at INSAT Tunis", plain: true },
  { value: 8, label: "Editions of National Robotics Week", note: "NRW 8.0 took place in 2026" },
  { value: 350, prefix: "~", label: "Students at each NRW", note: "Competitions, workshops & keynotes" },
  { value: 2, label: "NXP Cup Tunisian qualifications organised", note: "Two consecutive years" },
] as { value: number; label: string; note: string; prefix?: string; plain?: boolean }[];

export const domains = [
  { code: "01", slug: "mobile-robotics", name: "Mobile Robotics", short: "Wheels, tracks & legs", body: "Designing robots that perceive, plan and move through the real world — from line followers to competition-grade autonomous platforms.", shape: "wheels" },
  { code: "02", slug: "embedded-pcb", name: "Embedded Systems & PCB Design", short: "Firmware meets copper", body: "Microcontrollers, sensors, custom boards and the firmware that brings them to life. We route our own PCBs and debug at the signal level.", shape: "chip" },
  { code: "03", slug: "vision-edge-ai", name: "Computer Vision & Edge AI", short: "Machines that see", body: "Cameras, neural networks and on-device inference — giving robots the ability to recognise, track and decide in real time.", shape: "eye" },
  { code: "04", slug: "mechanical-mechatronics", name: "Mechanical Design & Mechatronics", short: "CAD to chassis", body: "Modelling, prototyping and fabricating the bodies of our machines, where mechanics, electronics and software meet.", shape: "gear" },
  { code: "05", slug: "autonomous-control", name: "Autonomous Systems & Control", short: "Closing the loop", body: "PID, state estimation and motion planning — the mathematics that lets a robot hold a line, balance or reach a goal on its own.", shape: "loop" },
] as const;

export type DomainShape = (typeof domains)[number]["shape"];

/** Competitions on the home page. `role` distinguishes organising from competing. Results per season still to be supplied. */
export const projects: { name: string; domain: string; role: string; body: string; photo?: Photo; resultsToConfirm?: boolean }[] = [
  { name: "NXP Cup", domain: "Autonomous Systems & Control", role: "We organise the Tunisian qualification", body: "Autonomous model cars race a track using a camera and NXP microcontrollers. IEEE RAS INSAT brought the national qualification to Tunisia and organised it two years in a row.", photo: photos.nxpRobots, resultsToConfirm: true },
  { name: "EUROBOT", domain: "Mobile Robotics", role: "Our teams compete every year", body: "Each season brings new rules and a new autonomous robot to design, build and take head to head against other teams. Our teams take part and qualify every year.", photo: photos.eurobotTeam, resultsToConfirm: true },
  { name: "Micromouse", domain: "Embedded Systems & PCB Design", role: "We organised Tunisia's first", body: "A tiny autonomous robot must map an unknown maze and find the fastest path to its centre. IEEE RAS INSAT organised Tunisia's first Micromouse competition at NRW 8.0 in 2026 — the next edition will be announced soon.", photo: photos.micromouse, resultsToConfirm: true },
];

/** Verified from award certificates published on the previous site. */
export const milestones: { year: string; title: string; body: string; image?: string }[] = [
  { year: "2015", title: "Chapter founded at INSAT", body: "IEEE RAS INSAT Student Branch Chapter is established in March 2015." },
  { year: "2017", title: "Best RAS Student Chapter Poster Award", body: "Awarded at IEEE TSYP, Sousse, December 2017.", image: a2017 },
  { year: "2018", title: "Outstanding Student Branch Chapter Award", body: "Presented by the IEEE Tunisia Section for exemplary achievements during 2018.", image: a2018 },
  { year: "2019", title: "Region 8 Student Branch Chapter of the Year", body: "IEEE Region 8 award, large chapter category — Valencia, October 2019.", image: a2019 },
  { year: "2020", title: "Winner — Innovation Challenge E4H", body: "Won at ENICarthage, January 2020, with an autonomous robotics project.", image: a2020 },
];

/** The flagship achievement. `text` is the chapter's own wording — publish verbatim. */
export const icraAward = {
  title: "Best IEEE RAS Student Branch Chapter Award",
  event: "ICRA 2026",
  place: "Vienna, Austria",
  year: "2026",
  photo: photos.icra2026,
  text: `A moment we'll never forget.

At ICRA 2026, IEEE RAS INSAT stood on the world stage and received the Best IEEE RAS Student Branch Chapter Award.

More than an award, this recognition represents years of dedication, passion, and countless hours of hard work. It reflects the commitment of generations of members who believed in building something bigger than themselves.

We are incredibly proud to represent INSAT and Tunisia on the international stage, showing that ambition backed by determination knows no boundaries.

To everyone who contributed, supported us, and believed in our journey: this achievement belongs to you, too.

🇹🇳❤️`,
};

/** Confirmed partners only — add official names + logos here once the chapter confirms them. */
export const partners: { name: string; logo: string; url?: string }[] = [];

export const contact = {
  address: "676 INSAT Centre Urbain Nord BP, Tunis Cedex 1080",
  /** From the previous site; not confirmed as an official chapter line — internal only, not rendered. */
  phone: "58 945 105",
  email: "ieee.ras.insat@gmail.com",
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/INSAT.RAS" },
  { label: "Instagram", href: "https://www.instagram.com/ieee_ras_insat/" },
];

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/events", label: "Events" },
  { to: "/impact", label: "Impact" },
  { to: "/contact", label: "Contact" },
] as const;

/**
 * Events archive (workshops & community life). Competitions and NRW have their own sections.
 * `date` is only set when verified; unverified dates live in `dateToConfirm` and are not shown.
 */
export type EventItem = {
  slug: string;
  name: string;
  kind: "Workshop" | "Community";
  role: "Organised by us" | "We took part";
  cadence?: string;
  date?: string;
  dateToConfirm?: string;
  body: string;
  photos: Photo[];
};
export const events: EventItem[] = [
  { slug: "summer-school", name: "Summer School", kind: "Workshop", role: "Organised by us", dateToConfirm: "2020 (first photos)", body: "An intensive programme of hands-on technical training: members build, test and present projects together — from robotics stands to 3D printing.", photos: [photos.summer3d, photos.ss1, photos.ss2] },
  { slug: "technical-workshops", name: "Technical workshops", kind: "Workshop", role: "Organised by us", body: "Hands-on sessions where every participant works on their own laptop or board — including CAD with SolidWorks.", photos: [photos.solidworks, photos.workshopSession] },
  { slug: "open-work-day", name: "Open Work Day", kind: "Workshop", role: "Organised by us", body: "An open session to sit down with the chapter, bring an idea or a broken circuit, and work on it with other members.", photos: [photos.openWorkDay] },
  { slug: "raspberry", name: "Raspberry Pi Workshop", kind: "Workshop", role: "Organised by us", date: "2019", body: "A technical session introducing members to the Raspberry Pi, Linux and connected hardware.", photos: [photos.raspberry] },
  { slug: "integration-day", name: "Integration Day", kind: "Community", role: "Organised by us", body: "New students meet the chapter: the team introduces itself on stage in front of a full amphitheatre.", photos: [photos.integrationIeee, photos.integrationRas] },
  { slug: "ieee-day", name: "IEEE Day", kind: "Community", role: "Organised by us", body: "Celebrating IEEE worldwide with the INSAT community — games, photos and good company.", photos: [photos.ieeeday] },
  { slug: "team-building", name: "Team Building", kind: "Community", role: "Organised by us", body: "Outdoor challenges and trust games that turn members into teammates.", photos: [photos.tb1, photos.tb3, photos.tb5, photos.tb8, photos.tb12] },
];

export const joinFaq = [
  { q: "Who can join?", a: "IEEE RAS INSAT is a student chapter at INSAT. Students curious about robotics, automation or engineering are welcome — no prior experience needed to start learning." },
  { q: "Do I need to be an IEEE member?", a: "Chapter membership is linked to IEEE and IEEE RAS membership. Write to us for the current membership steps." },
  { q: "When does recruitment open?", a: "Recruitment is announced each year on our Instagram and Facebook pages. Send us a message and we'll let you know when the next call opens." },
  { q: "Can I join without technical skills?", a: "Yes. Besides technical teams, the chapter needs people for event organisation, logistics, communication, design and partnerships." },
];
