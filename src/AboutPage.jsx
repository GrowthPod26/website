import { useEffect, useState } from "react";
import "./about.css";

const CAL = "https://calendly.com/snigdha-growthpod/30min";

const EngineerHat = ({ width, className }) => (
  <svg viewBox="0 0 120 64" width={width} aria-hidden="true" className={className}>
    <path d="M34 50 C34 18 46 8 60 8 C74 8 86 18 86 50 Z" fill="#121212" />
    <rect x="34" y="40" width="52" height="7" fill="#4A4A45" />
    <path d="M6 52 Q60 42 114 52 Q60 62 6 52Z" fill="#121212" />
    <text
      x="60"
      y="33"
      fontSize="7.5"
      fontFamily="Geist Mono, monospace"
      fontWeight="500"
      textAnchor="middle"
      fill="#F4F4F1"
    >
      ENGINEER
    </text>
  </svg>
);

const ManyHats = ({ width, className }) => (
  <svg viewBox="0 0 120 162" width={width} aria-hidden="true" className={className}>
    <g transform="rotate(-7 60 20)">
      <path d="M38 22 C38 4 48 0 60 0 C72 0 82 4 82 22Z" fill="#FF5B2E" />
      <path d="M16 23 Q60 17 104 23 Q60 29 16 23Z" fill="#FF5B2E" />
      <text x="60" y="16" fontSize="6.5" fontFamily="Geist Mono, monospace" fontWeight="500" textAnchor="middle" fill="#121212">
        PR
      </text>
    </g>
    <g transform="rotate(5 60 42)">
      <path d="M38 44 C38 26 48 22 60 22 C72 22 82 26 82 44Z" fill="#121212" />
      <path d="M16 45 Q60 39 104 45 Q60 51 16 45Z" fill="#121212" />
      <text x="60" y="38" fontSize="6.5" fontFamily="Geist Mono, monospace" fontWeight="500" textAnchor="middle" fill="#F4F4F1">
        ADS
      </text>
    </g>
    <g transform="rotate(-4 60 64)">
      <path d="M38 66 C38 48 48 44 60 44 C72 44 82 48 82 66Z" fill="#4A4A45" />
      <path d="M16 67 Q60 61 104 67 Q60 73 16 67Z" fill="#4A4A45" />
      <text x="60" y="60" fontSize="6.5" fontFamily="Geist Mono, monospace" fontWeight="500" textAnchor="middle" fill="#F4F4F1">
        SHOOTS
      </text>
    </g>
    <g transform="rotate(6 60 86)">
      <path d="M38 88 C38 70 48 66 60 66 C72 66 82 70 82 88Z" fill="#FF5B2E" />
      <path d="M16 89 Q60 83 104 89 Q60 95 16 89Z" fill="#FF5B2E" />
      <text x="60" y="82" fontSize="6.5" fontFamily="Geist Mono, monospace" fontWeight="500" textAnchor="middle" fill="#121212">
        CONTENT
      </text>
    </g>
    <g transform="rotate(-5 60 108)">
      <path d="M38 110 C38 92 48 88 60 88 C72 88 82 92 82 110Z" fill="#121212" />
      <path d="M16 111 Q60 105 104 111 Q60 117 16 111Z" fill="#121212" />
      <text x="60" y="104" fontSize="6.5" fontFamily="Geist Mono, monospace" fontWeight="500" textAnchor="middle" fill="#F4F4F1">
        SALES
      </text>
    </g>
    <path d="M34 148 C34 118 46 110 60 110 C74 110 86 118 86 148 Z" fill="#121212" />
    <path d="M6 150 Q60 140 114 150 Q60 160 6 150Z" fill="#121212" />
    <text x="60" y="138" fontSize="7" fontFamily="Geist Mono, monospace" fontWeight="500" textAnchor="middle" fill="#F4F4F1">
      MARKETING
    </text>
  </svg>
);

const GrowthPodHat = ({ width, className }) => (
  <svg viewBox="0 0 120 64" width={width} aria-hidden="true" className={className}>
    <path d="M34 50 C34 18 46 8 60 8 C74 8 86 18 86 50 Z" fill="#FF5B2E" />
    <rect x="34" y="40" width="52" height="7" fill="#121212" />
    <path d="M6 52 Q60 42 114 52 Q60 62 6 52Z" fill="#FF5B2E" />
    <text
      x="60"
      y="33"
      fontSize="7.5"
      fontFamily="Geist Mono, monospace"
      fontWeight="500"
      textAnchor="middle"
      fill="#121212"
    >
      GROWTH POD
    </text>
  </svg>
);

const STAGE_LABELS = {
  1: "01 · Engineer",
  2: "02 · Founder",
  3: "03 · Growth Pod",
};

const HATS = ["Marketing", "Sales", "PR", "Content", "Shoots", "Ads"];

export default function AboutPage({ onOpenCareer }) {
  const [stage, setStage] = useState(1);

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 800;
      let next = 1;
      ["stop-1", "stop-2", "stop-3"].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < h * 0.5) {
          next = i + 1;
        }
      });
      setStage((cur) => (cur !== next ? next : cur));
    };

    document.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToStop = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="abp-page">
      <section className="abp-hero">
        <div className="abp-wrap abp-hero-inner">
          <div className="abp-hero-left">
            <p className="abp-eyebrow">
              <span>●</span>&nbsp; About · The founder&apos;s route
            </p>
            <h1>
              Three stops.
              <br />
              Many hats<span>.</span>
            </h1>
            <p className="abp-hero-sub">
              Growth Pod didn&apos;t start as a studio. It started with an engineer, became a founder, and ended up here. Scroll the route.
            </p>
          </div>

          <nav aria-label="Route" className="abp-route-nav">
            <a href="#stop-1" onClick={(e) => scrollToStop(e, "stop-1")}>
              <span>
                <span className="abp-route-num">01</span>The engineer
              </span>
              <span aria-hidden="true">↓</span>
            </a>
            <a href="#stop-2" onClick={(e) => scrollToStop(e, "stop-2")}>
              <span>
                <span className="abp-route-num">02</span>The founder
              </span>
              <span aria-hidden="true">↓</span>
            </a>
            <a href="#stop-3" onClick={(e) => scrollToStop(e, "stop-3")}>
              <span>
                <span className="abp-route-num">03</span>Growth Pod
              </span>
              <span aria-hidden="true">↓</span>
            </a>
          </nav>
        </div>
      </section>

      <section aria-label="Founder journey" className="abp-journey">
        <div className="abp-wrap abp-journey-inner">
          <div className="abp-trav">
            <div className="abp-trav-sticky">
              <div className="abp-trav-avatar-wrap">
                {stage === 1 && <EngineerHat width="64" className="abp-hat-sm" />}
                {stage === 2 && <ManyHats width="56" className="abp-hat-many-sm" />}
                {stage === 3 && <GrowthPodHat width="64" className="abp-hat-sm" />}
                <div className="abp-trav-avatar">You</div>
              </div>
              <span className="abp-trav-label">{STAGE_LABELS[stage]}</span>
            </div>
          </div>

          <div className="abp-row">
            <div className="abp-rail">
              <div className="abp-rail-line" />
            </div>
            <p className="abp-start-label">Start · [Hometown] → [City]</p>
          </div>

          <div id="stop-1" className="abp-row">
            <div className="abp-rail">
              <div className="abp-rail-line" />
              <div className="abp-node">01</div>
            </div>
            <div className="abp-stop-body">
              <div className="abp-stop-copy">
                <p className="abp-stop-eyebrow">
                  <span>●</span>&nbsp; Stop 01 · [Year – Year]
                </p>
                <h2>
                  The engineer<span>.</span>
                </h2>
                <p className="abp-stop-text">
                  B.Tech in Computer Science, then years in tech building automation and business processes for MNCs. One hat, worn well: learning to think in systems. Inputs, outputs, what breaks, what scales.
                </p>
                <div className="abp-packed">
                  <span className="abp-packed-k">Packed for the road</span>
                  <span className="abp-packed-v">Systems thinking</span>
                </div>
              </div>
              <div className="abp-stop-media">
                <EngineerHat width="190" className="abp-hat-lg" />
                <div className="abp-story-card">
                  <div className="abp-story-slot">Your engineer-days photo or reel</div>
                  <div className="abp-story-bars">
                    <span className="on" />
                    <span />
                    <span />
                  </div>
                  <div className="abp-story-handle">
                    <span className="abp-story-dot" />
                    singh.snigdha
                  </div>
                </div>
                <span className="abp-hat-pill">1 hat · Engineer</span>
              </div>
            </div>
          </div>

          <div id="stop-2" className="abp-row">
            <div className="abp-rail">
              <div className="abp-rail-line" />
              <div className="abp-node">02</div>
            </div>
            <div className="abp-stop-body">
              <div className="abp-stop-copy">
                <p className="abp-stop-eyebrow">
                  <span>●</span>&nbsp; Stop 02 · 6+ years
                </p>
                <h2>
                  The founder<span>.</span>
                </h2>
                <p className="abp-stop-text">
                  Next stop: The Orby House, my own home decor brand. For over six years I wore every hat, often on the same day. Marketing, sales, PR, content, shoots, ads. That&apos;s where the creative side was built.
                </p>
                <div className="abp-hat-chips">
                  {HATS.map((h) => (
                    <span key={h}>{h}</span>
                  ))}
                </div>
                <div className="abp-quotes">
                  <figure className="abp-quote-card">
                    <blockquote>“[Customer quote about The Orby House]”</blockquote>
                    <figcaption>[Name] · [City]</figcaption>
                  </figure>
                  <figure className="abp-quote-card">
                    <blockquote>“[Press mention or retailer quote]”</blockquote>
                    <figcaption>[Publication or partner]</figcaption>
                  </figure>
                </div>
              </div>
              <div className="abp-stop-media">
                <ManyHats width="150" className="abp-hat-many-lg" />
                <div className="abp-story-card">
                  <div className="abp-story-slot">Your Orby House photo or reel</div>
                  <div className="abp-story-bars">
                    <span className="on" />
                    <span className="on" />
                    <span />
                  </div>
                  <div className="abp-story-handle">
                    <span className="abp-story-dot" />
                    singh.snigdha
                  </div>
                </div>
                <span className="abp-hat-pill">6 hats · Founder</span>
              </div>
            </div>
          </div>

          <div id="stop-3" className="abp-row">
            <div className="abp-rail">
              <div className="abp-rail-line short" />
              <div className="abp-node orange">03</div>
            </div>
            <div className="abp-stop-body abp-stop-last">
              <div className="abp-stop-copy">
                <p className="abp-stop-eyebrow">
                  <span>●</span>&nbsp; Stop 03 · Now
                </p>
                <h2>
                  Growth Pod<span>.</span>
                </h2>
                <p className="abp-stop-text">
                  Everything I picked up on the way, in one studio. The systems come from IT. The creative comes from running my own brand. Growth Pod puts both to work for D2C brands.
                </p>
                <div className="abp-equation">
                  <div className="abp-eq-card">
                    <div className="abp-eq-k">From IT</div>
                    <div className="abp-eq-v">Systems</div>
                  </div>
                  <div aria-hidden="true" className="abp-eq-op">+</div>
                  <div className="abp-eq-card">
                    <div className="abp-eq-k">From The Orby House</div>
                    <div className="abp-eq-v">Creative</div>
                  </div>
                  <div aria-hidden="true" className="abp-eq-op">=</div>
                  <div className="abp-eq-card accent">
                    <div className="abp-eq-k">For your brand</div>
                    <div className="abp-eq-v">Growth Pod</div>
                  </div>
                </div>
              </div>
              <div className="abp-stop-media">
                <GrowthPodHat width="190" className="abp-hat-lg" />
                <div className="abp-story-card accent">
                  <div className="abp-story-slot">Your Growth Pod photo or reel</div>
                  <div className="abp-story-bars">
                    <span className="on" />
                    <span className="on" />
                    <span className="on" />
                  </div>
                  <div className="abp-story-handle">
                    <span className="abp-story-dot" />
                    singh.snigdha
                  </div>
                </div>
                <span className="abp-hat-pill accent">1 hat · Fits all of it</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Life at Growth Pod" className="abp-crew">
        <div className="abp-wrap">
          <div className="abp-crew-header">
            <div>
              <p className="abp-crew-eyebrow">
                <span>●</span>&nbsp; The crew
              </p>
              <h2>
                Life at Growth Pod<span>.</span>
              </h2>
            </div>
            <p className="abp-crew-sub">
              Shoot days, reviews, lunches and the odd chaos. The people behind the feed.
            </p>
          </div>

          <div className="abp-life">
            <div className="abp-life-tile span-2x2">Team photo</div>
            <div className="abp-life-tile span-1x2">Shoot-day BTS reel</div>
            <div className="abp-life-tile">Friday review</div>
            <div className="abp-life-tile">Team lunch</div>
            <div className="abp-life-tile span-2x1">Brainstorm wall</div>
            <div className="abp-life-tile span-1x2">Behind the reel</div>
            <div className="abp-life-tile">Celebration</div>
            <div className="abp-life-tile span-2x1">The studio</div>
          </div>

          <p className="abp-crew-cta">
            <a
              href="#career"
              onClick={(e) => {
                if (onOpenCareer) {
                  e.preventDefault();
                  onOpenCareer();
                }
              }}
            >
              Want to join the crew? See open roles →
            </a>
          </p>
        </div>
      </section>

      <section className="abp-banner-section">
        <div className="abp-wrap">
          <div className="abp-banner">
            <h2>Your brand, next stop.</h2>
            <a href={CAL} className="abp-banner-btn">
              Book a discovery call →
            </a>
          </div>
        </div>
      </section>

      <footer className="abp-footer">
        <span>Growth Pod — Creative Systems Studio · Mumbai</span>
        <span>snigdha@growthpod.in · +91 93266 01206</span>
      </footer>
    </div>
  );
}

