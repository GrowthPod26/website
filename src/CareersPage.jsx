import "./careers.css";

const WORK_CARDS = [
  [
    "01",
    "Craft and numbers, both",
    "A beautiful creative that doesn’t move a number isn’t done. Neither is a winning ad nobody’s proud of.",
  ],
  [
    "02",
    "Systems over chaos",
    "Briefs, calendars, test plans. Structure is what lets the creative part breathe.",
  ],
  [
    "03",
    "Own it, end to end",
    "From the idea to the shoot to the ad going live. You see your work through.",
  ],
  [
    "04",
    "Learn both sides of the table",
    "Brand, business and performance, in one room. You’ll grow faster than anywhere siloed.",
  ],
];

const ROLES = [
  {
    title: "Brand and content strategist",
    desc: "Personas, monthly creative strategy, shoot briefs, hooks that sell.",
    loc: "Mumbai · [Full-time]",
    href: "https://binary.so/REuM1hi",
    external: true,
  },
  {
    title: "Creative and designer",
    desc: "Statics, carousels and websites, designed in Figma, built for D2C.",
    loc: "Mumbai · [Full-time]",
    href: "https://binary.so/IjDEbnm",
    external: true,
  },
  {
    title: "Video editor",
    desc: "Reels and ad edits, hook variations, cuts that hold attention.",
    loc: "Mumbai · [Full-time]",
    href: "https://binary.so/YSRe2Kq",
    external: true,
  },
  {
    title: "Performance marketer",
    desc: "Meta and Google Ads, creative testing, scaling what works.",
    loc: "Mumbai · [Full-time]",
    href: "https://binary.so/hH37tqI",
    external: true,
  },
];

const REVIEWS = [
  { name: "Saniya", rot: "-2deg", tag: true },
  { name: "Aditi", rot: "1.5deg", tag: false },
  { name: "Yash", rot: "-1deg", tag: false },
  { name: "Adrija", rot: "2deg", tag: true },
  { name: "Dev", rot: "-1.5deg", tag: false },
  { name: "Hritik", rot: "1deg", tag: false },
];

const HIRING_STEPS = [
  ["1", "Send your work", "Your portfolio, reel or a few pieces you’re proud of.", true],
  ["2", "Intro chat", "A short call with Snigdha about you, your work and what you want next.", false],
  ["3", "A small brief", "A short task close to the real job, so you see how we work too.", false],
  ["4", "Meet the pod", "Meet the team you’d work with, then we make it official.", false],
];

const LIFE_SLOTS = [
  { label: "On a shoot", wide: true },
  { label: "Edit bay", wide: false },
  { label: "Team lunch", wide: false },
  { label: "Brainstorm wall", wide: false },
  { label: "Behind the scenes", wide: true },
  { label: "Celebrating a launch", wide: false },
];

const WhiteLogo = () => (
  <svg viewBox="0 0 72 70" aria-hidden="true">
    <rect y="40" width="34" height="30" rx="9" fill="#F4F4F1" />
    <rect x="38" y="40" width="34" height="30" rx="9" fill="#F4F4F1" />
    <circle cx="55" cy="17" r="16.5" fill="#FF5B2E" />
  </svg>
);

export default function CareersPage() {
  return (
    <div className="cap-page">
      <section className="cap-hero">
        <div className="cap-wrap cap-hero-inner">
          <div className="cap-hero-left">
            <p className="cap-eyebrow">
              <span className="cap-dot">●</span>&nbsp; Careers
            </p>
            <h1>
              Join the pod<span className="cap-accent">.</span>
            </h1>
            <p className="cap-hero-sub">
              We’re always looking for sharp strategists, creatives, editors, and
              performance marketers who care about both craft and numbers.
            </p>
            <div className="cap-hero-ctas">
              <a
                className="cap-btn-org"
                href="#roles"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("roles")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                See open roles →
              </a>
              <a
                className="cap-btn-out"
                href="mailto:snigdha@growthpod.in?subject=Careers%20at%20Growth%20Pod"
              >
                Send your portfolio
              </a>
            </div>
          </div>

          <div className="cap-mosaic">
            <div className="cap-mosaic-slot">Team photo</div>
            <div className="cap-mosaic-slot">Team photo</div>
            <div className="cap-mosaic-circle" />
            <div className="cap-mosaic-slot">Team photo</div>
            <div className="cap-mosaic-slot">Team photo</div>
            <div className="cap-mosaic-spot">
              <p className="cap-mosaic-spot-k">This spot</p>
              <p className="cap-mosaic-spot-v">is yours.</p>
            </div>
            <div className="cap-mosaic-slot">Team photo</div>
            <div className="cap-mosaic-slot">Team photo</div>
          </div>
        </div>
      </section>

      <div className="cap-ticker">
        &nbsp; Strategy &nbsp;<span className="cap-dot">●</span>&nbsp; Shoots &nbsp;
        <span className="cap-dot">●</span>&nbsp; Edits &nbsp;
        <span className="cap-dot">●</span>&nbsp; Performance &nbsp;
        <span className="cap-dot">●</span>&nbsp; Websites &nbsp;
        <span className="cap-dot">●</span>&nbsp; Craft + numbers &nbsp;
        <span className="cap-dot">●</span>&nbsp; Strategy &nbsp;
        <span className="cap-dot">●</span>&nbsp; Shoots &nbsp;
        <span className="cap-dot">●</span>&nbsp; Edits &nbsp;
        <span className="cap-dot">●</span>&nbsp; Performance &nbsp;
        <span className="cap-dot">●</span>&nbsp; Websites
      </div>

      <section className="cap-work">
        <div className="cap-wrap">
          <p className="cap-eyebrow">
            <span className="cap-dot">●</span>&nbsp; How we work
          </p>
          <h2 className="cap-h2">
            What it’s like inside the pod<span className="cap-accent">.</span>
          </h2>
          <div className="cap-work-grid">
            {WORK_CARDS.map(([num, title, desc]) => (
              <div key={num} className="cap-work-card">
                <p className="cap-work-num">{num}</p>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="roles" className="cap-roles">
        <div className="cap-wrap">
          <div className="cap-roles-head">
            <div>
              <p className="cap-eyebrow">
                <span className="cap-dot">●</span>&nbsp; Open roles
              </p>
              <h2 className="cap-h2">
                Pick your seat<span className="cap-accent">.</span>
              </h2>
            </div>
            <p className="cap-roles-note">
              Don’t see your role? Send your portfolio anyway. We read everything.
            </p>
          </div>

          {ROLES.map((r) => (
            <a
              key={r.title}
              className="cap-role-row"
              href={r.href}
              target={r.external ? "_blank" : undefined}
              rel={r.external ? "noopener noreferrer" : undefined}
            >
              <div className="cap-role-left">
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
              <div className="cap-role-right">
                <span className="cap-role-loc">{r.loc}</span>
                <span className="cap-role-apply">Apply →</span>
              </div>
            </a>
          ))}
          <div className="cap-roles-end" />
        </div>
      </section>

      <section className="cap-reviews">
        <div className="cap-wrap">
          <div className="cap-reviews-head">
            <div>
              <p className="cap-eyebrow cap-eyebrow-light">
                <span className="cap-dot">●</span>&nbsp; Reviews from the team
              </p>
              <h2 className="cap-h2 cap-h2-light">
                Totally unprompted reviews<span className="cap-accent">.</span>
              </h2>
            </div>
            <div className="cap-stamp">
              100% voluntary.
              <br />
              Not written at gunpoint.*
            </div>
          </div>

          <div className="cap-reviews-grid">
            {REVIEWS.map((r) => (
              <div
                key={r.name}
                className="cap-polaroid"
                style={{ transform: `rotate(${r.rot})` }}
              >
                {r.tag && <span className="cap-polaroid-tag">Signed willingly*</span>}
                <div className="cap-polaroid-photo">{r.name}’s photo</div>
                <p className="cap-polaroid-quote">
                  “[{r.name}’s words: what it’s actually like working at Growth Pod.]”
                </p>
                <div className="cap-polaroid-meta">
                  <p className="cap-polaroid-name">{r.name}</p>
                  <p className="cap-polaroid-role">[Role]</p>
                </div>
              </div>
            ))}
          </div>

          <p className="cap-reviews-note">
            *We checked. Twice. There may have been chai and samosas involved.
          </p>
        </div>
      </section>

      <section className="cap-hiring">
        <div className="cap-wrap">
          <p className="cap-eyebrow">
            <span className="cap-dot">●</span>&nbsp; How hiring works
          </p>
          <h2 className="cap-h2">
            Four steps, no maze<span className="cap-accent">.</span>
          </h2>
          <div className="cap-hiring-grid">
            {HIRING_STEPS.map(([num, title, desc, isOrg]) => (
              <div key={num} className="cap-hiring-step">
                <span className={`cap-hiring-badge${isOrg ? " org" : ""}`}>
                  {num}
                </span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cap-life">
        <div className="cap-wrap">
          <p className="cap-eyebrow">
            <span className="cap-dot">●</span>&nbsp; Life at Growth Pod
          </p>
          <h2 className="cap-h2">
            Shoots, edits and too much coffee<span className="cap-accent">.</span>
          </h2>
          <div className="cap-life-grid">
            {LIFE_SLOTS.map((s) => (
              <div
                key={s.label}
                className={`cap-life-slot${s.wide ? " wide" : ""}`}
              >
                {s.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cap-pitch">
        <div className="cap-pitch-box">
          <span className="cap-pitch-brand">
            <WhiteLogo />
            Growth Pod
          </span>
          <h2>
            Don’t see your role?
            <br />
            Pitch us anyway<span className="cap-accent">.</span>
          </h2>
          <p className="cap-pitch-sub">
            Tell us what you’re great at and how it helps a D2C brand grow. Craft
            and numbers, remember.
          </p>
          <div className="cap-pitch-ctas">
            <a
              className="cap-btn-org-bold"
              href="mailto:snigdha@growthpod.in?subject=Careers%20at%20Growth%20Pod"
            >
              Send your portfolio →
            </a>
            <a
              className="cap-btn-out-light"
              href="https://www.instagram.com/singh.snigdha"
            >
              Say hi on Instagram
            </a>
          </div>
        </div>
      </section>

      <footer className="cap-footer">
        <span>Growth Pod — Creative Systems Studio · Mumbai</span>
        <span>snigdha@growthpod.in · +91 93266 01206</span>
      </footer>
    </div>
  );
}

