import { Capabilities } from "@/components/site/capabilities";
import { Contact, Faq, Footer } from "@/components/site/closing";
import { Header } from "@/components/site/header";
import { Hero, Ticker } from "@/components/site/hero";
import { Process, Services } from "@/components/site/services";
import { Team } from "@/components/site/team";
import { Work } from "@/components/site/work";

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Capabilities />
        <Work />
        <Services />
        <Process />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
