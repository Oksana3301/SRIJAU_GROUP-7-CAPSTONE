// insight.jsx — Insight & Artikel: article cards, detail page, Beranda Insight Hub,
// and the /insight list page. Reads window.ARTICLES / ARTICLE_TAGS / BIDANG.

function _tagMeta(tag) {
  return (window.ARTICLE_TAGS && window.ARTICLE_TAGS[tag]) || { label: tag, color: "var(--sage)" };
}
function _bidangName(slug) {
  const b = (window.BIDANG || []).find(x => x.slug === slug);
  return b ? b.name : slug;
}

// ----- Article card (compact, used in rows + grids) -------------------------
function ArticleCard({ article, onOpen, width }) {
  const { Clock, PenLine } = LucideReact;
  const tm = _tagMeta(article.tag);
  return (
    <button onClick={() => onOpen(article)} className="card text-left p-4 anim-fade-up flex flex-col h-full" style={width ? { width } : {}}>
      <span style={{
        alignSelf: "flex-start", fontSize: 10, fontWeight: 700, letterSpacing: ".08em",
        padding: "3px 9px", borderRadius: 999, background: "var(--paper)", color: tm.color,
        textTransform: "uppercase",
      }}>{tm.label}</span>
      <div className="font-display mt-2.5" style={{ fontSize: 18, fontWeight: 500, color: "var(--forest)", lineHeight: 1.2 }}>{article.title}</div>
      <div className="mt-2 text-[13px] flex-1" style={{ color: "var(--sage)", lineHeight: 1.5 }}>{article.preview}</div>
      <div className="mt-3 flex items-center gap-3 text-[11.5px]" style={{ color: "var(--sage)" }}>
        <span className="flex items-center gap-1"><Clock size={12} /> {article.minutes} menit baca</span>
        <span className="flex items-center gap-1"><PenLine size={12} /> Tim Riset Srijau</span>
      </div>
    </button>
  );
}

// ----- Horizontal row of article cards (mobile-friendly) --------------------
function ArticleRow({ articles, onOpen, cardWidth = 240 }) {
  return (
    <div className="snap-x" style={{ marginLeft: -20, marginRight: -20, paddingLeft: 20, paddingRight: 20 }}>
      {articles.map((a) => (
        <div key={a.id} style={{ width: cardWidth }}><ArticleCard article={a} onOpen={onOpen} /></div>
      ))}
    </div>
  );
}

// ----- "Insight Hub" — Beranda section (rotation of 6) ----------------------
function insightRotation() {
  const A = window.ARTICLES || [];
  const pick = (tag, n) => A.filter(a => a.tag === tag).slice(0, n);
  return [...pick("PEMULA", 2), ...pick("KARIER", 2), ...pick("WIRAUSAHA", 1), ...pick("SKILL", 1)];
}
function InsightHub({ onOpenArticle, onOpenInsight }) {
  const { ArrowRight } = LucideReact;
  const rot = insightRotation();
  return (
    <section className="pt-9">
      <div className="px-5 mb-1 flex items-baseline justify-between">
        <h2 className="font-display" style={{ fontSize: 24, color: "var(--forest)", letterSpacing: "-.01em" }}>Insight minggu ini</h2>
        <span className="text-xs flex items-center gap-1" style={{ color: "var(--sage)" }}>Geser →</span>
      </div>
      <p className="px-5 text-[13px] mb-3" style={{ color: "var(--sage)", lineHeight: 1.4 }}>Artikel pendek tentang dunia karier hijau di Indonesia.</p>
      <div className="snap-x px-5">
        {rot.map((a) => (
          <div key={a.id} style={{ width: 244 }}><ArticleCard article={a} onOpen={onOpenArticle} /></div>
        ))}
      </div>
      <div className="px-5 mt-4">
        <button onClick={onOpenInsight} className="btn btn-leaf" style={{ fontSize: 13.5, padding: "10px 16px" }}>
          Lihat semua insight <ArrowRight size={15} strokeWidth={2.2} />
        </button>
      </div>
    </section>
  );
}

// ----- Article detail (mock) ------------------------------------------------
function ArtikelScreen({ article, onClose, onHome, onOpenArticle }) {
  const { Clock, PenLine, Calendar } = LucideReact;
  if (!article) return null;
  const tm = _tagMeta(article.tag);
  const related = (window.ARTICLES || []).filter(a => a.bidang === article.bidang && a.id !== article.id).slice(0, 3);
  return (
    <div className="scroll-area pb-28" style={{ height: "100%", background: "var(--cream)" }}>
      <Header title={_bidangName(article.bidang)} onBack={onClose} onHome={onHome} />
      <article className="px-5 pt-4">
        <span style={{
          display: "inline-block", fontSize: 10, fontWeight: 700, letterSpacing: ".08em",
          padding: "3px 9px", borderRadius: 999, background: "var(--paper)", color: tm.color, textTransform: "uppercase",
        }}>{tm.label}</span>
        <h1 className="font-display mt-3" style={{ fontSize: 26, color: "var(--forest)", lineHeight: 1.18, letterSpacing: "-.01em", textWrap: "balance" }}>{article.title}</h1>
        <div className="mt-3 flex items-center gap-3 text-[12px]" style={{ color: "var(--sage)" }}>
          <span className="flex items-center gap-1"><PenLine size={12} /> Tim Riset Srijau</span>
          <span className="flex items-center gap-1"><Calendar size={12} /> Mei 2026</span>
          <span className="flex items-center gap-1"><Clock size={12} /> {article.minutes} menit</span>
        </div>
        <div className="mt-5 flex flex-col gap-3.5">
          {article.body.map((p, i) => (
            <p key={i} className="text-[15px]" style={{ color: "var(--ink)", lineHeight: 1.65 }}>{p}</p>
          ))}
        </div>
        <div className="mt-5 p-3.5" style={{ background: "rgba(241,234,224,.6)", borderRadius: 12, border: "1px dashed var(--mist-light)" }}>
          <p className="text-[12.5px]" style={{ color: "var(--sage)", fontStyle: "italic", lineHeight: 1.5 }}>
            Artikel contoh — Tim Riset Srijau akan menggantinya dengan konten lengkap menjelang pilot.
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <section className="pt-8">
          <div className="px-5 mb-3">
            <h2 className="font-display" style={{ fontSize: 19, color: "var(--forest)" }}>Artikel terkait</h2>
          </div>
          <div className="px-5 flex flex-col gap-2.5">
            {related.map((a) => <ArticleCard key={a.id} article={a} onOpen={onOpenArticle} />)}
          </div>
        </section>
      )}
    </div>
  );
}

// ----- /insight list page (filter + search) --------------------------------
function InsightScreen({ onClose, onHome, onOpenArticle, onOpenExpert, initialTag }) {
  const { Search } = LucideReact;
  const A = window.ARTICLES || [];
  const [bidang, setBidang] = useState("Semua");
  const [tag, setTag] = useState(initialTag || "Semua");
  const [q, setQ] = useState("");

  const bidangOpts = ["Semua", ...(window.BIDANG || []).map(b => b.name)];
  const tagOpts = ["Semua", "Research Share", "Pemula", "Karier", "Skill", "Wirausaha", "Keseharian"];
  const showExpert = tag === "Research Share";
  const expertList = (window.ES_CONTENT || []).filter(a =>
    (bidang === "Semua" || _bidangName(a.bidang) === bidang) &&
    (q.trim() === "" || a.title.toLowerCase().includes(q.toLowerCase()))
  );
  const filtered = A.filter(a =>
    (bidang === "Semua" || _bidangName(a.bidang) === bidang) &&
    (tag === "Semua" || _tagMeta(a.tag).label.toLowerCase() === tag.toLowerCase()) &&
    (q.trim() === "" || (a.title + a.preview).toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="scroll-area pb-28" style={{ height: "100%", background: "var(--cream)" }}>
      <Header title="Insight" onBack={onClose} onHome={onHome} />
      <div className="px-5 pt-4">
        <div className="flex items-center gap-2 px-3.5 py-2.5" style={{ background: "var(--ivory)", border: "1px solid var(--mist)", borderRadius: 14 }}>
          <Search size={16} color="var(--sage)" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari topik..." style={{ border: "none", outline: "none", background: "transparent", fontSize: 14, color: "var(--ink)", width: "100%" }} />
        </div>
      </div>
      <div className="px-5 pt-3">
        <div className="text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--leaf)", fontWeight: 700 }}>Bidang</div>
        <div className="flex flex-wrap gap-2">
          {bidangOpts.map(o => <ConstraintPill key={o} label={o} active={bidang === o} onClick={() => setBidang(o)} />)}
        </div>
      </div>
      <div className="px-5 pt-3">
        <div className="text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--leaf)", fontWeight: 700 }}>Jenis</div>
        <div className="flex flex-wrap gap-2">
          {tagOpts.map(o => <ConstraintPill key={o} label={o} active={tag === o} onClick={() => setTag(o)} />)}
        </div>
      </div>
      <div className="px-5 mt-5 flex flex-col gap-3">
        {showExpert ? (
          expertList.length === 0
            ? <div className="card p-6 text-center" style={{ background: "transparent", borderStyle: "dashed" }}><div className="text-sm" style={{ color: "var(--sage)" }}>Tidak ada artikel yang cocok.</div></div>
            : expertList.map(a => <ExpertShareCard key={a.id} article={a} onOpen={onOpenExpert} />)
        ) : filtered.length === 0 ? (
          <div className="card p-6 text-center" style={{ background: "transparent", borderStyle: "dashed" }}>
            <div className="text-sm" style={{ color: "var(--sage)" }}>Tidak ada artikel yang cocok.</div>
          </div>
        ) : filtered.map(a => <ArticleCard key={a.id} article={a} onOpen={onOpenArticle} />)}
      </div>
    </div>
  );
}

Object.assign(window, { ArticleCard, ArticleRow, InsightHub, ArtikelScreen, InsightScreen, insightRotation });
