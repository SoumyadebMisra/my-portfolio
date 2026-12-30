import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineBriefcase, HiOutlineChevronRight } from 'react-icons/hi';

const experiences = [
  {
    company: 'Gupshup',
    role: 'Software Engineer I',
    location: 'Gurgaon, India',
    period: 'July 2024 – Present',
    highlights: [
      {
        title: 'Real-Time Voice AI',
        description:
          'Co-developed a voice AI SDK using Node.js and WebSockets. Tuned audio chunk sizes to keep end-to-end latency below 800 ms at 100 concurrent calls in production and verified stability at 400 concurrent calls in stress tests.',
      },
      {
        title: 'RAG for Incident Triage',
        description:
          'Embedded production microservice logs across four severity levels (ERROR, WARN, INFO, DEBUG). Each ERROR event triggered a vector search for related logs to ground an LLM’s root-cause analysis.',
      },
      {
        title: 'LLM Agents for Incident Remediation',
        description:
          'Built two LLM agents. One opened merge requests, and the other ran automated tests and checked logs for regressions. Human approval gated deployment to one canary server, which had to stay healthy for 24 hours before a wider rollout.',
      },
      {
        title: 'Platform Reliability',
        description:
          'Automated FreeSWITCH recovery with Python health checks and SIP test calls, helping sustain 99.9% uptime on the voice platform.',
      },
      {
        title: 'API and Infrastructure Optimization',
        description:
          'Cut bulk phone number allocation API latency by 30% through SQL optimization. Migrated customer workloads to isolated Kubernetes pods on Amazon EKS, reducing the infrastructure footprint by 66% with no downtime.',
      },
    ],
    techs: ['Python', 'Node.js', 'RAG', 'LLM Agents', 'WebSockets', 'FreeSWITCH', 'PostgreSQL', 'AWS EKS'],
  },
];

const Experience = () => {
  return (
    <div id='experience' className='w-full py-24 relative'>
      <div className='particles' />
      <div className='max-w-[1240px] mx-auto px-4 relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className='uppercase text-sm tracking-[0.3em] text-accent-primary font-medium mb-2'>
            Experience
          </p>
          <h2 className='section-heading'>Where I&apos;ve Worked</h2>
        </motion.div>

        <div className='mt-12 relative'>
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className='relative pl-14'
            >
              {/* Timeline line */}
              <div className='timeline-line' />
              {/* Timeline dot */}
              <div className='timeline-dot' />

              <div className='glass-card p-8'>
                {/* Header */}
                <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6'>
                  <div>
                    <div className='flex items-center gap-3 mb-1'>
                      <HiOutlineBriefcase className='text-accent-primary' size={22} />
                      <h3 className='text-2xl font-bold text-slate-900 dark:text-white'>{exp.company}</h3>
                    </div>
                    <p className='text-lg text-accent-primary dark:text-accent-glow font-medium'>{exp.role}</p>
                    <p className='text-sm text-slate-600 dark:text-slate-400 mt-1'>{exp.location}</p>
                  </div>
                  <div className='mt-2 sm:mt-0'>
                    <span className='tech-pill text-sm'>{exp.period}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className='space-y-4'>
                  {exp.highlights.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                      viewport={{ once: true }}
                      className='flex items-start gap-3'
                    >
                      <HiOutlineChevronRight className='text-accent-primary mt-1.5 flex-shrink-0' size={14} />
                      <div>
                        <h4 className='text-slate-900 dark:text-white font-semibold'>{item.title}</h4>
                        <p className='text-slate-700 dark:text-slate-400'>{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className='flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-200 dark:border-dark-500'>
                  {exp.techs.map((tech, i) => (
                    <span key={i} className='tech-pill'>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
