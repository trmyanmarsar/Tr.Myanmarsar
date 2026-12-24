import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleCheck,
  Clipboard,
  Globe2,
  Layers3,
  LockKeyhole,
  Menu,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const workflow = [
  {
    number: "01",
    title: "Name your corner",
    text: "Tell us the address you want to use. We’ll keep the setup focused on the records that matter.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Verify once",
    text: "Add one simple DNS record. Domainly watches for the change and confirms it the moment it lands.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Go live secure",
    text: "SSL is handled automatically, so your custom address is ready for every visitor and every device.",
    icon: Zap,
  },
];

const benefits = [
  {
    icon: Sparkles,
    eyebrow: "01 / Your name",
    title: "A URL that feels like you.",
    text: "Swap the generic link for an address your audience can remember, trust, and share.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "02 / No guesswork",
    title: "Verification you can see.",
    text: "Clear progress states replace the usual DNS anxiety. You always know what’s next.",
  },
  {
    icon: Layers3,
    eyebrow: "03 / One calm place",
    title: "Domains, minus the clutter.",
    text: "Manage every branded address from one clean workspace without digging through settings.",
  },
];

function Logo() {
  return (
    <a href="#top" className="brand" aria-label="Domainly home">
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-orbit" />
        <Sparkles size={13} strokeWidth={2.5} />
      </span>
      <span>domainly</span>
    </a>
  );
}

function StatusRow({ label, detail, done = true }: { label: string; detail: string; done?: boolean }) {
  return (
    <div className="status-row">
      <span className={`status-icon ${done ? "is-done" : "is-waiting"}`}>
        {done ? <Check size={14} strokeWidth={3} /> : <span className="status-dot" />}
      </span>
      <span className="status-copy">
        <strong>{label}</strong>
        <span>{detail}</span>
      </span>
      <span className={`status-state ${done ? "ready" : "waiting"}`}>{done ? "Ready" : "Waiting"}</span>
    </div>
  );
}

export default function Home() {
  const [domain, setDomain] = useState("atelier-marie.com");
  const [inspectedDomain, setInspectedDomain] = useState("atelier-marie.com");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const normalizedDomain = useMemo(() => {
    const trimmed = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/$/, "");
    return trimmed || "your-domain.com";
  }, [domain]);

  const inspectDomain = () => {
    setInspectedDomain(normalizedDomain);
    toast.success(`${normalizedDomain} is ready to connect`, {
      description: "This preview shows the clear steps your visitors will see.",
    });
  };

  const copyDomain = async () => {
    try {
      await navigator.clipboard.writeText(inspectedDomain);
      toast.success("Domain copied");
    } catch {
      toast.info(inspectedDomain);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="top" className="site-shell">
      <div className="top-note">
        <span className="signal-dot" />
        <span>Custom domains, without the DNS detour.</span>
        <a href="#workflow">See the flow <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <div className="container nav-inner">
          <Logo />
          <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <a href="#product" onClick={closeMenu}>Product</a>
            <a href="#workflow" onClick={closeMenu}>How it works</a>
            <a href="#trust" onClick={closeMenu}>Why Domainly</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a href="#connect" className="nav-mobile-cta" onClick={closeMenu}>Connect a domain <ArrowRight size={15} /></a>
          </nav>
          <div className="nav-actions">
            <a href="#connect" className="text-link nav-desktop-link">Sign in</a>
            <a href="#connect" className="button button-small nav-desktop-link">Connect a domain <ArrowUpRight size={15} /></a>
            <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      <section className="hero-section" id="product">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Custom domains for the independent web</div>
            <h1>Your domain.<br /><em>Finally, in control.</em></h1>
            <p className="hero-lede">Give your work a real front door. Domainly makes connecting, verifying, and managing a branded domain feel refreshingly straightforward.</p>
            <div className="hero-actions">
              <a href="#connect" className="button button-primary">Connect a domain <ArrowUpRight size={17} /></a>
              <a href="#workflow" className="button button-quiet">See how it works <ArrowRight size={17} /></a>
            </div>
            <div className="hero-proof"><CircleCheck size={17} /> <span>SSL included · No lock-in · Setup in minutes</span></div>
          </div>

          <div className="hero-art" aria-label="Domain status preview">
            <div className="paper-shadow" />
            <div className="signal-orbit orbit-one" />
            <div className="signal-orbit orbit-two" />
            <div className="hero-card">
              <div className="card-topline"><span className="mini-label">DOMAIN STATUS</span><span className="live-pill"><span className="live-dot" /> Live preview</span></div>
              <div className="domain-heading"><span className="domain-icon"><Globe2 size={20} /></span><div><span className="mini-label">CONNECTED ADDRESS</span><strong>{inspectedDomain}</strong></div><button className="icon-button" onClick={copyDomain} aria-label="Copy domain"><Clipboard size={16} /></button></div>
              <div className="status-list"><StatusRow label="Domain connected" detail="DNS records found" /><StatusRow label="Ownership verified" detail="Verified just now" /><StatusRow label="SSL certificate" detail="Automatic protection" /></div>
              <div className="card-footer"><span><LockKeyhole size={15} /> Secure by default</span><span className="arrow-badge"><ArrowUpRight size={15} /></span></div>
            </div>
            <div className="floating-note note-top"><span className="note-check"><Check size={11} /></span><span><strong>All clear</strong><small>Ready to publish</small></span></div>
            <div className="floating-note note-bottom"><span className="tiny-mark"><Sparkles size={13} /></span><span><strong>domainly</strong><small>makes it feel easy</small></span></div>
          </div>
        </div>
        <div className="container logo-strip"><span>BUILT FOR PEOPLE MAKING</span><i /> <span>Portfolios</span><i /> <span>Stores</span><i /> <span>Newsletters</span><i /> <span>Studios</span></div>
      </section>

      <section className="statement-section">
        <div className="container statement-grid">
          <p className="section-kicker">The good kind of technical</p>
          <div><h2>Infrastructure that stays<br /><em>out of your way.</em></h2><p className="statement-copy">Your audience should notice your work, not the machinery underneath it. Domainly gives you the confidence of a proper setup without handing you a manual.</p></div>
        </div>
      </section>

      <section className="workflow-section" id="workflow">
        <div className="container">
          <div className="section-heading-row"><div><p className="section-kicker">The Domainly method</p><h2>Three steps to <em>your address.</em></h2></div><p className="section-side-copy">A guided path from “I have a domain” to “It’s live.” No tabs, no guesswork, no waiting around for a support ticket.</p></div>
          <div className="workflow-list">
            {workflow.map(({ number, title, text, icon: Icon }, index) => (
              <article className="workflow-item" key={number}>
                <div className="workflow-number">{number}</div><div className="workflow-icon"><Icon size={24} strokeWidth={1.6} /></div><div className="workflow-content"><h3>{title}</h3><p>{text}</p></div>{index < workflow.length - 1 && <div className="workflow-connector" />}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inspector-section" id="connect">
        <div className="container inspector-grid">
          <div className="inspector-copy"><p className="section-kicker">Try the clear version</p><h2>Start with a name<br /><em>that’s yours.</em></h2><p>Type in the domain you already own — or the one you’re about to. This is how simple the first step feels with Domainly.</p><a href="#faq" className="inline-link">Have questions? We have answers <ArrowRight size={16} /></a></div>
          <div className="inspector-card">
            <div className="inspector-card-head"><span className="mini-label">CONNECT A DOMAIN</span><span className="step-count">1 <span>/ 3</span></span></div>
            <label htmlFor="domain-input">Your domain</label>
            <div className="domain-input-wrap"><Globe2 size={18} /><input id="domain-input" value={domain} onChange={(event) => setDomain(event.target.value)} onKeyDown={(event) => event.key === "Enter" && inspectDomain()} aria-describedby="domain-help" /><button onClick={inspectDomain} aria-label="Inspect domain"><ArrowRight size={18} /></button></div>
            <p id="domain-help" className="input-help"><span className="input-check"><Check size={11} /></span> We’ll check the format, then guide the rest.</p>
            <div className="inspector-divider" />
            <div className="example-row"><span>Examples</span><button onClick={() => setDomain("hello-jules.studio")}>hello-jules.studio</button><button onClick={() => setDomain("margotwrites.com")}>margotwrites.com</button></div>
          </div>
        </div>
      </section>

      <section className="benefits-section" id="trust">
        <div className="container"><div className="section-heading-row benefits-heading"><div><p className="section-kicker">Why people switch</p><h2>Less setup.<br /><em>More presence.</em></h2></div><p className="section-side-copy">The little details of a good domain experience add up to something big: being taken seriously on your own terms.</p></div><div className="benefit-grid">{benefits.map(({ icon: Icon, eyebrow, title, text }) => <article className="benefit-card" key={eyebrow}><Icon className="benefit-icon" size={25} strokeWidth={1.6} /><p className="section-kicker">{eyebrow}</p><h3>{title}</h3><p>{text}</p><ArrowUpRight className="benefit-arrow" size={18} /></article>)}</div></div>
      </section>

      <section className="domains-section"><div className="container domains-inner"><div className="domains-copy"><p className="section-kicker">Bring your own address</p><h2>Whatever you’re building,<br /><em>make it unmistakably yours.</em></h2></div><div className="domain-marquee"><span className="domain-tag is-cobalt">morganmakes.co</span><span className="domain-tag">studio-nami.com</span><span className="domain-tag is-ink">thegoodbrief.org</span><span className="domain-tag">hello-jules.studio</span><span className="domain-tag is-cobalt">fieldnotes.press</span></div></div></section>

      <section className="faq-section" id="faq"><div className="container faq-grid"><div><p className="section-kicker">A few clear answers</p><h2>Good to<br /><em>know.</em></h2></div><div className="faq-list">{[
        ["Do I need to know DNS to use Domainly?", "Not at all. We translate every technical step into one clear action, then show you exactly when it’s complete."],
        ["Can I use a domain I already own?", "Yes. Bring a domain from any registrar and Domainly will guide you through the quick connection."],
        ["Is SSL included?", "Yes. Secure HTTPS protection is included automatically once your domain is verified."],
      ].map(([question, answer], index) => <div className={`faq-item ${openFaq === index ? "is-open" : ""}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span>{openFaq === index ? <Minus size={18} /> : <Plus size={18} />}</button><div className="faq-answer"><p>{answer}</p></div></div>)}</div></div></section>

      <section className="cta-section"><div className="container cta-panel"><div className="cta-star"><Sparkles size={20} /></div><p className="section-kicker">Your next good move</p><h2>Give your work<br /><em>a proper address.</em></h2><p>Connect a domain today. The rest can stay simple.</p><a href="#connect" className="button button-light">Connect a domain <ArrowUpRight size={17} /></a><div className="cta-orbit orbit-one" /><div className="cta-orbit orbit-two" /></div></section>

      <footer className="site-footer"><div className="container footer-top"><Logo /><p>Branded presence, made clear.</p><div className="footer-links"><a href="#product">Product</a><a href="#workflow">How it works</a><a href="#faq">FAQ</a><a href="#connect">Connect</a></div></div><div className="container footer-bottom"><span>© 2026 Domainly, for the independent web.</span><span>Built with care &nbsp;·&nbsp; <a href="#top">Back to top ↑</a></span></div></footer>
    </main>
  );
}
