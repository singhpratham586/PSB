import { ArrowUpRight, FileText, Download, ArrowRight } from 'lucide-react'
import { chapters, links } from '../app/content'

export function Github() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" width="21" height="21">
      <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.57.11.78-.25.78-.55v-2.17c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.73-1.55-2.57-.29-5.28-1.28-5.28-5.73 0-1.26.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.2 1.19A11 11 0 0 1 12 6.31c.99 0 1.98.13 2.9.39 2.21-1.5 3.18-1.19 3.18-1.19.64 1.6.24 2.78.12 3.07.74.81 1.19 1.85 1.19 3.11 0 4.46-2.71 5.44-5.3 5.73.42.36.79 1.07.79 2.16v3.17c0 .3.21.67.8.55A11.6 11.6 0 0 0 12 .7Z" />
    </svg>
  )
}
export function Socials() {
  return (
    <div className="socials flex items-center">
      <a target="_blank" rel="noopener noreferrer" href={links.github}>
        <Github />
        GitHub
        <ArrowUpRight />
      </a>
      <i />
      <a target="_blank" rel="noopener noreferrer" href={links.linkedin}>
        <svg aria-hidden width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2Q0 0 2 0M3.6 9h3.6v11.5H3.6ZM5.4 3.3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 1 0 0-4.2M9.5 9v11.5H13v-5.7q0-2.8 2.2-2.8 2 0 2 2.7v5.8h3.6v-6.6q0-5.2-4.2-5.2-2.6 0-3.7 1.9V9Z"
          />
        </svg>
        LinkedIn
        <ArrowUpRight />
      </a>
    </div>
  )
}
export function Resume({ download = false }: { download?: boolean }) {
  return (
    <a
      className="btn glass magnet"
      href={links.resume}
      target="_blank"
      rel="noopener"
      download={download || undefined}
    >
      {download ? <Download /> : <FileText />}
      {download ? 'Download Resume' : 'View Resume'}
    </a>
  )
}
export function Heading({ index }: { index: number }) {
  const c = chapters[index]
  return (
    <div className="heading">
      <p className="eyebrow">
        <span />0{index + 1} &nbsp; / &nbsp; {index === 5 ? 'Recognition' : c.name}
      </p>
      <h2 id={c.id + '-title'}>{c.title}</h2>
    </div>
  )
}
export function Hero() {
  return (
    <div className="hero-wrap">
      <div className="hero-copy">
        <p className="eyebrow">
          <span />
          Software Development Engineer
        </p>
        <h1 tabIndex={-1} id="home-title">
          Pratham
          <br />
          Singh Bisht<em>.</em>
        </h1>
        <p className="intro">
          I build backend systems and financial software, from trading engines to AI-assisted payment
          recovery.
        </p>
        <div className="hero-actions flex flex-wrap">
          <a className="btn primary magnet" href="#projects">
            Explore My Work <ArrowRight />
          </a>
          <Resume />
        </div>
      </div>
      <div className="hero-foot">
        <Socials />
        <a href="#about" className="scroll-link">
          Scroll to explore
          <span />
        </a>
      </div>
    </div>
  )
}
