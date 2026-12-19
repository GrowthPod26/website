import { useEffect, useState } from "react";
import "./growthpod.css";
import photo from "./snigdha.jpg";
import ContentPage from "./ContentPage.jsx";
import AboutPage from "./AboutPage.jsx";
import CreatorsPage from "./CreatorsPage.jsx";
import CareersPage from "./CareersPage.jsx";

const CAL = "https://calendly.com/snigdha-growthpod/30min";

const SERVICE_CARDS = [
  {
    title: "Website design & development",
    text: "New builds, redesigns and CRO",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18" />
      </>
    ),
  },
  {
    title: "Growth marketing",
    text: "Meta, Google and the creative engine",
    icon: (
      <>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </>
    ),
  },
  {
    title: "Organic + growth marketing",
    text: "Paid and Instagram, one system",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
      </>
    ),
  },
];

const TABS = [
  "Website design & development",
  "Growth marketing",
  "Organic + growth marketing",
];

const SITE = [
  {
    label: "For upcoming D2C brands",
    title: "Website creation",
    dark: false,
    items: [
      "Design strategy rooted in your brand comms and branding",
      "Site structure, user journeys, wireframes and visual design in Figma",
      "Homepage, product page, cart and checkout",
      "Customised cart and quick-checkout integration",
    ],
  },
  {
    label: "For existing D2C brands",
    title: "Website redesign",
    dark: true,
    items: [
      "CRO audit of your current website",
      "Site structure, user journeys, wireframes and visual design in Figma",
      "Homepage, product page, cart and checkout",
      "Customised cart and quick-checkout integration",
    ],
  },
];

const ADS = [
  ["A", "Performance marketing", "Media-buying audit, a 3–6 month roadmap, and Meta and Google ads managed and optimised."],
  ["B", "Creative strategy", "Monthly personas, angles and hook directions, iterated weekly on live ad data."],
  ["C", "Shoot & production", "2–3 shoots a month, with at least 3 hook variations for every core concept."],
  ["D", "Edit & post-production", "Priority rollout, unlimited core edits, new hook cuts, formatted for feed, Reels and Stories."],
  ["E", "Reporting", "Weekly performance call, month-end report and a shared channel for the day-to-day."],
];

const INSTAGRAM = [
  "Monthly content calendar, posting, captions, hashtags and Stories",
  "Creative strategy and shoots planned for organic and paid together",
  "One weekly call and one month-end report across both channels",
];

// Order matters: the stylesheet places and colours cards by position.
const QUOTES = [
  "Can we stop making content just to fill the calendar?",
  "Are we actually building a brand or just selling products?",
  "What exactly should we be shooting this month?",
  "Our brand has outgrown our website.",
  "We shot all this content. Why are we only using 5% of it?",
  "Our ROAS dropped. Is it the media buying or the creative?",
  "Why does the performance team never have enough creatives to test?",
  "Which creative should we kill, and which one should we scale?",
  "Do we need more creatives… or better ones?",
  "Who's actually connecting brand, creative and performance?",
];

const Logo = () => (
  <svg viewBox="0 0 72 70" aria-hidden="true">
    <rect y="40" width="34" height="30" rx="9" fill="currentColor" />
    <rect x="38" y="40" width="34" height="30" rx="9" fill="currentColor" />
    <circle cx="55" cy="17" r="16.5" fill="#FF5A2B" />
  </svg>
);

const Arrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Bullets = ({ items }) => (
  <ul>
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

function Header({ page, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const goSection = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate("home", id);
  };

  const goCareer = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate("career");
  };

  const goContent = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate("content");
  };

  const goAbout = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate("about");
  };

  const goCreators = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate("creators");
  };

  const navItems = (
    <>
      <a href="#home" onClick={(e) => goSection(e, "home")}>Home</a>
      <a
        href="#career"
        className={page === "career" ? "active" : ""}
        onClick={goCareer}
      >
        Career
      </a>
      <a
        href="#content"
        className={page === "content" ? "active" : ""}
        onClick={goContent}
      >
        Content
      </a>
      <a
        href="#creators"
        className={page === "creators" ? "active" : ""}
        onClick={goCreators}
      >
        Creators
      </a>
      <a href="#services" onClick={(e) => goSection(e, "services")}>Services</a>
      <a
        href="#about"
        className={page === "about" ? "active" : ""}
        onClick={goAbout}
      >
        About
      </a>
    </>
  );

  return (
    <header>
      <div className="wrap">
        <nav>
          <a className="brand" href="#home" onClick={(e) => goSection(e, "home")}>
            <Logo />
            Growth Pod
          </a>
          <div className="links">
            {navItems}
            <a className="btn sm org" href={CAL}>Book a call</a>
          </div>
          <div className="nav-actions">
            <a className="btn sm org" href={CAL}>Book a call</a>
            <button
              type="button"
              className={`nav-toggle${menuOpen ? " open" : ""}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-nav-drawer" className="mobile-menu" role="navigation" aria-label="Mobile navigation">
            <div className="mobile-menu-links">
              {navItems}
            </div>
            <a className="btn org mobile-menu-cta" href={CAL} onClick={() => setMenuOpen(false)}>
              Book a discovery call <Arrow />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

function Hero({ onPick }) {
  return (
    <div className="wrap hero" id="home">
      <h1>Creative systems that grow D2C brands<i>.</i></h1>
      <p className="sub">
        We design the websites that convert and build the creative engine that feeds your ads and your Instagram. Strategy, shoots, edits and performance, run as one system.
      </p>
      <div className="cta">
        <a className="btn org" href={CAL}>Book a discovery call <Arrow /></a>
        <a className="btn out" href="#services">See services</a>
      </div>
      <div className="cards">
        {SERVICE_CARDS.map((c, i) => (
          <a key={c.title} className="svc" href="#services" onClick={() => onPick(i)}>
            <span className="ic">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {c.icon}
              </svg>
            </span>
            <span>
              <b>{c.title}</b>
              <span>{c.text}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

function Gap() {
  return (
    <div className="dark">
      <div className="wrap">
        <p className="eyebrow">The gap we fill</p>
        <h2>
          Plenty of people make things look good. <span>Plenty can tell you your ROAS.</span>
        </h2>
        <p className="l">Very few connect creative, business and numbers. That's the whole job here.</p>
        <p className="q">A creative studio shouldn't just deliver beautiful content. It should create growth.</p>
      </div>
    </div>
  );
}

function Services({ tab, setTab }) {
  return (
    <section id="services">
      <div className="wrap">
        <div className="sh">
          <div>
            <p className="eyebrow">Services</p>
            <h2>Three systems, one goal: growth</h2>
          </div>
          <p className="lead">Start with the one you need now. Each one plugs into the next as you scale.</p>
        </div>

        <div className="tabs" role="tablist">
          {TABS.map((t, i) => (
            <button
              key={t}
              id={`t${i + 1}`}
              className="tab"
              role="tab"
              aria-selected={tab === i}
              aria-controls={`p${i + 1}`}
              onClick={() => setTab(i)}
            >
              <em>{i + 1}</em>
              {t}
            </button>
          ))}
        </div>

        <div className="panel" id="p1" role="tabpanel" aria-labelledby="t1" hidden={tab !== 0}>
          <div className="pl">
            <h3>Websites built for one job: more sales.</h3>
            <p className="lead">Strategy first, designed in Figma, developed with a checkout that doesn't leak.</p>
            <div className="tags">
              <span>New builds</span>
              <span>Redesigns</span>
              <span>CRO</span>
            </div>
            <a className="btn" href={CAL}>Plan my website</a>
          </div>
          <div className="inner">
            {SITE.map((c) => (
              <div key={c.title} className={"sc" + (c.dark ? " dk" : "")}>
                <small>{c.label}</small>
                <h4>{c.title}</h4>
                <Bullets items={c.items} />
              </div>
            ))}
          </div>
        </div>

        <div className="panel" id="p2" role="tabpanel" aria-labelledby="t2" hidden={tab !== 1}>
          <div className="pl">
            <h3>Growth marketing</h3>
            <p className="lead">Meta, Google and the creative engine.</p>
            <a className="btn" href={CAL}>Scale my ads</a>
          </div>
          <div className="inner">
            {ADS.map(([k, title, text]) => (
              <div key={k} className="sc">
                <span className="k">{k}</span>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel" id="p3" role="tabpanel" aria-labelledby="t3" hidden={tab !== 2}>
          <div className="pl">
            <h3>
              Instagram management<span className="new">New</span>
            </h3>
            <a className="btn" href={CAL}>Run both channels</a>
          </div>
          <div className="inner">
            <div className="sc dk">
              <Bullets items={INSTAGRAM} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Quotes() {
  return (
    <section style={{ paddingTop: 20 }}>
      <div className="wrap">
        <p className="eyebrow">Sound familiar?</p>
        <h2>This is for you if you've ever thought…</h2>
        <div className="quotes">
          {QUOTES.map((q) => (
            <p key={q}>“{q}”</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <div className="wrap ab">
        <div className="ph">
          <span className="dot" />
          <img src={photo} width="448" height="556" alt="Snigdha Singh, founder of Growth Pod" />
        </div>
        <div className="tx">
          <p className="eyebrow">Why Growth Pod exists</p>
          <h2>Built from both sides of the table.</h2>
          <p>
            I started my career in tech, working on automation and business processes for MNCs. That made me look at problems a little differently — how things work, where they break and how to make them work better.
          </p>
          <p>
            Then I built my own home decor brand, The Orby House, and landed on the other side of the table — marketing, content, shoots, creatives, ads, the whole thing. That's when I saw the gap: finding someone who could connect creative + business + numbers was surprisingly difficult.
          </p>
          <p>That experience led me to build Growth Pod.</p>
          <blockquote>
            Build better creative. Build it with a system. And make it work harder for the brand.
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Career() {
  return (
    <section id="career">
      <div className="wrap">
        <p className="eyebrow">Careers</p>
        <h2>Join the team.</h2>
        <p className="lead">
          We're always looking for sharp strategists, creatives, editors, and performance marketers who care about both craft and numbers.
        </p>
        <div className="cta" style={{ marginTop: 28 }}>
          <a className="btn" href="mailto:snigdha@growthpod.in?subject=Careers%20at%20Growth%20Pod">
            Send your portfolio <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <div className="final" id="contact">
      <div className="wrap">
        <h2>Let's build your growth system.</h2>
        <div className="cta" style={{ marginTop: 34 }}>
          <a className="btn org" href={CAL}>Book a discovery call <Arrow /></a>
        </div>
        <div className="contact">
          <a href="mailto:snigdha@growthpod.in">snigdha@growthpod.in</a>
          <a href="tel:+917581968901">+91 75819 68901</a>
          <a href="https://www.instagram.com/singh.snigdha">Instagram</a>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>Growth Pod</span>
        <span>Creative systems studio for D2C brands · © 2026</span>
      </div>
    </footer>
  );
}

const getPageFromHash = () => {
  if (window.location.hash === "#content") return "content";
  if (window.location.hash === "#about") return "about";
  if (window.location.hash === "#creators") return "creators";
  if (window.location.hash === "#career" || window.location.hash === "#careers") return "career";
  return "home";
};

export default function GrowthPod() {
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(getPageFromHash);

  useEffect(() => {
    const onHash = () => {
      setPage(getPageFromHash());
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const handleNavigate = (nextPage, sectionId) => {
    if (
      nextPage === "content" ||
      nextPage === "about" ||
      nextPage === "creators" ||
      nextPage === "career"
    ) {
      setPage(nextPage);
      window.history.replaceState(null, "", `#${nextPage}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setPage("home");
    const targetHash = sectionId ? `#${sectionId}` : "#home";
    window.history.replaceState(null, "", targetHash);
    requestAnimationFrame(() => {
      if (sectionId && sectionId !== "home") {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  };

  return (
    <>
      <Header page={page} onNavigate={handleNavigate} />
      {page === "content" ? (
        <main>
          <ContentPage />
        </main>
      ) : page === "about" ? (
        <main>
          <AboutPage onOpenCareer={() => handleNavigate("career")} />
        </main>
      ) : page === "creators" ? (
        <main>
          <CreatorsPage />
        </main>
      ) : page === "career" ? (
        <main>
          <CareersPage />
        </main>
      ) : (
        <>
          <main>
            <Hero onPick={setTab} />
            <Gap />
            <Services tab={tab} setTab={setTab} />
            <Quotes />
            <About />
            <Career />
            <Final />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}

