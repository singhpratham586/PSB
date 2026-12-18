import { ArrowUp, GraduationCap, MapPin, Award } from 'lucide-react'
import { chapters } from './content'
import { Hero, Heading } from '../components/Details'
import { Gallery, Skills } from '../components/Gallery'
import { Contact } from '../components/Contact'
import { Stage } from '../components/Stage'

function About() {
  return (
    <div className="about-copy">
      <p className="lead">
        I’m Pratham, a computer science student from Meerut with a particular interest in how money moves
        through software.
      </p>
      <p>
        I’m studying Computer Science and Engineering at SRM Institute of Science and Technology. My
        projects explore how to match orders, keep financial data private and recover failed payments.
      </p>
      <p>
        I want to build reliable financial systems and explore where AI and machine learning can help
        people make better decisions.
      </p>
      <div className="school">
        <GraduationCap />
        <div>
          <strong>B.Tech in Computer Science and Engineering</strong>
          <span>SRMIST · Delhi NCR Campus, Ghaziabad</span>
          <span>Aug 2023 – Aug 2027 &nbsp; / &nbsp; CGPA 7.35</span>
        </div>
      </div>
    </div>
  )
}
function Timeline() {
  return (
    <ol className="timeline">
      <li>
        <div className="date">Oct 2025 – Apr 2026</div>
        <h3>Social Media Lead</h3>
        <strong>Indian Society for Technical Education · SRMIST</strong>
        <p>
          I led hackathons and workshops on AI, machine learning and cybersecurity for 200+ students. I
          gathered structured feedback from 100+ participants to improve future sessions.
        </p>
        <p>
          For our institute’s web development and AI hackathon, I coordinated the event plan,
          sponsorships and work across teams.
        </p>
      </li>
      <li>
        <div className="date">Aug 2023 – Aug 2027</div>
        <h3>Computer Science and Engineering</h3>
        <strong>SRM Institute of Science and Technology</strong>
        <p className="flex items-center gap-2">
          <MapPin size={16} />
          Delhi NCR Campus, Ghaziabad
        </p>
      </li>
    </ol>
  )
}
function Recognition() {
  return (
    <div className="recognition">
      <div className="numbers">
        <p>
          <strong>
            200<span>+</span>
          </strong>
          Students engaged in ISTE events
        </p>
        <p>
          <strong>
            100<span>+</span>
          </strong>
          Participants shared feedback
        </p>
      </div>
      {[
        ['Smart Device & Mobile Emerging Technologies', 'Yonsei University', 'Dec 2025'],
        ['Networking', 'NVIDIA', 'Oct 2025'],
      ].map(([title, issuer, date]) => (
        <div className="credential" key={title}>
          <Award strokeWidth={1.4} />
          <div>
            <h3>{title}</h3>
            <p>
              {issuer} &nbsp; · &nbsp; {date}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
const sections = [Hero, About, Skills, Gallery, Timeline, Recognition, Contact]
export default function Home() {
  return (
    <>
      <a className="skip" href="#home-title">
        Skip to content
      </a>
      <Stage />
      <main>
        {chapters.map(({ id }, i) => {
          const Content = sections[i]
          return (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={id + '-title'}>
              <div className="frame">
                {i !== 0 && <Heading index={i} />}
                <Content />
                {id === 'contact' && (
                  <footer>
                    © Pratham Singh Bisht{' '}
                    <a href="#home">
                      Back to top <ArrowUp size={15} />
                    </a>
                  </footer>
                )}
              </div>
            </section>
          )
        })}
      </main>
    </>
  )
}
