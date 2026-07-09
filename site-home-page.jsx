// Bichinho&Co — HomePage Screen
const { useState } = React;

function HomePage({ setPage }) {
  const steps = [
    {
      n: "01", title: "Escolha seu pacote",
      desc: "Individual, família ou premium — tem uma opção para cada história.",
      icon: (<g><path d="M20 7H4a1 1 0 00-1 1v3h18V8a1 1 0 00-1-1z"/><path d="M5 11v9a1 1 0 001 1h12a1 1 0 001-1v-9"/><path d="M12 7v14"/><path d="M12 7c-1.5-2-5-3-5-1 0 1.5 2 1.5 5 1z"/><path d="M12 7c1.5-2 5-3 5-1 0 1.5-2 1.5-5 1z"/></g>),
    },
    {
      n: "02", title: "Envie suas fotos",
      desc: "Fotos do seu pet e, se quiser, de você também. Qualidade de celular já basta.",
      icon: (<g><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M7 6l1.5-2h7L17 6"/><circle cx="12" cy="13" r="3.5"/><path d="M12 9.5v-1.5"/></g>),
    },
    {
      n: "03", title: "Nossa equipe cria sua arte",
      desc: "Artistas e IA combinados para um resultado único. Entrega em até 5 dias úteis.",
      icon: (<g><path d="M12 3c5 0 9 3.8 9 8.5 0 2.5-2 4.5-4.5 4.5H15a1.5 1.5 0 00-1 2.6 1.5 1.5 0 01-1 2.6c-5 0-9-3.8-9-8.5C4 7.3 7.5 3 12 3z"/><circle cx="8" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="10.5" r="1"/></g>),
    },
    {
      n: "04", title: "Receba e encante",
      desc: "Download em alta resolução. Pronto para imprimir, emoldurar ou presentear.",
      icon: (<g><path d="M12 21s-7-4-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 6-7 10-7 10z"/><path d="M8 11l2 2 4-4"/></g>),
    },
  ];

  const testimonials = [
    { initials: "MR", name: "Maria Rosa, 54", pet: "Tutora do Bob 🐶", quote: "Fiquei emocionada quando vi a arte. Presente perfeito para o aniversário da minha filha!" },
    { initials: "JS", name: "João Silva, 61", pet: "Tutor da Luna 🐱", quote: "Nunca imaginei que ficaria tão lindo. Minha Luna virou uma rainha de verdade." },
    { initials: "CA", name: "Cleide Alves, 48", pet: "Tutora do Thor 🐶", quote: "Atendimento incrível. Fizeram tudo que pedi com muito capricho. Recomendo demais!" },
  ];

  const galleryItems = [
    { id: 1, label: "Bob, o Rei", style: "linear-gradient(135deg,#4A2080,#7C5CBF)" },
    { id: 2, label: "Luna entre Estrelas", style: "linear-gradient(135deg,#1A0E40,#A98FD9)" },
    { id: 3, label: "Snow, Game of Thrones", style: "linear-gradient(135deg,#4A2080,#7C5CBF)" },
    { id: 4, label: "Mel & Família", style: "linear-gradient(135deg,#4A2080,#7C5CBF)" },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(160deg, #2D1B69 0%, #5E3FA0 60%, #7C5CBF 100%)",
        padding: "100px 48px 80px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        {/* Decorative blobs */}
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px",
          borderRadius: "50%", background: "rgba(249,168,201,0.15)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "300px", height: "300px",
          borderRadius: "50%", background: "rgba(168,143,217,0.2)", pointerEvents: "none" }} />

        {/* Scattered pet icons (dogs, cats, hamsters, cameras) */}
        {(() => {
          const stroke = "rgba(249,168,201,0.55)";
          const items = [
            // Dog face — top-left
            { left: "6%", top: "18%", size: 44, rot: -12, op: 0.55, icon: (
              <g><path d="M5 11c0-3 2-5 4-5 1 0 2 0 2 1l1 1h0l1-1c0-1 1-1 2-1 2 0 4 2 4 5v4c0 3-2 5-5 5h-4c-3 0-5-2-5-5z"/><path d="M5 9l-2-3 3 1"/><path d="M19 9l2-3-3 1"/><circle cx="9.5" cy="13" r="0.6" fill="currentColor"/><circle cx="14.5" cy="13" r="0.6" fill="currentColor"/><path d="M12 15v1"/><path d="M11 17c.5.5 1.5.5 2 0"/></g> ) },
            // Cat face — top, slightly right of center
            { left: "30%", top: "8%", size: 38, rot: 8, op: 0.5, icon: (
              <g><path d="M4 6l2 6"/><path d="M20 6l-2 6"/><path d="M4 6l4 3"/><path d="M20 6l-4 3"/><path d="M6 13c0-3 3-5 6-5s6 2 6 5v3c0 3-3 5-6 5s-6-2-6-5z"/><circle cx="10" cy="13" r="0.6" fill="currentColor"/><circle cx="14" cy="13" r="0.6" fill="currentColor"/><path d="M12 15l-1 1h2z" fill="currentColor"/><path d="M9 17c.7.7 2 .7 3 0c1 .7 2.3.7 3 0"/></g> ) },
            // Camera — upper-right
            { left: "78%", top: "14%", size: 48, rot: -6, op: 0.5, icon: (
              <g><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></g> ) },
            // Hamster — middle-left
            { left: "12%", top: "55%", size: 40, rot: 14, op: 0.45, icon: (
              <g><ellipse cx="12" cy="13" rx="7" ry="6"/><circle cx="7.5" cy="9" r="1.8"/><circle cx="16.5" cy="9" r="1.8"/><circle cx="9.5" cy="13" r="0.6" fill="currentColor"/><circle cx="14.5" cy="13" r="0.6" fill="currentColor"/><path d="M11.5 15.5h1l-.5.8z" fill="currentColor"/><path d="M9 17c1 .5 2 .5 3 0c1 .5 2 .5 3 0"/></g> ) },
            // Paw print — lower-right
            { left: "84%", top: "62%", size: 42, rot: 18, op: 0.55, icon: (
              <g fill="currentColor" stroke="none"><ellipse cx="8" cy="9" rx="1.5" ry="2"/><ellipse cx="16" cy="9" rx="1.5" ry="2"/><ellipse cx="5" cy="13" rx="1.3" ry="1.8"/><ellipse cx="19" cy="13" rx="1.3" ry="1.8"/><path d="M12 12c-3 0-5 3-5 5 0 1.5 1.3 2.5 2.7 2.5 1.3 0 1.5-.5 2.3-.5s1 .5 2.3.5c1.4 0 2.7-1 2.7-2.5 0-2-2-5-5-5z"/></g> ) },
            // Dog bone — lower-left
            { left: "22%", top: "78%", size: 36, rot: -22, op: 0.4, icon: (
              <g><path d="M5 9a2 2 0 110-4 2 2 0 011.5.7A2 2 0 1110 8l4 4a2 2 0 113.3 1.3A2 2 0 1115 16l-4-4A2 2 0 117.7 9.7 2 2 0 015 9z"/></g> ) },
            // Small cat — right edge upper
            { left: "62%", top: "22%", size: 30, rot: -18, op: 0.4, icon: (
              <g><path d="M5 7l2 5"/><path d="M19 7l-2 5"/><path d="M7 14c0-3 2-5 5-5s5 2 5 5v2c0 3-2 4-5 4s-5-1-5-4z"/><circle cx="10" cy="14" r="0.5" fill="currentColor"/><circle cx="14" cy="14" r="0.5" fill="currentColor"/></g> ) },
            // Polaroid photo — middle right
            { left: "70%", top: "48%", size: 40, rot: 10, op: 0.45, icon: (
              <g><rect x="4" y="4" width="16" height="16" rx="1"/><rect x="6" y="6" width="12" height="9"/><circle cx="10" cy="10.5" r="1.3" fill="currentColor"/><path d="M6 15l3-3 4 3"/></g> ) },
            // Hamster wheel / circle pet — bottom center
            { left: "48%", top: "82%", size: 34, rot: -8, op: 0.4, icon: (
              <g><ellipse cx="12" cy="13" rx="6" ry="5"/><circle cx="8" cy="10" r="1.3"/><circle cx="16" cy="10" r="1.3"/><circle cx="10" cy="13" r="0.5" fill="currentColor"/><circle cx="14" cy="13" r="0.5" fill="currentColor"/><path d="M11.5 15h1l-.5.6z" fill="currentColor"/></g> ) },
            // Heart — top center small
            { left: "50%", top: "30%", size: 22, rot: 0, op: 0.35, icon: (
              <g fill="currentColor" stroke="none"><path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z"/></g> ) },
            // Small paw — top right far
            { left: "92%", top: "32%", size: 26, rot: -15, op: 0.35, icon: (
              <g fill="currentColor" stroke="none"><ellipse cx="8" cy="9" rx="1.2" ry="1.7"/><ellipse cx="16" cy="9" rx="1.2" ry="1.7"/><ellipse cx="5" cy="13" rx="1" ry="1.5"/><ellipse cx="19" cy="13" rx="1" ry="1.5"/><path d="M12 12c-2.5 0-4 2.5-4 4.2 0 1.3 1.1 2.1 2.3 2.1 1.1 0 1.2-.4 1.7-.4s.6.4 1.7.4c1.2 0 2.3-.8 2.3-2.1 0-1.7-1.5-4.2-4-4.2z"/></g> ) },
            // ── second wave ──────────────────────────────
            // Cat — far left bottom
            { left: "4%", top: "72%", size: 32, rot: 18, op: 0.4, icon: (
              <g><path d="M5 7l2 5"/><path d="M19 7l-2 5"/><path d="M7 14c0-3 2-5 5-5s5 2 5 5v2c0 3-2 4-5 4s-5-1-5-4z"/><circle cx="10" cy="14" r="0.5" fill="currentColor"/><circle cx="14" cy="14" r="0.5" fill="currentColor"/></g> ) },
            // Dog small — top far right
            { left: "94%", top: "8%", size: 30, rot: 22, op: 0.4, icon: (
              <g><path d="M5 11c0-3 2-5 4-5 1 0 2 0 2 1l1 1h0l1-1c0-1 1-1 2-1 2 0 4 2 4 5v4c0 3-2 5-5 5h-4c-3 0-5-2-5-5z"/><path d="M5 9l-2-3 3 1"/><path d="M19 9l2-3-3 1"/><circle cx="9.5" cy="13" r="0.6" fill="currentColor"/><circle cx="14.5" cy="13" r="0.6" fill="currentColor"/></g> ) },
            // Hamster — middle center top (small)
            { left: "42%", top: "68%", size: 28, rot: -12, op: 0.4, icon: (
              <g><ellipse cx="12" cy="13" rx="6" ry="5"/><circle cx="8" cy="10" r="1.4"/><circle cx="16" cy="10" r="1.4"/><circle cx="10" cy="13" r="0.5" fill="currentColor"/><circle cx="14" cy="13" r="0.5" fill="currentColor"/></g> ) },
            // Camera — bottom right
            { left: "88%", top: "82%", size: 36, rot: 12, op: 0.45, icon: (
              <g><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></g> ) },
            // Polaroid — top left mid
            { left: "16%", top: "36%", size: 32, rot: -14, op: 0.4, icon: (
              <g><rect x="4" y="4" width="16" height="16" rx="1"/><rect x="6" y="6" width="12" height="9"/><circle cx="10" cy="10.5" r="1.3" fill="currentColor"/><path d="M6 15l3-3 4 3"/></g> ) },
            // Paw small — mid bottom
            { left: "36%", top: "92%", size: 24, rot: 8, op: 0.4, icon: (
              <g fill="currentColor" stroke="none"><ellipse cx="8" cy="9" rx="1.2" ry="1.7"/><ellipse cx="16" cy="9" rx="1.2" ry="1.7"/><ellipse cx="5" cy="13" rx="1" ry="1.5"/><ellipse cx="19" cy="13" rx="1" ry="1.5"/><path d="M12 12c-2.5 0-4 2.5-4 4.2 0 1.3 1.1 2.1 2.3 2.1 1.1 0 1.2-.4 1.7-.4s.6.4 1.7.4c1.2 0 2.3-.8 2.3-2.1 0-1.7-1.5-4.2-4-4.2z"/></g> ) },
            // Bone small — top center
            { left: "58%", top: "10%", size: 26, rot: 30, op: 0.4, icon: (
              <g><path d="M5 9a2 2 0 110-4 2 2 0 011.5.7A2 2 0 1110 8l4 4a2 2 0 113.3 1.3A2 2 0 1115 16l-4-4A2 2 0 117.7 9.7 2 2 0 015 9z"/></g> ) },
            // Heart small — left mid
            { left: "8%", top: "42%", size: 18, rot: -10, op: 0.35, icon: (
              <g fill="currentColor" stroke="none"><path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z"/></g> ) },
            // Heart small — right
            { left: "76%", top: "88%", size: 20, rot: 14, op: 0.35, icon: (
              <g fill="currentColor" stroke="none"><path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z"/></g> ) },
            // Fish bone (cat treat) — left bottom
            { left: "60%", top: "62%", size: 28, rot: 20, op: 0.4, icon: (
              <g><path d="M3 12c3-4 6-4 9-4s7 0 9 4c-2 4-6 4-9 4s-6 0-9-4z"/><path d="M3 12l-2-2M3 12l-2 2"/><circle cx="16" cy="11" r="0.6" fill="currentColor"/></g> ) },
            // Tiny cat ear / sparkle — upper left
            { left: "2%", top: "8%", size: 18, rot: 0, op: 0.3, icon: (
              <g fill="currentColor" stroke="none"><path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g> ) },
            // Tiny sparkle — random
            { left: "44%", top: "20%", size: 14, rot: 0, op: 0.4, icon: (
              <g fill="currentColor" stroke="none"><path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g> ) },
            // Small dog far bottom right
            { left: "54%", top: "50%", size: 22, rot: -16, op: 0.32, icon: (
              <g><path d="M5 11c0-3 2-5 4-5 1 0 2 0 2 1l1 1h0l1-1c0-1 1-1 2-1 2 0 4 2 4 5v4c0 3-2 5-5 5h-4c-3 0-5-2-5-5z"/><circle cx="9.5" cy="13" r="0.6" fill="currentColor"/><circle cx="14.5" cy="13" r="0.6" fill="currentColor"/></g> ) },
          ];
          return items.map((it, i) => (
            <svg key={i} viewBox="0 0 24 24" width={it.size} height={it.size}
              fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
              style={{ position: "absolute", left: it.left, top: it.top,
                color: stroke, opacity: it.op,
                transform: `translate(-50%,-50%) rotate(${it.rot}deg)`,
                pointerEvents: "none" }}>
              {it.icon}
            </svg>
          ));
        })()}
        <div style={{ position: "relative", zIndex: 1, maxWidth: "700px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
          <Badge variant="accent">Arte digital personalizada</Badge>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "56px", fontWeight: 700,
            color: "#fff", lineHeight: 1.1, letterSpacing: "-0.02em", textWrap: "pretty" }}>
            Transforme a foto do seu<br/>
            <span style={{ color: "#F9A8C9", fontStyle: "italic" }}>bichinho</span> em uma obra de arte
          </h1>
          <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.75)", lineHeight: 1.65, maxWidth: "520px" }}>
            Montagens artísticas únicas com pets e tutores, criadas com carinho e tecnologia. Presente inesquecível para quem ama de verdade.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
            <Btn onClick={() => setPage("order")} size="lg" variant="accent">Criar minha arte</Btn>
            <Btn onClick={() => setPage("gallery")} size="lg" variant="ghost"
              style={{ color: "rgba(255,255,255,0.85)", borderColor: "rgba(255,255,255,0.3)" }}>
              Ver galeria
            </Btn>
          </div>
          <div style={{ display: "flex", gap: "28px", marginTop: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            {[["500+","Artes entregues"],["4.9★","Avaliação média"],["5 dias","Prazo de entrega"]].map(([v, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "22px", fontWeight: 700, color: "#F9A8C9" }}>{v}</div>
                <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", marginTop: "2px" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      <section style={{ background: "#fff", padding: "64px 48px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <Badge variant="primary" style={{ marginBottom: "10px" }}>Galeria</Badge>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "36px", fontWeight: 600,
                color: "#2D1B69", letterSpacing: "-0.01em" }}>Criações recentes</h2>
            </div>
            <Btn onClick={() => setPage("gallery")} variant="secondary">Ver todas as artes</Btn>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
            {galleryItems.map((item, i) => (
              <div key={i} style={{ borderRadius: "16px", overflow: "hidden",
                boxShadow: "0 4px 24px rgba(124,92,191,0.10)",
                cursor: "pointer", transition: "transform 300ms, box-shadow 300ms" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(124,92,191,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 24px rgba(124,92,191,0.10)"; }}>
                <div style={{ height: "180px", background: item.style, position: "relative", overflow: "hidden" }}>
                  <ScenePortrait caseId={item.id} />
                </div>
                <div style={{ padding: "12px 14px", background: "#fff" }}>
                  <p style={{ fontSize: "12px", fontWeight: 600, color: "#2D1B69" }}>{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Antes & Depois */}
      <section style={{ background: "linear-gradient(180deg,#fff 0%,#F5F0FF 100%)", padding: "80px 48px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
            <Badge variant="accent">A transformação</Badge>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "40px", fontWeight: 600,
              color: "#2D1B69", letterSpacing: "-0.01em", lineHeight: 1.15, textWrap: "balance" }}>
              Da foto do celular para uma <span style={{ fontStyle: "italic", color: "#7C5CBF" }}>obra de arte</span>
            </h2>
            <p style={{ fontSize: "16px", color: "#5A5570", lineHeight: 1.6, maxWidth: "560px" }}>
              Não precisa ser fotógrafo. Uma foto simples do dia a dia já basta — a mágica acontece com a nossa equipe.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "24px", alignItems: "center" }}>
            {/* Antes */}
            <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden",
                boxShadow: "0 8px 32px rgba(124,92,191,0.12)", aspectRatio: "1 / 1",
                background: "#E8E4DC" }}>
                {/* Real client photo */}
                <img src="images/transformacao-antes.jpg" alt="Foto enviada pela tutora"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                {/* Slight tilt overlay frame */}
                <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 60px rgba(0,0,0,0.08)", pointerEvents: "none" }} />
                {/* Phone metadata */}
                <div style={{ position: "absolute", top: "12px", left: "12px",
                  background: "rgba(0,0,0,0.45)", color: "rgba(255,255,255,0.9)",
                  fontSize: "10px", padding: "4px 8px", borderRadius: "6px",
                  fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
                    <circle cx="12" cy="13" r="4"/>
                  </svg>
                  IMG_1842.jpg
                </div>
                {/* Antes label */}
                <div style={{ position: "absolute", bottom: "14px", left: "14px",
                  background: "rgba(255,255,255,0.95)", color: "#5A5570",
                  fontSize: "11px", fontWeight: 700, padding: "6px 12px", borderRadius: "999px",
                  fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                  Antes
                </div>
              </div>
              <figcaption style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "4px" }}>
                <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "20px", fontWeight: 600, color: "#2D1B69" }}>
                  Foto enviada pela tutora
                </p>
                <p style={{ fontSize: "13px", color: "#7B7591" }}>
                  Clique do celular, dia comum na praia
                </p>
              </figcaption>
            </figure>

            {/* Arrow */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "0 4px" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "50%",
                background: "linear-gradient(135deg,#7C5CBF,#F9A8C9)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 8px 24px rgba(124,92,191,0.35)" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </div>
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic",
                fontSize: "15px", color: "#7C5CBF", writingMode: "horizontal-tb",
                textAlign: "center", maxWidth: "80px", lineHeight: 1.2 }}>
                a mágica<br/>acontece
              </span>
            </div>

            {/* Depois */}
            <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden",
                boxShadow: "0 16px 48px rgba(124,92,191,0.30)", aspectRatio: "1 / 1",
                background: "linear-gradient(135deg,#1A0E40,#5E3FA0)" }}>
                <img src="images/transformacao-depois.jpeg" alt="Cena de praia ao pôr do sol — arte final"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                {/* Sparkle accents */}
                <svg viewBox="0 0 200 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
                  <g fill="#F9A8C9" opacity="0.85">
                    <path d="M30 30 L32 34 L36 36 L32 38 L30 42 L28 38 L24 36 L28 34 Z"/>
                    <path d="M170 50 L171.5 53 L174.5 54.5 L171.5 56 L170 59 L168.5 56 L165.5 54.5 L168.5 53 Z"/>
                    <path d="M165 165 L167 169 L171 171 L167 173 L165 177 L163 173 L159 171 L163 169 Z"/>
                  </g>
                </svg>
                {/* Depois label */}
                <div style={{ position: "absolute", bottom: "14px", left: "14px",
                  background: "linear-gradient(135deg,#F9A8C9,#FAC5D8)", color: "#2D1B69",
                  fontSize: "11px", fontWeight: 700, padding: "6px 12px", borderRadius: "999px",
                  fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.12em", textTransform: "uppercase",
                  boxShadow: "0 4px 16px rgba(249,168,201,0.5)" }}>
                  Depois ✨
                </div>
                {/* Brand stamp */}
                <div style={{ position: "absolute", top: "14px", right: "14px",
                  background: "rgba(45,27,105,0.7)", backdropFilter: "blur(8px)",
                  color: "#F9A8C9", fontSize: "10px", padding: "5px 10px", borderRadius: "6px",
                  fontFamily: "'Playfair Display',serif", fontStyle: "italic", letterSpacing: "0.05em" }}>
                  Bichinho&Co
                </div>
              </div>
              <figcaption style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "4px" }}>
                <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "20px", fontWeight: 600, color: "#2D1B69" }}>
                  Tarde dourada na praia
                </p>
                <p style={{ fontSize: "13px", color: "#7B7591" }}>
                  Arte digital — Pacote Família, 5 dias úteis
                </p>
              </figcaption>
            </figure>
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: "44px" }}>
            <Btn onClick={() => setPage("order")} size="lg" variant="primary">Quero transformar a foto do meu pet</Btn>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: "#F5F0FF", padding: "80px 48px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <Badge variant="primary">Processo</Badge>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "36px", fontWeight: 600,
              color: "#2D1B69", marginTop: "10px", letterSpacing: "-0.01em" }}>Como funciona</h2>
            <p style={{ fontSize: "16px", color: "#5A5570", marginTop: "10px", lineHeight: 1.6 }}>
              Simples, rápido e com muito carinho
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }}>
            {steps.map((step, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "16px", padding: "28px 20px",
                boxShadow: "0 4px 24px rgba(124,92,191,0.08)", textAlign: "center",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "14px",
                  background: "linear-gradient(135deg,#7C5CBF,#A98FD9)",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {step.icon}
                  </svg>
                </div>
                <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "28px",
                  fontWeight: 700, color: "#EDE6FA", lineHeight: 1 }}>{step.n}</span>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "18px",
                  fontWeight: 600, color: "#2D1B69", lineHeight: 1.3 }}>{step.title}</h3>
                <p style={{ fontSize: "13px", color: "#5A5570", lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Btn onClick={() => setPage("order")} size="lg" variant="primary">Começar agora</Btn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: "#fff", padding: "80px 48px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <Badge variant="accent">Depoimentos</Badge>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "36px", fontWeight: 600,
              color: "#2D1B69", marginTop: "10px", letterSpacing: "-0.01em" }}>O que nossos clientes dizem</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: i === 1 ? "#FDE8F2" : "#F5F0FF",
                borderRadius: "16px", padding: "28px",
                boxShadow: "0 4px 24px rgba(124,92,191,0.08)", display: "flex", flexDirection: "column", gap: "14px" }}>
                <Stars />
                <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "17px",
                  fontStyle: "italic", lineHeight: 1.55, color: "#3D2B5E" }}>"{t.quote}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%",
                    background: "linear-gradient(135deg,#D4C3F0,#F9A8C9)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: 700, color: "#2D1B69", flexShrink: 0 }}>
                    {t.initials}
                  </div>
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#2D1B69" }}>{t.name}</p>
                    <p style={{ fontSize: "11px", color: "#7B7591" }}>{t.pet}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section style={{ background: "linear-gradient(135deg,#2D1B69,#7C5CBF)",
        padding: "72px 48px", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
          <PawIcon size={40} color="rgba(249,168,201,0.5)" />
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "40px",
            fontWeight: 700, color: "#fff", letterSpacing: "-0.01em", lineHeight: 1.15 }}>
            Cada pet merece<br/>
            <span style={{ color: "#F9A8C9", fontStyle: "italic" }}>ser lembrado assim</span>
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
            Crie sua arte agora. Simples, rápido, cheio de carinho.
          </p>
          <Btn onClick={() => setPage("order")} size="lg" variant="accent" style={{ marginTop: "8px" }}>
            Criar minha arte agora
          </Btn>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { HomePage });
