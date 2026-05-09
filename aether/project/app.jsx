// AETHER — main app

const { useState, useEffect, useRef, useMemo } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "mistDensity": 40,
  "pillarIntensity": 60,
  "coralHue": "deep",
  "palette": "lavender",
  "displayFont": "tenor",
  "rippleAmp": 1,
  "reduceMotion": false
}/*EDITMODE-END*/;

const PALETTES = {
  lavender: { bgA: "#d8d3df", bgB: "#e8dcd6", bgC: "#c9c4d4",
              section: "radial-gradient(ellipse 80% 60% at 50% 30%, #e9dcd8 0%, #d8cdd2 45%, #b9b0c2 100%)",
              washTop: "#e9dcd8", washMid: "#d8cdd2", washBot: "#b9b0c2", washBase: "#cfc4cb" },
  warm:     { bgA: "#ece0d8", bgB: "#e8dcd6", bgC: "#dccfc8",
              section: "radial-gradient(ellipse 80% 60% at 50% 30%, #efe1d6 0%, #e0cec3 45%, #c2a99e 100%)",
              washTop: "#efe1d6", washMid: "#e0cec3", washBot: "#c2a99e", washBase: "#d8c2b8" },
  cool:     { bgA: "#cdd2dc", bgB: "#dadfe5", bgC: "#a8b0be",
              section: "radial-gradient(ellipse 80% 60% at 50% 30%, #dde2ea 0%, #c6cdd8 45%, #9ea6b4 100%)",
              washTop: "#dde2ea", washMid: "#c6cdd8", washBot: "#9ea6b4", washBase: "#bcc3cf" }
};

const FONTS = {
  cormorant: "'Cormorant Garamond', serif",
  italiana:  "'Italiana', serif",
  tenor:     "'Tenor Sans', serif"
};

const CORAL = {
  pinker: { coral: "#F4B5B0", coralDeep: "#E08980", glow: "rgba(224, 137, 128, 0.4)" },
  deep:   { coral: "#F4B5B0", coralDeep: "#D9645C", glow: "rgba(217, 100, 92, 0.4)" }
};

const FLEET = [
  { code: "01", name: "Halcyon", variant: "A", desc: "A long, low statement of stillness — engineered to make distance feel like memory.",  rate: "2,400" },
  { code: "02", name: "Cirrus",  variant: "B", desc: "Light meets aluminium. A coupe shaped by the same hand that draws clouds.",          rate: "1,950" },
  { code: "03", name: "Vesper",  variant: "C", desc: "A wedge of evening — designed for the hour the light turns gold and patient.",       rate: "3,200" },
  { code: "04", name: "Lumen",   variant: "D", desc: "Open-air, open-handed. The sky becomes the cabin; the cabin becomes the road.",       rate: "2,750" },
  { code: "05", name: "Seraph",  variant: "E", desc: "A sedan written in a quieter language — for the long quiet rooms between cities.",   rate: "2,100" },
  { code: "06", name: "Aurora",  variant: "F", desc: "Carriage to wherever you are going next; a soft warm break in the cold of arrival.", rate: "2,300" }
];

const LOCATIONS = [
  { city: "Los Angeles", tag: "Where the coast becomes cinema" },
  { city: "Miami",       tag: "A coral hour, held all night" },
  { city: "Monaco",      tag: "Stone, sea, and the sound of slow engines" },
  { city: "Dubai",       tag: "Glass cathedrals, warm wind" },
  { city: "Tokyo",       tag: "A neon morning fog" },
  { city: "Zurich",      tag: "Snow that listens" },
  { city: "Aspen",       tag: "Altitude as architecture" }
];

// ─── Mist canvas ─────────────────────────────────────────────────────
function MistCanvas({ density, reduceMotion }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, dpr;
    const setSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
    };
    setSize();
    window.addEventListener("resize", setSize);

    const count = Math.round(18 + (density / 100) * 28);
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: (60 + Math.random() * 140) * dpr,
      vx: (Math.random() - 0.5) * 0.18 * dpr,
      vy: (Math.random() - 0.5) * 0.06 * dpr,
      hue: Math.random() < 0.6 ? "lav" : "coral",
      a: 0.04 + Math.random() * 0.08
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < -p.r) p.x = w + p.r;
          if (p.x > w + p.r) p.x = -p.r;
          if (p.y < -p.r) p.y = h + p.r;
          if (p.y > h + p.r) p.y = -p.r;
        }
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        if (p.hue === "lav") {
          g.addColorStop(0, `rgba(220, 215, 230, ${p.a})`);
          g.addColorStop(1, "rgba(220, 215, 230, 0)");
        } else {
          g.addColorStop(0, `rgba(244, 181, 176, ${p.a * 0.9})`);
          g.addColorStop(1, "rgba(244, 181, 176, 0)");
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", setSize); };
  }, [density, reduceMotion]);
  return <canvas ref={ref} className="mist-canvas" />;
}

// ─── Cursor ──────────────────────────────────────────────────────────
function CursorTrail() {
  useEffect(() => {
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    const trail = document.createElement("div");
    trail.className = "cursor-trail";
    document.body.appendChild(dot);
    document.body.appendChild(trail);

    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let tx = x, ty = y;
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const over = (e) => {
      const t = e.target;
      const isLink = t.closest && (t.closest("a") || t.closest("button") || t.closest(".location-row") || t.closest(".fleet-card") || t.closest(".fleet-reserve"));
      dot.classList.toggle("hover", !!isLink);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    let raf;
    const tick = () => {
      tx += (x - tx) * 0.18;
      ty += (y - ty) * 0.18;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      trail.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      dot.remove(); trail.remove();
    };
  }, []);
  return null;
}

// ─── Reveal-on-scroll ────────────────────────────────────────────────
function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setVisible(true); }),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${visible ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

// ─── Letter materialize ──────────────────────────────────────────────
function Materialize({ text, delay = 0, step = 50 }) {
  return (
    <span aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} className={`letter ${ch === " " ? "space" : ""}`}
          style={{ animationDelay: `${delay + i * step}ms` }}>
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────
function Hero({ palette }) {
  const [videoOk, setVideoOk] = useState(true);
  return (
    <section className="hero" data-screen-label="01 Hero">
      {videoOk && (
        <video
          className="hero-video"
          autoPlay muted loop playsInline
          src="uploads/hero.mp4"
          onError={() => setVideoOk(false)}
        />
      )}
      <div className="hero-fallback" style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% 65%, rgba(244, 181, 176, 0.45) 0%, transparent 60%),
          radial-gradient(ellipse 90% 70% at 50% 110%, rgba(217, 100, 92, 0.35) 0%, transparent 50%),
          radial-gradient(ellipse 100% 80% at 50% 0%, rgba(201, 196, 212, 0.55) 0%, transparent 60%),
          linear-gradient(180deg, ${palette.bgA} 0%, ${palette.bgB} 50%, ${palette.bgC} 100%)`
      }} />
      <div className="hero-veil" />
      <div className="pillar" style={{ width: 220, top: "10%", height: "90%" }} />
      <div className="drop-hint">Drop hero.mp4 into uploads/ to replace this scene</div>

      <nav className="nav">
        <div className="nav-mark">AETHER</div>
        <div className="nav-links">
          <a href="#fleet">Fleet</a>
          <a href="#experience">Experience</a>
          <a href="#locations">Locations</a>
          <a href="#reserve">Reserve</a>
        </div>
      </nav>

      <div className="hero-content">
        <div className="hero-eyebrow eyebrow">
          <span className="dot" />
          EST · MMXXVI · A QUIET MACHINE
          <span className="dot" />
        </div>
        <h1 className="display hero-title">
          <Materialize text="Drive" delay={400} step={70} />
          <span style={{ display: "inline-block", width: "0.4em" }} />
          <span className="plain"><Materialize text="the" delay={900} step={70} /></span>
          <br />
          <em><Materialize text="Sublime" delay={1200} step={70} /></em>
        </h1>
        <div className="hero-sub">A FLEET OF SEVEN <span className="num">·</span> IN SEVEN CITIES</div>
      </div>

      <div className="scroll-ind">
        <div>SCROLL</div>
        <div className="line" />
      </div>
    </section>
  );
}

// ─── Manifesto ───────────────────────────────────────────────────────
function Manifesto({ bgImage }) {
  return (
    <section className="section manifesto" data-screen-label="02 Manifesto">
      <div className="section-bg" style={{ "--section-img": bgImage }} />
      <div className="pillar" />
      <div className="section-inner">
        <Reveal>
          <div className="eyebrow manifesto-eyebrow">— A QUIET MANIFESTO —</div>
        </Reveal>
        <Reveal delay={150}>
          <p className="manifesto-text">
            We do not rent cars.<br />
            We lend you a moment of <em>weightlessness</em> —<br />
            a quiet hour where the road dissolves<br />
            and the machine becomes air.
          </p>
        </Reveal>
        <Reveal delay={400}>
          <div className="manifesto-sig">— THE AETHER ATELIER, ZURICH</div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Fleet ───────────────────────────────────────────────────────────
function Fleet({ bgImage }) {
  const railRef = useRef(null);
  const [progress, setProgress] = useState(8);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const onScroll = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      setProgress(max > 0 ? (rail.scrollLeft / max) * 100 : 0);
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => rail.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="fleet" className="section fleet" data-screen-label="03 Fleet">
      <div className="section-bg" style={{ "--section-img": bgImage }} />
      <div className="section-inner">
        <div className="fleet-head">
          <Reveal>
            <div>
              <div className="eyebrow" style={{ marginBottom: 28 }}>— I · THE FLEET —</div>
              <h2 className="display fleet-title">
                Seven<br /><em>quiet</em> machines.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={200} className="fleet-meta">
            Each vehicle is a singular instrument — selected, kept, and tuned by our atelier in Zurich. The fleet does not grow. It deepens.
          </Reveal>
        </div>

        <div className="fleet-rail" ref={railRef}>
          {FLEET.map((c, i) => (
            <Reveal key={c.code} delay={i * 100} className="fleet-card">
              <div className="fleet-card-num">— №&nbsp;{c.code} —</div>
              <div className="fleet-stage">
                <Car variant={c.variant} id={`fleet-${c.code}`} />
              </div>
              <div className="fleet-name">{c.name}</div>
              <div className="fleet-desc">{c.desc}</div>
              <div className="fleet-foot">
                <div className="fleet-rate">FROM&nbsp; <strong>${c.rate}</strong> &nbsp;/ DAY</div>
                <a className="fleet-reserve" href="#reserve">Reserve →</a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="fleet-cue">
          <div className="label">DRAG · SCROLL</div>
          <div className="progress" style={{ "--pp": `${Math.max(8, progress)}%` }} />
          <div className="label muted">06 / 06</div>
        </div>
      </div>
    </section>
  );
}

// ─── Cinematic Showcase ──────────────────────────────────────────────
function Cinematic({ bgImage }) {
  return (
    <section className="section cinematic" data-screen-label="04 Cinematic">
      <div className="section-bg" style={{ "--section-img": bgImage }} />
      <div className="pillar" />
      <div className="cinematic-content">
        <Reveal>
          <div className="cinematic-stage">
            <Car variant="C" id="cinematic" />
          </div>
        </Reveal>
        <Reveal delay={200}>
          <p className="cinematic-text">
            Engineered in <em>silence</em>.<br />
            Delivered in light.
          </p>
        </Reveal>
        <Reveal delay={400}>
          <div className="cinematic-tag">— VESPER · NO. 03 —</div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Locations ───────────────────────────────────────────────────────
function Locations({ bgImage }) {
  return (
    <section id="locations" className="section locations" data-screen-label="05 Locations">
      <div className="section-bg" style={{ "--section-img": bgImage }} />
      <div className="section-inner">
        <div className="locations-head">
          <Reveal>
            <h2 className="display" style={{ fontSize: "clamp(48px, 6vw, 96px)" }}>
              Where we keep <em>them</em>.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="eyebrow">— II · LOCATIONS —</div>
          </Reveal>
        </div>
        <ul className="locations-list">
          {LOCATIONS.map((l, i) => (
            <Reveal as="li" key={l.city} delay={i * 80} className="location-row">
              <div className="location-num">— №&nbsp;0{i + 1}</div>
              <div className="location-name">{l.city}</div>
              <div className="location-tag">{l.tag}</div>
              <div className="location-arrow">→</div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ─── Reservation ─────────────────────────────────────────────────────
function Reservation({ bgImage }) {
  return (
    <section id="reserve" className="section" style={{ padding: "180px 40px 200px", textAlign: "center" }} data-screen-label="06 Reserve">
      <div className="section-bg" style={{ "--section-img": bgImage }} />
      <div className="pillar" style={{ width: 200, opacity: "calc(var(--pillar-opacity) * 0.6)" }} />
      <div className="section-inner" style={{ maxWidth: 720, margin: "0 auto" }}>
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 36 }}>— III · RESERVATION —</div>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="display" style={{ fontSize: "clamp(56px, 6.5vw, 110px)", marginBottom: 60 }}>
            Begin a <em>quieter</em><br />afternoon.
          </h2>
        </Reveal>
        <Reveal delay={250}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            marginBottom: 40,
            textAlign: "left"
          }}>
            {[
              { l: "CITY", v: "Los Angeles" },
              { l: "VEHICLE", v: "The Vesper" },
              { l: "ARRIVAL", v: "14 May 2026" },
              { l: "RETURN",  v: "17 May 2026" }
            ].map(f => (
              <div key={f.l} style={{ borderBottom: "0.5px solid rgba(58,51,64,0.25)", paddingBottom: 14 }}>
                <div className="eyebrow" style={{ marginBottom: 8 }}>{f.l}</div>
                <div style={{ fontFamily: "var(--display)", fontSize: 26, fontWeight: 300, fontStyle: "italic" }}>{f.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={400}>
          <button
            type="button"
            style={{
              background: "transparent",
              border: "0.5px solid var(--coral-deep)",
              color: "var(--coral-deep)",
              padding: "18px 48px",
              fontSize: 11,
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              cursor: "none",
              transition: "background 0.6s ease, color 0.6s ease",
              fontFamily: "var(--body)"
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--coral)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--coral-deep)"; }}
          >
            Reserve
          </button>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer" data-screen-label="07 Footer">
      <div className="footer-mark">AETHER</div>
      <div className="footer-line">A quiet machine in a loud world.</div>
      <div className="footer-meta">
        <div className="mail">HELLO@AETHER.DRIVE</div>
        <div className="links">
          <a href="#">INSTAGRAM</a>
          <a href="#">YOUTUBE</a>
          <a href="#">VIMEO</a>
        </div>
        <div>© MMXXVI · ZURICH</div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const palette = PALETTES[t.palette] || PALETTES.lavender;
  const coral = CORAL[t.coralHue] || CORAL.deep;
  const font = FONTS[t.displayFont] || FONTS.cormorant;

  // Apply CSS vars
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--mist-density", t.mistDensity);
    r.style.setProperty("--pillar-opacity", t.pillarIntensity / 100);
    r.style.setProperty("--coral", coral.coral);
    r.style.setProperty("--coral-deep", coral.coralDeep);
    r.style.setProperty("--coral-glow", coral.glow);
    r.style.setProperty("--display", font);
    r.style.setProperty("--ripple-amp", t.rippleAmp);
    r.style.setProperty("--wash-top", palette.washTop);
    r.style.setProperty("--wash-mid", palette.washMid);
    r.style.setProperty("--wash-bot", palette.washBot);
    r.style.setProperty("--wash-base", palette.washBase);
    document.body.classList.toggle("no-motion", !!t.reduceMotion);
  }, [t, coral, font]);

  // Section background — gradient inspired by the hero video's atmospheric tones,
  // not a pixel-for-pixel copy. Driven by the active palette.
  const bgImage = palette.section;

  return (
    <>
      <CursorTrail />
      <MistCanvas density={t.mistDensity} reduceMotion={t.reduceMotion} />

      <Hero palette={palette} />
      <Manifesto bgImage={bgImage} />
      <Fleet bgImage={bgImage} />
      <Cinematic bgImage={bgImage} />
      <Locations bgImage={bgImage} />
      <Reservation bgImage={bgImage} />
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Atmosphere" />
        <TweakSlider label="Mist density" value={t.mistDensity} min={0} max={100} step={5}
          onChange={(v) => setTweak("mistDensity", v)} />
        <TweakSlider label="Light pillar" value={t.pillarIntensity} min={0} max={100} step={5} unit="%"
          onChange={(v) => setTweak("pillarIntensity", v)} />
        <TweakSlider label="Reflection ripple" value={t.rippleAmp} min={0} max={3} step={0.25} unit="×"
          onChange={(v) => setTweak("rippleAmp", v)} />

        <TweakSection label="Palette" />
        <TweakRadio label="Tone" value={t.palette}
          options={["lavender", "warm", "cool"]}
          onChange={(v) => setTweak("palette", v)} />
        <TweakRadio label="Coral" value={t.coralHue}
          options={["pinker", "deep"]}
          onChange={(v) => setTweak("coralHue", v)} />

        <TweakSection label="Type" />
        <TweakSelect label="Display font" value={t.displayFont}
          options={[
            { value: "cormorant", label: "Cormorant Garamond" },
            { value: "italiana",  label: "Italiana" },
            { value: "tenor",     label: "Tenor Sans" }
          ]}
          onChange={(v) => setTweak("displayFont", v)} />

        <TweakSection label="Accessibility" />
        <TweakToggle label="Reduce motion" value={t.reduceMotion}
          onChange={(v) => setTweak("reduceMotion", v)} />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
