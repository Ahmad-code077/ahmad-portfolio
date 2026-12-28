import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Hero } from '@/components/sections/Hero';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Education } from '@/components/sections/Education';
import { Booking } from '@/components/sections/Booking';
import { JsonLd } from '@/components/JsonLd';
import { CONTENT_UPDATED, PERSON_ID, SITE_URL, WEBSITE_ID } from '@/lib/site';

// Marks the home page as a profile page about one person (Google ProfilePage rich result).
const profilePage = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: SITE_URL,
  dateModified: CONTENT_UPDATED,
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: { '@id': PERSON_ID },
};

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-36 pb-28">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Booking />
      </main>
      <Footer />
      <JsonLd data={profilePage} />
    </>
  );
}
