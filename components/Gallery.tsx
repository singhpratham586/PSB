'use client'
import { useEffect, useRef, useState } from 'react'
import {
  Braces,
  BrainCircuit,
  Server,
  PanelsTopLeft,
  Database,
  Cloud,
  ArrowUpRight,
  ArrowRight,
  X,
  Plus,
  Minus,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { projects, skills } from '../app/content'
import { Github } from './Details'

const icons = [Braces, BrainCircuit, Server, PanelsTopLeft, Database, Cloud]

export function Skills() {
  const [selected, set] = useState(-1)
  const reduced = useReducedMotion()
  return (
    <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {skills.map(({ name, items, detail }, i) => {
        const Icon = icons[i],
          open = selected === i
        return (
          <button
            key={name}
            className="skill tilt"
            aria-expanded={open}
            onClick={() => set(open ? -1 : i)}
          >
            <span className="flex items-center justify-between">
              <Icon size={27} strokeWidth={1.45} />
              {open ? <Minus /> : <Plus />}
            </span>
            <strong>{name}</strong>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                className="skill-detail"
                key={String(open)}
                transition={{ duration: reduced ? 0 : 0.22 }}
                initial={{ opacity: 0, y: reduced ? 0 : 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {open ? detail : items}
              </motion.span>
            </AnimatePresence>
          </button>
        )
      })}
    </div>
  )
}

export function Gallery() {
  const [project, set] = useState<number | null>(null)
  return (
    <>
      <div className="project-grid grid grid-cols-1 md:grid-cols-3">
        {projects.map((p, i) => (
          <button key={p.name} aria-haspopup="dialog" onClick={() => set(i)} className="project tilt">
            <span className="thumbnail">
              <img
                loading="lazy"
                width="1440"
                height="910"
                src={'/projects/' + p.image + '.webp'}
                alt={p.alt}
              />
            </span>
            <span className="project-copy">
              <span className="project-type">{p.type}</span>
              <strong>{p.name}</strong>
              <span className="summary">{p.summary}</span>
              <span className="read">
                View case study <ArrowUpRight size={17} />
              </span>
            </span>
          </button>
        ))}
      </div>
      {project !== null && (
        <CaseStudy
          index={project}
          close={() => set(null)}
          next={() => set((project + 1) % projects.length)}
        />
      )}
    </>
  )
}

function CaseStudy({ index, close, next }: { index: number; close: () => void; next: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const p = projects[index]
  const screenshot = p.detailImage ?? p.image
  useEffect(() => {
    const dialog = ref.current!,
      lastFocus = document.activeElement as HTMLElement
    dialog.showModal()
    document.documentElement.classList.add('modal-open')
    return () => {
      dialog.close()
      document.documentElement.classList.remove('modal-open')
      lastFocus?.focus({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    ref.current?.scrollTo(0, 0)
    ref.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [index])
  return (
    <dialog
      ref={ref}
      aria-labelledby="project-name"
      data-lenis-prevent
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="dialog-inner">
        <button className="close-case" aria-label="Close case study" onClick={close}>
          <X />
        </button>
        <div className="case-body" key={index}>
          <p className="eyebrow">
            <span />
            Project 0{index + 1} &nbsp; / &nbsp; {p.date}
          </p>
          <h2 id="project-name">{p.name}</h2>
          <p>{p.summary}</p>
          <div className="case-links">
            <a className="btn glass" href={p.repo} target="_blank" rel="noreferrer">
              <Github />
              Repository
            </a>
            {p.demo && (
              <a
                className="btn primary"
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                aria-describedby={p.demoNote ? 'demo-note' : undefined}
              >
                Live demo <ArrowUpRight />
              </a>
            )}
          </div>
          {p.demoNote && <p id="demo-note">{p.demoNote}</p>}
          <a
            href={'/projects/' + screenshot + '.webp'}
            target="_blank"
            rel="noreferrer"
            aria-label={'Open ' + p.name + ' screenshot at full size'}
          >
            <img src={'/projects/' + screenshot + '.webp'} alt={p.detailAlt ?? p.alt} />
          </a>
          <h3>The problem</h3>
          <p>{p.problem}</p>
          <h3>Architecture</h3>
          <p>{p.architecture}</p>
          <ol className="flow" aria-label="Data flow">
            {p.flow.map(([name, tech], i) => (
              <li key={name}>
                <b>{name}</b>
                {tech}
                {i < p.flow.length - 1 && <ArrowRight size={16} />}
              </li>
            ))}
          </ol>
          <h3>Key features</h3>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <h3>Engineering challenge</h3>
          <p>{p.challenge}</p>
          <h3>Technology</h3>
          <p>{p.stack.join(' · ')}</p>
          <button className="next-case" onClick={next}>
            Next project &nbsp; / &nbsp; {projects[(index + 1) % projects.length].name} <ArrowRight />
          </button>
        </div>
      </div>
    </dialog>
  )
}
