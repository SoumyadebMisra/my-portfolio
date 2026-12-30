import Head from 'next/head';
import About from '../components/About';
import Contact from '../components/Contact';
import Main from '../components/Main';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Achievements from '../components/Achievements';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Soumyadeb Misra | AI Engineer</title>
        <meta name="google-site-verification" content="QVHGmtyp4DLqHqEIOsIKAylgktdmHIhXzEg-0dbtPaY" />
        <meta
          name='description'
          content='Soumyadeb Misra, Software Engineer at Gupshup in Gurgaon, India. I build RAG pipelines, LLM agents, and real-time voice AI. Explore DocTrail and my AI engineering work.'
        />
        <meta name='keywords' content='Soumyadeb Misra, AI Engineer, Applied AI, RAG, LLM Agents, Voice AI, Python, FastAPI, LangGraph, Gupshup, DocTrail' />
        <meta name='author' content='Soumyadeb Misra' />
        <meta property='og:title' content='Soumyadeb Misra | AI Engineer' />
        <meta property='og:description' content='RAG, LLM agents, and real-time voice AI. Explore my work at Gupshup and my DocTrail project.' />
        <meta property='og:type' content='website' />
        <link rel='canonical' href='https://soumyadeb-misra.vercel.app' />
        <link rel='icon' href='/fav.png' />
      </Head>
      <Main />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Achievements />
      <Contact />
    </div>
  );
}
