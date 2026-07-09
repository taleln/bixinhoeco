// Bichinho&Co — Pet portrait SVG illustrations
// Each function returns an inline SVG portraying a pet in a styled scene.

// Helper: generate a pet head silhouette (dog or cat)
function petHead({ type = "dog", color = "#3D2B5E", x = 100, y = 110, scale = 1, accent = "#F9A8C9" }) {
  if (type === "cat") {
    return (
      <g transform={`translate(${x},${y}) scale(${scale})`}>
        {/* Cat ears (pointy triangles) */}
        <path d="M-26 -20 L-32 -50 L-12 -32 Z" fill={color}/>
        <path d="M26 -20 L32 -50 L12 -32 Z" fill={color}/>
        {/* Inner ears */}
        <path d="M-24 -24 L-26 -42 L-16 -32 Z" fill={accent} opacity="0.6"/>
        <path d="M24 -24 L26 -42 L16 -32 Z" fill={accent} opacity="0.6"/>
        {/* Head */}
        <ellipse cx="0" cy="0" rx="32" ry="28" fill={color}/>
        {/* Cheek tufts */}
        <ellipse cx="-26" cy="8" rx="8" ry="6" fill={color}/>
        <ellipse cx="26" cy="8" rx="8" ry="6" fill={color}/>
        {/* Eyes */}
        <ellipse cx="-12" cy="-2" rx="3.5" ry="5" fill="#FAFAFA"/>
        <ellipse cx="12" cy="-2" rx="3.5" ry="5" fill="#FAFAFA"/>
        <ellipse cx="-12" cy="-1" rx="2" ry="3.5" fill="#1A0E40"/>
        <ellipse cx="12" cy="-1" rx="2" ry="3.5" fill="#1A0E40"/>
        {/* Nose */}
        <path d="M-3 8 L3 8 L0 13 Z" fill={accent}/>
        {/* Whiskers */}
        <line x1="-32" y1="12" x2="-12" y2="14" stroke="#fff" strokeWidth="0.8" opacity="0.6"/>
        <line x1="32" y1="12" x2="12" y2="14" stroke="#fff" strokeWidth="0.8" opacity="0.6"/>
      </g>
    );
  }
  // Dog
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* Floppy ears */}
      <path d="M-32 -10 Q-44 -28 -36 -38 Q-26 -42 -22 -22 Q-18 -6 -28 -2 Z" fill={color}/>
      <path d="M32 -10 Q44 -28 36 -38 Q26 -42 22 -22 Q18 -6 28 -2 Z" fill={color}/>
      {/* Head */}
      <ellipse cx="0" cy="0" rx="30" ry="28" fill={color}/>
      {/* Snout */}
      <ellipse cx="0" cy="14" rx="16" ry="12" fill={color}/>
      {/* Nose */}
      <ellipse cx="0" cy="8" rx="5" ry="3.5" fill="#1A0E40"/>
      {/* Eyes */}
      <circle cx="-11" cy="-4" r="3" fill="#FAFAFA"/>
      <circle cx="11" cy="-4" r="3" fill="#FAFAFA"/>
      <circle cx="-11" cy="-3" r="1.8" fill="#1A0E40"/>
      <circle cx="11" cy="-3" r="1.8" fill="#1A0E40"/>
      {/* Tongue (slightly out) */}
      <path d="M-4 22 Q-5 30 -2 32 Q0 33 2 32 Q5 30 4 22 Z" fill={accent}/>
    </g>
  );
}

// Scene 1: Royal/Medieval King (purple velvet, crown)
function ScenePortrait({ caseId }) {
  // Each caseId gets a different scene
  const scenes = {
    1: ( // Bob, Rei — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)" }}>
        <img src="images/bob-rei.jpeg" alt="Bob, o Rei"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        {/* Vertical Bichinho&Co watermark on right border */}
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    _1_old: (
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
        <defs>
          <radialGradient id="s1bg" cx="50%" cy="40%">
            <stop offset="0%" stopColor="#7C5CBF"/>
            <stop offset="100%" stopColor="#2D1B69"/>
          </radialGradient>
        </defs>
        <rect width="200" height="200" fill="url(#s1bg)"/>
        {/* Ornate frame inner border */}
        <rect x="8" y="8" width="184" height="184" fill="none" stroke="#F9A8C9" strokeWidth="0.8" opacity="0.5"/>
        <rect x="14" y="14" width="172" height="172" fill="none" stroke="#F9A8C9" strokeWidth="0.4" opacity="0.4"/>
        {/* Velvet drape behind */}
        <path d="M30 60 Q100 40 170 60 L170 200 L30 200 Z" fill="#4A2080" opacity="0.7"/>
        {/* Throne back */}
        <rect x="60" y="80" width="80" height="120" rx="40" fill="#5E3FA0"/>
        {/* Cape on dog */}
        <path d="M65 130 Q100 145 135 130 L145 200 L55 200 Z" fill="#C03B75"/>
        <path d="M65 130 Q100 145 135 130 L130 145 Q100 155 70 145 Z" fill="#FAFAFA" opacity="0.85"/>
        {petHead({ type: "dog", color: "#8B6F47", x: 100, y: 110, scale: 1.4, accent: "#F9A8C9" })}
        {/* Crown */}
        <g transform="translate(100,72)">
          <path d="M-22 0 L-18 -14 L-10 -4 L0 -18 L10 -4 L18 -14 L22 0 Z" fill="#F9A8C9" stroke="#C03B75" strokeWidth="0.5"/>
          <rect x="-22" y="0" width="44" height="6" fill="#F9A8C9" stroke="#C03B75" strokeWidth="0.5"/>
          <circle cx="-18" cy="-14" r="2" fill="#C03B75"/>
          <circle cx="0" cy="-18" r="2.5" fill="#C03B75"/>
          <circle cx="18" cy="-14" r="2" fill="#C03B75"/>
        </g>
      </svg>
    ),
    2: ( // Luna, Astronauta — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#1A0E40,#5E3FA0)" }}>
        <img src="images/luna-estrelas.jpeg" alt="Luna entre Estrelas"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        {/* Vertical Bichinho&Co watermark on right border */}
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    3: ( // Snow, Game of Thrones — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)" }}>
        <img src="images/snow-throne.jpeg" alt="Snow, Game of Thrones"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        {/* Vertical Bichinho&Co watermark on right border */}
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    4: ( // Mel & Família — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img src="images/mel-familia.jpeg" alt="Mel & Família"
          style={{ maxWidth: "78%", maxHeight: "100%", width: "auto", height: "auto",
            objectFit: "contain", display: "block" }} />
        {/* Vertical Bichinho&Co watermark on right border */}
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    5: ( // Nina, a Princesa — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)" }}>
        <img src="images/nina-princesa.jpeg" alt="Nina, a Princesa"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    6: ( // Rex Super-herói — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)" }}>
        <img src="images/rex-heroi.jpeg" alt="Rex Super-herói"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    7: ( // Bela & Tutora — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)" }}>
        <img src="images/bela-tutora.jpeg" alt="Bela & Tutora"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    8: ( // Max, o Cavaleiro — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)" }}>
        <img src="images/max-cavaleiro.jpeg" alt="Max, o Cavaleiro"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    9: ( // Mia Astronauta — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)" }}>
        <img src="images/mia-astronauta.jpeg" alt="Mia Astronauta"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
    10: ( // Toby Heroico — real photo
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative",
        background: "linear-gradient(135deg,#4A2080,#7C5CBF)" }}>
        <img src="images/toby-heroico.png" alt="Toby Heroico"
          style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }} />
        <div style={{ position: "absolute", top: "50%", right: "6px",
          transform: "translateY(-50%) rotate(90deg)", transformOrigin: "center",
          fontFamily: "'Playfair Display', serif", fontSize: "11px", fontWeight: 700,
          color: "rgba(220,215,235,0.55)", letterSpacing: "0.1em", whiteSpace: "nowrap",
          pointerEvents: "none" }}>
          Bichinho<span style={{ fontStyle: "italic" }}>&amp;Co</span>
        </div>
      </div>
    ),
  };
  return scenes[caseId] || scenes[1];
}

Object.assign(window, { ScenePortrait });
