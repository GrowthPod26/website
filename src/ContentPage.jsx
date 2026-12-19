import { useRef, useState } from "react";
import "./content.css";

const CAL = "https://calendly.com/snigdha-growthpod/30min";

const FORMATS = ["All", "Reels", "UGC", "Shoots", "Ads"];

const BRANDS = [
  { id: "quad", num: "01", initials: "QD", name: "Quad" },
  { id: "una", num: "02", initials: "UN", name: "Una" },
  { id: "mindwise", num: "03", initials: "MW", name: "Mindwise" },
  { id: "lmnop", num: "04", initials: "LM", name: "LMNOP" },
  { id: "rome", num: "05", initials: "RB", name: "Rome Beauty" },
  { id: "orby", num: "06", initials: "OH", name: "The Orby House" },
];

const ALL_WORK = [
  { label: "Quad · reel 1", brand: "Quad", format: "Reels" },
  { label: "Una · reel 1", brand: "Una", format: "UGC" },
  { label: "Mindwise · reel 1", brand: "Mindwise", format: "Reels" },
  { label: "LMNOP · reel 1", brand: "LMNOP", format: "Ads" },
  { label: "Rome Beauty · reel 1", brand: "Rome Beauty", format: "Shoots" },
  { label: "The Orby House · reel 1", brand: "The Orby House", format: "Reels" },
  { label: "Una · reel 2", brand: "Una", format: "Ads" },
  { label: "Quad · reel 2", brand: "Quad", format: "Shoots" },
];

const ReelIcons = () => (
  <div className="cp-reel-icons" aria-hidden="true">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F4F4F1" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F4F4F1" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 5h16v11H8l-4 4z" />
    </svg>
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F4F4F1" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d="M21 3 3 10l7 3 3 7z" />
      <path d="m10 13 4-4" />
    </svg>
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F4F4F1" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d="M6 3h12v18l-6-4-6 4z" />
    </svg>
  </div>
);

export default function ContentPage() {
  const [selectedBrand, setSelectedBrand] = useState("quad");
  const [selectedFormat, setSelectedFormat] = useState("All");
  const feedRef = useRef(null);

  const cur = BRANDS.find((b) => b.id === selectedBrand) || BRANDS[0];

  const handlePickBrand = (id, e) => {
    e.preventDefault();
    setSelectedBrand(id);
    const slide = feedRef.current?.querySelector(`#reel-${id}`);
    if (slide) {
      slide.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const handleFeedScroll = () => {
    const el = feedRef.current;
    if (!el || !el.clientHeight) return;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    const brand = BRANDS[idx];
    if (brand && brand.id !== selectedBrand) {
      setSelectedBrand(brand.id);
    }
  };

  const visibleWork =
    selectedFormat === "All"
      ? ALL_WORK
      : ALL_WORK.filter((item) => item.format === selectedFormat);

  return (
    <div className="cp-page">
      <section className="cp-hero">
        <div className="cp-wrap cp-hero-inner">
          <div>
            <p className="cp-eyebrow">
              <span>●</span>&nbsp; Content
            </p>
            <h1>
              Made for the feed<span>.</span>
            </h1>
          </div>
          <p className="cp-hero-sub">
            Reels, UGC, shoots and ads we’ve made for D2C brands. Pick a brand, then scroll the phone like you would on Instagram.
          </p>
        </div>
      </section>

      <section className="cp-stage">
        <p aria-hidden="true" className="cp-watermark">
          SCROLL. STOP.
        </p>

        <div className="cp-wrap cp-stage-inner">
          <div className="cp-controls">
            <p className="cp-mono-label">Format</p>
            <div className="cp-formats">
              {FORMATS.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  className={`cp-fmt-pill${selectedFormat === fmt ? " active" : ""}`}
                  onClick={() => setSelectedFormat(fmt)}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <p className="cp-mono-label cp-brands-label">Brands</p>
            <div className="cp-brand-list">
              {BRANDS.map((b) => (
                <a
                  key={b.id}
                  href={`#reel-${b.id}`}
                  onClick={(e) => handlePickBrand(b.id, e)}
                  className={`cp-brand-row${selectedBrand === b.id ? " active" : ""}`}
                >
                  <span className="cp-brand-num">{b.num}</span>
                  <span className="cp-brand-name">{b.name}</span>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>

          <div className="cp-phone">
            <div className="cp-phone-screen">
              <div className="cp-status-bar">
                <span className="cp-time">9:41</span>
                <span className="cp-island" />
                <span className="cp-signal">5G</span>
              </div>
              <div className="cp-reels-title">Reels</div>

              <div className="cp-feed" ref={feedRef} onScroll={handleFeedScroll}>
                {BRANDS.map((b) => (
                  <div key={b.id} id={`reel-${b.id}`} className="cp-reel">
                    <div className="cp-reel-slot">Drop a {b.name} reel here</div>
                    <ReelIcons />
                    <div className="cp-reel-meta">
                      <div className="cp-reel-author">
                        <span className="cp-reel-avatar">{b.initials}</span>
                        <span className="cp-reel-brand">{b.name}</span>
                        <span className="cp-reel-follow">Follow</span>
                      </div>
                      <p className="cp-reel-caption">[Caption for the {b.name} reel]</p>
                      <p className="cp-reel-credit">Made by Growth Pod</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cp-details">
            <p className="cp-mono-label">Now playing · {cur.num} / 06</p>
            <h2>
              {cur.name}
              <span>.</span>
            </h2>
            <p className="cp-category">[Category]</p>

            <div className="cp-detail-block">
              <p className="cp-mono-label">What we did</p>
              <p className="cp-detail-text">
                [Strategy · Shoot · Edit · Performance for {cur.name}]
              </p>
            </div>

            <div className="cp-detail-block">
              <p className="cp-mono-label">The result</p>
              <p className="cp-result-num">[Headline number]</p>
              <p className="cp-result-sub">[What it means, in one line]</p>
            </div>

            <a href={CAL} className="cp-cta-org">
              Want content like this? →
            </a>
          </div>
        </div>
      </section>

      <section className="cp-grid-section">
        <div className="cp-wrap">
          <div className="cp-grid-header">
            <div>
              <p className="cp-eyebrow">
                <span>●</span>&nbsp; All work
              </p>
              <h2>
                Every reel, at a glance<span>.</span>
              </h2>
            </div>
            <p className="cp-grid-sub">
              The full grid for people who’d rather browse than scroll.
            </p>
          </div>

          <div className="cp-grid">
            {visibleWork.map((item) => (
              <div key={item.label} className="cp-grid-card">
                <div className="cp-grid-slot">{item.label}</div>
                <p>{item.brand}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cp-banner-section">
        <div className="cp-banner">
          <h2>Your brand could be next on the feed.</h2>
          <a href={CAL} className="cp-banner-btn">
            Book a discovery call →
          </a>
        </div>
      </section>

      <footer className="cp-footer">
        <span>Growth Pod — Creative Systems Studio · Mumbai</span>
        <span>snigdha@growthpod.in · +91 75819 68901</span>
      </footer>
    </div>
  );
}

