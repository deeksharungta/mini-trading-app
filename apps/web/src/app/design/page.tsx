import type { Metadata } from 'next';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Section } from './section';
import { GROUPS } from './sections';
import { Sidebar } from './sidebar';

export const metadata: Metadata = {
  title: 'Design exploration',
  description: 'The app’s design, the choices behind it, and the ideas that were tried',
};

const LINKS = GROUPS.map(({ name, sections }) => ({
  name,
  sections: sections.map(({ id, title }) => ({ id, title })),
}));

export default function DesignPage() {
  return (
    <div className="min-h-dvh bg-page">
      <Header />
      <div className="lg:flex lg:items-start">
        <Sidebar groups={LINKS} />
        <main className="mx-auto max-w-6xl min-w-0 flex-1 px-4 pb-20 lg:px-8">
          <h1 className="pt-14 font-heading text-5xl font-bold text-brand">Design exploration</h1>
          <p className="max-w-prose pt-4 text-lg text-muted">
            The finished app, the choices behind it, and what was tried for each part. The examples
            can be pressed. Their prices are made up, and the chart shows the same ones as the app.
          </p>
          {GROUPS.flatMap(({ sections }) => sections).map(({ demo, ...section }) => (
            <Section key={section.id} {...section}>
              {demo}
            </Section>
          ))}
        </main>
      </div>
      <Footer />
    </div>
  );
}
