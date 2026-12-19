import { useState } from "react";
import "./creators.css";

const CAL = "https://calendly.com/snigdha-growthpod/30min";

const HOUSE_RULES = [
  ["01", "Apply to up to [5] campaigns at a time."],
  ["02", "We reach out only if the brand picks you. No reply means not this time."],
  ["03", "Every brief is paid. Payment within [X] days of approval."],
  ["04", "No follower minimum for UGC. Good content beats big numbers."],
];

const STEPS = [
  ["Step 01", "Pick a brief", "See the brand, the pay, what to make and who they want."],
  ["Step 02", "Apply", "Your handle, your best reel, your city. Two minutes."],
  ["Step 03", "Get picked", "We share the full brief, product and script direction."],
  ["Step 04", "Shoot, post, get paid", "One round of feedback from us, then payment."],
];

const CATEGORIES = ["All", "Beauty", "Wellness", "Home", "Fashion", "Food"];

const CAMPAIGNS = [
  {
    id: "c1",
    category: "Beauty",
    brand: "[Skincare brand]",
    title: "Glass-skin routines, shot at home",
    pay: "₹[Amount]",
    deliverables: "1 Reel + 1 Story",
    lookingFor: "Women 20–35 · 5k+ followers · Any city",
    applyBy: "[Date]",
  },
  {
    id: "c2",
    category: "Wellness",
    brand: "[Wellness brand]",
    title: "Your honest morning ritual",
    pay: "₹[Amount] + product",
    deliverables: "1 UGC video (raw)",
    lookingFor: "All genders · Any followers · Hindi or English",
    applyBy: "[Date]",
  },
  {
    id: "c3",
    category: "Home",
    brand: "[Home decor brand]",
    title: "Style one corner of your room",
    pay: "₹[Amount]",
    deliverables: "2 Reels",
    lookingFor: "Home & decor creators · 10k+ · Metro cities",
    applyBy: "[Date]",
  },
  {
    id: "c4",
    category: "Fashion",
    brand: "[Fashion brand]",
    title: "Three looks, one kurta",
    pay: "₹[Amount]",
    deliverables: "1 Reel + 3 Stories",
    lookingFor: "Women 18–30 · 3k+ · Mumbai, Delhi, Bangalore",
    applyBy: "[Date]",
  },
  {
    id: "c5",
    category: "Food",
    brand: "[Snack brand]",
    title: "Desk-snack taste test",
    pay: "Product + ₹[Amount]",
    deliverables: "1 UGC video (raw)",
    lookingFor: "Office-goers · Any followers · Any city",
    applyBy: "[Date]",
  },
  {
    id: "c6",
    category: "Wellness",
    brand: "[Air purifier brand]",
    title: "What does clean air feel like at home?",
    pay: "₹[Amount]",
    deliverables: "1 Reel + 1 Story",
    lookingFor: "Parents & homeowners · 5k+ · Delhi NCR",
    applyBy: "[Date]",
  },
];

const FAQS = [
  [
    "Do I need a big following?",
    "No. Many briefs are UGC, which brands run as ads from their own page. What matters is how you shoot and talk on camera.",
  ],
  [
    "How and when do I get paid?",
    "[Bank transfer or UPI] within [X] days of the brand approving your content.",
  ],
  [
    "Do I keep the product?",
    "[Usually yes. Each brief says so.]",
  ],
  [
    "Who owns the content?",
    "[Usage rights, duration and platforms are listed in the full brief before you say yes.]",
  ],
];

export default function CreatorsPage() {
  const [cat, setCat] = useState("All");
  const [picked, setPicked] = useState("The creator pool");
  const [submitted, setSubmitted] = useState(false);

  const visibleCampaigns = CAMPAIGNS.filter(
    (c) => cat === "All" || c.category === cat
  );
  const count = String(visibleCampaigns.length).padStart(2, "0");

  const handlePickCampaign = (e, title) => {
    e.preventDefault();
    setPicked(title);
    setSubmitted(false);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="crp-page">
      <section className="crp-hero">
        <div className="crp-wrap crp-hero-inner">
          <div className="crp-hero-left">
            <p className="crp-eyebrow">
              <span className="crp-dot">●</span>&nbsp; Creator collabs · Now casting
            </p>
            <h1>
              Brands are
              <br />
              looking for you<span className="crp-accent">.</span>
            </h1>
            <p className="crp-hero-sub">
              Paid UGC and creator campaigns from the D2C brands we work with. Pick a
              brief, apply in two minutes, and if the brand picks you, we take it
              from there.
            </p>
            <div className="crp-hero-ctas">
              <a
                className="crp-btn-org"
                href="#campaigns"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("campaigns")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                See open campaigns ↓
              </a>
              <a
                className="crp-btn-out"
                href="#brands"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("brands")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                I'm a brand
              </a>
            </div>
          </div>

          <div className="crp-rules">
            <p className="crp-rules-label">House rules</p>
            <ol className="crp-rules-list">
              {HOUSE_RULES.map(([num, text]) => (
                <li key={num}>
                  <span className="crp-rules-num">{num}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="crp-steps">
        <div className="crp-steps-grid">
          {STEPS.map(([num, title, desc]) => (
            <div key={num} className="crp-step">
              <p className="crp-step-num">{num}</p>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="campaigns" className="crp-campaigns">
        <div className="crp-wrap">
          <div className="crp-camp-head">
            <div>
              <p className="crp-eyebrow crp-eyebrow-sm">
                <span className="crp-dot">●</span>&nbsp; Open campaigns · {count} live
              </p>
              <h2>
                Pick your brief<span className="crp-accent">.</span>
              </h2>
            </div>

            <div className="crp-filters" role="group" aria-label="Filter by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`crp-filter-btn${cat === c ? " active" : ""}`}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="crp-camp-grid">
            {visibleCampaigns.map((c) => (
              <article key={c.id} className="crp-card">
                <div className="crp-card-media">
                  <div className="crp-card-placeholder">Campaign visual</div>
                  <span className="crp-pill-cat">{c.category}</span>
                  <span className="crp-pill-status">Open</span>
                </div>
                <div className="crp-card-body">
                  <div>
                    <p className="crp-card-brand">{c.brand}</p>
                    <h3 className="crp-card-title">{c.title}</h3>
                  </div>
                  <dl className="crp-card-meta">
                    <dt>You get</dt>
                    <dd className="crp-pay">{c.pay}</dd>
                    <dt>You make</dt>
                    <dd>{c.deliverables}</dd>
                    <dt>Looking for</dt>
                    <dd>{c.lookingFor}</dd>
                    <dt>Apply by</dt>
                    <dd>{c.applyBy}</dd>
                  </dl>
                  <a
                    href="#apply"
                    className="crp-card-cta"
                    onClick={(e) => handlePickCampaign(e, c.title)}
                  >
                    Apply now →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="crp-apply">
        <div className="crp-wrap crp-apply-inner">
          <div className="crp-apply-left">
            <p className="crp-eyebrow crp-eyebrow-sm crp-eyebrow-light">
              <span className="crp-dot">●</span>&nbsp; Apply
            </p>
            <h2>
              Two minutes.
              <br />
              That's it<span className="crp-accent">.</span>
            </h2>
            <p className="crp-apply-sub">
              Not seeing a brief for you yet? Apply to the creator pool anyway. We
              cast from it first when new campaigns open.
            </p>
            <div className="crp-applying-box">
              <p className="crp-applying-label">Applying for</p>
              <p className="crp-applying-val">{picked}</p>
            </div>
          </div>

          <form className="crp-form" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="f-name" className="crp-label">
                Full name
              </label>
              <input
                id="f-name"
                type="text"
                placeholder="Your name"
                className="crp-input"
              />
            </div>

            <div>
              <label htmlFor="f-ig" className="crp-label">
                Instagram handle
              </label>
              <input
                id="f-ig"
                type="text"
                placeholder="@yourhandle"
                className="crp-input"
              />
            </div>

            <div>
              <label htmlFor="f-fol" className="crp-label">
                Followers
              </label>
              <select id="f-fol" className="crp-select" defaultValue="Under 5k">
                <option>Under 5k</option>
                <option>5k–20k</option>
                <option>20k–100k</option>
                <option>100k+</option>
              </select>
            </div>

            <div>
              <label htmlFor="f-city" className="crp-label">
                City
              </label>
              <input
                id="f-city"
                type="text"
                placeholder="Where you shoot from"
                className="crp-input"
              />
            </div>

            <div>
              <label htmlFor="f-niche" className="crp-label">
                Your niche
              </label>
              <select id="f-niche" className="crp-select" defaultValue="Beauty">
                <option>Beauty</option>
                <option>Wellness</option>
                <option>Home</option>
                <option>Fashion</option>
                <option>Food</option>
                <option>Lifestyle</option>
              </select>
            </div>

            <div>
              <label htmlFor="f-wa" className="crp-label">
                WhatsApp number
              </label>
              <input
                id="f-wa"
                type="tel"
                placeholder="+91"
                className="crp-input"
              />
            </div>

            <div className="crp-field-full">
              <label htmlFor="f-reel" className="crp-label">
                Link to your best reel
              </label>
              <input
                id="f-reel"
                type="url"
                placeholder="https://instagram.com/reel/…"
                className="crp-input"
              />
            </div>

            <label className="crp-check">
              <input type="checkbox" />
              <span>
                I'm okay with Growth Pod sharing my profile with the brand for this
                campaign.
              </span>
            </label>

            <button type="submit" className="crp-submit">
              Send application →
            </button>

            {submitted && (
              <p className="crp-form-note">
                Application noted for "{picked}". We reach out if the brand picks you.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="crp-faq">
        <div className="crp-wrap crp-faq-inner">
          <h2>
            Good to know<span className="crp-accent">.</span>
          </h2>
          <div className="crp-faq-list">
            {FAQS.map(([q, a]) => (
              <details key={q} className="crp-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="brands" className="crp-brands">
        <div className="crp-wrap">
          <div className="crp-brands-box">
            <div className="crp-brands-copy">
              <p className="crp-brands-eyebrow">For brands</p>
              <h2>Need creators? Brief us once.</h2>
              <p>
                We cast, brief, review and deliver ready-to-run UGC and creator
                content, with the strategy around it.
              </p>
            </div>
            <a className="crp-brands-cta" href={CAL}>
              Book a discovery call →
            </a>
          </div>
        </div>
      </section>

      <footer className="crp-footer">
        <span>Growth Pod — Creative Systems Studio · Mumbai</span>
        <span>snigdha@growthpod.in · +91 93266 01206</span>
      </footer>
    </div>
  );
}

