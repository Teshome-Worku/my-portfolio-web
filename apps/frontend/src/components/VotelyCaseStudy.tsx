import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import styles from "./EditorialCaseStudy.module.css";

type Props = {
  project: Project;
  previous: Project;
  next: Project;
  relatedProjects: Project[];
};

type ScreenshotProps = {
  src: string;
  alt: string;
  title: string;
  detail: string;
  width: number;
  height: number;
  portrait?: boolean;
  priority?: boolean;
};

function Screenshot({
  src,
  alt,
  title,
  detail,
  width,
  height,
  portrait = false,
  priority = false,
}: ScreenshotProps) {
  return (
    <figure className={`${styles.figure} ${portrait ? styles.portrait : ""}`}>
      <div className={styles.imageFrame}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 80vw, 58vw"
          className={styles.image}
        />
      </div>
      <figcaption className={styles.caption}>
        <span>{title}</span>
        <p>{detail}</p>
      </figcaption>
    </figure>
  );
}

export default function VotelyCaseStudy({
  project,
  previous,
  next,
}: Props) {
  return (
    <article className={`${styles.caseStudy} ${styles.votely}`}>
      <header className={styles.hero}>
        <div className={styles.shell}>
          <Link href="/projects" className={styles.backLink}>← Back to Projects</Link>
          <div className={styles.heroIntro}>
            <div>
              <p className={styles.kicker}><span>{project.number} /</span> Online awards & voting platform</p>
              <h1>{project.title}</h1>
              <p className={styles.heroSummary}>
                Event management and public voting, with phone OTP verification through AfroMessage.
              </p>
              <div className={styles.actions}>
                {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="home-button home-button--primary">Live Demo ↗</a>}
                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="home-button home-button--secondary">GitHub ↗</a>}
              </div>
            </div>
            <dl className={styles.facts}>
              <div><dt>Role</dt><dd>Full-stack architecture</dd></div>
              <div><dt>Voting</dt><dd>Phone OTP · AfroMessage</dd></div>
              <div><dt>Integrity</dt><dd>Verified, deduplicated ballots</dd></div>
            </dl>
          </div>
          <Screenshot
            src="/projects/votely/cover.jpg"
            alt="Votely Online Awards & Voting Platform organizer dashboard and verified ballot interface"
            title="Votely / 01"
            detail="Organizer tools and a verified public ballot in one awards platform."
            width={1200}
            height={675}
            priority
          />
        </div>
      </header>

      <div className={`${styles.shell} ${styles.content}`}>
        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>01 / The trust problem</p>
            <h2>Organize the event. <em>Make each vote count once.</em></h2>
          </div>
          <div className={styles.editorialCopy}>
            <p>Public competitions need clear event controls and a voting process that can resist repeat ballots.</p>
            <p>Votely gives organizers event and nominee management while voters verify a phone number before submitting a ballot.</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.storySection}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>02 / Organizer operations</p>
            <h2>From event setup to <em>platform oversight.</em></h2>
            <p className={styles.sectionNote}>Separate organizer controls and administrator visibility support the competition lifecycle.</p>
          </div>
          <div className={styles.imagePair}>
            <Screenshot
              src="/projects/votely/organizer-dashboard.jpg"
              alt="Votely Organizer Dashboard showing competition metrics, event lifecycle tabs, and linkedin change maker of the year event"
              title="Organizer dashboard"
              detail="Manage awards, categories, nominees, and event status."
              width={1024}
              height={504}
            />
            <Screenshot
              src="/projects/votely/admin-oversight.jpg"
              alt="Votely Platform Oversight Dashboard showing Supabase PostgreSQL system core, registered organizers table, and security audit log"
              title="Administrator oversight"
              detail="Review organizer activity and the security audit trail."
              width={1024}
              height={532}
            />
          </div>
        </section>

        <section className={`${styles.section} ${styles.dashboardSection}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>03 / Public voting</p>
            <h2>Open standings, <em>verified ballots.</em></h2>
          </div>
          <div className={styles.publicVotingLayout}>
            <Screenshot
              src="/projects/votely/public-voting.jpg"
              alt="Votely public voting interface displaying live voting countdown timer, category filters, and nominee ranking cards"
              title="Public awards page"
              detail="Voters browse categories, nominees, and current standings."
              width={1024}
              height={528}
            />
            <div className={styles.featureCopy}>
              <span className={styles.featureIndex}>VOTER FLOW</span>
              <h3>One clear path from nominee to recorded vote.</h3>
              <p>Phone verification sits between nominee selection and ballot submission.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.storySection}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>04 / Phone verification</p>
            <h2>Verify the voter. <em>Confirm the ballot.</em></h2>
            <p className={styles.sectionNote}>The screenshots follow the flow from phone entry to SMS code and ballot confirmation.</p>
          </div>
          <div className={styles.verificationGrid}>
            <Screenshot
              src="/projects/votely/phone-verification-modal.jpg"
              alt="Votely mobile phone number input modal for OTP verification"
              title="01 · Phone number"
              detail="Enter the number used to verify the vote."
              width={1024}
              height={530}
            />
            <Screenshot
              src="/projects/votely/otp-modal.jpg"
              alt="Votely 6-digit SMS OTP verification modal with masked phone number"
              title="02 · OTP code"
              detail="Submit the six-digit code delivered by SMS."
              width={1024}
              height={536}
            />
            <Screenshot
              src="/projects/votely/afromessage-sms.jpg"
              alt="Actual AfroMessage verification SMS received on physical phone through ethio telecom"
              title="03 · SMS delivery"
              detail="AfroMessage delivers the verification message."
              width={460}
              height={1024}
              portrait
            />
            <Screenshot
              src="/projects/votely/vote-success-modal.png"
              alt="Votely Vote Successfully Recorded confirmation modal with cryptographic receipt reference"
              title="04 · Vote recorded"
              detail="A confirmation closes the submission flow."
              width={502}
              height={640}
              portrait
            />
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>05 / Integrity and results</p>
            <h2>Controls that protect <em>the competition lifecycle.</em></h2>
          </div>
          <div className={styles.featureRows}>
            <div><span>01</span><strong>Organizer access</strong><p>Authenticated organizers manage events, categories, and nominees.</p></div>
            <div><span>02</span><strong>Duplicate-vote prevention</strong><p>Server-side rules prevent another vote from the same verified phone in a category.</p></div>
            <div><span>03</span><strong>Administrator audit trail</strong><p>Platform oversight supports review of organizers and security-sensitive activity.</p></div>
            <div><span>04</span><strong>Winner finalization</strong><p>Voting closes with results finalized for the award categories.</p></div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>06 / Technical implementation</p>
            <h2>Event workflows backed by <em>verified data.</em></h2>
          </div>
          <div className={styles.technicalContent}>
            <div className={styles.featureStrip} aria-label="Votely technical components">
              <div><span>APPLICATION</span><strong>Next.js + TypeScript</strong><p>Organizer, administrator, and voter interfaces.</p></div>
              <div><span>DATA</span><strong>Supabase PostgreSQL + Prisma</strong><p>Competition and voting records.</p></div>
              <div><span>VERIFICATION</span><strong>AfroMessage SMS</strong><p>Phone OTP before ballot submission.</p></div>
            </div>
            <p className={styles.stackLine}>{project.technologies.map((technology) => technology.name).join(" · ")}</p>
            <div className={styles.contribution}>
              <strong>Full-stack contribution</strong>
              <p>Built organizer and administrator workflows, public voting, OTP verification, and the data rules for ballot integrity.</p>
            </div>
          </div>
        </section>

        <nav className={styles.projectNavigation} aria-label="Project navigation">
          <Link href={`/projects/${previous.slug}`}><span>Previous project</span><strong>← {previous.title}</strong></Link>
          <Link href={`/projects/${next.slug}`}><span>Next project</span><strong>{next.title} →</strong></Link>
        </nav>
        <Link href="/contact#contact-form" className={styles.contactLink}>Have a project in mind? Get in touch ↗</Link>
      </div>
    </article>
  );
}
