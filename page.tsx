import { HeroCarousel } from "./HeroCarousel";

const arts = [
  {
    number: "01",
    title: "Dance",
    copy: "Technique, movement, choreography, and confident expression—built into the rhythm of the school day.",
    image: "/images/school-life/arts-dance.jpg",
  },
  {
    number: "02",
    title: "Music",
    copy: "Students discover their voice through musicianship, ensemble work, and meaningful performance.",
    image: "/images/school-life/arts-music.jpg",
  },
  {
    number: "03",
    title: "Theater",
    copy: "From page to stage, young artists practice collaboration, presence, storytelling, and craft.",
    image: "/images/school-life/arts-theater.jpg",
  },
  {
    number: "04",
    title: "Visual Arts",
    copy: "A studio-minded program where observation, imagination, and technique turn ideas into original work.",
    image: "/images/school-life/arts-visual.jpg",
  },
];

const differentiators = [
  ["10:1", "maximum student–teacher ratio"],
  ["K–12", "a connected educational journey"],
  ["4", "arts disciplines from day one"],
  ["15 mi", "district busing radius"],
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <p>
          Admissions are open for 2026–2027
          <a href="https://mytads.com/" target="_blank" rel="noreferrer">
            Begin your application <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Canterbury Brook Academy home">
          <span className="brand-mark">CB</span>
          <span>
            <strong>Canterbury Brook</strong>
            <small>Academy of the Arts</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#academics">Academics</a>
          <a href="#arts">Arts</a>
          <a href="#experience">Experience</a>
          <a href="/reviews">Reviews</a>
          <a href="#about">About</a>
        </nav>
        <a className="nav-cta" href="#visit">
          Plan a visit
        </a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation">Menu</summary>
          <nav>
            <a href="#academics">Academics</a>
            <a href="#arts">Arts</a>
            <a href="#experience">Experience</a>
            <a href="/reviews">Reviews</a>
            <a href="#about">About</a>
            <a href="#visit">Plan a visit</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Independent K–12 School · Newburgh, NY</p>
          <h1>
            Where bright minds
            <br />
            <em>find their voice.</em>
          </h1>
          <p className="hero-intro">
            Rigorous academics. Immersive arts. A school where every student is
            known.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="https://mytads.com/" target="_blank" rel="noreferrer">
              Apply for admission <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#experience">
              Discover the CBA difference <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <HeroCarousel />
      </section>

      <section className="proof" aria-label="School highlights">
        {differentiators.map(([value, label]) => (
          <div key={value}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="intro-section" id="experience">
        <div className="section-tag">The CBA difference</div>
        <div>
          <h2>A school built around the child—not the other way around.</h2>
          <p>
            Every child has the ability to learn when given the right supports
            and the right program. At Canterbury Brook, small classes,
            growth-based assessment, social-emotional learning, and
            multisensory instruction make space for students to be known,
            challenged, and celebrated.
          </p>
          <a className="line-link" href="#about">
            Explore our approach <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="life-section" aria-labelledby="life-heading">
        <div className="life-heading">
          <div>
            <p className="eyebrow">Life at Canterbury Brook</p>
            <h2 id="life-heading">Learning, creating, and growing—together.</h2>
          </div>
          <p>
            School life here is active, expressive, and deeply connected.
            Students build skills through real experiences and build confidence
            by sharing them with one another.
          </p>
        </div>
        <div className="life-gallery">
          <figure className="life-photo">
            <img
              src="/images/school-life/gallery-wellness.jpg"
              alt="Canterbury Brook students practicing wellness together"
            />
            <figcaption>
              <strong>Whole-child wellness</strong>
              Time to pause, reset, and care for mind and body.
            </figcaption>
          </figure>
          <figure className="life-photo">
            <img
              src="/images/school-life/gallery-sign.jpg"
              alt="The Canterbury Brook Academy sign outside the school"
            />
            <figcaption>
              <strong>Proudly Canterbury Brook</strong>
              A creative home in the heart of Newburgh.
            </figcaption>
          </figure>
          <figure className="life-photo">
            <img
              src="/images/school-life/gallery-filmmaking.jpg"
              alt="Canterbury Brook students working on a film production"
            />
            <figcaption>
              <strong>Ideas in production</strong>
              Students learn by making, filming, and collaborating.
            </figcaption>
          </figure>
          <figure className="life-photo">
            <img
              src="/images/school-life/gallery-band.jpg"
              alt="Canterbury Brook student musicians performing together"
            />
            <figcaption>
              <strong>Performance with purpose</strong>
              Every stage is a chance to grow in confidence.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="learning-grid" id="academics">
        <article className="feature feature-academic">
          <div className="feature-image">
            <img src="/images/school-life/feature-upper.jpg" alt="Canterbury Brook Upper School students together in their classroom" />
          </div>
          <div className="feature-copy">
            <p className="eyebrow">Academics</p>
            <h3>Mastery with meaning.</h3>
            <p>
              A rigorous, research-informed program meets each student’s
              learning style. Explicit instruction builds strong foundations;
              project-based and experiential learning teaches students how to
              use them.
            </p>
            <ul>
              <li>Growth-based assessment</li>
              <li>Hands-on, multisensory learning</li>
              <li>Executive-function coaching</li>
              <li>Exceptional learner support</li>
            </ul>
          </div>
        </article>

        <article className="feature feature-belonging">
          <div className="feature-copy">
            <p className="eyebrow">Belonging</p>
            <h3>Known by name. Seen for who they are.</h3>
            <p>
              A 10:1 maximum student–teacher ratio gives educators the time to
              understand how each child thinks, learns, creates, and grows.
              Families and teachers work as a true team.
            </p>
            <blockquote>
              “Achievement is measured in personal growth.”
            </blockquote>
          </div>
          <div className="feature-image">
            <img src="/images/school-life/feature-dance.jpg" alt="Young Canterbury Brook students learning dance together" />
          </div>
        </article>
      </section>

      <section className="arts-section" id="arts">
        <div className="arts-heading">
          <div className="section-tag light">The arts, every day</div>
          <h2>Not an extra.<br /><em>An essential.</em></h2>
          <p>
            Students begin with daily exposure across disciplines, then deepen
            their practice through electives and, in Upper School, focused arts
            majors.
          </p>
        </div>
        <div className="arts-list">
          {arts.map((item) => (
            <article className="art-row" key={item.title}>
              <span>{item.number}</span>
              <img src={item.image} alt={`Canterbury Brook ${item.title.toLowerCase()} program`} />
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="path-section" id="about">
        <div className="path-intro">
          <p className="eyebrow">One school, every chapter</p>
          <h2>A continuous path from curiosity to independence.</h2>
        </div>
        <div className="path-cards">
          <article>
            <span>Kindergarten–Grade 6</span>
            <h3>Lower School</h3>
            <p>
              Foundational skills, dual-grade groupings, rich arts exposure,
              and joyful exploration build capable, curious learners.
            </p>
          </article>
          <article>
            <span>Grades 7–12</span>
            <h3>Upper School</h3>
            <p>
              Rigorous scholarship, arts electives or majors, service, and
              real-world preparation help students shape their next step.
            </p>
          </article>
        </div>
      </section>

      <section className="motto">
        <p>Certus · Benignitas · Artem</p>
        <h2>Focus. Kindness. Creativity.</h2>
        <p className="motto-copy">
          We prepare scholars and artists who understand their strengths,
          encourage the gifts of others, and move into the future with purpose.
        </p>
      </section>

      <section className="reviews-teaser">
        <div className="reviews-score">
          <strong>4.95</strong>
          <span>out of 5 on Niche</span>
        </div>
        <div>
          <p className="eyebrow">From the CBA community</p>
          <h2>Families and students tell the story best.</h2>
          <p>
            Nineteen reviewers describe a school where students feel safe,
            supported, understood, and excited to learn.
          </p>
          <a className="line-link" href="/reviews">
            Read the reviews <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="visit-section" id="visit">
        <div>
          <p className="eyebrow">Come see what’s possible</p>
          <h2>Your child’s next chapter can start here.</h2>
        </div>
        <div className="visit-actions">
          <a className="button gold" href="mailto:info@cbaarts.org?subject=Campus Visit">
            Schedule a conversation
          </a>
          <a href="tel:+18457870070">Call 845-787-0070</a>
          <span>267 Van Ness Street, Newburgh, NY 12550</span>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">CB</span>
          <div>
            <strong>Canterbury Brook Academy of the Arts</strong>
            <p>The Hudson Valley’s independent school for academics and the arts.</p>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <strong>Explore</strong>
            <a href="#academics">Academics</a>
            <a href="#arts">Arts programs</a>
            <a href="#experience">Our approach</a>
            <a href="/reviews">Reviews</a>
          </div>
          <div>
            <strong>Connect</strong>
            <a href="mailto:info@cbaarts.org">Email us</a>
            <a href="https://www.facebook.com/profile.php?id=100089828206477" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://mytads.com/" target="_blank" rel="noreferrer">Apply online</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Canterbury Brook Academy of the Arts</span>
          <span>NYSED BEDS Code: 441600996746</span>
        </div>
      </footer>
    </main>
  );
}
