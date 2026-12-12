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

export default function SmartDigitalMenuCaseStudy({
  project,
  previous,
  next,
}: Props) {
  return (
    <article className={`${styles.caseStudy} ${styles.smartMenu}`}>
      <header className={styles.hero}>
        <div className={styles.shell}>
          <Link href="/projects" className={styles.backLink}>← Back to Projects</Link>
          <div className={styles.heroIntro}>
            <div>
              <p className={styles.kicker}><span>{project.number} /</span> Restaurant ordering platform</p>
              <h1>{project.title}</h1>
              <p className={styles.heroSummary}>
                A QR-based menu and ordering flow, connected to live restaurant operations.
              </p>
              <div className={styles.actions}>
                {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="home-button home-button--primary">Live Demo ↗</a>}
                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="home-button home-button--secondary">GitHub ↗</a>}
              </div>
            </div>
            <dl className={styles.facts}>
              <div><dt>Role</dt><dd>Full-stack development</dd></div>
              <div><dt>Experience</dt><dd>QR ordering + staff dashboard</dd></div>
              <div><dt>Payment</dt><dd>Chapa · Test Mode verified</dd></div>
            </dl>
          </div>
          <Screenshot
            src="/projects/smart-digital-menu/cover.jpg"
            alt="Smart Digital Menu table QR stand, customer smartphone menu, and restaurant dashboard"
            title="Smart Digital Menu / 01"
            detail="A connected ordering experience for guests and restaurant staff."
            width={1024}
            height={576}
            priority
          />
        </div>
      </header>

      <div className={`${styles.shell} ${styles.content}`}>
        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>01 / The service challenge</p>
            <h2>Less waiting at the table. <em>Clearer work in the kitchen.</em></h2>
          </div>
          <div className={styles.editorialCopy}>
            <p>Paper menus and manual order-taking can slow service and leave staff without a live view of incoming orders.</p>
            <p>Guests scan a table QR code to browse and order; staff manage order status and menu availability from one dashboard.</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.storySection}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>02 / Guest ordering</p>
            <h2>Scan. Choose. <em>Send the order.</em></h2>
            <p className={styles.sectionNote}>A mobile-first journey keeps the menu close and the table context intact.</p>
          </div>
          <div className={styles.imagePair}>
            <Screenshot
              src="/projects/smart-digital-menu/customer-menu.png"
              alt="Customer mobile menu showing Golden Fork restaurant, food categories, and dishes"
              title="01 · Browse the menu"
              detail="Categories, dish imagery, and prices in a phone-first view."
              width={641}
              height={1280}
              portrait
            />
            <Screenshot
              src="/projects/smart-digital-menu/dish-order.png"
              alt="Dish detail modal for Burrata Bruschetta with quantity counter and Add to Order action"
              title="02 · Build the order"
              detail="Guests review a dish, adjust quantity, and add it to the cart."
              width={639}
              height={1280}
              portrait
            />
          </div>
          <div className={styles.featureStrip}>
            <div><span>01</span><strong>Table-linked QR access</strong><p>Open the restaurant menu without installing an app.</p></div>
            <div><span>02</span><strong>Cart and submission</strong><p>Review selections and send an order to the restaurant.</p></div>
            <div><span>03</span><strong>Order tracking</strong><p>Follow progress as staff update its preparation status.</p></div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.paymentSection}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>03 / Checkout</p>
            <h2>Payment integration, <em>verified in Test Mode.</em></h2>
          </div>
          <div className={styles.paymentLayout}>
            <Screenshot
              src="/projects/smart-digital-menu/chapa-checkout.png"
              alt="Chapa Test Mode checkout screen showing 32.80 ETB total, Telebirr, CBE Birr, and card options"
              title="Chapa checkout"
              detail="The integrated payment flow is verified in Chapa Test Mode."
              width={576}
              height={1152}
              portrait
            />
            <div className={styles.featureCopy}>
              <span className={styles.featureIndex}>CHECKOUT FLOW</span>
              <h3>Order details meet a clear payment step.</h3>
              <p>Guests submit their cart, then continue through the Chapa test checkout experience.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.dashboardSection}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>04 / Restaurant operations</p>
            <h2>A live view of the <em>work behind each order.</em></h2>
          </div>
          <Screenshot
            src="/projects/smart-digital-menu/admin-dashboard.png"
            alt="Restaurant operations dashboard showing Live Orders queue, table tickets, daily revenue, and preparation status actions"
            title="Operations dashboard"
            detail="Live order queues, preparation status updates, and menu and category management."
            width={1024}
            height={541}
          />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>05 / Technical implementation</p>
            <h2>A customer flow connected to <em>restaurant operations.</em></h2>
          </div>
          <div className={styles.technicalContent}>
            <div className={styles.architecture} aria-label="Smart Digital Menu technology flow">
              <span>Customer web app</span><b aria-hidden="true">→</b>
              <span>Express API</span><b aria-hidden="true">→</b>
              <span>PostgreSQL + Prisma</span>
            </div>
            <p className={styles.stackLine}>{project.technologies.map((technology) => technology.name).join(" · ")}</p>
            <div className={styles.contribution}>
              <strong>Full-stack contribution</strong>
              <p>Built the guest ordering experience, restaurant dashboard, API, and data model. The design keeps mobile ordering simple while making kitchen status visible.</p>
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
