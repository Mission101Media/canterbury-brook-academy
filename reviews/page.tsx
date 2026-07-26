import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community Reviews | Canterbury Brook Academy of the Arts",
  description:
    "Read what students, parents, and educators say about their experience at Canterbury Brook Academy of the Arts.",
};

const themes = [
  {
    role: "Students",
    title: "A place to feel safe and belong",
    copy: "Students repeatedly describe feeling respected, listened to, and accepted for who they are. They value supportive friendships across grade levels and teachers who are there when help is needed.",
  },
  {
    role: "Parents",
    title: "Children who are excited for school",
    copy: "Parents report renewed confidence, curiosity, and enthusiasm. Several describe children who look forward to returning after weekends and breaks because school feels welcoming and personal.",
  },
  {
    role: "Students",
    title: "The advantage of small classes",
    copy: "Reviewers connect the 10:1 maximum ratio with meaningful individual attention. Students say it helps them get the academic support they need and makes it easier to participate fully.",
  },
  {
    role: "Families",
    title: "Arts that build confidence",
    copy: "Dance, music, theater, visual art, and arts electives are consistently praised. Families see creativity expanding alongside academic confidence, with students encouraged to try without fear of judgment.",
  },
  {
    role: "Educators",
    title: "Teaching the whole child",
    copy: "Staff reviews emphasize the freedom to teach responsively, collaborate closely, and share their strengths. They describe a supportive environment designed around the success of each student.",
  },
  {
    role: "Community",
    title: "More like a family",
    copy: "Across parent, student, and staff feedback, a common theme emerges: CBA is a close-knit community where people know one another, show up for school events, and celebrate growth together.",
  },
];

export default function ReviewsPage() {
  return (
    <main className="reviews-page">
      <header className="reviews-header">
        <a className="brand" href="/" aria-label="Canterbury Brook Academy home">
          <span className="brand-mark">CB</span>
          <span>
            <strong>Canterbury Brook</strong>
            <small>Academy of the Arts</small>
          </span>
        </a>
        <nav aria-label="Reviews page navigation">
          <a href="/">Home</a>
          <a href="/#academics">Academics</a>
          <a href="/#arts">Arts</a>
          <a className="nav-cta" href="/#visit">Plan a visit</a>
        </nav>
      </header>

      <section className="reviews-hero">
        <div>
          <p className="eyebrow">Community voices</p>
          <h1>What it feels like to belong at CBA.</h1>
          <p>
            Students, parents, and educators describe a school grounded in
            kindness, individual attention, creative opportunity, and genuine
            connection.
          </p>
        </div>
        <aside aria-label="Niche review summary">
          <div className="reviews-stars" aria-label="4.95 out of 5 stars">★★★★★</div>
          <strong>4.95</strong>
          <span>out of 5</span>
          <p>19 reviews · 18 five-star reviews</p>
          <a
            href="https://www.niche.com/k12/canterbury-brook-academy-of-the-arts-newburgh-ny/reviews/"
            target="_blank"
            rel="noreferrer"
          >
            View all reviews on Niche <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </section>

      <section className="reviews-quote">
        <span aria-hidden="true">“</span>
        <blockquote>I feel really safe, comfortable, and loved.</blockquote>
        <p>— Canterbury Brook student, review published on Niche</p>
      </section>

      <section className="reviews-themes" aria-labelledby="themes-heading">
        <div className="reviews-themes-heading">
          <p className="eyebrow">What reviewers value</p>
          <h2 id="themes-heading">Six themes we heard again and again.</h2>
          <p>
            These summaries reflect publicly posted Niche reviews and are
            paraphrased for clarity.
          </p>
        </div>
        <div className="review-cards">
          {themes.map((theme, index) => (
            <article key={theme.title}>
              <span>{String(index + 1).padStart(2, "0")} · {theme.role}</span>
              <h3>{theme.title}</h3>
              <p>{theme.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="reviews-cta">
        <div>
          <p className="eyebrow">Experience it for yourself</p>
          <h2>See why CBA families feel at home.</h2>
        </div>
        <div>
          <a className="button gold" href="mailto:info@cbaarts.org?subject=Campus Visit">
            Plan a school visit
          </a>
          <a href="/">Return to the home page →</a>
        </div>
      </section>

      <footer className="reviews-footer">
        <span>© 2026 Canterbury Brook Academy of the Arts</span>
        <p>
          Rating and review counts were sourced from Niche in July 2026 and may
          change as new reviews are added.
        </p>
      </footer>
    </main>
  );
}
