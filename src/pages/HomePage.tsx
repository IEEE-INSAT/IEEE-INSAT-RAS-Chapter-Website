import { Hero } from "@/components/home/Hero";
import { Community, IcraHighlight, JoinCta, Numbers, Projects, RoboticsWeek, TechUniverse, Timeline, WhoWeAre } from "@/components/home/Sections";
import { usePageMeta, type PageMeta } from "@/lib/page-meta";

const meta: PageMeta = {
  title: "IEEE RAS INSAT — Engineering Intelligence, Building What's Next",
  description: "IEEE Robotics and Automation Society INSAT Student Branch Chapter: robotics projects, competitions, workshops and a community of builders in Tunis.",
  ogTitle: "IEEE RAS INSAT — Engineering Intelligence",
  ogDescription: "Robotics projects, competitions, workshops and a community of builders at INSAT, Tunis.",
};

export function HomePage() {
  usePageMeta(meta);
  return (
    <>
      <Hero />
      <IcraHighlight />
      <WhoWeAre />
      <Numbers />
      <TechUniverse />
      <Projects />
      <Timeline />
      <RoboticsWeek />
      <Community />
      <JoinCta />
    </>
  );
}
