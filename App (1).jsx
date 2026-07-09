import React, { useState, useEffect, useRef } from "react";
import {
  Search, Target, TrendingUp, Globe, BookOpen, Sparkles, Layers, FileText,
  MapPin, BarChart3, Copy, Download, RefreshCw, Heart, ChevronDown, Github,
  Star, Check, ArrowRight, Zap, Link2, Clock, PenTool, ListChecks, Building2,
  Users, Menu, X, Gauge, Network, ArrowDown, Quote, ExternalLink, Wand2,
} from "lucide-react";

export default function App() {
  /* ---------------------------------------------------------------- */
  /* STATE                                                             */
  /* ---------------------------------------------------------------- */
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [form, setForm] = useState({
    businessName: "Smile Studio Dental Clinic",
    businessType: "Clinic",
    primaryKeyword: "Best Dental Clinic in Bangalore",
    city: "Bangalore",
    audience: "Adults aged 25-55 seeking premium dental care",
    length: "1500 Words",
    intent: "Commercial",
    tone: "Professional",
  });

  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [favorites, setFavorites] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const generatorRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleChange = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 1600);
  };

  const toggleFavorite = (id) =>
    setFavorites((f) => ({ ...f, [id]: !f[id] }));

  const handleCopy = (id) => {
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const scrollToGenerator = () => {
    generatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ---------------------------------------------------------------- */
  /* MOCK DATA                                                         */
  /* ---------------------------------------------------------------- */
  const businessTypes = [
    "Clinic", "Salon", "Cafe", "Restaurant", "Digital Agency", "Law Firm",
    "Gym", "Coaching Institute", "Real Estate", "SaaS",
  ];
  const lengths = ["1000 Words", "1500 Words", "2000 Words", "3000+ Words"];
  const intents = ["Informational", "Commercial", "Transactional", "Navigational"];
  const tones = ["Professional", "Friendly", "Educational", "Expert", "Authoritative"];

  const navLinks = [
    { label: "Features", id: "features" },
    { label: "Generator", id: "generator" },
    { label: "Templates", id: "outline" },
    { label: "Analytics", id: "analytics" },
  ];

  const heroFloatCards = [
    { icon: Gauge, label: "SEO Score", value: "94/100", tone: "emerald" },
    { icon: TrendingUp, label: "Traffic Growth", value: "+187%", tone: "teal" },
    { icon: Network, label: "Keyword Cluster", value: "24 nodes", tone: "cyan" },
    { icon: BarChart3, label: "Ranking Potential", value: "Top 3", tone: "lime" },
  ];

  const contentCards = [
    { id: "pillar", icon: Layers, tag: "Pillar Blog", title: "Best Dental Clinic in Bangalore: The Complete 2026 Guide", body: "A comprehensive pillar covering everything patients search for before choosing a dentist \u2014 credentials, technology, pricing transparency, and patient comfort \u2014 anchoring the full content cluster." },
    { id: "sup1", icon: FileText, tag: "Supporting Blog 1", title: "Dental Implant Cost in Bangalore: 2026 Price Breakdown", body: "Breaks down implant pricing by material and clinic tier, with a comparison table patients can scan in under a minute." },
    { id: "sup2", icon: FileText, tag: "Supporting Blog 2", title: "Root Canal Treatment: What to Expect Before, During & After", body: "Answers the anxiety-driven questions patients type into Google at 11pm the night before a procedure." },
    { id: "sup3", icon: FileText, tag: "Supporting Blog 3", title: "How to Choose a Dentist Near You: 7 Questions to Ask", body: "A checklist-style guide built to capture local intent and funnel readers back to the pillar page." },
    { id: "sup4", icon: FileText, tag: "Supporting Blog 4", title: "Emergency Dental Care: When to Go Immediately vs Wait", body: "Positioned to rank for urgent, high-intent searches with a clear call-to-action to book same-day." },
    { id: "keywords", icon: Search, tag: "Keyword Strategy", title: "22 primary, LSI & long-tail keywords mapped", body: "Grouped by search intent so every page in the cluster targets a distinct stage of the patient journey." },
    { id: "meta", icon: Sparkles, tag: "Meta Title", title: "Best Dental Clinic in Bangalore | Smile Studio", body: "58 characters \u2014 fits comfortably inside Google's title truncation limit." },
    { id: "metadesc", icon: Sparkles, tag: "Meta Description", title: "Painless, modern dentistry in the heart of Bangalore.", body: "Award-winning dentists, transparent pricing & same-day appointments. Book your free consultation today." },
    { id: "slug", icon: Link2, tag: "Slug", title: "/best-dental-clinic-bangalore", body: "Short, keyword-forward, and easy to reuse across supporting articles." },
    { id: "internal", icon: Network, tag: "Internal Linking", title: "6 contextual links mapped across the cluster", body: "Every supporting blog links back to the pillar, and the pillar links out to each supporting article at the right anchor point." },
    { id: "cta", icon: Zap, tag: "CTA", title: "Book Your Free Consultation Today", body: "A single, consistent call-to-action reused across the cluster to reinforce conversion intent." },
  ];

  const clusterNodes = {
    center: "Best Dental Clinic in Bangalore",
    groups: [
      { label: "LSI Keywords", color: "#10B981", items: ["top dentist bangalore", "dental care clinic", "cosmetic dentistry"] },
      { label: "Long-tail", color: "#14B8A6", items: ["affordable dental implants bangalore", "painless root canal near me"] },
      { label: "Question Keywords", color: "#06B6D4", items: ["how much does a dental implant cost", "is root canal painful"] },
      { label: "Local SEO", color: "#84CC16", items: ["dentist in koramangala", "dental clinic near indiranagar"] },
    ],
  };

  const outlineItems = [
    { tag: "H1", text: "Best Dental Clinic in Bangalore: The Complete 2026 Guide" },
    { tag: "H2", text: "Why Choosing the Right Dental Clinic Matters" },
    { tag: "H2", text: "What to Look for in a Bangalore Dental Clinic" },
    { tag: "H3", text: "Certifications & Technology" },
    { tag: "H3", text: "Pricing Transparency" },
    { tag: "H2", text: "Top Treatments Patients Search For" },
    { tag: "H3", text: "Dental Implants" },
    { tag: "H3", text: "Root Canal Treatment" },
    { tag: "H2", text: "Frequently Asked Questions" },
    { tag: "FAQ", text: "How much does a dental implant cost in Bangalore?" },
    { tag: "FAQ", text: "Is root canal treatment painful?" },
    { tag: "H2", text: "Conclusion" },
  ];

  const localSeo = {
    city: "Bangalore",
    nearby: ["Koramangala", "Indiranagar", "Whitefield", "HSR Layout", "Jayanagar"],
    gbp: ["dental clinic bangalore", "dentist open now bangalore", "dental clinic near me"],
    service: ["teeth whitening bangalore", "dental implants bangalore", "root canal bangalore"],
    location: ["dentist in koramangala", "dentist in whitefield", "dentist in hsr layout"],
    links: ["/dental-implants-cost", "/root-canal-treatment", "/emergency-dental-care"],
  };

  const analyticsStats = [
    { label: "Keyword Difficulty", value: 42, suffix: "/100", icon: Target, tone: "emerald" },
    { label: "Search Volume", value: 78, suffix: "%", raw: "6,400 / mo", icon: BarChart3, tone: "teal" },
    { label: "Estimated Traffic", value: 65, suffix: "%", raw: "+2,150 visits", icon: TrendingUp, tone: "cyan" },
    { label: "SEO Score", value: 94, suffix: "/100", icon: Gauge, tone: "lime" },
    { label: "Ranking Potential", value: 88, suffix: "%", raw: "Top 3 in 90 days", icon: Search, tone: "emerald" },
    { label: "Readability Score", value: 91, suffix: "/100", icon: BookOpen, tone: "teal" },
  ];

  const workflowSteps = [
    { icon: Search, title: "Keyword Research", desc: "Surface the terms your patients are actually typing into Google." },
    { icon: Layers, title: "Content Cluster", desc: "Map a pillar page and its supporting articles around one topic." },
    { icon: Wand2, title: "AI Blog Generation", desc: "Draft every article in the cluster in your brand's tone." },
    { icon: Gauge, title: "SEO Optimization", desc: "Auto-tune meta tags, headings and internal links for rankings." },
    { icon: Check, title: "Ready to Publish", desc: "Export clean, formatted content straight to your CMS." },
  ];

  const features = [
    { icon: PenTool, title: "AI Blog Writer", desc: "Full-length, on-brand articles generated from a single prompt." },
    { icon: ListChecks, title: "SEO Outline Generator", desc: "Structured H1\u2013H3 outlines built around search intent." },
    { icon: Network, title: "Keyword Clustering", desc: "Group related keywords into a rankable content map." },
    { icon: Link2, title: "Internal Linking", desc: "Automatic, contextual links across your whole cluster." },
    { icon: MapPin, title: "Local SEO", desc: "City and neighborhood-level keyword targeting, built in." },
    { icon: Sparkles, title: "Meta Generator", desc: "Titles and descriptions tuned to Google's display limits." },
    { icon: Layers, title: "Content Planner", desc: "A visual roadmap from pillar page to published post." },
    { icon: TrendingUp, title: "Ranking Optimization", desc: "Readability and score checks before you ever hit publish." },
  ];

  const testimonials = [
    { name: "Ananya Rao", role: "Founder, Bloom Digital Agency", initials: "AR", text: "We plan an entire client's content cluster in the time it used to take to write one brief. The internal linking suggestions alone paid for the subscription." },
    { name: "Marcus Chen", role: "Growth Lead, Northwind SaaS", initials: "MC", text: "The keyword clustering visual is the first thing I show new clients. It makes the SEO strategy click for people who've never read an SEO report." },
    { name: "Priya Menon", role: "Owner, Menon & Associates Law", initials: "PM", text: "Local SEO used to be an afterthought for us. Now every supporting article is mapped to a neighborhood keyword automatically." },
  ];

  const faqs = [
    { q: "What is a Content Cluster?", a: "A content cluster is a group of articles built around one core topic \u2014 a pillar page \u2014 with supporting articles that each target a related keyword and link back to the pillar. Search engines read this structure as topical authority." },
    { q: "Why are Pillar Blogs important?", a: "A pillar blog is the anchor page that consolidates authority for your main keyword. It's broad enough to link out to every supporting article, which concentrates ranking signals in one place instead of spreading them thin." },
    { q: "How does Prompt Engineering improve SEO?", a: "Structured prompts let the AI generate content with the right heading hierarchy, keyword density and search intent baked in from the first draft, instead of retrofitting SEO after the fact." },
    { q: "Can businesses publish this content directly?", a: "The output is formatted and ready to review, but we recommend a human pass for brand voice, factual accuracy and any legal or medical claims before publishing." },
  ];

  const toneMap = {
    emerald: { bg: "bg-emerald-500/10", text: "text-emerald-600", ring: "ring-emerald-500/20", bar: "bg-emerald-500" },
    teal: { bg: "bg-teal-500/10", text: "text-teal-600", ring: "ring-teal-500/20", bar: "bg-teal-500" },
    cyan: { bg: "bg-cyan-500/10", text: "text-cyan-600", ring: "ring-cyan-500/20", bar: "bg-cyan-500" },
    lime: { bg: "bg-lime-500/10", text: "text-lime-600", ring: "ring-lime-500/20", bar: "bg-lime-500" },
  };

  /* ---------------------------------------------------------------- */
  /* RENDER                                                            */
  /* ---------------------------------------------------------------- */
  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-white text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Manrope:wght@500;600;700;800&display=swap');
        .font-display { font-family: 'Manrope', ui-sans-serif, system-ui; }
        @keyframes floaty { 0%,100% { transform: translateY(0px) } 50% { transform: translateY(-14px) } }
        @keyframes floaty2 { 0%,100% { transform: translateY(0px) } 50% { transform: translateY(12px) } }
        @keyframes blob { 0%,100% { transform: translate(0,0) scale(1) } 33% { transform: translate(30px,-40px) scale(1.08) } 66% { transform: translate(-20px,20px) scale(0.95) } }
        @keyframes fadeUp { from { opacity:0; transform: translateY(24px);} to { opacity:1; transform: translateY(0);} }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes growBar { from { width: 0%; } }
        .animate-floaty { animation: floaty 6s ease-in-out infinite; }
        .animate-floaty2 { animation: floaty2 7s ease-in-out infinite; }
        .animate-blob { animation: blob 14s ease-in-out infinite; }
        .fade-up { animation: fadeUp 0.7s cubic-bezier(.16,1,.3,1) both; }
        .glass { background: rgba(255,255,255,0.6); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.6); }
        .glow-emerald { box-shadow: 0 8px 40px -8px rgba(16,185,129,0.25); }
        .grid-pattern { background-image: linear-gradient(rgba(16,185,129,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.06) 1px, transparent 1px); background-size: 44px 44px; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ============================================================ */}
      {/* AMBIENT BACKGROUND                                            */}
      {/* ============================================================ */}
      <div className="pointer-events-none fixed inset-0 -z-10 grid-pattern" />
      <div className="pointer-events-none fixed -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-emerald-300/30 blur-3xl animate-blob -z-10" />
      <div className="pointer-events-none fixed top-1/3 -right-40 w-[32rem] h-[32rem] rounded-full bg-cyan-300/25 blur-3xl animate-blob -z-10" style={{ animationDelay: "3s" }} />
      <div className="pointer-events-none fixed bottom-0 left-1/4 w-[30rem] h-[30rem] rounded-full bg-teal-300/25 blur-3xl animate-blob -z-10" style={{ animationDelay: "6s" }} />

      {/* ============================================================ */}
      {/* NAVBAR                                                        */}
      {/* ============================================================ */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
        <div className={`mx-4 md:mx-8 rounded-3xl transition-all duration-300 ${scrolled ? "glass glow-emerald" : ""}`}>
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-tight text-slate-900">SEO Cluster AI</span>
            </div>

            <div className="hidden md:flex items-center gap-1 rounded-full glass px-1.5 py-1.5">
              {navLinks.map((l) => (
                <button
                  key={l.id}
                  onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" })}
                  className="px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-500/10 transition-all duration-200"
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a href="#" className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-slate-700 border border-slate-200 hover:border-emerald-400 hover:text-emerald-700 transition-all duration-200">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <button onClick={scrollToGenerator} className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200">
                Generate SEO Pack
              </button>
            </div>

            <button className="md:hidden" onClick={() => setNavOpen((o) => !o)}>
              {navOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {navOpen && (
            <div className="md:hidden px-5 pb-5 flex flex-col gap-1 fade-up">
              {navLinks.map((l) => (
                <button key={l.id} onClick={() => { document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" }); setNavOpen(false); }} className="text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-emerald-500/10">
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* ============================================================ */}
      {/* HERO                                                          */}
      {/* ============================================================ */}
      <header className="relative max-w-7xl mx-auto px-5 md:px-8 pt-16 md:pt-24 pb-20 grid lg:grid-cols-2 gap-14 items-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-semibold text-emerald-700 mb-6">
            <Sparkles className="w-3.5 h-3.5" /> AI Prompt Engineering for SEO
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-slate-900">
            Generate SEO Content
            <br />
            That{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Actually Ranks
            </span>
          </h1>
          <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-xl">
            Build complete SEO content clusters using AI prompt engineering \u2014 pillar blogs, supporting articles, keyword strategy, internal linking and local SEO, generated together.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button onClick={scrollToGenerator} className="group px-6 py-3.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-500 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 flex items-center gap-2">
              Generate SEO Pack
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => document.getElementById("outline")?.scrollIntoView({ behavior: "smooth" })} className="px-6 py-3.5 rounded-2xl text-sm font-semibold text-slate-700 glass hover:bg-white/80 transition-all duration-200">
              Explore Templates
            </button>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
            <div className="flex -space-x-3">
              {["AR","MC","PM","+"].map((t,i) => (
                <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 border-2 border-white flex items-center justify-center text-[11px] font-bold text-white">{t}</div>
              ))}
            </div>
            <span>Trusted by 2,400+ agencies & founders</span>
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[480px] fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="absolute inset-0 glass rounded-[28px] glow-emerald p-6 flex flex-col gap-4 rotate-[-2deg]">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm text-slate-800">Cluster Dashboard</span>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold">Live</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {heroFloatCards.map((c, i) => {
                const t = toneMap[c.tone];
                return (
                  <div key={i} className={`rounded-2xl p-4 ${t.bg} ring-1 ${t.ring}`}>
                    <c.icon className={`w-4 h-4 ${t.text} mb-2`} />
                    <p className="text-[11px] text-slate-500 font-medium">{c.label}</p>
                    <p className="font-display font-extrabold text-lg text-slate-800">{c.value}</p>
                  </div>
                );
              })}
            </div>
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 ring-1 ring-emerald-500/10 p-4 flex items-end gap-2">
              {[40, 65, 50, 80, 60, 92, 75].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-emerald-500 to-cyan-400" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

          <div className="absolute -top-5 -right-4 glass rounded-2xl p-4 w-44 glow-emerald animate-floaty">
            <div className="flex items-center gap-2 mb-1">
              <Network className="w-4 h-4 text-cyan-600" />
              <span className="text-[11px] font-semibold text-slate-600">Internal Linking</span>
            </div>
            <p className="text-xs text-slate-400">6 links mapped across cluster</p>
          </div>

          <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 w-48 glow-emerald animate-floaty2">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span className="text-[11px] font-semibold text-slate-600">Content Score</span>
            </div>
            <p className="font-display font-extrabold text-xl text-slate-800">96<span className="text-xs text-slate-400 font-medium">/100</span></p>
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* FEATURES                                                      */}
      {/* ============================================================ */}
      <section id="features" className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Everything you need</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">One prompt, a full content strategy</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div key={i} className="group rounded-3xl glass p-6 hover:-translate-y-1.5 hover:glow-emerald transition-all duration-300 fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform duration-300">
                <f.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display font-bold text-slate-900 mb-1.5">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* PROMPT BUILDER                                                */}
      {/* ============================================================ */}
      <section id="generator" ref={generatorRef} className="max-w-5xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Prompt Builder</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Describe your business, get a cluster</h2>
        </div>

        <div className="rounded-[28px] glass glow-emerald p-6 sm:p-10 fade-up">
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Business Name">
              <input value={form.businessName} onChange={(e) => handleChange("businessName", e.target.value)} className="input-field" placeholder="e.g. Smile Studio Dental Clinic" />
            </Field>
            <Field label="Business Type">
              <select value={form.businessType} onChange={(e) => handleChange("businessType", e.target.value)} className="input-field">
                {businessTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Primary Keyword">
              <input value={form.primaryKeyword} onChange={(e) => handleChange("primaryKeyword", e.target.value)} className="input-field" placeholder="e.g. Best Dental Clinic in Bangalore" />
            </Field>
            <Field label="City">
              <input value={form.city} onChange={(e) => handleChange("city", e.target.value)} className="input-field" placeholder="e.g. Bangalore" />
            </Field>
            <Field label="Target Audience" full>
              <input value={form.audience} onChange={(e) => handleChange("audience", e.target.value)} className="input-field" placeholder="Who is this content for?" />
            </Field>
            <Field label="Content Length">
              <select value={form.length} onChange={(e) => handleChange("length", e.target.value)} className="input-field">
                {lengths.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Search Intent">
              <select value={form.intent} onChange={(e) => handleChange("intent", e.target.value)} className="input-field">
                {intents.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Writing Tone" full>
              <div className="flex flex-wrap gap-2">
                {tones.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleChange("tone", t)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      form.tone === t
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/30"
                        : "bg-white/70 text-slate-600 ring-1 ring-slate-200 hover:ring-emerald-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <button
            onClick={handleGenerate}
            disabled={generating}
            className="mt-9 w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
          >
            {generating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Generating your SEO pack\u2026
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" /> Generate SEO Pack
              </>
            )}
          </button>
        </div>
      </section>

      {/* ============================================================ */}
      {/* GENERATED CONTENT                                             */}
      {/* ============================================================ */}
      {generated && (
        <section className="max-w-7xl mx-auto px-5 md:px-8 py-8">
          <div className="text-center max-w-2xl mx-auto mb-12 fade-up">
            <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Your Cluster</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Generated content pack</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {contentCards.map((c, i) => (
              <div key={c.id} className="rounded-3xl glass p-6 flex flex-col hover:-translate-y-1 hover:glow-emerald transition-all duration-300 fade-up" style={{ animationDelay: `${i * 0.04}s` }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 flex items-center justify-center">
                    <c.icon className="w-4.5 h-4.5 text-emerald-600" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700">{c.tag}</span>
                </div>
                <h3 className="font-display font-bold text-slate-900 mb-1.5 leading-snug">{c.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed flex-1">{c.body}</p>
                <div className="mt-5 flex items-center gap-1.5 pt-4 border-t border-slate-200/70">
                  <button onClick={() => handleCopy(c.id)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-emerald-500/10 hover:text-emerald-700 transition-colors">
                    {copiedId === c.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedId === c.id ? "Copied" : "Copy"}
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-emerald-500/10 hover:text-emerald-700 transition-colors">
                    <Download className="w-3.5 h-3.5" /> Export
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-emerald-500/10 hover:text-emerald-700 transition-colors">
                    <RefreshCw className="w-3.5 h-3.5" /> Redo
                  </button>
                  <button onClick={() => toggleFavorite(c.id)} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-rose-50 transition-colors">
                    <Heart className={`w-4 h-4 transition-colors ${favorites[c.id] ? "fill-rose-500 text-rose-500" : "text-slate-400"}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* KEYWORD CLUSTER VISUAL                                        */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Keyword Network</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">See your cluster take shape</h2>
        </div>

        <div className="rounded-[28px] glass glow-emerald p-6 sm:p-12 fade-up">
          <div className="relative flex flex-col items-center">
            <div className="relative z-10 px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold text-sm sm:text-base shadow-xl shadow-emerald-500/40 flex items-center gap-2">
              <Target className="w-4 h-4" /> {clusterNodes.center}
            </div>

            <svg className="w-full h-10 -mb-2" viewBox="0 0 400 40" preserveAspectRatio="none">
              <line x1="200" y1="0" x2="60" y2="40" stroke="#10B98155" strokeWidth="2" />
              <line x1="200" y1="0" x2="150" y2="40" stroke="#14B8A655" strokeWidth="2" />
              <line x1="200" y1="0" x2="260" y2="40" stroke="#06B6D455" strokeWidth="2" />
              <line x1="200" y1="0" x2="350" y2="40" stroke="#84CC1655" strokeWidth="2" />
            </svg>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
              {clusterNodes.groups.map((g, i) => (
                <div key={i} className="rounded-2xl bg-white/70 ring-1 p-4" style={{ borderColor: g.color, "--tw-ring-color": `${g.color}33` }}>
                  <p className="text-xs font-bold mb-3 flex items-center gap-1.5" style={{ color: g.color }}>
                    <span className="w-2 h-2 rounded-full" style={{ background: g.color }} /> {g.label}
                  </p>
                  <div className="flex flex-col gap-2">
                    {g.items.map((it, j) => (
                      <span key={j} className="text-xs text-slate-600 bg-slate-50 rounded-lg px-2.5 py-2 leading-snug">{it}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SEO OUTLINE                                                   */}
      {/* ============================================================ */}
      <section id="outline" className="max-w-5xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Structure</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">A search-ready outline, generated for you</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 rounded-[28px] glass glow-emerald p-6 sm:p-8 fade-up">
            <div className="flex flex-col gap-3">
              {outlineItems.map((o, i) => (
                <div key={i} className={`flex items-start gap-3 rounded-2xl p-3.5 ${o.tag === "H1" ? "bg-emerald-500/10" : "bg-white/60"}`} style={{ marginLeft: o.tag === "H2" ? "1rem" : o.tag.startsWith("H3") ? "2rem" : o.tag === "FAQ" ? "2rem" : "0" }}>
                  <span className={`shrink-0 text-[10px] font-bold px-2 py-1 rounded-lg ${
                    o.tag === "H1" ? "bg-emerald-500 text-white" :
                    o.tag === "H2" ? "bg-teal-500/15 text-teal-700" :
                    o.tag === "FAQ" ? "bg-cyan-500/15 text-cyan-700" : "bg-slate-200 text-slate-600"
                  }`}>{o.tag}</span>
                  <span className={`text-sm ${o.tag === "H1" ? "font-bold text-slate-900" : "text-slate-600"}`}>{o.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="rounded-3xl glass glow-emerald p-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Reading Time</p>
                <p className="font-display font-extrabold text-xl text-slate-900">7 min</p>
              </div>
            </div>
            <div className="rounded-3xl glass glow-emerald p-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-teal-500/10 flex items-center justify-center">
                <Gauge className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Content Score</p>
                <p className="font-display font-extrabold text-xl text-slate-900">96 / 100</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* LOCAL SEO                                                     */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Local SEO</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Built to rank in {localSeo.city}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <LocalCard icon={MapPin} title="Target City & Nearby Areas" tone="emerald">
            <p className="text-sm font-semibold text-slate-800 mb-2">{localSeo.city}</p>
            <div className="flex flex-wrap gap-1.5">
              {localSeo.nearby.map((n) => <Tag key={n}>{n}</Tag>)}
            </div>
          </LocalCard>
          <LocalCard icon={Building2} title="Google Business Keywords" tone="teal">
            <div className="flex flex-col gap-1.5">
              {localSeo.gbp.map((n) => <Tag key={n} block>{n}</Tag>)}
            </div>
          </LocalCard>
          <LocalCard icon={Target} title="Service Keywords" tone="cyan">
            <div className="flex flex-col gap-1.5">
              {localSeo.service.map((n) => <Tag key={n} block>{n}</Tag>)}
            </div>
          </LocalCard>
          <LocalCard icon={Globe} title="Location Keywords" tone="emerald">
            <div className="flex flex-col gap-1.5">
              {localSeo.location.map((n) => <Tag key={n} block>{n}</Tag>)}
            </div>
          </LocalCard>
          <LocalCard icon={Link2} title="Suggested Internal Links" tone="teal">
            <div className="flex flex-col gap-1.5">
              {localSeo.links.map((n) => <Tag key={n} block mono>{n}</Tag>)}
            </div>
          </LocalCard>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOG PREVIEW                                                  */}
      {/* ============================================================ */}
      <section className="max-w-5xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Preview</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Read it the way a visitor will</h2>
        </div>

        <div className="rounded-[28px] glass glow-emerald overflow-hidden fade-up">
          <div className="h-52 sm:h-64 bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 relative flex items-center justify-center">
            <BookOpen className="w-12 h-12 text-white/70" />
            <span className="absolute top-4 left-4 text-[11px] font-bold px-3 py-1.5 rounded-full bg-white/90 text-emerald-700 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" /> SEO Optimized
            </span>
          </div>
          <div className="p-6 sm:p-10">
            <h3 className="font-display font-extrabold text-2xl text-slate-900 mb-2 leading-snug">Best Dental Clinic in Bangalore: The Complete 2026 Guide</h3>
            <p className="text-slate-500 leading-relaxed mb-6">Choosing the right dentist affects more than your smile \u2014 it shapes your long-term comfort, confidence and health. Here's exactly what to look for before you book.</p>

            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Table of Contents</p>
                <div className="flex flex-col gap-2">
                  {["Why the Right Clinic Matters", "What to Look For", "Top Treatments", "FAQs"].map((t, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                      {t}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock className="w-4 h-4" /> 7 minute read
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 mt-2">
                  <Gauge className="w-4 h-4" /> SEO Score 94 / 100
                </div>
              </div>
            </div>

            <button className="px-6 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/30 hover:scale-[1.02] transition-all duration-200 flex items-center gap-2">
              Publish <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ANALYTICS                                                     */}
      {/* ============================================================ */}
      <section id="analytics" className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Analytics</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Know your numbers before you publish</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {analyticsStats.map((s, i) => {
            const t = toneMap[s.tone];
            return (
              <div key={i} className="rounded-3xl glass p-6 hover:-translate-y-1 hover:glow-emerald transition-all duration-300 fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${t.bg} flex items-center justify-center`}>
                    <s.icon className={`w-4.5 h-4.5 ${t.text}`} />
                  </div>
                  <span className="font-display font-extrabold text-xl text-slate-900">{s.raw || `${s.value}${s.suffix}`}</span>
                </div>
                <p className="text-sm font-semibold text-slate-600 mb-3">{s.label}</p>
                <div className="w-full h-2 rounded-full bg-slate-200/70 overflow-hidden">
                  <div className={`h-full rounded-full ${t.bar}`} style={{ width: `${s.value}%`, animation: "growBar 1.2s cubic-bezier(.16,1,.3,1) both" }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* CONTENT WORKFLOW                                              */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Workflow</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">From keyword to published post</h2>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-3">
          {workflowSteps.map((s, i) => (
            <React.Fragment key={i}>
              <div className="flex-1 rounded-3xl glass p-6 text-center flex flex-col items-center hover:-translate-y-1.5 hover:glow-emerald transition-all duration-300 fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/30">
                  <s.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-slate-900 mb-1.5 text-sm">{s.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
              {i < workflowSteps.length - 1 && (
                <div className="hidden lg:flex items-center justify-center text-emerald-400">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
              {i < workflowSteps.length - 1 && (
                <div className="flex lg:hidden items-center justify-center text-emerald-400">
                  <ArrowDown className="w-5 h-5" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* TESTIMONIALS                                                  */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">Testimonials</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Agencies & founders love the workflow</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="rounded-3xl glass p-7 flex flex-col hover:-translate-y-1.5 hover:glow-emerald transition-all duration-300 fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
              <Quote className="w-7 h-7 text-emerald-400 mb-4" />
              <p className="text-sm text-slate-600 leading-relaxed flex-1">{t.text}</p>
              <div className="flex items-center gap-1 my-4">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 fill-lime-400 text-lime-400" />)}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/70">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-white text-xs font-bold">{t.initials}</div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* FAQ                                                           */}
      {/* ============================================================ */}
      <section className="max-w-3xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center mb-12 fade-up">
          <p className="text-xs font-bold tracking-widest text-emerald-600 uppercase mb-3">FAQ</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Common questions</h2>
        </div>

        <div className="flex flex-col gap-3 fade-up">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl glass overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="font-semibold text-slate-800 text-sm">{f.q}</span>
                <ChevronDown className={`w-4 h-4 text-emerald-600 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              <div className="grid transition-all duration-300 ease-out" style={{ gridTemplateRows: openFaq === i ? "1fr" : "0fr" }}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-sm text-slate-500 leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* FOOTER                                                        */}
      {/* ============================================================ */}
      <footer className="mx-4 md:mx-8 mb-6 rounded-[28px] glass glow-emerald">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-extrabold text-slate-900">SEO Cluster AI</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">Made for Future Interns Prompt Engineering Task 3.</p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Product</p>
            <div className="flex flex-col gap-2.5 text-sm text-slate-600">
              <span>Features</span><span>Generator</span><span>Templates</span><span>Analytics</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Links</p>
            <div className="flex flex-col gap-2.5 text-sm text-slate-600">
              <a href="#" className="flex items-center gap-1.5 hover:text-emerald-600 transition-colors">GitHub <ExternalLink className="w-3 h-3" /></a>
              <a href="#" className="flex items-center gap-1.5 hover:text-emerald-600 transition-colors">Portfolio <ExternalLink className="w-3 h-3" /></a>
              <a href="#" className="flex items-center gap-1.5 hover:text-emerald-600 transition-colors">LinkedIn <ExternalLink className="w-3 h-3" /></a>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Stay ahead</p>
            <div className="flex items-center gap-1 rounded-2xl bg-white/70 ring-1 ring-slate-200 p-1.5">
              <input placeholder="you@company.com" className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-400" />
              <button className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500">Join</button>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200/70 px-6 sm:px-10 py-5 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>\u00a9 2026 SEO Cluster AI. All rights reserved.</span>
          <span>Built with AI Prompt Engineering.</span>
        </div>
      </footer>

      <style>{`
        .input-field {
          width: 100%;
          background: rgba(255,255,255,0.7);
          border: 1px solid rgb(226 232 240);
          border-radius: 16px;
          padding: 0.85rem 1.1rem;
          font-size: 0.875rem;
          color: rgb(30 41 59);
          outline: none;
          transition: all 0.2s ease;
        }
        .input-field:focus {
          border-color: #10B981;
          box-shadow: 0 0 0 4px rgba(16,185,129,0.12);
          background: rgba(255,255,255,0.95);
        }
      `}</style>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* SMALL PRESENTATIONAL HELPERS (kept inside this file)               */
/* ---------------------------------------------------------------- */
function Field({ label, children, full }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{label}</label>
      {children}
    </div>
  );
}

function LocalCard({ icon: Icon, title, tone, children }) {
  const toneMap = {
    emerald: "bg-emerald-500/10 text-emerald-600",
    teal: "bg-teal-500/10 text-teal-600",
    cyan: "bg-cyan-500/10 text-cyan-600",
  };
  return (
    <div className="rounded-3xl glass p-6 hover:-translate-y-1 hover:glow-emerald transition-all duration-300">
      <div className={`w-10 h-10 rounded-xl ${toneMap[tone]} flex items-center justify-center mb-4`}>
        <Icon className="w-4.5 h-4.5" />
      </div>
      <h3 className="font-display font-bold text-slate-900 mb-3 text-sm">{title}</h3>
      {children}
    </div>
  );
}

function Tag({ children, block, mono }) {
  return (
    <span className={`${block ? "block" : "inline-block"} text-xs ${mono ? "font-mono" : "font-medium"} text-slate-600 bg-slate-50 rounded-lg px-2.5 py-1.5 leading-snug`}>
      {children}
    </span>
  );
}
