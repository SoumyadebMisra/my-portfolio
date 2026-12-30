import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { HiOutlineExternalLink } from 'react-icons/hi';
import campGroundsImg from '../public/assets/projects/campGrounds.png';
import connectImg from '../public/assets/projects/connect.png';
import scImg from '../public/assets/projects/sportsCorner.png';
import vidFestImg from '../public/assets/projects/vidFestSs.png';
import ProjectItem from './ProjectItem';

const docTrailRepo = 'https://github.com/SoumyadebMisra/DocTrail';
const docTrailRevision = '8b6334d664050c5bf2de3c8f5c190e1f12c0e6bc';
const docTrailDocs = docTrailRepo + '/blob/' + docTrailRevision + '/docs';
const docTrailTech = ['Python', 'FastAPI', 'LangGraph', 'MiniLM', 'Chroma', 'SQLite', 'React'];

const projects = [
  {
    title: 'Vid Fest',
    backgroundImg: vidFestImg,
    projectUrl: '/vidFest',
    liveUrl: 'https://vid-fest.vercel.app/',
    techs: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT Auth'],
  },
  {
    title: 'campGrounds',
    backgroundImg: campGroundsImg,
    projectUrl: '/campgrounds',
    liveUrl: 'https://campgrounds-eaz4.onrender.com/',
    techs: ['Express.js', 'MongoDB', 'Passport.js', 'Mapbox', 'Cloudinary'],
  },
  {
    title: 'Connect',
    backgroundImg: connectImg,
    projectUrl: '/connect',
    liveUrl: 'https://connectsm.netlify.app/',
    techs: ['React.js', 'Sanity.io', 'Tailwind CSS', 'Google Auth'],
  },
  {
    title: 'Sports Corner',
    backgroundImg: scImg,
    projectUrl: '/sc',
    liveUrl: 'https://sports-corner.000webhostapp.com/',
    techs: ['PHP', 'HTML', 'CSS', 'Bootstrap'],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Projects = () => {
  return (
    <div id='projects' className='w-full py-24 relative'>
      <div className='grid-dots absolute inset-0 opacity-20' />
      <div className='max-w-[1240px] mx-auto px-4 relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className='uppercase text-sm tracking-[0.3em] text-accent-primary font-medium mb-2'>
            Projects
          </p>
          <h2 className='section-heading'>What I&apos;ve Built</h2>
        </motion.div>

        <article className='glass-card mt-12 p-6 sm:p-8'>
          <div className='grid gap-8 lg:grid-cols-5 xl:gap-12'>
            <div className='lg:col-span-3'>
              <h3 className='text-3xl font-bold text-slate-900 dark:text-white'>DocTrail</h3>
              <p className='mt-1 font-medium text-indigo-700 dark:text-accent-glow'>
                Versioned RAG for documents and spreadsheets
              </p>
              <p className='mt-4 leading-relaxed text-slate-700 dark:text-slate-300'>
                Ask questions about files, compare saved versions, and open a cited passage, PDF page,
                or spreadsheet range in the version that supported the answer.
              </p>
              <p className='mt-3 leading-relaxed text-slate-700 dark:text-slate-300'>
                I combined MiniLM vector search with BM25 using reciprocal rank fusion. LangGraph
                routes document questions to hybrid search and exact spreadsheet calculations to
                SQLite, running both branches in parallel for mixed queries. Answer generation supports
                OpenAI, Gemini, and Ollama.
              </p>
              <ul aria-label='DocTrail tech stack' className='mt-5 flex flex-wrap gap-2'>
                {docTrailTech.map((tech) => (
                  <li key={tech} className='tech-pill text-xs'>{tech}</li>
                ))}
              </ul>
              <a
                className='mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 focus-visible:ring-2 focus-visible:ring-accent-glow'
                href={docTrailRepo + '/tree/' + docTrailRevision}
                target='_blank'
                rel='noreferrer'
              >
                <FaGithub aria-hidden='true' />
                View DocTrail source
              </a>
            </div>

            <div className='rounded-xl border border-slate-200 bg-slate-50/80 p-5 dark:border-dark-500 dark:bg-dark-900/50 lg:col-span-2'>
              <h4 className='font-semibold text-slate-900 dark:text-white'>Benchmarks</h4>
              <dl className='mt-4 grid grid-cols-2 gap-3'>
                <div>
                  <dt className='text-sm text-slate-600 dark:text-slate-400'>Precision@5</dt>
                  <dd className='mt-1 text-xl font-bold text-slate-900 dark:text-white'>86% to 96%</dd>
                </div>
                <div>
                  <dt className='text-sm text-slate-600 dark:text-slate-400'>Recall@5</dt>
                  <dd className='mt-1 text-xl font-bold text-slate-900 dark:text-white'>70% to 78%</dd>
                </div>
              </dl>
              <p className='mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300'>
                Hybrid search compared with vector search on 10 labeled Markdown queries.
              </p>
              <a
                className='mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 underline underline-offset-4 dark:text-accent-glow'
                href={docTrailDocs + '/format-retrieval-results.md'}
                target='_blank'
                rel='noreferrer'
              >
                Retrieval evaluation <HiOutlineExternalLink aria-hidden='true' />
              </a>
              <p className='mt-5 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-700 dark:border-dark-500 dark:text-slate-300'>
                Cut median latency by <strong>12%</strong> for policy lookup, <strong>70%</strong> for
                spreadsheet counts, and <strong>38%</strong> for mixed queries across 80 local warm runs
                per case, excluding model calls.
              </p>
              <a
                className='mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 underline underline-offset-4 dark:text-accent-glow'
                href={docTrailDocs + '/16-langgraph-orchestration.md'}
                target='_blank'
                rel='noreferrer'
              >
                Latency benchmark <HiOutlineExternalLink aria-hidden='true' />
              </a>
            </div>
          </div>
        </article>

        <motion.div
          className='grid md:grid-cols-2 gap-8 mt-12'
          variants={containerVariants}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={itemVariants}>
              <ProjectItem {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
