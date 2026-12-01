import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { PageHero, Block, H2 } from "@/components/site/PageHero";
import { SectionTag } from "@/components/site/motion-bits";
import { RasLink } from "@/components/site/RasButton";
import { Gallery } from "@/components/site/Gallery";
import { events, media, photos, socials, type Photo } from "@/content/site";
import { allPhotos, flagships, nrwEditions, nrwSpeakers } from "@/content/pages";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — IEEE RAS INSAT" },
      { name: "description", content: "National Robotics Week, the NXP Cup Tunisian Qualifications, Tunisia's first Micromouse, EUROBOT, internal competitions, workshops and community events of IEEE RAS INSAT." },
      { property: "og:title", content: "Events — IEEE RAS INSAT" },
      { property: "og:description", content: "What IEEE RAS INSAT organises, where its teams compete, and the archive of workshops and community events." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Events,
});

const jump = [
  { href: "#nrw", label: "National Robotics Week" },
  { href: "#competitions", label: "Competitions" },
  { href: "#archive", label: "Workshops & community" },
  { href: "#gallery", label: "Gallery" },
];

function Events() {
  return (
    <>
      <PageHero n="02" label="Events" title="Where the community meets the machines." intro="Congresses, competitions, workshops and the moments in between — what we organise, and where our teams compete." tone="purple">
        <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2 label-mono">
          {jump.map((j) => <a key={j.href} href={j.href} className="border-2 border-paper px-3 py-2 hover:bg-amber hover:text-ink">{j.label}</a>)}
        </nav>
        <p className="mt-8 max-w-2xl text-sm text-paper/80">
          New dates are announced first on{" "}
          {socials.map((s, i) => (
            <span key={s.label}>
              {i > 0 && " and "}
              <a href={s.href} target="_blank" rel="noreferrer" className="font-semibold underline decoration-2 underline-offset-4 hover:text-gold">{s.label}</a>
            </span>
          ))}.
        </p>
      </PageHero>
      <Nrw />
      <Competitions />
      <Archive />
      <Workshops />
      <Block id="gallery" className="bg-paper">
        <SectionTag n="E">Event galleries</SectionTag>
        <H2 className="mt-6 mb-10">Proof it happened.</H2>
        <Gallery items={allPhotos} />
      </Block>
    </>
  );
}

function Badge({ children, tone = "paper" }: { children: string; tone?: "paper" | "amber" | "ieee" | "gold" | "outline" }) {
  const t = { paper: "bg-paper text-ink", amber: "bg-amber text-ink", ieee: "bg-ieee text-paper", gold: "bg-gold text-ink", outline: "border-current" }[tone];
  return <span className={cn("inline-block border-2 border-ink px-2 py-1 label-mono !text-[0.62rem] font-bold", t)}>{children}</span>;
}

function Figure({ p, className, imgClass }: { p: Photo; className?: string; imgClass?: string }) {
  return (
    <figure className={cn("border-2 border-ink bg-paper p-1.5 text-ink", className)}>
      <img src={p.src} alt={p.alt} loading="lazy" className={cn("w-full object-cover", imgClass)} />
      <figcaption className="px-0.5 pt-1.5 label-mono !text-[0.6rem]">{p.caption}</figcaption>
    </figure>
  );
}

/* A — NATIONAL ROBOTICS WEEK */
function Nrw() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const nrw = flagships[0]!;
  return (
    <section id="nrw" ref={ref} className="scroll-mt-20 overflow-hidden border-b-2 border-ink bg-ink py-24 text-paper">
      <motion.p style={{ x }} aria-hidden className="whitespace-nowrap font-display text-[clamp(4rem,12vw,10rem)] font-extrabold leading-none tracking-tighter text-purple">NRW · NRW · NRW · NRW · NRW · NRW ·</motion.p>
      <div className="mx-auto mt-8 max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionTag n="A" className="text-gold">{`Flagship · ${nrw.tagline}`}</SectionTag>
            <h2 className="mt-6 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-extrabold leading-[0.9]">{nrw.name}</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="amber">Organised by us</Badge>
              <Badge>Annual · June</Badge>
              <Badge>Tunis</Badge>
              <Badge>~350 students</Badge>
            </div>
            <p className="mt-6 max-w-xl text-lg text-paper/85">{nrw.body}</p>
            <div className="mt-8 grid max-w-xl grid-cols-2 border-2 border-paper sm:grid-cols-4">
              {nrw.facts.map((f, i) => <div key={f} className={cn("border-paper p-3 text-center label-mono", i < 3 && "sm:border-r-2", i % 2 === 0 && "max-sm:border-r-2", i < 2 && "max-sm:border-b-2")}>{f}</div>)}
            </div>
          </div>
          <div className="lg:col-span-5">
            <figure className="border-2 border-paper bg-paper p-1.5 shadow-[10px_10px_0_0_var(--purple)]">
              <img src={media.nrw8Logo} alt="NRW 8.0 identity: a white abstract mark on an iridescent purple background" loading="lazy" className="aspect-square w-full object-cover" />
              <figcaption className="flex items-center justify-between px-0.5 pt-1.5 label-mono !text-[0.6rem] text-ink">
                <span>NRW 8.0 identity · 2026</span>
                <img src={media.nrwLogo} alt="National Robotics Week logo" className="h-5 w-auto" />
              </figcaption>
            </figure>
          </div>
        </div>

        <ol className="mt-12 flex flex-wrap gap-3 label-mono" aria-label="Editions">
          {nrwEditions.map((e) => (
            <li key={e.edition} className="border-2 border-gold px-3 py-2"><b className="text-gold">NRW {e.edition}</b> — {e.detail}</li>
          ))}
        </ol>

        <div className="mt-14 grid gap-4 md:grid-cols-12">
          <Figure p={photos.nrw8Community} className="md:col-span-8" imgClass="aspect-[16/9]" />
          <Figure p={photos.nrw7Celebration} className="md:col-span-4" imgClass="aspect-[16/9] object-[50%_30%] md:aspect-auto md:h-[calc(100%-1.5rem)]" />
        </div>

        <div className="mt-16">
          <p className="label-mono text-gold">Distinguished speakers at NRW</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {nrwSpeakers.map((s) => (
              <li key={s.caption}>
                <figure className="border-2 border-paper">
                  <img src={s.src} alt={s.alt} loading="lazy" className="aspect-[4/3] w-full object-cover object-[50%_30%]" />
                  <figcaption className="border-t-2 border-paper px-3 py-2 font-display text-xl font-bold">{s.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* B — COMPETITIONS (organised vs. contested) */
type Comp = { slug: string; name: string; role: "Organised by us" | "We compete"; when: string; next?: string; body: string; photos: Photo[]; tone: string };
const comps: Comp[] = [
  { slug: "nxp-cup", name: "NXP Cup Tunisian Qualifications", role: "Organised by us", when: "Two consecutive years · incl. 2025", tone: "bg-card", body: "IEEE RAS INSAT brought the NXP Cup national qualification to Tunisia and organised it two years in a row. Teams build autonomous model cars that read the track with a camera and race on NXP microcontrollers.", photos: [photos.nxpRobots, photos.nxpTeam] },
  { slug: "micromouse", name: "Micromouse", role: "Organised by us", when: "Tunisia's first · NRW 8.0, 2026", next: "Next edition announced soon", tone: "bg-amber", body: "We organised the first Micromouse competition in Tunisia, as part of NRW 8.0: tiny autonomous robots that map an unknown maze and race to its centre. The next edition will be announced soon.", photos: [photos.micromouse] },
  { slug: "eurobot", name: "EUROBOT", role: "We compete", when: "Every year since 2022", tone: "bg-paper", body: "EUROBOT is not organised by us — it's where our teams go to compete. Each season brings new rules and a new autonomous robot; our teams take part and qualify every year.", photos: [photos.eurobotTeam] },
  { slug: "internal", name: "Internal competitions", role: "Organised by us", when: "For chapter members", tone: "bg-card", body: "Members build their own robots — line followers among them — and race them against each other.", photos: [photos.internalTeam, photos.internalRobots, photos.internalCrowd] },
];

function Competitions() {
  return (
    <section id="competitions" className="scroll-mt-20 border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-7xl px-6 pt-24">
        <SectionTag n="B">Competitions</SectionTag>
        <H2 className="mt-6 max-w-4xl">The ones we organise, and the ones we fight for.</H2>
        <div className="mt-6 flex flex-wrap gap-3 label-mono"><Badge tone="amber">Organised by us</Badge><Badge tone="ieee">We compete</Badge></div>
      </div>
      <div className="mt-12 border-t-2 border-ink">
        {comps.map((c, i) => (
          <article key={c.slug} id={c.slug} className={cn("scroll-mt-20 border-b-2 border-ink px-6 py-14 last:border-b-0", c.tone)}>
            <div className={cn("mx-auto grid max-w-7xl items-center gap-10", c.photos.length ? "lg:grid-cols-12" : "")}>
              <div className={cn(c.photos.length ? "lg:col-span-5" : "max-w-3xl", i % 2 === 1 && c.photos.length > 0 && "lg:order-2")}>
                <div className="flex flex-wrap gap-2"><Badge tone={c.role === "We compete" ? "ieee" : "amber"}>{c.role}</Badge><Badge>{c.when}</Badge>{c.next && <Badge tone="gold">{c.next}</Badge>}</div>
                <h3 className="mt-5 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold leading-[0.95] tracking-tight">{c.name}</h3>
                <p className="mt-4 max-w-xl text-lg">{c.body}</p>
              </div>
              {c.photos.length > 0 && (
                <div className={cn("grid gap-3 lg:col-span-7", c.photos.length === 2 && "items-start sm:grid-cols-[2fr_3fr]", c.photos.length === 3 && "grid-cols-2 sm:grid-cols-3")}>
                  {c.photos.map((p) => (
                    <Figure key={p.src} p={p} imgClass={p.orientation === "portrait" ? "aspect-[4/5]" : c.photos.length === 1 ? "aspect-[4/3]" : "aspect-[3/2]"} />
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* C — ARCHIVE: workshops & community life */
const kinds = ["All", "Workshop", "Community"] as const;
function Archive() {
  const [k, setK] = useState<(typeof kinds)[number]>("All");
  const list = events.filter((e) => k === "All" || e.kind === k);
  return (
    <Block id="archive" className="bg-card">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionTag n="C">Workshops & community</SectionTag>
          <H2 className="mt-6">The archive.</H2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events">
          {kinds.map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={cn("border-2 border-ink px-3 py-2 label-mono", k === x ? "bg-ink text-paper" : "bg-paper hover:bg-amber")}>{x === "Workshop" ? "Workshops" : x}</button>)}
        </div>
      </div>
      <ul className="mt-10 border-t-2 border-ink">
        <AnimatePresence initial={false}>
          {list.map((e) => (
            <motion.li layout key={e.slug} id={e.slug} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="group overflow-hidden border-b-2 border-ink">
              <div className="grid items-center gap-5 py-6 transition-colors group-hover:bg-paper md:grid-cols-[1fr_auto] md:px-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-ink px-2 py-0.5 label-mono !text-[0.6rem]">{e.kind}</span>
                    <span className="label-mono !text-[0.6rem] text-muted-foreground">{e.role}{e.date ? ` · ${e.date}` : ""}{e.cadence ? ` · ${e.cadence}` : ""}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold transition-transform group-hover:translate-x-2 md:text-3xl">{e.name}</h3>
                  <p className="mt-2 max-w-2xl text-muted-foreground">{e.body}</p>
                </div>
                <div className="flex -space-x-6 md:pr-4">
                  {e.photos.slice(0, 3).map((p, i) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className={cn("h-24 border-2 border-ink object-cover transition-transform group-hover:rotate-0", p.orientation === "portrait" ? "w-20" : "w-32", i % 2 ? "rotate-3" : "-rotate-3")} />)}
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Block>
  );
}

/* D — WORKSHOP TRACKS */
function Workshops() {
  const tracks = [
    { k: "Embedded & IoT", d: "Microcontrollers, sensors, Raspberry Pi, connected hardware." },
    { k: "Robotics", d: "Mobile robots, motors, control and competition preparation." },
    { k: "AI & Vision", d: "Computer vision and on-device intelligence for robots." },
    { k: "CAD & fabrication", d: "SolidWorks modelling and 3D printing — from sketch to part." },
    { k: "Soft skills", d: "Event organisation, communication and teamwork." },
  ];
  return (
    <section className="border-y-2 border-ink bg-ieee px-6 py-24 text-paper blueprint-grid">
      <div className="mx-auto max-w-7xl">
        <SectionTag n="D" className="text-amber">Workshops & training</SectionTag>
        <H2 className="mt-6 max-w-3xl">Open to all levels. You leave with something that works.</H2>
        <p className="mt-6 max-w-2xl text-paper/85">From the Raspberry Pi workshop to Summer School and NRW's hands-on sessions, our workshops are practical: you apply each skill as you learn it.</p>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {tracks.map((t, i) => (
            <motion.li key={t.k} whileHover={{ y: -6 }} className="border-2 border-paper bg-navy p-6">
              <p className="font-mono text-amber">$ track --{i + 1}</p>
              <h3 className="mt-3 font-display text-2xl font-bold">{t.k}</h3>
              <p className="mt-2 text-sm text-paper/80">{t.d}</p>
            </motion.li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-4">
          <RasLink to="/join">Join a workshop</RasLink>
          <RasLink to="/contact" variant="paper">Propose a session</RasLink>
        </div>
      </div>
    </section>
  );
}
