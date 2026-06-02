// mentor.jsx — Mentor Match + Booking + Session Room, Referral, Alumni, Payment.

// ============================ MENTOR MATCH + BOOKING ===========================
function MentorMatchScreen({ tierId, lang, onClose, onBooked }) {
  const t = useT();
  const { ArrowLeft, Check, Calendar, X } = LucideReact;
  const oneOnOne = tierHasCap(tierId, "mentor_1on1");
  const [field, setField] = useState("Semua");
  const [picked, setPicked] = useState(null);   // mentor being booked
  const [slot, setSlot] = useState(null);

  const fields = ["Semua", "Energi surya", "ESG", "Green finance", "Transisi"];
  const list = field === "Semua" ? MENTORS : MENTORS.filter(m => m.field === field);

  if (picked) {
    return (
      <div className="absolute inset-0 z-[55]" style={{ background: "var(--cream)" }}>
        <Header title={t("Pesan sesi mentor")} onBack={() => { setPicked(null); setSlot(null); }} />
        <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 110 }}>
          <section className="px-5 pt-5 flex items-center gap-3">
            <MentorAvatar m={picked} size={56} />
            <div>
              <div className="font-display" style={{ fontSize: 20, color: "var(--forest)" }}>{picked.name}</div>
              <div className="text-sm" style={{ color: "var(--leaf)" }}>{lang === "en" ? picked.enExp : picked.exp}</div>
              <div className="text-xs" style={{ color: "var(--sage)" }}>{picked.city}</div>
            </div>
          </section>
          <section className="px-5 mt-5">
            <div className="pill pill-gold" style={{ fontSize: 11 }}>
              {oneOnOne ? t("Sesi 1-on-1 · 45 menit") : t("Sesi grup · 60 menit")}
            </div>
            <div className="text-[11px] uppercase tracking-wider mt-4 mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
              {t("Pilih slot")}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MENTOR_SLOTS.map((s) => (
                <button key={s} onClick={() => setSlot(s)} className="card p-3 text-left" style={{
                  borderColor: slot === s ? "var(--srijau-wine)" : "var(--mist)",
                  borderWidth: slot === s ? 2 : 1,
                  background: slot === s ? "rgba(123,45,63,.05)" : "var(--ivory)",
                }}>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} color="var(--srijau-wine)" />
                    <span className="text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>{s}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
        <div className="absolute left-0 right-0 bottom-0 px-5 py-3" style={{
          background: "linear-gradient(180deg, rgba(250,246,240,0) 0%, var(--cream) 35%)",
        }}>
          <GoldButton onClick={() => slot && onBooked(picked, slot)} full icon={false}>
            {slot ? `${t("Konfirmasi")} · ${slot}` : t("Pilih slot dulu")}
          </GoldButton>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-[55]" style={{ background: "var(--cream)" }}>
      <Header title={t("Mentor")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 40 }}>
        <section className="px-5 pt-4">
          <p className="text-sm" style={{ color: "var(--ink)" }}>
            {oneOnOne
              ? t("Mentor industri perempuan, dicocokkan dengan jalurmu. 1-on-1, 45 menit.")
              : t("Bergabung ke sesi mentor grup bulanan sesuai bidangmu.")}
          </p>
        </section>
        <section className="px-5 pt-3">
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
            {fields.map((f) => (
              <button key={f} onClick={() => setField(f)} className="pill" style={{
                flexShrink: 0,
                background: field === f ? "var(--srijau-forest)" : "var(--ivory)",
                color: field === f ? "var(--ivory)" : "var(--forest)",
                borderColor: field === f ? "var(--srijau-forest)" : "var(--mist)",
              }}>{f}</button>
            ))}
          </div>
        </section>
        <section className="px-5 mt-4 flex flex-col gap-2.5">
          {list.map((m, i) => (
            <button key={m.id} onClick={() => setPicked(m)} className="card w-full text-left p-3.5 flex items-center gap-3 anim-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
              <MentorAvatar m={m} size={48} />
              <div className="flex-1 min-w-0">
                <div className="font-display" style={{ fontSize: 16, color: "var(--forest)" }}>{m.name}</div>
                <div className="text-sm" style={{ color: "var(--leaf)" }}>{lang === "en" ? m.enExp : m.exp}</div>
                <div className="text-xs" style={{ color: "var(--sage)" }}>{m.city} · {m.field}</div>
              </div>
              <span className="pill pill-leaf" style={{ fontSize: 11, flexShrink: 0 }}>{t("Pesan")}</span>
            </button>
          ))}
        </section>
      </div>
    </div>
  );
}

function MentorAvatar({ m, size = 48 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 999, flexShrink: 0,
      background: m.tone, color: "var(--ivory)",
      display: "grid", placeItems: "center",
      fontFamily: "var(--font-display)", fontWeight: 600, fontSize: size * 0.36,
      boxShadow: "var(--shadow-card)",
    }}>{m.initials}</div>
  );
}

// ============================ MENTOR SESSION ROOM ===========================
function MentorSessionRoom({ booking, lang, onClose, onComplete }) {
  const t = useT();
  const { Video, Calendar, Check, FileText } = LucideReact;
  const [doneFlag, setDoneFlag] = useState(false);
  const m = booking.mentor;
  return (
    <div className="absolute inset-0 z-[56]" style={{ background: "var(--cream)" }}>
      <Header title={t("Ruang sesi")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 40 }}>
        <section className="px-5 pt-5">
          <div className="card p-5" style={{ background: "var(--gradient-srijau)", borderColor: "transparent" }}>
            <div className="flex items-center gap-3">
              <MentorAvatar m={m} size={52} />
              <div>
                <div className="font-display" style={{ fontSize: 18, color: "var(--ivory)" }}>{m.name}</div>
                <div className="text-sm" style={{ color: "rgba(255,254,250,.85)" }}>{lang === "en" ? m.enExp : m.exp}</div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm" style={{ color: "var(--ivory)" }}>
              <Calendar size={15} /> {booking.slot} · {tierHasCap(booking.tierId, "mentor_1on1") ? "45 " + t("menit") : "60 " + t("menit")}
            </div>
            <button className="btn mt-4 w-full" style={{ background: "var(--ivory)", color: "var(--srijau-wine)" }}>
              <Video size={17} /> {t("Gabung panggilan video")}
            </button>
          </div>
        </section>

        <section className="px-5 mt-5">
          <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
            {t("Catatan sesi")}
          </div>
          <div className="card p-4 flex flex-col gap-2">
            {(lang === "en" ? [
              "Agenda: review your CV + top 2 matches",
              "Bring: your Jalur Karierku screenshot",
              "Goal: decide your first application this week",
            ] : [
              "Agenda: review CV + 2 match teratas",
              "Bawa: tangkapan layar Jalur Karierku-mu",
              "Tujuan: tentukan lamaran pertama minggu ini",
            ]).map((n, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--ink)" }}>
                <FileText size={14} color="var(--leaf)" style={{ marginTop: 2, flexShrink: 0 }} /> {n}
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 mt-5">
          {!doneFlag ? (
            <GoldButton onClick={() => { setDoneFlag(true); onComplete && onComplete(); }} full icon={false}>
              <Check size={17} /> {t("Tandai selesai")}
            </GoldButton>
          ) : (
            <div className="card p-4 text-center anim-fade-up" style={{ background: "var(--daun-vital-soft)", borderColor: "transparent" }}>
              <Check size={26} color="var(--srijau-forest)" style={{ margin: "0 auto" }} strokeWidth={3} />
              <div className="font-display mt-1" style={{ fontSize: 16, color: "var(--forest)" }}>{t("Sesi selesai!")}</div>
              <div className="text-sm mt-0.5" style={{ color: "var(--ink)" }}>{t("Sampai jumpa bulan depan.")}</div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

// ============================ REFERRAL ===========================
function ReferralSheet({ lang, onClose }) {
  const t = useT();
  const { X, Copy, Check, Gift, Share2 } = LucideReact;
  const [copied, setCopied] = useState(false);
  const invited = 1; // demo progress
  return (
    <div className="absolute inset-0 z-[55] flex items-end" style={{ background: "rgba(26,22,18,.5)" }}>
      <div className="anim-fade-up w-full p-5 pb-7" style={{
        background: "var(--cream)", borderTopLeftRadius: 28, borderTopRightRadius: 28,
      }}>
        <div className="flex justify-center mb-3">
          <div style={{ width: 40, height: 4, borderRadius: 999, background: "var(--mist)" }} />
        </div>
        <div className="text-center">
          <div style={{
            width: 56, height: 56, borderRadius: 999, margin: "0 auto",
            background: "var(--gradient-srijau)", display: "grid", placeItems: "center",
            boxShadow: "var(--shadow-glow-wine)",
          }}><Gift size={26} color="var(--ivory)" /></div>
          <h2 className="font-display mt-3" style={{ fontSize: 22, color: "var(--forest)" }}>{t("Ajak 3, dapat 1 bulan gratis")}</h2>
          <p className="text-sm mt-1" style={{ color: "var(--ink)" }}>
            {t("Setiap teman yang menyelesaikan diagnostik membawamu satu langkah lebih dekat.")}
          </p>
        </div>

        {/* progress */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              width: 44, height: 8, borderRadius: 999,
              background: i < invited ? "var(--gradient-srijau)" : "var(--mist)",
            }} />
          ))}
          <span className="text-xs ml-1" style={{ color: "var(--sage)", fontWeight: 600 }}>{invited}/3</span>
        </div>

        {/* link */}
        <div className="mt-4 flex items-center gap-2 card p-2 pl-4" style={{ background: "var(--ivory)" }}>
          <div className="flex-1 text-sm truncate" style={{ color: "var(--leaf)" }}>srijau.id/u/dewi</div>
          <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="btn btn-gold" style={{ padding: "9px 14px", fontSize: 13 }}>
            {copied ? <><Check size={15} /> {t("Tersalin")}</> : <><Copy size={15} /> {t("Salin")}</>}
          </button>
        </div>
        <button className="btn btn-whatsapp w-full mt-2.5" style={{ borderRadius: 14 }}>
          <Share2 size={16} /> {t("Bagikan via WhatsApp")}
        </button>
        <button onClick={onClose} className="w-full mt-3 text-sm" style={{ color: "var(--sage)", fontWeight: 600 }}>{t("Tutup")}</button>
      </div>
    </div>
  );
}

// ============================ ALUMNI CIRCLE ===========================
function AlumniScreen({ lang, onClose }) {
  const t = useT();
  const { Heart, MessageCircle } = LucideReact;
  const posts = lang === "en" ? [
    { who: "Lestari", tone: "var(--gold)", ini: "L", text: "Six months in at the solar farm. Just trained two new women technicians 🌱", likes: 42, c: 8 },
    { who: "Sari", tone: "var(--srijau-forest)", ini: "S", text: "Closed my third ESG client. The mock interview prep was everything.", likes: 31, c: 5 },
    { who: "Maya", tone: "var(--srijau-wine)", ini: "M", text: "BAPPENAS grant landed! Hiring 2 more makers. Ask me about grant mapping.", likes: 67, c: 14 },
  ] : [
    { who: "Lestari", tone: "var(--gold)", ini: "L", text: "Enam bulan di ladang surya. Baru saja melatih dua teknisi perempuan baru 🌱", likes: 42, c: 8 },
    { who: "Sari", tone: "var(--srijau-forest)", ini: "S", text: "Klien ESG ketiga deal. Persiapan mock interview-nya juara.", likes: 31, c: 5 },
    { who: "Maya", tone: "var(--srijau-wine)", ini: "M", text: "Hibah BAPPENAS cair! Rekrut 2 pengrajin lagi. Tanya aku soal grant mapping.", likes: 67, c: 14 },
  ];
  return (
    <div className="absolute inset-0 z-[55]" style={{ background: "var(--cream)" }}>
      <Header title={t("Alumni Circle")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 40 }}>
        <section className="px-5 pt-4">
          <div className="card p-4" style={{ background: "var(--gradient-srijau)", borderColor: "transparent" }}>
            <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--srijau-gold-soft)", fontWeight: 700 }}>
              {t("Komunitas tertutup · Profesional")}
            </div>
            <div className="font-display mt-1" style={{ fontSize: 18, color: "var(--ivory)" }}>
              {t("Perempuan yang sudah berdiri — saling menarik naik.")}
            </div>
          </div>
        </section>
        <section className="px-5 mt-4 flex flex-col gap-3">
          {posts.map((p, i) => (
            <div key={i} className="card p-4 anim-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center gap-2.5">
                <div style={{
                  width: 38, height: 38, borderRadius: 999, background: p.tone, color: "var(--ivory)",
                  display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 600,
                }}>{p.ini}</div>
                <div>
                  <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 700 }}>{p.who}</div>
                  <div className="text-[11px]" style={{ color: "var(--sage)" }}>{t("Alumni terverifikasi")}</div>
                </div>
              </div>
              <p className="text-sm mt-3" style={{ color: "var(--ink)", lineHeight: 1.45 }}>{p.text}</p>
              <div className="mt-3 flex items-center gap-4 text-xs" style={{ color: "var(--sage)" }}>
                <span className="flex items-center gap-1"><Heart size={13} color="var(--srijau-wine)" /> {p.likes}</span>
                <span className="flex items-center gap-1"><MessageCircle size={13} /> {p.c}</span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

// ============================ PAYMENT SHEET ===========================
function PaymentSheet({ tier, annual, lang, onClose, onPaid }) {
  const t = useT();
  const { X, Check, ShieldCheck } = LucideReact;
  const methods = [
    { id: "gopay", label: "GoPay", c: "#00AED6" },
    { id: "ovo", label: "OVO", c: "#4C2A86" },
    { id: "dana", label: "DANA", c: "#118EEA" },
    { id: "bca", label: "BCA Virtual Account", c: "#0066AE" },
    { id: "card", label: lang === "en" ? "Debit / Credit card" : "Kartu debit / kredit", c: "var(--charcoal)" },
  ];
  const [m, setM] = useState("gopay");
  const monthly = annual ? tier.annualPerMonth : tier.pricePerMonth;
  const total = annual ? monthly * 12 : monthly;

  return (
    <div className="absolute inset-0 z-[60] flex items-end" style={{ background: "rgba(26,22,18,.5)" }}>
      <div className="anim-fade-up w-full" style={{
        background: "var(--cream)", borderTopLeftRadius: 28, borderTopRightRadius: 28,
        maxHeight: "92%", overflowY: "auto",
      }}>
        <div className="flex justify-center pt-3 pb-1">
          <div style={{ width: 40, height: 4, borderRadius: 999, background: "var(--mist)" }} />
        </div>
        <div className="px-5 pt-2 pb-2 flex items-center justify-between">
          <h2 className="font-display" style={{ fontSize: 20, color: "var(--forest)" }}>{t("Pembayaran")}</h2>
          <button onClick={onClose} style={{ color: "var(--sage)" }} className="p-1"><X size={18} /></button>
        </div>

        {/* summary */}
        <div className="px-5">
          <div className="card p-4 flex items-center justify-between" style={{ background: "var(--ivory)" }}>
            <div>
              <div className="font-display" style={{ fontSize: 17, color: "var(--forest)" }}>
                {t("Paket")} {lang === "en" ? tier.en : tier.name}
              </div>
              <div className="text-xs" style={{ color: "var(--sage)" }}>
                {annual ? t("Ditagih tahunan") : t("Ditagih bulanan")}
              </div>
            </div>
            <div className="text-right">
              <div className="font-display" style={{ fontSize: 20, color: "var(--srijau-wine)" }}>
                Rp {total.toLocaleString("id-ID")}
              </div>
              <div className="text-[11px]" style={{ color: "var(--sage)" }}>{annual ? "/" + t("tahun") : "/" + t("bln")}</div>
            </div>
          </div>
        </div>

        {/* methods */}
        <div className="px-5 mt-4">
          <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
            {t("Metode pembayaran")}
          </div>
          <div className="flex flex-col gap-2">
            {methods.map((opt) => (
              <button key={opt.id} onClick={() => setM(opt.id)} className="card p-3 flex items-center gap-3" style={{
                borderColor: m === opt.id ? "var(--srijau-wine)" : "var(--mist)",
                borderWidth: m === opt.id ? 2 : 1,
              }}>
                <div style={{
                  width: 36, height: 24, borderRadius: 5, background: opt.c, flexShrink: 0,
                  display: "grid", placeItems: "center", color: "white", fontSize: 9, fontWeight: 700,
                }}>{opt.label.split(" ")[0].slice(0, 4)}</div>
                <div className="flex-1 text-left text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>{opt.label}</div>
                <div style={{
                  width: 20, height: 20, borderRadius: 999,
                  border: `2px solid ${m === opt.id ? "var(--srijau-wine)" : "var(--mist-light)"}`,
                  background: m === opt.id ? "var(--srijau-wine)" : "transparent",
                  display: "grid", placeItems: "center",
                }}>{m === opt.id && <Check size={12} color="var(--ivory)" strokeWidth={3} />}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 mt-5 pb-7">
          <GoldButton onClick={onPaid} full icon={false}>
            {t("Bayar")} Rp {total.toLocaleString("id-ID")}
          </GoldButton>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px]" style={{ color: "var(--sage)" }}>
            <ShieldCheck size={13} color="var(--srijau-forest)" /> {t("Pembayaran aman · batal kapan saja")}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  MentorMatchScreen, MentorAvatar, MentorSessionRoom,
  ReferralSheet, AlumniScreen, PaymentSheet,
});