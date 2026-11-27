import type { Metadata } from 'next'
import Link from 'next/link'
import { FileText, Github, Linkedin } from 'lucide-react'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Michele Tarantino, senior data engineer in Milan, and the independent projects behind Hyperboola. CV, skills and contacts.',
  alternates: { canonical: '/about' },
}

const skills = [
  ['Data platform', 'Databricks, Delta Lake, Unity Catalog, Delta Live Tables, Workflows, Asset Bundles'],
  ['Processing', 'Apache Spark (PySpark), Python, SQL'],
  ['Cloud', 'Azure Data Factory, Data Lake Storage, Synapse, Key Vault'],
  ['Practices', 'ETL/ELT, Medallion architecture, CI/CD, Git, data quality and governance'],
  ['Side projects', 'Flutter/Dart, React / Next.js, Vercel'],
]

const heading = 'text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.025em]'

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-8 md:pt-16">
        <h1 className="text-[clamp(2.75rem,7vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
          Hi, I’m Michele.
        </h1>
        <div className="mt-8 space-y-5 text-[19px] text-haze">
          <p>
            I’m a senior data engineer based in Milan. I started in 2020 as an intern and have worked on Azure and,
            since 2023, Databricks projects: ETL/ELT pipelines, Lakehouse architecture, governance with Unity Catalog
            and automated deployment. I’m a Databricks Certified Data Engineer Associate.
          </p>
          <p>
            Hyperboola is the name I use for my independent projects. It isn’t a company: it’s where I build things on
            my own, like the game OOrbit and the data pipeline Aperidata, to learn by shipping and to keep my skills
            sharp outside of client work.
          </p>
          <p>
            The code is public on GitHub. I use AI tools as part of my workflow, and I’m happy to walk through the
            architecture and the decisions behind any of these projects.
          </p>
          <p className="text-ink">
            I’m open to senior data engineering roles, including opportunities in Ticino, Switzerland.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={SITE.cv}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-lilac px-6 font-semibold text-lilac-ink transition-[filter] hover:brightness-105"
          >
            <FileText size={18} aria-hidden="true" /> Download CV (PDF)
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Linkedin size={18} aria-hidden="true" /> LinkedIn
          </a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Github size={18} aria-hidden="true" /> GitHub
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <h2 className={heading}>Skills</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {skills.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[160px,1fr] sm:gap-6">
              <dt className="text-[15px] text-dim">{k}</dt>
              <dd className="text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-28 pt-16 sm:px-8">
        <h2 className={heading}>Projects</h2>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          <li className="py-5">
            <Link href="/oorbit" className="link text-[19px] font-semibold">
              OOrbit
            </Link>
            <p className="mt-1 text-haze">A one-tap space game for iPhone, built with Flutter and Dart.</p>
          </li>
          <li className="py-5">
            <Link href="/aperidata" className="link text-[19px] font-semibold">
              Aperidata
            </Link>
            <p className="mt-1 text-haze">
              A Python pipeline that turns ISTAT open data into daily posts: validation, charts and video.
            </p>
          </li>
          <li className="py-5">
            <a href={SITE.websiteRepo} target="_blank" rel="noopener noreferrer" className="link text-[19px] font-semibold">
              This website
            </a>
            <p className="mt-1 text-haze">Next.js and Tailwind on Vercel. The source is on GitHub.</p>
          </li>
        </ul>
      </section>
    </>
  )
}
