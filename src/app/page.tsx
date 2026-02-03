import Techstack from '@/components/landing/Techstack';
import Container from '../components/common/Container';
import Hero from '../components/landing/Hero';
import About from '../components/landing/About';
import Projects from '@/components/landing/Projects';
import PersonalLife from '@/components/landing/PersonalLife';
import { Experience } from '@/components/landing/Experience';
import { ContactBlock } from '@/components/landing/Contact';

export default function Page() {
  return (
     <Container className="min-h-screen py-14">
      <Hero />
      <About/>
      <Experience/>
      <Techstack/>
      <Projects/>
      <PersonalLife/>
      <ContactBlock/>
    </Container>
  )
}
