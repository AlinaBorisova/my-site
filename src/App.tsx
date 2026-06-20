import { useState } from 'react';
import {
  Header,
  Hero,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  ContactSection,
  PageLoader,
} from './components';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="bg-background-dark font-display text-slate-100 min-h-screen">
      {!loaded && <PageLoader onDone={() => setLoaded(true)} />}
      <Header />
      <main className="pt-[var(--main-pt)] pb-20 px-4 max-w-6xl mx-auto">
        <Hero />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  );
}
