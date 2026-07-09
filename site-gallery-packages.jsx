// Bichinho&Co — Gallery & Packages Pages
const { useState } = React;

// ── Mini before/after thumbnail ──────────────────────────────
function BeforeAfter({ caseId, beforeBg = "#3D2B5E" }) {
  return (
    <div style={{ position: "relative", height: "240px", overflow: "hidden" }}>
      {/* "After" — the styled portrait fills full card */}
      <div style={{ position: "absolute", inset: 0 }}>
        <ScenePortrait caseId={caseId} />
      </div>
      {/* "Before" — original photo placeholder peeking on left */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "32%",
        background: beforeBg, display: "flex", alignItems: "center", justifyContent: "center",
        clipPath: "polygon(0 0, 100% 0, 84% 100%, 0 100%)" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
          opacity: 0.55 }}>
          <PawIcon size={22} color="rgba(255,255,255,0.65)" />
          <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.75)",
            fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Foto</span>
        </div>
      </div>
      {/* Diagonal line */}
      <div style={{ position: "absolute", left: "29%", top: 0, bottom: 0, width: "2px",
        background: "rgba(255,255,255,0.5)", transform: "skewX(-8deg)", transformOrigin: "top" }} />
      {/* "Antes" / "Depois" labels */}
      <span style={{ position: "absolute", top: "10px", left: "10px",
        fontSize: "9px", fontWeight: 700, color: "rgba(255,255,255,0.85)",
        background: "rgba(0,0,0,0.35)", padding: "3px 8px", borderRadius: "100px",
        letterSpacing: "0.1em", textTransform: "uppercase" }}>Antes</span>
      <span style={{ position: "absolute", top: "10px", right: "10px",
        fontSize: "9px", fontWeight: 700, color: "#2D1B69",
        background: "#F9A8C9", padding: "3px 8px", borderRadius: "100px",
        letterSpacing: "0.1em", textTransform: "uppercase" }}>Depois</span>
    </div>
  );
}

// ── Gallery Page ───────────────────────────────────────────────
function GalleryPage({ setPage }) {
  const filters = ["Todos", "Cachorros", "Gatos", "Família", "Realeza", "Astronauta", "Quadro a Óleo", "Super-herói"];
  const [active, setActive] = useState("Todos");
  const [selectedCase, setSelectedCase] = useState(null);

  // Each entry is a real "case" — package delivered to a client
  const cases = [
    {
      id: 2, label: "Luna entre Estrelas", tutor: "João Silva", city: "Belo Horizonte, MG",
      pkg: "Premium", style: "Astronauta", pet: "Gato", tag: "Astronauta",
      bg: "linear-gradient(135deg,#1A0E40,#A98FD9)",
      quote: "Minha Luna parece flutuar mesmo. Levei pra moldura no dia seguinte.",
      date: "Fev 2026",
    },
    {
      id: 1, label: "Bob, o Rei", tutor: "Maria Rosa", city: "São Paulo, SP",
      pkg: "Família", style: "Realeza Medieval", pet: "Cachorro", tag: "Realeza",
      bg: "linear-gradient(135deg,#4A2080,#7C5CBF)",
      quote: "Fiquei emocionada quando vi. Bob virou o rei que sempre foi!",
      date: "Mar 2026",
    },
    {
      id: 4, label: "Mel & Família", tutor: "Família Almeida", city: "Curitiba, PR",
      pkg: "Premium", style: "Família Real", pet: "Família", tag: "Família",
      bg: "linear-gradient(135deg,#4A2080,#7C5CBF)",
      quote: "Presentamos minha mãe no Natal. Ela chorou — todos os 3 cães e o gato juntos!",
      date: "Dez 2025",
    },
    {
      id: 5, label: "Nina, a Princesa", tutor: "Beatriz Costa", city: "Recife, PE",
      pkg: "Individual", style: "Realeza Medieval", pet: "Gato", tag: "Realeza",
      bg: "linear-gradient(135deg,#4A2080,#7C5CBF)",
      quote: "A coroa ficou na medida certa pra ela. Atendimento impecável.",
      date: "Mar 2026",
    },
    {
      id: 6, label: "Rex Super-herói", tutor: "Pedro Henrique", city: "Salvador, BA",
      pkg: "Família", style: "Super-herói", pet: "Cachorro", tag: "Super-herói",
      bg: "linear-gradient(135deg,#4A2080,#7C5CBF)",
      quote: "Pedimos uma capa vermelha e ficou perfeito. Meu filho pira!",
      date: "Fev 2026",
    },
    {
      id: 7, label: "Bela & Tutora", tutor: "Helena Martins", city: "Florianópolis, SC",
      pkg: "Família", style: "Quadro a Óleo", pet: "Família", tag: "Família",
      bg: "linear-gradient(135deg,#4A2080,#7C5CBF)",
      quote: "Eu e a Bela juntas, pintadas como há 200 anos. Não tem preço.",
      date: "Jan 2026",
    },
    {
      id: 8, label: "Max, o Cavaleiro", tutor: "Ricardo Souza", city: "Rio de Janeiro, RJ",
      pkg: "Individual", style: "Realeza Medieval", pet: "Cachorro", tag: "Realeza",
      bg: "linear-gradient(135deg,#4A2080,#7C5CBF)",
      quote: "Armadura, espada, escudo. O Max ficou mais bravo que nunca 😄",
      date: "Mar 2026",
    },
    {
      id: 9, label: "Mia Astronauta", tutor: "Letícia Pereira", city: "Brasília, DF",
      pkg: "Premium", style: "Astronauta", pet: "Gato", tag: "Astronauta",
      bg: "linear-gradient(135deg,#4A2080,#7C5CBF)",
      quote: "5 montagens diferentes. Cada uma mais linda que a outra. Vale demais.",
      date: "Fev 2026",
    },
    {
      id: 10, label: "Toby Heroico", tutor: "Camila Reis", city: "Fortaleza, CE",
      pkg: "Individual", style: "Super-herói", pet: "Cachorro", tag: "Super-herói",
      bg: "linear-gradient(135deg,#4A2080,#7C5CBF)",
      quote: "Pra aniversário do meu sobrinho. Ele dorme com o quadro perto.",
      date: "Jan 2026",
    },
  ];

  const visible = active === "Todos" ? cases
    : cases.filter(i => i.tag === active || i.pet === active);

  const stats = [
    ["10", "casos em destaque"],
    ["500+", "artes entregues"],
    ["27", "estados atendidos"],
    ["4.9★", "avaliação média"],
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F5F0FF", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(160deg,#2D1B69,#5E3FA0)",
        padding: "60px 48px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-60px", right: "-40px", width: "260px", height: "260px",
          borderRadius: "50%", background: "rgba(249,168,201,0.12)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Badge variant="accent">Galeria de clientes</Badge>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "44px", fontWeight: 700,
            color: "#fff", marginTop: "12px", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Pacotes feitos para<br/>
            <span style={{ color: "#F9A8C9", fontStyle: "italic" }}>tutores reais</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px",
            marginTop: "10px", lineHeight: 1.6, maxWidth: "520px", margin: "10px auto 0" }}>
            Cada arte abaixo foi entregue para um cliente. Veja a transformação,
            o pacote escolhido e o que cada tutor disse.
          </p>
          {/* Stats strip */}
          <div style={{ display: "flex", gap: "32px", justifyContent: "center",
            marginTop: "28px", flexWrap: "wrap" }}>
            {stats.map(([v, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "26px",
                  fontWeight: 700, color: "#F9A8C9", lineHeight: 1 }}>{v}</div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)",
                  marginTop: "4px", letterSpacing: "0.05em" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 48px" }}>
        {/* Filters */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px",
          alignItems: "center" }}>
          <span style={{ fontSize: "11px", fontWeight: 600, color: "#7B7591",
            letterSpacing: "0.1em", textTransform: "uppercase", marginRight: "8px" }}>Filtrar:</span>
          {filters.map(f => (
            <button key={f} onClick={() => setActive(f)}
              style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "13px", fontWeight: 500,
                padding: "7px 16px", borderRadius: "100px", cursor: "pointer", transition: "all 200ms",
                border: "1.5px solid",
                borderColor: active === f ? "#7C5CBF" : "#D4C3F0",
                background: active === f ? "#EDE6FA" : "#fff",
                color: active === f ? "#7C5CBF" : "#5A5570" }}>
              {f}
            </button>
          ))}
        </div>

        {/* Grid of cases */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {visible.map((item) => (
            <article key={item.id} onClick={() => setSelectedCase(item)}
              style={{ borderRadius: "18px", overflow: "hidden",
                boxShadow: "0 4px 24px rgba(124,92,191,0.10)", background: "#fff",
                cursor: "pointer", transition: "transform 300ms, box-shadow 300ms",
                display: "flex", flexDirection: "column" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(124,92,191,0.22)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 24px rgba(124,92,191,0.10)"; }}>

              <BeforeAfter caseId={item.id} />

              <div style={{ padding: "18px 18px 20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {/* Top row: title + package badge */}
                <div style={{ display: "flex", justifyContent: "space-between",
                  alignItems: "flex-start", gap: "8px" }}>
                  <div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "20px",
                      fontWeight: 600, color: "#2D1B69", lineHeight: 1.2 }}>{item.label}</h3>
                    <p style={{ fontSize: "11px", color: "#9D98B2", marginTop: "2px",
                      letterSpacing: "0.04em" }}>{item.style} · {item.date}</p>
                  </div>
                  <span style={{ flexShrink: 0,
                    background: item.pkg === "Premium" ? "#2D1B69" :
                                item.pkg === "Família" ? "#EDE6FA" : "#FDE8F2",
                    color: item.pkg === "Premium" ? "#fff" :
                           item.pkg === "Família" ? "#5E3FA0" : "#C03B75",
                    fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em",
                    textTransform: "uppercase", padding: "4px 9px", borderRadius: "100px" }}>
                    {item.pkg}
                  </span>
                </div>

                {/* Quote */}
                <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "14px",
                  fontStyle: "italic", color: "#5A5570", lineHeight: 1.55,
                  borderLeft: "2px solid #F9A8C9", paddingLeft: "10px" }}>
                  "{item.quote}"
                </p>

                {/* Tutor */}
                <div style={{ display: "flex", alignItems: "center", gap: "8px",
                  paddingTop: "8px", borderTop: "1px solid #F0EDF7" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "50%",
                    background: "linear-gradient(135deg,#D4C3F0,#F9A8C9)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "11px", fontWeight: 700, color: "#2D1B69" }}>
                    {item.tutor.split(" ").map(w => w[0]).slice(0,2).join("")}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: "12px", fontWeight: 600, color: "#2D1B69" }}>{item.tutor}</p>
                    <p style={{ fontSize: "10px", color: "#9D98B2" }}>{item.city}</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C5CBF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty state */}
        {visible.length === 0 && (
          <div style={{ textAlign: "center", padding: "48px", color: "#7B7591" }}>
            <p>Nenhum caso encontrado para esse filtro ainda.</p>
          </div>
        )}

        {/* Final CTA */}
        <div style={{ textAlign: "center", marginTop: "56px", padding: "48px",
          background: "linear-gradient(135deg,#2D1B69,#5E3FA0)",
          borderRadius: "20px", color: "#fff" }}>
          <PawIcon size={36} color="rgba(249,168,201,0.6)" />
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "30px",
            fontWeight: 600, marginTop: "12px", letterSpacing: "-0.01em" }}>
            Sua arte pode estar aqui na próxima atualização
          </h3>
          <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.7)",
            marginTop: "8px", marginBottom: "20px" }}>
            Crie sua montagem agora — entrega em 5 dias úteis.
          </p>
          <Btn onClick={() => setPage("order")} variant="accent" size="lg">Criar minha arte</Btn>
        </div>
      </div>

      {/* Detail modal */}
      {selectedCase && (
        <div onClick={() => setSelectedCase(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(26,14,64,0.7)",
            backdropFilter: "blur(8px)", zIndex: 1000,
            display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
          <div onClick={e => e.stopPropagation()}
            style={{ background: "#fff", borderRadius: "20px", maxWidth: "640px", width: "100%",
              maxHeight: "90vh", overflow: "auto", position: "relative" }}>
            <button onClick={() => setSelectedCase(null)}
              style={{ position: "absolute", top: "16px", right: "16px", zIndex: 2,
                width: "32px", height: "32px", borderRadius: "50%", border: "none",
                background: "rgba(255,255,255,0.9)", cursor: "pointer", fontSize: "16px",
                color: "#2D1B69", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            <div style={{ height: "320px", overflow: "hidden" }}>
              <BeforeAfter caseId={selectedCase.id} />
            </div>
            <div style={{ padding: "24px 28px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                <div>
                  <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "30px",
                    fontWeight: 700, color: "#2D1B69", letterSpacing: "-0.01em", lineHeight: 1.1 }}>
                    {selectedCase.label}
                  </h2>
                  <p style={{ fontSize: "13px", color: "#7B7591", marginTop: "4px" }}>
                    {selectedCase.style} · {selectedCase.date}
                  </p>
                </div>
                <span style={{
                  background: selectedCase.pkg === "Premium" ? "#2D1B69" :
                              selectedCase.pkg === "Família" ? "#EDE6FA" : "#FDE8F2",
                  color: selectedCase.pkg === "Premium" ? "#fff" :
                         selectedCase.pkg === "Família" ? "#5E3FA0" : "#C03B75",
                  fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em",
                  textTransform: "uppercase", padding: "5px 12px", borderRadius: "100px" }}>
                  Pacote {selectedCase.pkg}
                </span>
              </div>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "20px",
                fontStyle: "italic", color: "#3D2B5E", lineHeight: 1.5,
                borderLeft: "3px solid #F9A8C9", paddingLeft: "16px" }}>
                "{selectedCase.quote}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px",
                paddingTop: "12px", borderTop: "1px solid #F0EDF7" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%",
                  background: "linear-gradient(135deg,#D4C3F0,#F9A8C9)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", fontWeight: 700, color: "#2D1B69" }}>
                  {selectedCase.tutor.split(" ").map(w => w[0]).slice(0,2).join("")}
                </div>
                <div>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#2D1B69" }}>{selectedCase.tutor}</p>
                  <p style={{ fontSize: "12px", color: "#9D98B2" }}>{selectedCase.city}</p>
                </div>
                <Btn onClick={() => { setSelectedCase(null); setPage("order"); }}
                  variant="primary" size="sm" style={{ marginLeft: "auto" }}>
                  Quero algo assim
                </Btn>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Packages Page ─────────────────────────────────────────────
function PackagesPage({ setPage }) {
  const [selected, setSelected] = useState(null);

  const packages = [
    {
      id: "individual", name: "Individual", tagline: "Para um amor único",
      price: "R$ 65", period: "por arte", featured: false, badge: null,
      features: ["1 pet por arte", "5 montagens digitais", "Alta resolução (300dpi)", "Entrega em 5 dias úteis", "1 revisão incluída"],
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    },
    {
      id: "familia", name: "Família", tagline: "Para toda a família",
      price: "R$ 120", period: "por pacote", featured: true, badge: "Mais Vendido",
      features: ["Até 3 pets + tutores", "10 montagens digitais", "Alta resolução (300dpi)", "Entrega em 5 dias úteis", "2 revisões incluídas", "Arquivo para impressão"],
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    },
    {
      id: "premium", name: "Premium", tagline: "A experiência completa",
      price: "R$ 349", period: "por pacote", featured: false, badge: null,
      features: ["Pets e pessoas ilimitados", "5 montagens digitais", "Ultra-alta resolução", "Entrega prioritária (3 dias)", "Revisões ilimitadas", "Arquivo para impressão", "Moldura digital incluída"],
      icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
    },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F5F0FF", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(160deg,#2D1B69,#5E3FA0)", padding: "60px 48px 48px", textAlign: "center" }}>
        <Badge variant="accent">Pacotes</Badge>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "44px", fontWeight: 700,
          color: "#fff", marginTop: "12px", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
          Escolha o pacote ideal
        </h1>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px", marginTop: "10px" }}>
          Tem uma opção para cada história
        </p>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", alignItems: "start" }}>
          {packages.map((pkg) => (
            <div key={pkg.id}
              style={{ borderRadius: "20px", padding: "28px 24px",
                background: pkg.featured ? "linear-gradient(160deg,#2D1B69,#5E3FA0)" : "#fff",
                boxShadow: pkg.featured ? "0 12px 48px rgba(45,27,105,0.35)" : "0 4px 24px rgba(124,92,191,0.10)",
                border: selected === pkg.id ? "2px solid #F9A8C9" : "2px solid transparent",
                position: "relative", display: "flex", flexDirection: "column", gap: "16px",
                transform: pkg.featured ? "translateY(-8px)" : "none" }}>
              {pkg.badge && (
                <div style={{ position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)",
                  background: "#F9A8C9", color: "#2D1B69",
                  fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                  padding: "4px 14px", borderRadius: "100px", whiteSpace: "nowrap" }}>{pkg.badge}</div>
              )}
              <div style={{ width: "44px", height: "44px", borderRadius: "12px",
                background: pkg.featured ? "rgba(255,255,255,0.15)" : "#EDE6FA",
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                  stroke={pkg.featured ? "#F9A8C9" : "#7C5CBF"} strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d={pkg.icon} />
                </svg>
              </div>
              <div>
                <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase",
                  color: pkg.featured ? "rgba(255,255,255,0.5)" : "#9B7ED4", marginBottom: "4px" }}>{pkg.tagline}</p>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "24px", fontWeight: 600,
                  color: pkg.featured ? "#fff" : "#2D1B69" }}>{pkg.name}</h3>
              </div>
              <div>
                <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "32px", fontWeight: 700,
                  color: pkg.featured ? "#fff" : "#2D1B69" }}>{pkg.price}</span>
                <span style={{ fontSize: "13px", color: pkg.featured ? "rgba(255,255,255,0.5)" : "#7B7591",
                  marginLeft: "4px" }}>{pkg.period}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {pkg.features.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke={pkg.featured ? "#F9A8C9" : "#7C5CBF"} strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span style={{ fontSize: "13px", color: pkg.featured ? "rgba(255,255,255,0.8)" : "#5A5570" }}>{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => { setSelected(pkg.id); setPage("order"); }}
                style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "14px", fontWeight: 600,
                  padding: "12px", borderRadius: "100px", border: "none", cursor: "pointer",
                  background: pkg.featured ? "#F9A8C9" : "#7C5CBF",
                  color: pkg.featured ? "#2D1B69" : "#fff",
                  transition: "all 200ms", marginTop: "8px" }}>
                Escolher {pkg.name}
              </button>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "56px", background: "#fff", borderRadius: "16px",
          padding: "32px", boxShadow: "0 4px 24px rgba(124,92,191,0.08)" }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "22px",
            fontWeight: 600, color: "#2D1B69", marginBottom: "20px" }}>Dúvidas frequentes</h3>
          {[
            ["Que tipo de foto devo enviar?", "Fotos nítidas, de boa iluminação. Fotos de celular funcionam perfeitamente!"],
            ["Posso incluir meu rosto na arte?", "Sim! No pacote Família e Premium você pode incluir tutores e outros pets."],
            ["E se eu não gostar do resultado?", "Incluímos revisões em todos os pacotes. Trabalhamos até você ficar encantado."],
          ].map(([q, a], i) => (
            <div key={i} style={{ borderTop: i === 0 ? "none" : "1px solid #EDE6FA", paddingTop: i === 0 ? 0 : "16px", marginTop: i === 0 ? 0 : "16px" }}>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#2D1B69", marginBottom: "4px" }}>{q}</p>
              <p style={{ fontSize: "13px", color: "#5A5570", lineHeight: 1.6 }}>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { GalleryPage, PackagesPage });
