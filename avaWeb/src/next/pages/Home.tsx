import { About } from "../components/About";
import { ContactTeaser } from "../components/ContactTeaser";
import { Hero } from "../components/Hero";
import { HomeFaq } from "../components/HomeFaq";
import { Process } from "../components/Process";
import { Services } from "../components/Services";
import { TeamSection } from "../components/Team";
import { Work } from "../components/Work";

/*
  Order is the sales argument:
  promise (hero) -> proof (work) -> everything we do, small or big
  (services) -> why it's credible (people who solve the
  hardest problems) -> faces (team) -> low-risk process -> straight answers (FAQ) -> call to action.
*/
export function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Services />
      <About />
      <TeamSection />
      <Process />
      <HomeFaq />
      <ContactTeaser />
    </>
  );
}
