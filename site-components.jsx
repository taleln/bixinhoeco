// Bichinho&Co — Shared Components
// ui_kits/website/site-components.jsx

const { useState, useRef } = React;

// ── Dog Head SVG Mark ─────────────────────────────────────────
function DogMark({ color = "white", tongueColor = "#F9A8C9", size = 36 }) {
  // Dog head with floppy ears and tongue, drawn in a 72x90 internal space
  const s = size / 72;
  return (
    <svg width={size} height={Math.round(size * 90 / 72)} viewBox="0 0 72 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left floppy ear */}
      <path d="M10 30 Q4 8 14 4 Q24 0 28 18 Q32 34 22 40 Q14 42 10 30Z" fill={color} opacity="0.95"/>
      {/* Right floppy ear */}
      <path d="M62 30 Q68 8 58 4 Q48 0 44 18 Q40 34 50 40 Q58 42 62 30Z" fill={color} opacity="0.95"/>
      {/* Head */}
      <ellipse cx="36" cy="36" rx="26" ry="26" fill={color} opacity="0.95"/>
      {/* Snout */}
      <ellipse cx="36" cy="52" rx="14" ry="11" fill={color} opacity="0.95"/>
      {/* Nose */}
      <ellipse cx="36" cy="46" rx="6" ry="4" fill="rgba(0,0,0,0.18)"/>
      {/* Eyes */}
      <circle cx="24" cy="30" r="3.5" fill="rgba(0,0,0,0.18)"/>
      <circle cx="48" cy="30" r="3.5" fill="rgba(0,0,0,0.18)"/>
      {/* Tongue */}
      <path d="M30 60 Q28 70 30 78 Q32 84 36 84 Q40 84 42 78 Q44 70 42 60 Z" fill={tongueColor}/>
      <line x1="36" y1="62" x2="36" y2="80" stroke={tongueColor === "#F9A8C9" ? "#F0889B" : "#C05580"} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

// ── Logo ──────────────────────────────────────────────────────
function Logo({ dark = false, size = "md" }) {
  const configs = {
    sm: { dogSize: 24, fs: "15px", fs2: "13px", gap: "8px" },
    md: { dogSize: 32, fs: "20px", fs2: "17px", gap: "10px" },
    lg: { dogSize: 42, fs: "28px", fs2: "24px", gap: "12px" },
    xl: { dogSize: 56, fs: "38px", fs2: "32px", gap: "14px" },
  };
  const c = configs[size] || configs.md;
  const textColor = dark ? "#fff" : "#2D1B69";
  const accentColor = dark ? "#F9A8C9" : "#7C5CBF";
  const markColor = dark ? "white" : "#2D1B69";
  const tongueColor = dark ? "#F9A8C9" : "#E06FA0";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: c.gap }}>
      <DogMark color={markColor} tongueColor={tongueColor} size={c.dogSize} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: c.fs, fontWeight: 700,
          color: textColor, letterSpacing: "-0.02em" }}>Bichinho</span>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: c.fs2, fontWeight: 700,
          color: accentColor, fontStyle: "italic", letterSpacing: "-0.01em", marginTop: "-2px" }}>&amp;Co</span>
      </div>
    </div>
  );
}

// ── Nav ───────────────────────────────────────────────────────
function Nav({ page, setPage }) {
  const links = [
    { id: "home", label: "Início" },
    { id: "gallery", label: "Galeria" },
    { id: "packages", label: "Pacotes" },
    { id: "how", label: "Como funciona" },
  ];
  return (
    <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 48px", background: "rgba(245,240,255,0.92)",
      backdropFilter: "blur(12px)", borderBottom: "1px solid #EDE6FA",
      position: "sticky", top: 0, zIndex: 100 }}>
      <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <Logo />
      </button>
      <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
        {links.map(l => (
          <button key={l.id} onClick={() => setPage(l.id)}
            style={{ background: "none", border: "none", cursor: "pointer",
              fontSize: "14px", fontWeight: page === l.id ? 600 : 500,
              color: page === l.id ? "#2D1B69" : "#5A5570",
              fontFamily: "'DM Sans', sans-serif", padding: "4px 0",
              borderBottom: page === l.id ? "2px solid #7C5CBF" : "2px solid transparent",
              transition: "all 200ms" }}>
            {l.label}
          </button>
        ))}
      </div>
      <button onClick={() => setPage("order")}
        style={{ background: "#7C5CBF", color: "#fff", fontFamily: "'DM Sans', sans-serif",
          fontSize: "13px", fontWeight: 600, padding: "10px 22px",
          borderRadius: "100px", border: "none", cursor: "pointer",
          boxShadow: "0 4px 16px rgba(124,92,191,0.28)", transition: "all 200ms" }}
        onMouseEnter={e => { e.target.style.background = "#5E3FA0"; e.target.style.transform = "scale(1.02)"; }}
        onMouseLeave={e => { e.target.style.background = "#7C5CBF"; e.target.style.transform = "scale(1)"; }}>
        Criar minha arte
      </button>
    </nav>
  );
}

// ── Footer ────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{ background: "#2D1B69", padding: "48px", marginTop: "80px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          flexWrap: "wrap", gap: "32px", paddingBottom: "32px",
          borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Logo dark size="lg" />
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
              color: "rgba(255,255,255,0.55)", maxWidth: "260px", lineHeight: 1.6 }}>
              Transformamos fotos dos seus pets em obras de arte inesquecíveis.
            </p>
          </div>
          <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
            {[
              { title: "Navegação", links: [["home","Início"],["gallery","Galeria"],["packages","Pacotes"],["how","Como funciona"]] },
              { title: "Suporte", links: [["#","FAQ"],["#","Contato"],["#","Política de Privacidade"]] },
            ].map(col => (
              <div key={col.title} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 600,
                  letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>
                  {col.title}
                </div>
                {col.links.map(([href, label]) => (
                  <button key={label} onClick={() => setPage(href)}
                    style={{ background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left",
                      fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.65)",
                      transition: "color 200ms" }}
                    onMouseEnter={e => e.target.style.color = "#fff"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.65)"}>
                    {label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px",
          color: "rgba(255,255,255,0.3)", marginTop: "24px", textAlign: "center" }}>
          © 2026 Bichinho&amp;Co · Arte para quem ama de verdade
        </p>
      </div>
    </footer>
  );
}

// ── Btn ───────────────────────────────────────────────────────
function Btn({ children, onClick, variant = "primary", size = "md", style: extraStyle = {} }) {
  const base = { fontFamily: "'DM Sans', sans-serif", fontWeight: 600, border: "none",
    cursor: "pointer", borderRadius: "100px", display: "inline-flex", alignItems: "center",
    gap: "6px", transition: "all 200ms cubic-bezier(0.4,0,0.2,1)", whiteSpace: "nowrap" };
  const sizes = {
    sm: { fontSize: "12px", padding: "8px 18px" },
    md: { fontSize: "14px", padding: "12px 26px" },
    lg: { fontSize: "16px", padding: "15px 34px" },
  };
  const variants = {
    primary: { background: "#7C5CBF", color: "#fff", boxShadow: "0 4px 16px rgba(124,92,191,0.25)" },
    secondary: { background: "transparent", color: "#7C5CBF", border: "2px solid #7C5CBF" },
    accent: { background: "#F9A8C9", color: "#2D1B69" },
    ghost: { background: "transparent", color: "#5A5570", border: "1.5px solid #DCD9E8" },
    dark: { background: "#2D1B69", color: "#fff" },
  };
  const [hovered, setHovered] = useState(false);
  const hoverStyles = {
    primary: { background: "#5E3FA0", transform: "scale(1.02)" },
    secondary: { background: "#EDE6FA" },
    accent: { background: "#F0889B" },
    ghost: { background: "#F8F6FC", borderColor: "#C8B4EC" },
    dark: { background: "#1A0E40" },
  };
  return (
    <button onClick={onClick}
      style={{ ...base, ...sizes[size], ...variants[variant],
        ...(hovered ? hoverStyles[variant] : {}), ...extraStyle }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      {children}
    </button>
  );
}

// ── Badge ─────────────────────────────────────────────────────
function Badge({ children, variant = "primary" }) {
  const styles = {
    primary: { background: "#EDE6FA", color: "#5E3FA0" },
    accent:  { background: "#FDE0EE", color: "#C03B75" },
    dark:    { background: "#2D1B69", color: "#fff" },
    success: { background: "#E0F4EC", color: "#2A7A55" },
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center",
      padding: "3px 10px", borderRadius: "100px",
      fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 600,
      letterSpacing: "0.08em", textTransform: "uppercase",
      ...styles[variant] }}>
      {children}
    </span>
  );
}

// ── Stars ─────────────────────────────────────────────────────
function Stars({ n = 5 }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} style={{ color: "#F9A8C9", fontSize: "14px" }}>★</span>
      ))}
    </div>
  );
}

// ── PawIcon ───────────────────────────────────────────────────
function PawIcon({ size = 24, color = "#7C5CBF" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="6" cy="5.5" rx="2.2" ry="2.8"/>
      <ellipse cx="18" cy="5.5" rx="2.2" ry="2.8"/>
      <ellipse cx="3.5" cy="12" rx="2.2" ry="2.8"/>
      <ellipse cx="20.5" cy="12" rx="2.2" ry="2.8"/>
      <path d="M12 9.5c-4.2 0-7.2 3.2-5.5 7.2C7.5 19.2 10 20.5 12 20.5s4.5-1.3 5.5-3.8c1.7-4-1.3-7.2-5.5-7.2z"/>
    </svg>
  );
}

// ── ImagePlaceholder ──────────────────────────────────────────
function ImgPlaceholder({ width = "100%", height = 220, label = "", style: extra = {}, dark = false }) {
  return (
    <div style={{ width, height, borderRadius: "12px", overflow: "hidden",
      background: dark ? "linear-gradient(135deg,#3D2B5E,#2D1B69)" : "linear-gradient(135deg,#EDE6FA,#FDE8F2)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px",
      flexShrink: 0, ...extra }}>
      <PawIcon size={32} color={dark ? "rgba(249,168,201,0.5)" : "#C8B4EC"} />
      {label && <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "11px",
        color: dark ? "rgba(255,255,255,0.3)" : "#A98FD9", fontWeight: 500 }}>{label}</span>}
    </div>
  );
}

Object.assign(window, { DogMark, Logo, Nav, Footer, Btn, Badge, Stars, PawIcon, ImgPlaceholder });
