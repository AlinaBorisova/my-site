import {
  Header,
  Hero,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  ContactSection,
} from './components';

export default function App() {
  return (
    <div className="bg-background-dark font-display text-slate-100 min-h-screen">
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
