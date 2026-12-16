import { Closing } from '@/home/closing';
import { Hero } from '@/home/hero/hero';
import { HowItWorks } from '@/home/how-it-works/how-it-works';
import { InTheBox } from '@/home/in-the-box';
import { ProjectHolds } from '@/home/project-holds';
import { Footer } from '@/shell/footer';

export const Home = () => (
  <>
    <main>
      <Hero />
      <ProjectHolds />
      <HowItWorks />
      <InTheBox />
      <Closing />
    </main>
    <Footer />
  </>
);
