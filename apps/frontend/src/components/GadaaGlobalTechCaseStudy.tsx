import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import styles from "./GadaaGlobalTechCaseStudy.module.css";

type Props = {
  project: Project;
  previous: Project;
  next: Project;
};

type ScreenshotProps = {
  src: string;
  alt: string;
  step: string;
  title: string;
  caption: string;
  priority?: boolean;
};

function Screenshot({ src, alt, step, title, caption, priority = false }: ScreenshotProps) {
  return (
    <figure className={styles.screenshot}>
      <div className={styles.screenshotFrame}>
        <Image
          src={src}
          alt={alt}
          width={1349}
          height={768}
          sizes="(max-width: 767px) 100vw, (max-width: 1180px) 90vw, 1180px"
          quality={85}
          priority={priority}
          className={styles.screenshotImage}
        />
      </div>
      <figcaption className={styles.screenshotCaption}>
        <span>{step}</span>
        <div>
          <strong>{title}</strong>
          <p>{caption}</p>
        </div>
      </figcaption>
    </figure>
  );
}

const retailNeeds = [
  ["Discover", "Make products easy to browse, search, and compare."],
  ["Keep organized", "Maintain clear product details, pricing, and stock."],
  ["Process orders", "Move a customer request into a reliable store workflow."],
  ["Support staff", "Give the team practical tools for orders and inventory."],
];

const checkoutFlow = [
  ["01", "Re-check", "Validate current prices, quantities, and available stock on the server."],
  ["02", "Persist", "Save the order and its items in PostgreSQL, with a reference and status."],
  ["03", "Notify", "Send an order update through the Telegram Bot API to a configured chat."],
];

const operations = [
  ["Orders", "Overview and status updates"],
  ["Products", "Catalog and inventory management"],
  ["Stock", "Adjustments and low-stock monitoring"],
  ["Access", "Staff invitations and role-based permissions"],
];

const technologyGroups = [
  { label: "Application", items: "Next.js · React · TypeScript · Tailwind CSS" },
  { label: "Data", items: "Supabase PostgreSQL · Prisma ORM" },
  { label: "Operations", items: "Telegram Bot API · Vercel" },
];

export default function GadaaGlobalTechCaseStudy({ project, previous, next }: Props) {
  return (
    <article className={`case-study ${styles.caseStudy}`}>
      <header className={styles.hero}>
        <div className="projects-shell">
          <Link href="/projects" className="case-study__back">
            <span aria-hidden="true">←</span> Back to Projects
          </Link>

          <div className={styles.heroIntro}>
            <div>
              <p className={styles.flagshipLabel}>
                <span>Flagship / 01</span> Independent portfolio project
              </p>
              <h1>
                Gadaa Global
                <em>Technologies</em>
              </h1>
              <p className={styles.heroSummary}>
                Electronics commerce, from product discovery to stock-checked, pay-later ordering.
              </p>
              <p className={styles.independenceNote}>
                Independently developed and inspired by electronics retail workflows; not commissioned by or built for Gadaa Global Technologies.
              </p>
              <div className={styles.heroActions}>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="home-button home-button--primary">
                    Live Demo <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="home-button home-button--secondary">
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>

            <dl className={styles.heroFacts}>
              <div><dt>Project type</dt><dd>Full-stack electronics commerce</dd></div>
              <div><dt>Role</dt><dd>Independent end-to-end development</dd></div>
              <div><dt>Order model</dt><dd>Pay later · pickup or delivery</dd></div>
            </dl>
          </div>

          <figure className={styles.heroScreenshot}>
            <Image
              src="/projects/gadaa-global-tech/home_page.png"
              alt="Gadaa Global Technologies storefront homepage with category navigation, product search, and featured electronics"
              width={1349}
              height={768}
              priority
              sizes="(max-width: 767px) 100vw, 90vw"
              className={styles.screenshotImage}
            />
            <figcaption><span>Storefront / 01</span> The customer-facing electronics storefront</figcaption>
          </figure>
        </div>
      </header>

      <div className={`projects-shell ${styles.content}`}>
        <section className={`${styles.section} ${styles.problem}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>01 / Business problem</p>
            <h2>Retail needs a clear path from product to order.</h2>
            <p>Four practical needs shaped the platform’s scope.</p>
          </div>
          <div className={styles.needList}>
            {retailNeeds.map(([title, detail], index) => (
              <div className={styles.needRow} key={title}>
                <span>0{index + 1}</span>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.customerJourney}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>02 / Customer experience</p>
            <h2>See the journey. <em>Then place the order.</em></h2>
            <p>Real storefront screenshots show catalog discovery, product details, cart, and checkout.</p>
          </div>

          <div className={styles.discoveryRow}>
            <div className={styles.featureCopy}>
              <span className={styles.featureIndex}>01</span>
              <h3>Find the right product</h3>
              <p>Search, categories, filtering, and sorting help customers move through the catalog.</p>
            </div>
            <Screenshot
              src="/projects/gadaa-global-tech/product_catalog.png"
              alt="Electronics catalog with search, price and category filters, product cards, and sorting controls"
              step="01"
              title="Product catalog"
              caption="Search and filters bring a large catalog into focus."
            />
          </div>

          <div className={styles.productRow}>
            <Screenshot
              src="/projects/gadaa-global-tech/product_detail.png"
              alt="Electronics product detail page with image gallery, current price, availability, quantity, and purchase actions"
              step="02"
              title="Product details"
              caption="Current price, stock, and product information sit together."
            />
            <div className={styles.featureCopy}>
              <span className={styles.featureIndex}>02</span>
              <h3>Know what is available</h3>
              <p>Dynamic product pages pair specifications with live pricing and stock verification.</p>
              <ul className={styles.inlineFeatures}>
                <li>Guest cart and wishlist</li>
                <li>Stock-aware quantities</li>
                <li>Pickup or delivery details</li>
              </ul>
            </div>
          </div>

          <div className={styles.orderScreens}>
            <Screenshot
              src="/projects/gadaa-global-tech/cart.png"
              alt="Shopping cart showing product quantities, saved items, stock counts, and order subtotal"
              step="03"
              title="Cart"
              caption="Review quantities, stock, and the current order total."
            />
            <Screenshot
              src="/projects/gadaa-global-tech/checkout.png"
              alt="Checkout review with customer details, pickup selection, pay-later option, and order summary"
              step="04"
              title="Pay-later checkout"
              caption="Customer details and fulfillment are confirmed before placing an order. No online payment processing is claimed or shown."
            />
          </div>
        </section>

        <section className={`${styles.section} ${styles.workflow}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>03 / Order processing</p>
            <h2>Every order is checked against the database.</h2>
            <p>Server-side validation keeps checkout tied to current catalog data.</p>
          </div>
          <div className={styles.workflowSteps}>
            {checkoutFlow.map(([number, title, detail]) => (
              <div className={styles.workflowStep} key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.operationsSection}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>04 / Store operations</p>
            <h2>Useful controls for the people running the store.</h2>
            <p>Staff capabilities are shown as an implementation summary, not a simulated dashboard.</p>
          </div>
          <div className={styles.operationsList}>
            {operations.map(([title, detail], index) => (
              <div className={styles.operationRow} key={title}>
                <span>0{index + 1}</span>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.technical}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionNumber}>05 / Technical implementation</p>
            <h2>A storefront connected to its operational data.</h2>
            <p>Next.js server functionality, managed data, and staff authentication support the order lifecycle.</p>
          </div>

          <div className={styles.architecture} aria-label="Application architecture">
            <div className={styles.architectureNode}><span>01</span><strong>Storefront & staff tools</strong><small>Next.js · React</small></div>
            <span className={styles.architectureArrow} aria-hidden="true">→</span>
            <div className={styles.architectureNode}><span>02</span><strong>Server-side workflows</strong><small>TypeScript · validation</small></div>
            <span className={styles.architectureArrow} aria-hidden="true">→</span>
            <div className={styles.architectureNode}><span>03</span><strong>Prisma ORM</strong><small>Queries · persistence</small></div>
            <span className={styles.architectureArrow} aria-hidden="true">→</span>
            <div className={styles.architectureNode}><span>04</span><strong>Supabase PostgreSQL</strong><small>Catalog · orders · stock</small></div>
          </div>

          <div className={styles.integrationLine}>
            <span>Supabase Auth / staff invitations</span>
            <span>Telegram Bot API / order alerts</span>
            <span>Vercel / deployment</span>
          </div>

          <div className={styles.techGroups}>
            {technologyGroups.map((group) => (
              <div key={group.label}>
                <span>{group.label}</span>
                <p>{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.outcome}`}>
          <div>
            <p className={styles.sectionNumber}>06 / Contribution</p>
            <h2>Independent build. <em>Full-stack ownership.</em></h2>
          </div>
          <div className={styles.outcomeCopy}>
            <p>
              Built independently as a portfolio project inspired by electronics retail needs. Gadaa Global Technologies did not commission the work, and this is not presented as its official website.
            </p>
            <p>
              The work demonstrates customer commerce, database-backed order rules, inventory operations, staff access, and integrated notifications in one project.
            </p>
          </div>
        </section>

        <nav className={styles.projectNavigation} aria-label="Project navigation">
          <Link href={`/projects/${previous.slug}`}>
            <span>Previous project</span>
            <strong>← {previous.title}</strong>
          </Link>
          <Link href={`/projects/${next.slug}`}>
            <span>Next project</span>
            <strong>{next.title} →</strong>
          </Link>
        </nav>
      </div>
    </article>
  );
}
