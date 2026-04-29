import Hero        from '../components/Hero';
import About       from '../components/About';
import Departments from '../components/Departments';
import Facilities  from '../components/Facilities';
import Gallery     from '../components/Gallery';
import Placements  from '../components/Placements';
import Contact     from '../components/Contact';
import Footer      from '../components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Departments />
      <Facilities />
      <Gallery />
      <Placements />
      <Contact />
      <Footer />
    </main>
  );
}
