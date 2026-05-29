// assist.jsx — Career Assistant chat, CV Builder + AI Review, Mock Interview.

// ============================ ASISTEN KARIER (CHAT) ===========================
function CareerAssistantChat({ name, lang, onClose, onOpenCV }) {
  const t = useT();
  const { X, Send, Bot, Sparkles } = LucideReact;
  const scrollRef = useRef(null);
  const [msgs, setMsgs] = useState([
    { from: "bot", text: lang === "en"
      ? `Hi ${name} 👋 I'm your Srijau Career Assistant. Ask me anything — CV, matches, deadlines.`
      : `Hai ${name} 👋 Aku Asisten Karier Srijau. Tanya apa saja — CV, lowongan, tenggat.` },
  ]);
  const [input, setInput] = useState("");
  const [usedPrompts, setUsedPrompts] = useState([]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  function botReply(text) {
    setTimeout(() => setMsgs(m => [...m, { from: "bot", text }]), 450);
  }
  function ask(p, idx) {
    setUsedPrompts(u => [...u, idx]);
    setMsgs(m => [...m, { from: "me", text: lang === "en" ? p.en : p.q }]);
    botReply(lang === "en" ? p.enA : p.a);
  }
  function send() {
    const v = input.trim();
    if (!v) return;
    setMsgs(m => [...m, { from: "me", text: v }]);
    setInput("");
    botReply(lang === "en"
      ? "Got it — I've noted that. Want me to turn it into a next step on your journey?"
      : "Oke — sudah aku catat. Mau aku jadikan langkah berikutnya di perjalananmu?");
  }

  const remaining = ASSIST_PROMPTS.map((p, i) => ({ p, i })).filter(x => !usedPrompts.includes(x.i));

  return (
    <div className="absolute inset-0 z-[55] flex flex-col" style={{ background: "var(--sand)" }}>
      <div className="flex items-center justify-between px-4 py-3" style={{
        background: "var(--gradient-srijau)", color: "var(--ivory)",
      }}>
        <div className="flex items-center gap-2.5">
          <div style={{ width: 36, height: 36, borderRadius: 999, background: "rgba(255,255,255,.18)", display: "grid", placeItems: "center" }}>
            <Bot size={19} color="var(--ivory)" />
          </div>
          <div>
            <div className="font-display" style={{ fontSize: 16 }}>{t("Asisten Karier")}</div>
            <div className="text-[11px]" style={{ color: "rgba(255,254,250,.8)" }}>● {t("online 24/7")}</div>
          </div>
        </div>
        <button onClick={onClose} className="p-1"><X size={20} color="var(--ivory)" /></button>
      </div>

      <div ref={scrollRef} className="scroll-area flex-1 px-4 py-4 flex flex-col gap-2.5">
        {msgs.map((m, i) => (
          <div key={i} className="anim-fade-up" style={{
            alignSelf: m.from === "me" ? "flex-end" : "flex-start",
            maxWidth: "82%",
          }}>
            <div style={{
              padding: "10px 13px", borderRadius: 16, fontSize: 14, lineHeight: 1.4,
              background: m.from === "me" ? "var(--whatsapp)" : "var(--ivory)",
              color: m.from === "me" ? "white" : "var(--ink)",
              borderBottomRightRadius: m.from === "me" ? 4 : 16,
              borderBottomLeftRadius: m.from === "me" ? 16 : 4,
              boxShadow: "var(--shadow-card)",
            }}>{m.text}</div>
          </div>
        ))}
      </div>

      {/* Quick prompts */}
      {remaining.length > 0 && (
        <div className="px-4 pb-2 flex flex-wrap gap-2">
          {remaining.map(({ p, i }) => (
            <button key={i} onClick={() => ask(p, i)} className="pill pill-gold" style={{ fontSize: 12 }}>
              <Sparkles size={12} /> {lang === "en" ? p.en : p.q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-3 py-3 flex items-center gap-2" style={{ background: "var(--ivory)", borderTop: "1px solid var(--mist)" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={t("Tulis pesan…")}
          style={{
            flex: 1, padding: "11px 14px", borderRadius: 999, fontSize: 14,
            background: "var(--sand)", border: "1px solid var(--mist)", outline: "none",
            fontFamily: "var(--font-body)", color: "var(--ink)",
          }}
        />
        <button onClick={send} style={{
          width: 42, height: 42, borderRadius: 999, flexShrink: 0,
          background: "var(--gradient-srijau)", color: "var(--ivory)",
          display: "grid", placeItems: "center",
        }}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}

// ============================ CV BUILDER + AI REVIEW ===========================
function CVBuilderSheet({ pathway, lang, onClose }) {
  const t = useT();
  const { X, Upload, Sparkles, Check, FileText } = LucideReact;
  const [text, setText] = useState(
    lang === "en"
      ? "Dewi Rahmawati\nEnvironmental Science, Univ. Padjadjaran\n\nExperience:\n- Campus solar club coordinator\n- Volunteer, river clean-up program\n\nSkills: coordination, data entry, public speaking"
      : "Dewi Rahmawati\nIlmu Lingkungan, Univ. Padjadjaran\n\nPengalaman:\n- Koordinator klub surya kampus\n- Relawan program bersih sungai\n\nKeahlian: koordinasi, entri data, public speaking"
  );
  const [reviewed, setReviewed] = useState(false);
  const [running, setRunning] = useState(false);

  const suggestions = lang === "en" ? [
    { tag: "Impact", text: "Quantify your solar club role: “coordinated 12 volunteers, 1 campus 5 kWp install.”" },
    { tag: "Keywords", text: "Add green-job keywords from your match: “PV basics”, “field coordination”, “HSE”." },
    { tag: "Structure", text: "Move Skills to the top — recruiters scan the first third first." },
  ] : [
    { tag: "Dampak", text: "Kuantifikasi peran klub surya: “koordinasi 12 relawan, 1 instalasi 5 kWp di kampus.”" },
    { tag: "Kata kunci", text: "Tambah kata kunci dari match-mu: “dasar PV”, “koordinasi lapangan”, “K3”." },
    { tag: "Struktur", text: "Pindahkan Keahlian ke atas — perekrut memindai sepertiga awal lebih dulu." },
  ];

  function run() {
    setRunning(true);
    setTimeout(() => { setRunning(false); setReviewed(true); }, 1100);
  }

  return (
    <div className="absolute inset-0 z-[55]" style={{ background: "var(--cream)" }}>
      <Header title={t("CV Builder + Review AI")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 40 }}>
        <section className="px-5 pt-4">
          <button className="card w-full p-3 flex items-center gap-3" style={{ borderStyle: "dashed", background: "transparent" }}>
            <Upload size={18} color="var(--leaf)" />
            <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>{t("Unggah CV (PDF) — atau tulis di bawah")}</div>
          </button>
        </section>

        <section className="px-5 mt-4">
          <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
            {t("Draf CV-mu")}
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={9}
            style={{
              width: "100%", padding: "14px", borderRadius: 16, fontSize: 13.5, lineHeight: 1.5,
              background: "var(--ivory)", border: "1px solid var(--mist)", outline: "none",
              color: "var(--ink)", fontFamily: "var(--font-body)", resize: "none",
            }}
          />
        </section>

        <section className="px-5 mt-4">
          {!reviewed ? (
            <GoldButton onClick={run} full>
              {running ? t("Menganalisis…") : <>{t("Jalankan Review AI")} <Sparkles size={16} /></>}
            </GoldButton>
          ) : (
            <div className="anim-fade-up">
              <div className="flex items-center gap-2 mb-3">
                <div style={{
                  width: 40, height: 40, borderRadius: 999, background: "var(--daun-vital-soft)",
                  display: "grid", placeItems: "center", color: "var(--srijau-forest)",
                }}><Check size={20} strokeWidth={3} /></div>
                <div>
                  <div className="font-display" style={{ fontSize: 18, color: "var(--forest)" }}>{t("Skor CV")}: 72/100</div>
                  <div className="text-xs" style={{ color: "var(--sage)" }}>{t("3 perbaikan prioritas")}</div>
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                {suggestions.map((s, i) => (
                  <div key={i} className="card p-3.5 anim-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                    <div className="flex items-start gap-2.5">
                      <span className="pill pill-clay" style={{ fontSize: 10, flexShrink: 0 }}>{s.tag}</span>
                      <div className="text-sm" style={{ color: "var(--ink)", lineHeight: 1.4 }}>{s.text}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <GoldButton onClick={onClose} full>{t("Simpan & lanjut")}</GoldButton>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

// ============================ MOCK INTERVIEW ===========================
function MockInterviewSheet({ lang, onClose }) {
  const t = useT();
  const { X, Check, ArrowRight, Mic, Award } = LucideReact;
  const QS = lang === "en" ? [
    "Tell me about yourself in 60 seconds.",
    "Why a green career, and why now?",
    "Describe a time you coordinated people toward a goal.",
    "What do you know about solar O&M / our field?",
    "Where do you see yourself in two years?",
  ] : [
    "Ceritakan tentang dirimu dalam 60 detik.",
    "Kenapa karier hijau, dan kenapa sekarang?",
    "Ceritakan saat kamu mengoordinasi orang menuju satu tujuan.",
    "Apa yang kamu tahu tentang O&M surya / bidang kami?",
    "Di mana kamu melihat dirimu dua tahun lagi?",
  ];
  const [step, setStep] = useState(0);
  const [recorded, setRecorded] = useState([]);
  const done = step >= QS.length;

  function record() {
    setRecorded(r => [...r, step]);
    setTimeout(() => setStep(s => s + 1), 300);
  }

  return (
    <div className="absolute inset-0 z-[55]" style={{ background: "var(--cream)" }}>
      <Header title={t("Mock Interview")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 40 }}>
        {!done ? (
          <>
            <section className="px-5 pt-4">
              <GrainProgress total={QS.length} current={step} />
              <div className="text-[11px] uppercase tracking-wider mt-3" style={{ color: "var(--clay)", fontWeight: 700 }}>
                {t("Pertanyaan")} {step + 1} {t("dari")} {QS.length}
              </div>
            </section>
            <section key={step} className="px-5 pt-4 anim-fade-up">
              <div className="card p-5">
                <h2 className="font-display" style={{ fontSize: 22, color: "var(--forest)", lineHeight: 1.25, letterSpacing: "-.01em" }}>
                  {QS[step]}
                </h2>
              </div>
              <div className="mt-5 flex flex-col items-center gap-3">
                <button onClick={record} className="seed-pulse" style={{
                  width: 76, height: 76, borderRadius: 999, background: "var(--gradient-srijau)",
                  color: "var(--ivory)", display: "grid", placeItems: "center", border: "none",
                }}>
                  <Mic size={30} />
                </button>
                <div className="text-sm" style={{ color: "var(--sage)" }}>{t("Ketuk untuk merekam jawabanmu")}</div>
                <button onClick={() => setStep(s => s + 1)} className="text-sm" style={{ color: "var(--leaf)", fontWeight: 600 }}>
                  {t("Lewati")} →
                </button>
              </div>
            </section>
          </>
        ) : (
          <section className="px-5 pt-6 anim-fade-up text-center">
            <div className="flex justify-center mb-3">
              <div className="match-ring" style={{ "--p": 78, width: 130, height: 130 }}>
                <div className="inner">
                  <div className="font-display" style={{ fontSize: 32, color: "var(--forest)", lineHeight: 1 }}>78</div>
                  <div className="text-[9px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{t("skor")}</div>
                </div>
              </div>
            </div>
            <h2 className="font-display" style={{ fontSize: 22, color: "var(--forest)" }}>{t("Latihan selesai!")}</h2>
            <p className="text-sm mt-1" style={{ color: "var(--ink)" }}>{t("Feedback praktisi (contoh):")}</p>
            <div className="mt-4 flex flex-col gap-2.5 text-left">
              {(lang === "en" ? [
                "Strong story on the solar club — lead with that.",
                "Tighten the “why now” to one sentence.",
                "Add one concrete number to your closing answer.",
              ] : [
                "Cerita klub surya kuat — buka dengan itu.",
                "Ringkas “kenapa sekarang” jadi satu kalimat.",
                "Tambah satu angka konkret di jawaban penutup.",
              ]).map((f, i) => (
                <div key={i} className="card p-3 flex items-start gap-2.5">
                  <Check size={15} color="var(--srijau-forest)" strokeWidth={3} style={{ marginTop: 2, flexShrink: 0 }} />
                  <div className="text-sm" style={{ color: "var(--ink)" }}>{f}</div>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <GoldButton onClick={onClose} full>{t("Selesai")}</GoldButton>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { CareerAssistantChat, CVBuilderSheet, MockInterviewSheet });