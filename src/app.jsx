// app.jsx — Srijau prototype root with state, navigation, i18n, profile, Tweaks.

// Desktop-only marketing panel shown beside the phone frame on wide screens.
function DesktopPanel({ onStart, onCompare }) {
  const t = useT();
  const { ArrowRight, Check, ShieldCheck, Sparkles } = LucideReact;
  const stats = [
    { v: "1.8jt", l: "Pekerjaan hijau 2030" },
    { v: "23", l: "Mitra" },
  ];
  const points = [
    { en: "90-second diagnostic → a personalized green pathway", id: "Diagnostik 90 detik → jalur hijau yang dipersonalisasi" },
    { en: "Transparent matchmaking — see why you fit", id: "Matchmaking transparan — lihat alasan kamu cocok" },
    { en: "Mentors, AI assistant & a 90-day outcome guarantee", id: "Mentor, asisten AI & garansi outcome 90 hari" },
  ];
  return (
    <div className="desktop-panel">
      <div className="flex items-center gap-2.5 mb-7">
        <div style={{
          width: 40, height: 40, borderRadius: 12, background: "var(--gradient-srijau)",
          display: "grid", placeItems: "center", boxShadow: "var(--shadow-glow-wine)",
        }}>
          <span className="serif-accent" style={{ color: "var(--ivory)", fontSize: 24, lineHeight: 1 }}>S</span>
        </div>
        <div>
          <div className="font-display" style={{ fontSize: 22, color: "var(--forest)", lineHeight: 1, letterSpacing: "-.01em" }}>Srijau</div>
          <div className="text-[11px]" style={{ color: "var(--sage)" }}>DeCarbonHub</div>
        </div>
      </div>

      <h1 className="font-display" style={{ fontSize: 52, lineHeight: 1.02, color: "var(--forest)", letterSpacing: "-.025em" }}>
        {t("Karier hijau,")}<br />
        <em style={{ color: "var(--srijau-wine)" }}>{t("masa depanmu.")}</em>
      </h1>
      <p className="mt-4" style={{ fontSize: 17, lineHeight: 1.55, color: "var(--ink)", maxWidth: 400 }}>
        {t("Untuk perempuan Indonesia yang ingin tumbuh bersama bumi. Temukan jalurmu — pekerjaan, pelatihan, atau bisnis hijau.")}
      </p>

      <div className="mt-6 flex flex-col gap-2.5">
        {points.map((p, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <div style={{
              width: 22, height: 22, borderRadius: 999, background: "rgba(46,105,81,.12)",
              display: "grid", placeItems: "center", flexShrink: 0, marginTop: 1,
            }}>
              <Check size={13} color="var(--srijau-forest)" strokeWidth={3} />
            </div>
            <div style={{ fontSize: 15, color: "var(--ink)" }}>{t(p.id)}</div>
          </div>
        ))}
      </div>

      <div className="mt-7 flex items-center gap-3">
        <button onClick={onStart} className="btn btn-gold" style={{ fontSize: 15.5 }}>
          {t("Mulai cek karier — 90 detik")} <ArrowRight size={18} strokeWidth={2.4} />
        </button>
        <button onClick={onCompare} style={{ color: "var(--srijau-wine)", fontWeight: 600, fontSize: 14 }}>
          {t("Bandingkan paket")} →
        </button>
      </div>

      <div className="mt-8 flex items-stretch gap-8">
        {stats.map((s, i) => (
          <React.Fragment key={s.l}>
            <div className="flex flex-col">
              <div className="font-display" style={{ fontSize: 28, color: "var(--srijau-wine)", lineHeight: 1, letterSpacing: "-.01em" }}>{s.v}</div>
              <div className="text-[11px] mt-1.5 uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 600, maxWidth: 96, lineHeight: 1.35 }}>{t(s.l)}</div>
            </div>
            {i < stats.length - 1 && <div style={{ width: 1, alignSelf: "stretch", background: "var(--mist)" }} />}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-2 text-[12px]" style={{ color: "var(--sage)" }}>
        <ShieldCheck size={14} color="var(--srijau-forest)" /> {t("Coba prototipe langsung di kanan →")}
      </div>
    </div>
  );
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showStageIndicator": true,
  "autoNudge": true,
  "lang": "id"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // navigation state
  const [entered, setEntered] = useState(false);
  const [exploreOrigin, setExploreOrigin] = useState("app"); // 'landing' | 'app' — where a story/expert was opened from
  const [tab, setTab] = useState("home");
  const [story, setStory] = useState(null);
  const [diagOpen, setDiagOpen] = useState(false);
  const [pathway, setPathway] = useState(null);
  const [pathwayOpen, setPathwayOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [savedPathway, setSavedPathway] = useState(null);
  const [progress, setProgress] = useState(0);
  const [outcomeAsked, setOutcomeAsked] = useState(false);
  const [impactOpen, setImpactOpen] = useState(false);
  const [opsOpen, setOpsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [funnelStage, setFunnelStage] = useState("awareness");
  const [oppSheet, setOppSheet] = useState(null);
  const [expert, setExpert] = useState(null);

  // ---- Litmus-test survey state ----
  const [surveySheet, setSurveySheet] = useState(null); // { mode: 'pathway' | 'feedback' }
  const [autoSurveyDone, setAutoSurveyDone] = useState(false); // auto post-Pathway prompt shown once/session
  const [fullSurveyOpen, setFullSurveyOpen] = useState(false);
  const [surveyDashOpen, setSurveyDashOpen] = useState(false);

  // Touchpoint A — auto-open the quick sheet 3s after the Pathway Card first
  // appears, once per session. Never during diagnostic/checkout (the Pathway
  // screen is neither).
  useEffect(() => {
    if (!pathwayOpen || !pathway || autoSurveyDone) return;
    const id = setTimeout(() => setSurveySheet(prev => prev || { mode: "pathway" }), 3000);
    return () => clearTimeout(id);
  }, [pathwayOpen, pathway, autoSurveyDone]);

  function closeSurveySheet() { setSurveySheet(null); setAutoSurveyDone(true); }
  function submitSurveySheet(vals) {
    const isPathway = (surveySheet && surveySheet.mode) === "pathway";
    const persona = PERSONAS.find(p => p.id === personaId);
    kirimSurvei({
      type: "cepat",
      titik_survei: isPathway ? "post_pathway" : "floating",
      tier_user: profile.tierId || "gratis",
      kesan_emoji_1_5: vals && vals.emoji != null ? vals.emoji + 1 : null,
      satu_hal_yang_kurang: (vals && vals.openText) || "",
      pathway_shown: (pathway && pathway.title) || "",
      persona_inferred: (persona && persona.name) || "",
    });
    setSurveySheet(null);
    setAutoSurveyDone(true);
    setToast({
      message: isPathway
        ? (lang === "en"
            ? "thank you! Raffle winners are announced via WhatsApp within 7 business days."
            : "terima kasih! Pemenang undian diumumkan via WhatsApp dalam 7 hari kerja.")
        : (lang === "en"
            ? "thank you for the feedback! The Srijau team reads each one."
            : "terima kasih masukanmu! Tim Srijau membaca satu per satu."),
      ctaLabel: "OK",
      onAct: () => setToast(null),
    });
  }
  function openFullSurvey() { setSurveySheet(null); setAutoSurveyDone(true); setFullSurveyOpen(true); }

  // Profile state
  const [profile, setProfile] = useState(PROFILE_DEFAULT);
  const [editOpen, setEditOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [paywall, setPaywall] = useState(null); // { cap, featureLabel }
  const [personaId, setPersonaId] = useState("dewi");
  const [matchSheet, setMatchSheet] = useState(null);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [interviewOpen, setInterviewOpen] = useState(false);
  const [mentorOpen, setMentorOpen] = useState(false);
  const [raportOpen, setRaportOpen] = useState(false);          // N20
  const [ecoHubOpen, setEcoHubOpen] = useState(false);          // N23 EcoPulse Hub (Pro only)
  const [ecoView, setEcoView] = useState("hub");                // deep-link: hub | report | action
  const [ecoItems, setEcoItems] = useState(() => ecoSeed());    // live EcoPulse contributions (Hub + Raport)
  const [ecoWelcomeSeen, setEcoWelcomeSeen] = useState(false);  // in-memory, once per session
  const [mentorApplyOpen, setMentorApplyOpen] = useState(false); // N22
  const [sessionRoom, setSessionRoom] = useState(null); // { mentor, slot, tierId }
  const [referralOpen, setReferralOpen] = useState(false);
  const [alumniOpen, setAlumniOpen] = useState(false);
  const [payment, setPayment] = useState(null); // { tierId, annual }

  // Language is driven via Tweaks so it persists across iterations.
  const lang = tweaks.lang === "en" ? "en" : "id";
  function setLang(v) { setTweak("lang", v); }

  // Keep user name in sync between profile and the journey/nudge greeting.
  const journeyName = profile.name || "Dewi";

  // ---- Funnel orchestration ----
  function moveToStage(s) {
    const order = ["awareness","engagement","consideration","activation","action","outcome","advocacy"];
    setFunnelStage(prev => order.indexOf(s) > order.indexOf(prev) ? s : prev);
  }

  // ---- Action handlers ----
  function openStory(s) { setExploreOrigin("app"); setStory(s); moveToStage("engagement"); }
  function openExpert(e) { setExploreOrigin("app"); setExpert(e); moveToStage("engagement"); }
  function startDiagnostic() { setDiagOpen(true); moveToStage("consideration"); }
  function completeDiagnostic(answers) {
    const p = pickPathway(answers);
    setPathway(p);
    setDiagOpen(false);
    setPathwayOpen(true);
  }
  function savePathway() { setLoginOpen(true); }
  function onLoggedIn() {
    setSavedPathway(pathway);
    setLoginOpen(false);
    setPathwayOpen(false);
    setStory(null);
    setTab("journey");
    moveToStage("activation");
  }
  function onPathwayPrimary() {
    onLoggedIn();
    if (tweaks.autoNudge) {
      setTimeout(() => {
        setToast({
          message: lang === "en"
            ? "your funded Solar PV course closes in 5 days — want the link?"
            : "kursus Solar PV berdanai tutup 5 hari lagi — mau linknya?",
          ctaLabel: lang === "en" ? "Send the link" : "Kirim linknya",
          onAct: () => { setToast(null); advanceProgress(); },
        });
      }, 2200);
    }
  }
  function advanceProgress() {
    setProgress(p => {
      const next = Math.min(p + 1, 3);
      if (next >= 1) moveToStage("action");
      return next;
    });
  }
  function onCheckIn(opt) {
    setOutcomeAsked(true);
    const positive = ["Daftar kursus", "Mulai magang", "Diterima kerja", "Enrolled in a course", "Started internship", "Got hired"];
    if (positive.includes(opt)) {
      moveToStage("outcome");
      setTimeout(() => {
        setToast({
          message: lang === "en"
            ? "congratulations! Want to share your story to inspire other women?"
            : "selamat! Mau bagikan kisahmu untuk menyemangati perempuan lain?",
          ctaLabel: lang === "en" ? "Share" : "Bagikan",
          onAct: () => { setToast(null); moveToStage("advocacy"); },
        });
      }, 600);
    }
  }

  function onSaveProfile(draft) {
    setProfile(draft);
    setEditOpen(false);
  }
  function onChooseTier(tierId, annual) {
    // Free = downgrade, activate immediately. Paid = go through Payment sheet.
    if (tierById(tierId).months === 0) { activateTier(tierId, annual); return; }
    setSubOpen(false); setCompareOpen(false);
    setPayment({ tierId, annual: !!annual });
  }
  function activateTier(tierId, annual) {
    const paid = tierById(tierId).months > 0;
    const periodMonths = paid ? (annual ? 12 : 1) : 0;
    const renews = periodMonths > 0
      ? new Date(Date.now() + periodMonths * 30 * 86400_000).toLocaleDateString(lang === "en" ? "en-US" : "id-ID", { day: "numeric", month: "short", year: "numeric" })
      : null;
    setProfile(p => ({ ...p, tierId, renewsOn: renews }));
    setSubOpen(false); setPayment(null);
    setTimeout(() => {
      setToast({
        message: lang === "en"
          ? `your ${tierById(tierId).en} plan is active. Welcome to the next harvest.`
          : `paket ${tierById(tierId).name}-mu aktif. Selamat datang di musim berikutnya.`,
        ctaLabel: lang === "en" ? "Got it" : "Mengerti",
        onAct: () => setToast(null),
      });
    }, 350);
  }
  function onConfirmCancel() {
    setProfile(p => ({ ...p, tierId: "gratis", renewsOn: null }));
    setCancelOpen(false);
    setTimeout(() => {
      setToast({
        message: lang === "en"
          ? "your subscription was cancelled. You stay on the free plan."
          : "langgananmu dibatalkan. Kamu tetap di paket gratis.",
        ctaLabel: "OK",
        onAct: () => setToast(null),
      });
    }, 250);
  }

  const journeyPathway = savedPathway || PATHWAYS.surya_student;

  // ---- Demo persona switching: each persona showcases a tier's journey ----
  function applyPersona(id) {
    const p = PERSONAS.find(x => x.id === id) || PERSONAS[0];
    setPersonaId(id);
    const paid = tierById(p.tierId).months > 0;
    const renews = paid
      ? new Date(Date.now() + 30 * 86400_000).toLocaleDateString(lang === "en" ? "en-US" : "id-ID", { day: "numeric", month: "short", year: "numeric" })
      : null;
    setProfile(prev => ({
      ...prev, name: p.name, city: p.city, stage: p.stage,
      tierId: p.tierId, renewsOn: renews,
    }));
    setSavedPathway(PATHWAYS[p.pathwayKey] || PATHWAYS.surya_student);
    setProgress(p.progress);
    setOutcomeAsked(false);
    setStory(null); setDiagOpen(false); setPathwayOpen(false); setLoginOpen(false);
    setImpactOpen(false); setOpsOpen(false); setOppSheet(null);
    setTab("journey");
  }

  // ---- Capability gate: returns true if allowed, else opens a paywall ----
  function gate(cap, featureLabel) {
    if (tierHasCap(profile.tierId, cap)) return true;
    setPaywall({ cap, featureLabel });
    return false;
  }

  // ---- Journey quick-action tools (gated) ----
  function handleTool(key) {
    const L = (id, en) => (lang === "en" ? en : id);
    if (key === "assistant") { if (gate("ai_assistant", L("Asisten Karier 24/7", "Career Assistant 24/7"))) setAssistantOpen(true); }
    else if (key === "cv") { if (gate("cv_review", L("Review CV oleh Asisten AI", "AI CV review"))) setCvOpen(true); }
    else if (key === "mentor") { if (gate("group_mentor", L("Sesi mentor", "Mentor sessions"))) setMentorOpen(true); }
    else if (key === "interview") { if (gate("mock_interview", L("Mock interview + feedback", "Mock interview + feedback"))) setInterviewOpen(true); }
  }

  // ---- EcoPulse (Profesional only) ----
  function openEco(view) { setRaportOpen(false); setEcoView(view || "hub"); setEcoHubOpen(true); }
  function ecoUpsert(entry) {
    setEcoItems(prev => {
      const i = prev.findIndex(x => x.id === entry.id);
      if (i >= 0) { const c = [...prev]; c[i] = entry; return c; }
      return [entry, ...prev];
    });
  }

  // ---- Universal “Beranda” — close every overlay & land on the Home tab ----
  function goHome() {
    setStory(null); setExpert(null); setOppSheet(null);
    setDiagOpen(false); setPathwayOpen(false); setLoginOpen(false);
    setImpactOpen(false); setOpsOpen(false);
    setRaportOpen(false); setEcoHubOpen(false); setMentorApplyOpen(false);
    setMatchSheet(null); setResultsOpen(false); setCertOpen(false);
    setAssistantOpen(false); setCvOpen(false); setInterviewOpen(false);
    setMentorOpen(false); setSessionRoom(null); setReferralOpen(false);
    setAlumniOpen(false); setCompareOpen(false); setSubOpen(false);
    setCancelOpen(false); setEditOpen(false); setPaywall(null); setPayment(null);
    setFullSurveyOpen(false); setSurveyDashOpen(false); setSurveySheet(null);
    setExploreOrigin("app");
    setTab("home"); setEntered(true);
  }

  function renderMain() {
    if (story) {
      return (
        <StoryScreen
          story={story}
          onBack={() => { setStory(null); if (exploreOrigin === "landing") { setExploreOrigin("app"); setEntered(false); } }}
          onStartDiagnostic={startDiagnostic}
          onOpenStory={(s) => setStory(s)}
          onHome={goHome}
        />
      );
    }
    if (expert) {
      return (
        <ExpertScreen
          expert={expert}
          onBack={() => { setExpert(null); if (exploreOrigin === "landing") { setExploreOrigin("app"); setEntered(false); } }}
          onStartDiagnostic={() => { setExpert(null); startDiagnostic(); }}
          onOpenExpert={(e) => setExpert(e)}
          onHome={goHome}
        />
      );
    }
    if (tab === "home") {
      return (
        <HomeScreen
          onOpenStory={openStory}
          onOpenExpert={openExpert}
          onStartDiagnostic={startDiagnostic}
          onOpenImpact={() => setImpactOpen(true)}
          onOpenCompare={() => setCompareOpen(true)}
        />
      );
    }
    if (tab === "opps") {
      return (
        <OppsScreen
          onOpenJob={(j) => setOppSheet({ kind: "job", item: j })}
          onOpenCourse={(c) => setOppSheet({ kind: "course", item: c })}
        />
      );
    }
    if (tab === "mentor") {
      return (
        <MentorNetworkScreen
          profile={profile}
          lang={lang}
          onToast={(message) => setToast({ message, ctaLabel: "OK", onAct: () => setToast(null) })}
          onApply={() => setMentorApplyOpen(true)}
        />
      );
    }
    if (tab === "journey") {
      return (
        <JourneyScreen
          pathway={journeyPathway}
          name={journeyName}
          progress={progress}
          outcomeAsked={outcomeAsked}
          onAct={advanceProgress}
          onCheckIn={onCheckIn}
          onOpenOpps={() => setTab("opps")}
          tierId={profile.tierId}
          lang={lang}
          onOpenMatch={(m) => setMatchSheet(m)}
          onLockedMatch={() => gate("active_match", lang === "en" ? "Active matchmaking — 5 matches/week" : "Matchmaking aktif — 5 match/minggu")}
          onOpenResults={() => setResultsOpen(true)}
          onTool={handleTool}
          onOpenRaport={() => setRaportOpen(true)}
          onOpenEco={openEco}
        />
      );
    }
    if (tab === "profile") {
      return (
        <ProfileScreen
          profile={profile}
          lang={lang}
          setLang={setLang}
          onEdit={() => setEditOpen(true)}
          onChangePlan={() => setSubOpen(true)}
          onCancelSub={() => setCancelOpen(true)}
          onReferral={() => setReferralOpen(true)}
          onSurveyDash={() => setSurveyDashOpen(true)}
          onOpenImpact={() => setImpactOpen(true)}
          onAlumni={() => {
            if (tierHasCap(profile.tierId, "alumni")) setAlumniOpen(true);
            else gate("alumni", lang === "en" ? "Alumni Circle" : "Alumni Circle");
          }}
          onSignOut={() => {
            // demo: just bounce back to home
            setTab("home");
            setToast({
              message: lang === "en" ? "you've signed out (demo)." : "kamu sudah keluar (demo).",
              ctaLabel: "OK",
              onAct: () => setToast(null),
            });
          }}
        />
      );
    }
    return null;
  }

  const hideTabBar = diagOpen || pathwayOpen || impactOpen || opsOpen || subOpen || compareOpen || resultsOpen || assistantOpen || cvOpen || interviewOpen || mentorOpen || raportOpen || mentorApplyOpen || !!sessionRoom || alumniOpen || !!matchSheet || !!story || !!expert || !!oppSheet || ecoHubOpen;
  // Floating feedback button: visible on the main navigable screens only —
  // never during the diagnostic, login, or checkout (sacred), nor over a sheet.
  const showFloating = !hideTabBar && !payment && !loginOpen && !surveySheet && !fullSurveyOpen && !surveyDashOpen;

  return (
    <LangContext.Provider value={lang}>
     <HomeContext.Provider value={goHome}>
      {!entered && (
        <div style={{ width: "100%", height: "100%" }}>
          <LandingPage
            onDiagnostic={() => { setEntered(true); setTab("home"); startDiagnostic(); }}
            onStory={(s) => { setEntered(true); setExploreOrigin("landing"); setStory(s); }}
            onExpert={(e) => { setEntered(true); setExploreOrigin("landing"); setExpert(e); }}
            onChooseTier={(id) => { setEntered(true); onChooseTier(id); }}
            onEnterHome={() => { setEntered(true); setTab("home"); }}
            onMasuk={() => { setEntered(true); setTab("home"); }}
            onOpenFullSurvey={() => setFullSurveyOpen(true)}
            onOpenMentorApply={() => { setEntered(true); setTab("mentor"); setMentorApplyOpen(true); }}
          />
        </div>
      )}
      {entered && (
      <div className="app-shell">
        <DesktopPanel
          onStart={() => { setTab("home"); startDiagnostic(); }}
          onCompare={() => setCompareOpen(true)}
        />
        <div className="phone-frame">
          <div className="phone-notch" />
          <div className="relative" style={{ width: "100%", height: "100%", background: "var(--cream)" }}>

            {tweaks.showStageIndicator && <StageIndicator stage={funnelStage} />}

            {renderMain()}

            {!hideTabBar && <TabBar tab={tab} setTab={setTab} />}

            {diagOpen && (
              <div className="absolute inset-0 z-40">
                <DiagnosticScreen
                  onClose={() => setDiagOpen(false)}
                  onComplete={completeDiagnostic}
                />
              </div>
            )}

            {pathwayOpen && pathway && (
              <div className="absolute inset-0 z-30" style={{ background: "var(--cream)" }}>
                <PathwayScreen
                  pathway={pathway}
                  name={journeyName}
                  onPrimary={onPathwayPrimary}
                  onSave={savePathway}
                  onClose={() => setPathwayOpen(false)}
                />
              </div>
            )}

            {impactOpen && (
              <div className="absolute inset-0 z-30" style={{ background: "var(--cream)" }}>
                <ImpactScreen onBack={() => setImpactOpen(false)} onOpenOps={() => setOpsOpen(true)} />
              </div>
            )}

            {raportOpen && (
              <div className="absolute inset-0 z-40" style={{ background: "var(--cream)" }}>
                <RaportScreen
                  profile={profile} lang={lang}
                  onClose={() => setRaportOpen(false)}
                  onOpenMentor={() => { setRaportOpen(false); setTab("mentor"); }}
                  onOpenEco={openEco}
                  onOpenHome={goHome}
                  ecoItems={ecoItems}
                />
              </div>
            )}

            {ecoHubOpen && profile.tierId === "profesional" && (
              <EcoHub
                profile={profile} lang={lang}
                initialView={ecoView}
                onClose={() => setEcoHubOpen(false)}
                onOpenRaport={() => { setEcoHubOpen(false); setRaportOpen(true); }}
                onHome={goHome}
                items={ecoItems}
                onUpsert={ecoUpsert}
                showWelcome={!ecoWelcomeSeen}
                onDismissWelcome={() => setEcoWelcomeSeen(true)}
              />
            )}

            {mentorApplyOpen && (
              <div className="absolute inset-0 z-40" style={{ background: "var(--cream)" }}>
                <MentorApplyScreen lang={lang} onClose={() => setMentorApplyOpen(false)} />
              </div>
            )}

            {opsOpen && (
              <div className="absolute inset-0 z-40" style={{ background: "var(--cream)" }}>
                <OpsScreen onBack={() => setOpsOpen(false)} />
              </div>
            )}

            {loginOpen && (
              <LoginSheet onClose={() => setLoginOpen(false)} onSaved={onLoggedIn} />
            )}

            {oppSheet && (
              <OppDetailSheet
                kind={oppSheet.kind}
                item={oppSheet.item}
                onClose={() => setOppSheet(null)}
                onAct={() => {
                  const title = oppSheet.item.title;
                  setOppSheet(null);
                  advanceProgress();
                  setTab("journey");
                  setTimeout(() => {
                    setToast({
                      message: lang === "en"
                        ? `your enrollment in "${title}" is recorded. We'll guide your next step.`
                        : `pendaftaranmu di "${title}" tercatat. Kami pandu langkah selanjutnya.`,
                      ctaLabel: lang === "en" ? "See progress" : "Lihat progres",
                      onAct: () => setToast(null),
                    });
                  }, 350);
                }}
              />
            )}

            {editOpen && (
              <EditProfileSheet
                profile={profile}
                onClose={() => setEditOpen(false)}
                onSave={onSaveProfile}
              />
            )}
            {subOpen && (
              <SubscriptionSheet
                currentTierId={profile.tierId}
                lang={lang}
                onClose={() => setSubOpen(false)}
                onChoose={onChooseTier}
              />
            )}
            {cancelOpen && (
              <CancelSubSheet
                onClose={() => setCancelOpen(false)}
                onConfirm={onConfirmCancel}
              />
            )}

            {compareOpen && (
              <TierComparisonScreen
                currentTierId={profile.tierId}
                lang={lang}
                onClose={() => setCompareOpen(false)}
                onChoose={(id) => { setCompareOpen(false); onChooseTier(id); }}
              />
            )}

            {paywall && (
              <PaywallSheet
                cap={paywall.cap}
                featureLabel={paywall.featureLabel}
                currentTierId={profile.tierId}
                lang={lang}
                onClose={() => setPaywall(null)}
                onUpgrade={(tid) => { setPaywall(null); onChooseTier(tid); }}
                onCompare={() => { setPaywall(null); setCompareOpen(true); }}
              />
            )}

            {matchSheet && (
              <MatchDetailSheet
                match={matchSheet}
                tierId={profile.tierId}
                lang={lang}
                onClose={() => setMatchSheet(null)}
                onSave={() => {
                  setMatchSheet(null);
                  setToast({
                    message: lang === "en" ? "saved to your journey. We'll remind you." : "tersimpan di perjalananmu. Kami ingatkan nanti.",
                    ctaLabel: "OK", onAct: () => setToast(null),
                  });
                }}
                onApply={(m) => {
                  const title = m.title;
                  setMatchSheet(null);
                  advanceProgress();
                  setTimeout(() => setToast({
                    message: lang === "en"
                      ? `applied to "${title}". Status set to Application-Ready.`
                      : `lamaran "${title}" terkirim. Status “Siap Aplikasi” aktif.`,
                    ctaLabel: lang === "en" ? "See progress" : "Lihat progres",
                    onAct: () => setToast(null),
                  }), 300);
                }}
                onAskMentor={(m) => {
                  if (!gate("active_match", lang === "en" ? "Ask a Mentor" : "Tanya Mentor")) { setMatchSheet(null); return; }
                  setMatchSheet(null);
                  setToast({
                    message: lang === "en" ? "your mentor will reply within 24 hours." : "mentormu akan membalas dalam 24 jam.",
                    ctaLabel: "OK", onAct: () => setToast(null),
                  });
                }}
              />
            )}

            {resultsOpen && (
              <ResultsValidationScreen
                tierId={profile.tierId}
                name={journeyName}
                lang={lang}
                onClose={() => setResultsOpen(false)}
                onVerify={() => moveToStage("outcome")}
                onCertificate={() => setCertOpen(true)}
                onShare={() => {
                  moveToStage("advocacy");
                  setToast({
                    message: lang === "en" ? "thank you — your story may inspire the next woman." : "terima kasih — kisahmu bisa menyemangati perempuan berikutnya.",
                    ctaLabel: "OK", onAct: () => setToast(null),
                  });
                }}
              />
            )}

            {certOpen && (
              <CertificateModal name={journeyName} lang={lang} onClose={() => setCertOpen(false)} />
            )}

            {assistantOpen && (
              <CareerAssistantChat
                name={journeyName} lang={lang}
                onClose={() => setAssistantOpen(false)}
                onOpenCV={() => { setAssistantOpen(false); setCvOpen(true); }}
              />
            )}
            {cvOpen && (
              <CVBuilderSheet pathway={journeyPathway} lang={lang} onClose={() => setCvOpen(false)} />
            )}
            {interviewOpen && (
              <MockInterviewSheet lang={lang} onClose={() => setInterviewOpen(false)} />
            )}
            {mentorOpen && (
              <MentorMatchScreen
                tierId={profile.tierId} lang={lang}
                onClose={() => setMentorOpen(false)}
                onBooked={(mentor, slot) => { setMentorOpen(false); setSessionRoom({ mentor, slot, tierId: profile.tierId }); }}
              />
            )}
            {sessionRoom && (
              <MentorSessionRoom
                booking={sessionRoom} lang={lang}
                onClose={() => setSessionRoom(null)}
                onComplete={() => moveToStage("action")}
              />
            )}
            {referralOpen && (
              <ReferralSheet lang={lang} onClose={() => setReferralOpen(false)} />
            )}
            {alumniOpen && (
              <AlumniScreen lang={lang} onClose={() => setAlumniOpen(false)} />
            )}
            {payment && (
              <PaymentSheet
                tier={tierById(payment.tierId)} annual={payment.annual} lang={lang}
                onClose={() => setPayment(null)}
                onPaid={() => activateTier(payment.tierId, payment.annual)}
              />
            )}

            {toast && (
              <WhatsAppToast
                name={journeyName}
                message={toast.message}
                ctaLabel={toast.ctaLabel}
                onAct={toast.onAct}
                onClose={() => setToast(null)}
              />
            )}

            {/* Touchpoint B — floating feedback button (non-sacred screens) */}
            {showFloating && (
              <FloatingFeedback
                bottom={tab === "home" ? 150 : 92}
                onClick={() => setFullSurveyOpen(true)}
              />
            )}

            {/* Touchpoint A & B — quick survey sheet */}
            {surveySheet && (
              <SurveySheet
                mode={surveySheet.mode}
                onClose={closeSurveySheet}
                onSubmit={submitSurveySheet}
                onOpenFull={openFullSurvey}
              />
            )}
          </div>
        </div>
      </div>
      )}

      {/* N15 — full survey page (reachable from app & landing) */}
      {fullSurveyOpen && (
        <div className="survey-overlay">
          <div className="survey-card">
            <FullSurveyScreen
              onClose={() => setFullSurveyOpen(false)}
            />
          </div>
        </div>
      )}

      {/* N16 — survey results dashboard (from Account) */}
      {surveyDashOpen && (
        <div className="survey-overlay">
          <div className="survey-card">
            <SurveyResultsDashboard onClose={() => setSurveyDashOpen(false)} />
          </div>
        </div>
      )}

        <TweaksPanel title="Tweaks">
          <TweakSection label="Demo persona" />
          <TweakButton
            label="Landing page"
            onClick={() => setEntered(false)}
          >
            Lihat landing page
          </TweakButton>
          <TweakSelect
            label="Persona"
            value={personaId}
            options={PERSONAS.map(p => ({ value: p.id, label: `${p.name} · ${tierById(p.tierId).name}` }))}
            onChange={(v) => applyPersona(v)}
          />

          <TweakButton
            label="EcoPulse (Profesional)"
            onClick={() => { applyPersona("rina"); setEcoWelcomeSeen(false); setEntered(true); setTimeout(() => setEcoHubOpen(true), 50); }}
          >
            Buka EcoPulse Hub
          </TweakButton>

          <TweakSection label="Bahasa / Language" />
          <TweakRadio
            label="Lang"
            value={lang}
            options={["id", "en"]}
            onChange={(v) => setLang(v)}
          />

          <TweakSection label="Demo" />
          <TweakToggle
            label="Funnel stage indicator"
            value={tweaks.showStageIndicator}
            onChange={(v) => setTweak('showStageIndicator', v)}
          />
          <TweakToggle
            label="Auto WhatsApp nudge"
            value={tweaks.autoNudge}
            onChange={(v) => setTweak('autoNudge', v)}
          />

          <TweakSection label="Survei (litmus test)" />
          <TweakButton
            label="Sheet cepat"
            onClick={() => { setEntered(true); setSurveySheet({ mode: "feedback" }); }}
          >
            Buka sheet survei
          </TweakButton>
          <TweakButton
            label="Survei lengkap"
            onClick={() => setFullSurveyOpen(true)}
          >
            Buka halaman survei (N15)
          </TweakButton>
          <TweakButton
            label="Dashboard hasil"
            onClick={() => setSurveyDashOpen(true)}
          >
            Buka dashboard (N16)
          </TweakButton>

          <TweakSection label="Debug" />
          <TweakButton
            label="Reset prototype"
            onClick={() => {
              setTab("home"); setStory(null); setDiagOpen(false);
              setPathway(null); setPathwayOpen(false); setLoginOpen(false);
              setSavedPathway(null); setProgress(0); setOutcomeAsked(false);
              setImpactOpen(false); setToast(null); setFunnelStage("awareness");
              setOpsOpen(false);
              setOppSheet(null); setExpert(null); setEditOpen(false); setSubOpen(false); setCancelOpen(false);
              setCompareOpen(false); setPaywall(null); setPersonaId("dewi");
              setMatchSheet(null); setResultsOpen(false); setCertOpen(false);
              setAssistantOpen(false); setCvOpen(false); setInterviewOpen(false);
              setMentorOpen(false); setSessionRoom(null); setReferralOpen(false);
              setRaportOpen(false); setMentorApplyOpen(false);
              setEcoHubOpen(false); setEcoWelcomeSeen(false); setEcoItems(ecoSeed());
              setAlumniOpen(false); setPayment(null);
              setSurveySheet(null); setAutoSurveyDone(false); setFullSurveyOpen(false); setSurveyDashOpen(false);
              setProfile(PROFILE_DEFAULT);
              setEntered(false);
            }}
          >
            Mulai dari awal
          </TweakButton>
          <TweakButton
            label="Trigger WhatsApp nudge"
            onClick={() => setToast({
              message: lang === "en"
                ? "your funded Solar PV course closes in 5 days — want the link?"
                : "kursus Solar PV berdanai tutup 5 hari lagi — mau linknya?",
              ctaLabel: lang === "en" ? "Send the link" : "Kirim linknya",
              onAct: () => { setToast(null); advanceProgress(); },
            })}
          >
            Show toast
          </TweakButton>
        </TweaksPanel>
     </HomeContext.Provider>
    </LangContext.Provider>
  );
}

// Tiny stub so the placeholder reference at the top doesn't break Babel.
window.App = App;
