// Bichinho&Co — Order Flow Page
const { useState } = React;

function OrderPage({ setPage }) {
  const [step, setStep] = useState(1);
  const [pkg, setPkg] = useState(null);
  const [petName, setPetName] = useState("");
  const [style, setStyle] = useState(null);
  const [uploaded, setUploaded] = useState(false);
  const [notes, setNotes] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const steps = ["Pacote", "Estilo", "Fotos", "Detalhes", "Pagamento"];
  const packages = [
    { id: "individual", name: "Individual", price: "R$ 65", desc: "1 pet · 5 montagens" },
    { id: "familia", name: "Família", price: "R$ 120", desc: "Até 3 pets + tutores · 10 montagens", featured: true },
    { id: "premium", name: "Premium", price: "R$ 349", desc: "Ilimitados · 5 montagens + impressão" },
  ];
  const styles = [
    { id: "realeza", name: "Realeza Medieval", desc: "Coroa, trono e manto real", bg: "linear-gradient(135deg,#4A2080,#7C5CBF)" },
    { id: "astro", name: "Astronauta", desc: "Galáxias, capacete e estrelas", bg: "linear-gradient(135deg,#1A0E40,#A98FD9)" },
    { id: "oleo", name: "Quadro a Óleo", desc: "Estilo pintura clássica europeia", bg: "linear-gradient(135deg,#2D1B69,#F9A8C9)" },
    { id: "heroi", name: "Super-herói", desc: "Capa, máscara e poderes!", bg: "linear-gradient(135deg,#3D2B5E,#E06FA0)" },
    { id: "custom", name: "Você diz o que você quer!", desc: "Estilo à sua escolha, nós fazemos acontecer.", bg: "linear-gradient(135deg,#2D1B69,#F9A8C9,#FAC500)", custom: true },
  ];

  const canAdvance = () => {
    if (step === 1) return !!pkg;
    if (step === 2) return !!style;
    if (step === 3) return uploaded;
    if (step === 4) return petName.length > 0 && email.length > 3;
    return true;
  };

  const inputStyle = {
    fontFamily: "'DM Sans',sans-serif", fontSize: "15px", color: "#3D2B5E",
    padding: "12px 16px", borderRadius: "10px", border: "1.5px solid #D4C3F0",
    background: "#fff", outline: "none", width: "100%", transition: "border-color 200ms",
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F5F0FF", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(160deg,#2D1B69,#5E3FA0)", padding: "40px 48px 36px" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <button onClick={() => setPage("home")}
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.6)",
              fontFamily: "'DM Sans',sans-serif", fontSize: "13px", marginBottom: "16px",
              display: "flex", alignItems: "center", gap: "6px", padding: 0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Voltar ao início
          </button>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "32px", fontWeight: 700,
            color: "#fff", marginBottom: "24px", letterSpacing: "-0.01em" }}>Criar minha arte</h1>
          {/* Step indicator */}
          <div style={{ display: "flex", alignItems: "center" }}>
            {steps.map((s, i) => (
              <React.Fragment key={s}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "30px", height: "30px", borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: 700, transition: "all 200ms",
                    background: i + 1 < step ? "#F9A8C9" : i + 1 === step ? "#fff" : "rgba(255,255,255,0.15)",
                    color: i + 1 < step ? "#2D1B69" : i + 1 === step ? "#7C5CBF" : "rgba(255,255,255,0.4)",
                    border: i + 1 === step ? "2px solid #fff" : "none" }}>
                    {i + 1 < step ? "✓" : i + 1}
                  </div>
                  <span style={{ fontSize: "10px", color: i + 1 <= step ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)",
                    fontWeight: i + 1 === step ? 600 : 400, whiteSpace: "nowrap" }}>{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{ flex: 1, height: "2px", marginBottom: "16px", marginLeft: "4px", marginRight: "4px",
                    background: i + 1 < step ? "#F9A8C9" : "rgba(255,255,255,0.15)", transition: "background 300ms" }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Step content */}
      <div style={{ maxWidth: "700px", margin: "0 auto", padding: "40px 48px" }}>

        {/* Step 1 — Package */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "28px", fontWeight: 600, color: "#2D1B69" }}>
              Escolha seu pacote
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {packages.map(p => (
                <div key={p.id} onClick={() => setPkg(p.id)}
                  style={{ background: "#fff", borderRadius: "14px", padding: "18px 20px",
                    border: `2px solid ${pkg === p.id ? "#7C5CBF" : "#EDE6FA"}`,
                    boxShadow: pkg === p.id ? "0 0 0 3px rgba(124,92,191,0.12)" : "0 2px 12px rgba(124,92,191,0.06)",
                    cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
                    transition: "all 200ms", position: "relative" }}>
                  {p.featured && (
                    <span style={{ position: "absolute", top: "-10px", left: "20px",
                      background: "#F9A8C9", color: "#2D1B69", fontSize: "9px", fontWeight: 700,
                      letterSpacing: "0.1em", textTransform: "uppercase", padding: "3px 10px", borderRadius: "100px" }}>
                      Mais vendido
                    </span>
                  )}
                  <div>
                    <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "20px", fontWeight: 600, color: "#2D1B69" }}>{p.name}</p>
                    <p style={{ fontSize: "13px", color: "#7B7591", marginTop: "2px" }}>{p.desc}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "22px", fontWeight: 700, color: "#2D1B69" }}>{p.price}</span>
                    <div style={{ width: "20px", height: "20px", borderRadius: "50%",
                      border: `2px solid ${pkg === p.id ? "#7C5CBF" : "#D4C3F0"}`,
                      background: pkg === p.id ? "#7C5CBF" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {pkg === p.id && <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#fff" }} />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Style */}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "28px", fontWeight: 600, color: "#2D1B69" }}>
              Escolha o estilo da arte
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              {styles.map(s => (
                <div key={s.id} onClick={() => setStyle(s.id)}
                  style={{ borderRadius: "16px", overflow: "hidden", cursor: "pointer",
                    border: `2px solid ${style === s.id ? "#7C5CBF" : "transparent"}`,
                    boxShadow: style === s.id ? "0 0 0 3px rgba(124,92,191,0.15), 0 4px 24px rgba(124,92,191,0.15)" : "0 4px 16px rgba(124,92,191,0.08)",
                    transition: "all 200ms",
                    gridColumn: s.custom ? "1 / -1" : "auto" }}>
                  <div style={{ height: "100px", background: s.bg,
                    display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                    {s.custom ? (
                      <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                        <path d="M2 2l7.586 7.586"/>
                        <circle cx="11" cy="11" r="2"/>
                      </svg>
                    ) : (
                      <PawIcon size={32} color="rgba(255,255,255,0.3)" />
                    )}
                  </div>
                  <div style={{ padding: "12px 14px", background: "#fff" }}>
                    <p style={{ fontSize: "14px", fontWeight: 600,
                      color: s.custom ? "#C03B75" : "#2D1B69",
                      fontStyle: s.custom ? "italic" : "normal",
                      fontFamily: s.custom ? "'Playfair Display',serif" : "'DM Sans',sans-serif" }}>
                      {s.name}
                    </p>
                    <p style={{ fontSize: "12px", color: "#7B7591", marginTop: "2px" }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 — Upload */}
        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "28px", fontWeight: 600, color: "#2D1B69" }}>
              Envie as fotos do seu pet
            </h2>
            <p style={{ fontSize: "15px", color: "#5A5570", lineHeight: 1.6 }}>
              Fotos nítidas com boa iluminação funcionam melhor. Fotos de celular são ótimas!
            </p>
            <div onClick={() => setUploaded(!uploaded)}
              style={{ border: `2px dashed ${uploaded ? "#7C5CBF" : "#C8B4EC"}`,
                borderRadius: "16px", padding: "40px", textAlign: "center",
                background: uploaded ? "#EDE6FA" : "#F8F6FC", cursor: "pointer",
                transition: "all 200ms", display: "flex", flexDirection: "column",
                alignItems: "center", gap: "12px" }}>
              {uploaded ? (
                <>
                  <div style={{ width: "52px", height: "52px", borderRadius: "12px",
                    background: "#7C5CBF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p style={{ fontSize: "15px", fontWeight: 600, color: "#2D1B69" }}>foto_pet.jpg carregada!</p>
                  <p style={{ fontSize: "13px", color: "#7B7591" }}>Clique para remover</p>
                </>
              ) : (
                <>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#A98FD9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  <p style={{ fontSize: "15px", fontWeight: 600, color: "#3D2B5E" }}>Arraste ou clique para enviar</p>
                  <p style={{ fontSize: "13px", color: "#7B7591" }}>JPG, PNG, HEIC · Máx. 20MB por foto</p>
                  <div style={{ background: "#7C5CBF", color: "#fff", fontSize: "13px", fontWeight: 600,
                    padding: "9px 22px", borderRadius: "100px", marginTop: "4px" }}>
                    Escolher arquivo
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Step 4 — Details */}
        {step === 4 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "28px", fontWeight: 600, color: "#2D1B69" }}>
              Detalhes do pedido
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { label: "Seu nome", placeholder: "Como podemos te chamar?", val: name, set: setName, type: "text" },
                { label: "Seu e-mail", placeholder: "Para enviarmos sua arte", val: email, set: setEmail, type: "email" },
                { label: "Nome do pet", placeholder: "Como chamamos seu bichinho?", val: petName, set: setPetName, type: "text" },
              ].map(({ label, placeholder, val, set, type }) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "13px", fontWeight: 500, color: "#3D2B5E" }}>{label}</label>
                  <input type={type} value={val} onChange={e => set(e.target.value)}
                    placeholder={placeholder} style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = "#7C5CBF"; e.target.style.boxShadow = "0 0 0 3px rgba(124,92,191,0.12)"; }}
                    onBlur={e => { e.target.style.borderColor = "#D4C3F0"; e.target.style.boxShadow = "none"; }} />
                </div>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "13px", fontWeight: 500, color: "#3D2B5E" }}>Observações (opcional)</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)}
                  placeholder="Descreva detalhes especiais, poses, cores preferidas..."
                  style={{ ...inputStyle, minHeight: "90px", resize: "vertical" }}
                  onFocus={e => { e.target.style.borderColor = "#7C5CBF"; e.target.style.boxShadow = "0 0 0 3px rgba(124,92,191,0.12)"; }}
                  onBlur={e => { e.target.style.borderColor = "#D4C3F0"; e.target.style.boxShadow = "none"; }} />
              </div>
            </div>
          </div>
        )}

        {/* Step 5 — Payment */}
        {step === 5 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "28px", fontWeight: 600, color: "#2D1B69" }}>
              Resumo do pedido
            </h2>
            <div style={{ background: "#fff", borderRadius: "16px", padding: "24px",
              boxShadow: "0 4px 24px rgba(124,92,191,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                ["Pacote", packages.find(p => p.id === pkg)?.name || "Família"],
                ["Estilo", styles.find(s => s.id === style)?.name || "Realeza Medieval"],
                ["Pet", petName || "Luna"],
                ["E-mail de entrega", email || "cliente@email.com"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderBottom: "1px solid #F5F0FF", paddingBottom: "10px" }}>
                  <span style={{ fontSize: "13px", color: "#7B7591" }}>{k}</span>
                  <span style={{ fontSize: "14px", fontWeight: 500, color: "#2D1B69" }}>{v}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "4px" }}>
                <span style={{ fontSize: "15px", fontWeight: 600, color: "#2D1B69" }}>Total</span>
                <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "26px", fontWeight: 700, color: "#2D1B69" }}>
                  {packages.find(p => p.id === pkg)?.price || "R$ 120"}
                </span>
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: "16px", padding: "24px",
              boxShadow: "0 4px 24px rgba(124,92,191,0.08)", display: "flex", flexDirection: "column", gap: "14px" }}>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#2D1B69" }}>Pagamento</p>
              <div style={{ display: "flex", gap: "10px" }}>
                {["Cartão de crédito", "Pix", "Boleto"].map((m, i) => (
                  <button key={m}
                    style={{ flex: 1, padding: "10px 8px", borderRadius: "10px", cursor: "pointer",
                      border: `1.5px solid ${i === 0 ? "#7C5CBF" : "#D4C3F0"}`,
                      background: i === 0 ? "#EDE6FA" : "#fff",
                      color: i === 0 ? "#5E3FA0" : "#5A5570",
                      fontFamily: "'DM Sans',sans-serif", fontSize: "12px", fontWeight: i === 0 ? 600 : 500,
                      transition: "all 200ms" }}>
                    {m}
                  </button>
                ))}
              </div>
              <Btn onClick={() => setStep(6)} variant="primary" size="lg" style={{ width: "100%", justifyContent: "center" }}>
                Confirmar e pagar
              </Btn>
            </div>
          </div>
        )}

        {/* Step 6 — Confirmation */}
        {step === 6 && (
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", padding: "20px 0" }}>
            <div style={{ width: "72px", height: "72px", borderRadius: "50%",
              background: "linear-gradient(135deg,#7C5CBF,#F9A8C9)",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "32px", fontWeight: 700, color: "#2D1B69" }}>
              Pedido confirmado!
            </h2>
            <p style={{ fontSize: "16px", color: "#5A5570", lineHeight: 1.6, maxWidth: "440px" }}>
              Recebemos seu pedido com carinho. Sua arte estará pronta em até <strong>5 dias úteis</strong> e será enviada para <strong>{email || "seu e-mail"}</strong>.
            </p>
            <div style={{ background: "#EDE6FA", borderRadius: "12px", padding: "16px 28px", marginTop: "8px" }}>
              <p style={{ fontSize: "13px", color: "#5E3FA0", fontWeight: 500 }}>
                Número do pedido: <strong>#BC-2026-0847</strong>
              </p>
            </div>
            <Btn onClick={() => setPage("home")} variant="primary" size="lg" style={{ marginTop: "12px" }}>
              Voltar ao início
            </Btn>
          </div>
        )}

        {/* Navigation */}
        {step < 6 && (
          <div style={{ display: "flex", justifyContent: step > 1 ? "space-between" : "flex-end",
            marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #EDE6FA" }}>
            {step > 1 && (
              <Btn onClick={() => setStep(s => s - 1)} variant="ghost">← Voltar</Btn>
            )}
            <Btn onClick={() => canAdvance() && setStep(s => s + 1)} variant="primary"
              style={{ opacity: canAdvance() ? 1 : 0.45, cursor: canAdvance() ? "pointer" : "not-allowed" }}>
              {step === 5 ? "Confirmar e pagar" : "Continuar →"}
            </Btn>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { OrderPage });
