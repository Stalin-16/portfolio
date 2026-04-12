import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Experience", "Projects"];

const SKILLS = {
  Languages: ["Java", "JavaScript"],
  Backend: [
    "Spring Boot",
    "Spring Security",
    "Spring Cloud",
    "Spring Batch",
    "JPA/Hibernate",
  ],
  Architecture: [
    "Microservices",
    "REST APIs",
    "Event-Driven Systems",
    "API Gateway",
    "Circuit Breaker",
  ],
  Messaging: ["Apache Kafka", "Consumer Groups", "Partition Strategy"],
  Databases: ["PostgreSQL", "MySQL", "Redis"],
  Security: ["JWT Auth", "OAuth2", "RBAC", "Audit Logging"],
  "Cloud & DevOps": ["AWS EC2", "AWS S3", "Docker", "CI/CD"],
  Testing: ["JUnit", "Mockito"],
  Frontend: ["React.js", "Redux", "HTML", "CSS"],
  Tools: ["Git", "Swagger/OpenAPI", "Postman", "Kafka", "Jasper Reports"],
};

const EXPERIENCES = [
  {
    company: "Botree Software International Pvt Ltd",
    role: "Software Engineer",
    period: "Jan 2026 – Present",
    location: "Chennai",
    type: "current",
    points: [
      "Contributing to Spring Boot microservices for an enterprise Distribution Management System (DMS).",
      "Developed REST APIs for document management with input validation, structured exception handling, and logging.",
      "Supporting ETL microservices for data transformation and synchronization across enterprise modules.",
    ],
  },
  {
    company: "NRG Phoenix Technology",
    role: "Software Engineer",
    period: "Oct 2023 – Jan 2026",
    location: "Chennai",
    type: "past",
    points: [
      "Built Spring Boot microservices for core FinTech workflows — improved performance by ~25% via PostgreSQL query optimization.",
      "Implemented JWT authentication with RBAC for a secure multi-tenant SaaS platform.",
      "Integrated Apache Kafka Producer/Consumer pipelines for async, event-driven financial services.",
      "Contributed to backend architecture decisions and managed production deployments.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Cloud-Based Treasury Management System",
    company: "NRG Phoenix Technology",
    tag: "FinTech",
    color: "#3B82F6",
    description:
      "A scalable microservices platform for automated bank statement ingestion and reconciliation of high-volume financial transactions with near-zero manual intervention.",
    highlights: [
      "Custom MT940 parsing engine for SWIFT-format bank data normalization",
      "Kafka-driven event pipelines for real-time reconciliation triggers",
      "Comprehensive audit logging for regulatory compliance & traceability",
      "Automated bank statement ingestion at scale",
    ],
    stack: ["Spring Boot", "Kafka", "PostgreSQL", "JWT", "Microservices"],
  },
  {
    title: "Distribution Management System",
    company: "Botree Software",
    tag: "Enterprise SaaS",
    color: "#0EA5E9",
    description:
      "Contributing to SFA microservices supporting order lifecycle, sales rep tracking, and distributor workflows across enterprise systems.",
    highlights: [
      "SFA microservices for order lifecycle management",
      "ETL microservices for cross-system data transformation",
      "Pipeline reliability improvements and debugging",
      "Sales rep tracking and distributor workflow APIs",
    ],
    stack: ["Spring Boot", "Spring Batch", "ETL", "REST APIs", "Docker"],
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function AnimSection({ children, className = "", delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("About");
  const [scrolled, setScrolled] = useState(false);
  const [activeSkillCat, setActiveSkillCat] = useState("Languages");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const theme = isDark
    ? {
        bg: "#060D1F",
        bgAlt: "#0F172A",
        bgCard: "rgba(255,255,255,0.03)",
        bgCardHover: "rgba(255,255,255,0.05)",
        bgSubtle: "rgba(255,255,255,0.02)",
        text: "#E2E8F0",
        textHeading: "#F8FAFC",
        textMuted: "#94A3B8",
        textLight: "#64748B",
        textFaint: "#475569",
        accent: "#60A5FA",
        accentBold: "#1D4ED8",
        accentHover: "#2563EB",
        border: "rgba(255,255,255,0.07)",
        borderLight: "rgba(255,255,255,0.06)",
        scrollTrack: "#060D1F",
        scrollThumb: "#1D4ED8",
        navBg: "#060D1Fe6",
        skillTagBg: "rgba(29,78,216,0.15)",
        skillTagColor: "#93C5FD",
        skillTagBorder: "rgba(29,78,216,0.3)",
        skillTagHoverBg: "rgba(29,78,216,0.3)",
        skillTagHoverColor: "#BFDBFE",
        catBtnColor: "#64748B",
        catBtnBorder: "rgba(255,255,255,0.06)",
        catBtnHoverBorder: "rgba(96,165,250,0.4)",
        catBtnHoverColor: "#94A3B8",
        stackTagBg: "rgba(255,255,255,0.06)",
        stackTagColor: "#94A3B8",
        stackTagBorder: "rgba(255,255,255,0.06)",
        expCardBg: "rgba(255,255,255,0.025)",
        expCardHoverBg: "rgba(255,255,255,0.04)",
        expCardBorder: "rgba(255,255,255,0.07)",
        heroBadgeBg: "rgba(29,78,216,0.15)",
        heroBadgeBorder: "rgba(29,78,216,0.3)",
        heroBadgeColor: "#93C5FD",
        footerBorder: "rgba(255,255,255,0.06)",
        copyright: "#1E293B",
        statsLabel: "#475569",
        eduBg: "rgba(255,255,255,0.02)",
        eduBorder: "rgba(255,255,255,0.06)",
        eduIconBg: "rgba(29,78,216,0.15)",
        eduIconBorder: "rgba(29,78,216,0.3)",
        catActiveBg: "rgba(29,78,216,0.2)",
        skillBoxBg: "rgba(255,255,255,0.02)",
        skillBoxBorder: "rgba(255,255,255,0.06)",
        skillBoxLabel: "#475569",
        statCardBg: "rgba(255,255,255,0.025)",
        statCardBorder: "rgba(255,255,255,0.06)",
        gridLine: "rgba(29,78,216,0.04)",
        glow1: "rgba(29,78,216,0.12)",
        glow2: "rgba(6,182,212,0.06)",
        glow3: "rgba(29,78,216,0.07)",
        imageBg: "rgba(29,78,216,0.05)",
        secondaryBtnColor: "#60A5FA",
        secondaryBtnBorder: "rgba(96,165,250,0.3)",
        secondaryBtnHoverBg: "rgba(96,165,250,0.08)",
        secondaryBtnHoverBorder: "rgba(96,165,250,0.6)",
        themeToggleBg: "rgba(255,255,255,0.06)",
        themeToggleBorder: "rgba(255,255,255,0.07)",
        navLinkColor: "#94A3B8",
        navLinkHoverBg: "rgba(96,165,250,0.06)",
        navLinkActiveBg: "rgba(96,165,250,0.12)",
        navLinkActiveColor: "#60A5FA",
        projectCardBg: "rgba(255,255,255,0.03)",
        projectCardHoverBg: "rgba(255,255,255,0.05)",
        projectCardBorder: "rgba(255,255,255,0.06)",
        locationColor: "#334155",
        connectLabel: "#3B82F6",
        connectHeading: "#F1F5F9",
        connectBody: "#64748B",
      }
    : {
        bg: "#F8FAFC",
        bgAlt: "#F1F5F9",
        bgCard: "rgba(255,255,255,0.9)",
        bgCardHover: "#FFFFFF",
        bgSubtle: "rgba(0,0,0,0.02)",
        text: "#1E293B",
        textHeading: "#0F172A",
        textMuted: "#475569",
        textLight: "#64748B",
        textFaint: "#94A3B8",
        accent: "#2563EB",
        accentBold: "#1D4ED8",
        accentHover: "#1E40AF",
        border: "rgba(0,0,0,0.08)",
        borderLight: "rgba(0,0,0,0.06)",
        scrollTrack: "#F8FAFC",
        scrollThumb: "#CBD5E1",
        navBg: "#F8FAFCe6",
        skillTagBg: "rgba(37,99,235,0.1)",
        skillTagColor: "#1D4ED8",
        skillTagBorder: "rgba(37,99,235,0.25)",
        skillTagHoverBg: "rgba(37,99,235,0.2)",
        skillTagHoverColor: "#1E40AF",
        catBtnColor: "#64748B",
        catBtnBorder: "rgba(0,0,0,0.08)",
        catBtnHoverBorder: "rgba(37,99,235,0.4)",
        catBtnHoverColor: "#475569",
        stackTagBg: "rgba(0,0,0,0.05)",
        stackTagColor: "#64748B",
        stackTagBorder: "rgba(0,0,0,0.08)",
        expCardBg: "#FFFFFF",
        expCardHoverBg: "#F8FAFC",
        expCardBorder: "rgba(0,0,0,0.08)",
        heroBadgeBg: "rgba(37,99,235,0.08)",
        heroBadgeBorder: "rgba(37,99,235,0.2)",
        heroBadgeColor: "#1D4ED8",
        footerBorder: "rgba(0,0,0,0.08)",
        copyright: "#94A3B8",
        statsLabel: "#64748B",
        eduBg: "#FFFFFF",
        eduBorder: "rgba(0,0,0,0.08)",
        eduIconBg: "rgba(37,99,235,0.08)",
        eduIconBorder: "rgba(37,99,235,0.2)",
        catActiveBg: "rgba(37,99,235,0.1)",
        skillBoxBg: "#FFFFFF",
        skillBoxBorder: "rgba(0,0,0,0.08)",
        skillBoxLabel: "#94A3B8",
        statCardBg: "#FFFFFF",
        statCardBorder: "rgba(0,0,0,0.08)",
        gridLine: "rgba(37,99,235,0.04)",
        glow1: "rgba(37,99,235,0.06)",
        glow2: "rgba(14,165,233,0.04)",
        glow3: "rgba(37,99,235,0.04)",
        imageBg: "rgba(37,99,235,0.04)",
        secondaryBtnColor: "#2563EB",
        secondaryBtnBorder: "rgba(37,99,235,0.3)",
        secondaryBtnHoverBg: "rgba(37,99,235,0.06)",
        secondaryBtnHoverBorder: "rgba(37,99,235,0.6)",
        themeToggleBg: "rgba(0,0,0,0.04)",
        themeToggleBorder: "rgba(0,0,0,0.08)",
        navLinkColor: "#64748B",
        navLinkHoverBg: "rgba(37,99,235,0.06)",
        navLinkActiveBg: "rgba(37,99,235,0.1)",
        navLinkActiveColor: "#2563EB",
        projectCardBg: "#FFFFFF",
        projectCardHoverBg: "#F8FAFC",
        projectCardBorder: "rgba(0,0,0,0.08)",
        locationColor: "#94A3B8",
        connectLabel: "#2563EB",
        connectHeading: "#0F172A",
        connectBody: "#64748B",
      };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((n) =>
      document.getElementById(n.toLowerCase()),
    );
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActiveNav(
              e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1),
            );
        });
      },
      { threshold: 0.4 },
    );
    sections.forEach((s) => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("stalinb1610@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      style={{
        fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif",
        background: theme.bg,
        color: theme.text,
        minHeight: "100vh",
        overflowX: "hidden",
        transition: "background 0.3s, color 0.3s",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${theme.scrollTrack}; }
        ::-webkit-scrollbar-thumb { background: ${theme.scrollThumb}; border-radius: 2px; }
        html { scroll-behavior: smooth; }

        .nav-link {
          background: none; border: none; cursor: pointer;
          font-family: 'IBM Plex Sans', sans-serif; font-size: 13px; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
          padding: 6px 14px; border-radius: 20px; transition: all 0.25s;
          color: ${theme.navLinkColor};
        }
        .nav-link:hover { color: ${theme.text}; background: ${theme.navLinkHoverBg}; }
        .nav-link.active { color: ${theme.navLinkActiveColor}; background: ${theme.navLinkActiveBg}; }

        .skill-tag {
          display: inline-block; padding: 5px 14px; border-radius: 20px;
          font-size: 12px; font-weight: 500; font-family: 'IBM Plex Mono', monospace;
          background: ${theme.skillTagBg}; color: ${theme.skillTagColor};
          border: 1px solid ${theme.skillTagBorder}; margin: 4px; transition: all 0.2s; cursor: default;
        }
        .skill-tag:hover {
          background: ${theme.skillTagHoverBg}; color: ${theme.skillTagHoverColor}; transform: translateY(-1px);
        }

        .cat-btn {
          background: none; border: 1px solid ${theme.catBtnBorder}; cursor: pointer;
          font-family: 'IBM Plex Sans', sans-serif; font-size: 12px; font-weight: 500;
          padding: 6px 16px; border-radius: 20px; transition: all 0.2s; color: ${theme.catBtnColor};
        }
        .cat-btn:hover { border-color: ${theme.catBtnHoverBorder}; color: ${theme.catBtnHoverColor}; }
        .cat-btn.active { background: ${theme.catActiveBg}; border-color: ${theme.accent}; color: ${theme.accent}; }

        .project-card {
          background: ${theme.projectCardBg}; border: 1px solid ${theme.projectCardBorder};
          border-radius: 16px; overflow: hidden; transition: all 0.3s;
          box-shadow: ${isDark ? "none" : "0 1px 4px rgba(0,0,0,0.06)"};
        }
        .project-card:hover {
          background: ${theme.projectCardHoverBg};
          border-color: rgba(96,165,250,0.25); transform: translateY(-4px);
          box-shadow: ${isDark ? "0 20px 60px rgba(0,0,0,0.4)" : "0 12px 40px rgba(0,0,0,0.12)"};
        }

        .stack-tag {
          display: inline-block; padding: 3px 10px; border-radius: 12px;
          font-size: 11px; font-family: 'IBM Plex Mono', monospace;
          background: ${theme.stackTagBg}; color: ${theme.stackTagColor};
          border: 1px solid ${theme.stackTagBorder}; margin: 3px 2px;
        }

        .exp-card {
          background: ${theme.expCardBg}; border: 1px solid ${theme.expCardBorder};
          border-radius: 12px; padding: 24px 28px; transition: all 0.3s;
          position: relative; overflow: hidden;
          box-shadow: ${isDark ? "none" : "0 1px 4px rgba(0,0,0,0.05)"};
        }
        .exp-card:hover { background: ${theme.expCardHoverBg}; border-color: rgba(96,165,250,0.2); }
        .exp-card::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; border-radius: 3px 0 0 3px; }
        .exp-card.current::before { background: linear-gradient(180deg, #3B82F6, #06B6D4); }
        .exp-card.past::before { background: ${isDark ? "rgba(100,116,139,0.4)" : "rgba(148,163,184,0.5)"}; }

        .contact-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 24px; border-radius: 8px;
          font-family: 'IBM Plex Sans', sans-serif; font-size: 14px; font-weight: 500;
          cursor: pointer; transition: all 0.25s; text-decoration: none;
        }
        .contact-btn.primary {
          background: ${theme.accentBold}; color: #fff; border: none;
        }
        .contact-btn.primary:hover {
          background: ${theme.accentHover}; transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(29,78,216,0.4);
        }
        .contact-btn.secondary {
          background: transparent; color: ${theme.secondaryBtnColor};
          border: 1px solid ${theme.secondaryBtnBorder};
        }
        .contact-btn.secondary:hover {
          background: ${theme.secondaryBtnHoverBg}; border-color: ${theme.secondaryBtnHoverBorder};
        }

        .hero-badge {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 500;
          background: ${theme.heroBadgeBg}; border: 1px solid ${theme.heroBadgeBorder};
          color: ${theme.heroBadgeColor}; font-family: 'IBM Plex Mono', monospace;
        }

        .dot-anim {
          width: 6px; height: 6px; border-radius: 50%; background: #22D3EE; animation: pulse-dot 2s infinite;
        }
        @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.5;transform:scale(0.7);} }

        .grid-bg {
          position: absolute; inset: 0;
          background-image: linear-gradient(${theme.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${theme.gridLine} 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%);
          pointer-events: none;
        }
        .glow-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }

        .section-label {
          font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 500;
          letter-spacing: 0.15em; text-transform: uppercase; color: ${theme.accent}; margin-bottom: 8px;
        }
        .section-title { font-size: clamp(28px, 4vw, 40px); font-weight: 600; color: ${theme.textHeading}; line-height: 1.2; }

        @keyframes fadeUp { from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);} }
        .hero-anim-1 { animation: fadeUp 0.8s ease 0.1s both; }
        .hero-anim-2 { animation: fadeUp 0.8s ease 0.25s both; }
        .hero-anim-3 { animation: fadeUp 0.8s ease 0.4s both; }
        .hero-anim-4 { animation: fadeUp 0.8s ease 0.55s both; }
        .hero-anim-5 { animation: fadeUp 0.8s ease 0.7s both; }

        .mono { font-family: 'IBM Plex Mono', monospace; }

        .theme-toggle {
          background: ${theme.themeToggleBg}; border: 1px solid ${theme.themeToggleBorder};
          color: ${theme.text}; cursor: pointer; padding: 8px 12px; border-radius: 8px;
          font-size: 16px; transition: all 0.3s; line-height: 1;
        }
        .theme-toggle:hover { background: ${theme.border}; }

        .hero-image-container {
          position: relative; display: inline-block;
          width: 100%; max-width: 320px;
          overflow: hidden; border-radius: 24px; padding: 12px;
          background: ${theme.imageBg};
          transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transform: scale(1);
        }
        .hero-image-container:hover { transform: scale(1.05); }
        .hero-image-container img { width: 100%; height: auto; display: block; border-radius: 16px; }

        /* HERO LAYOUT */
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 5vw, 80px);
          align-items: center;
        }
        .hero-image-col {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        /* On mobile: stack vertically, image BELOW text content but ABOVE buttons */
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
          .hero-image-col {
            /* Will be reordered via order */
            order: 2;
            margin: 28px 0 24px 0;
          }
          .hero-text-col { order: 1; }
          .hero-buttons-col { order: 3; }
          .hero-stats-col { order: 4; }
          .hero-image-container { max-width: 220px !important; }
          .nav-link { font-size: 11px; padding: 4px 10px; }
          .exp-card { padding: 16px 20px; }
          .cat-btn { font-size: 11px; padding: 5px 12px; }
          .project-card { border-radius: 12px; }
          .skill-tag { padding: 4px 10px; font-size: 11px; margin: 3px; }
          .stack-tag { font-size: 10px; padding: 2px 8px; margin: 2px 1px; }
          .contact-btn { padding: 10px 16px; font-size: 12px; gap: 6px; }
        }
        @media (max-width: 480px) {
          .hero-image-container { max-width: 180px !important; }
          .section-title { font-size: clamp(22px, 6vw, 28px); }
          .nav-link { font-size: 10px; padding: 3px 8px; }
        }

        /* Skills grid on mobile */
        @media (max-width: 768px) {
          .stat-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? theme.navBg : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? `1px solid ${theme.border}` : "none",
          transition: "all 0.3s",
          padding: "0 clamp(12px, 3vw, 24px)",
        }}
      >
        <div
          style={{
            maxWidth: 1300,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "clamp(50px, 10vw, 60px)",
            gap: "clamp(8px, 2vw, 16px)",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "clamp(2px, 1vw, 6px)",
              flexWrap: "wrap",
            }}
          >
            {NAV_LINKS.map((l) => (
              <button
                key={l}
                className={`nav-link ${activeNav === l ? "active" : ""}`}
                onClick={() => scrollTo(l)}
              >
                {l}
              </button>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              gap: "clamp(6px, 2vw, 12px)",
              alignItems: "center",
            }}
          >
            <button
              className="theme-toggle"
              onClick={() => setIsDark(!isDark)}
              title={isDark ? "Light mode" : "Dark mode"}
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <button
              className="contact-btn primary"
              style={{
                padding: "clamp(8px,1vw,12px) clamp(14px,2.5vw,22px)",
                fontSize: "clamp(11px,1.8vw,13px)",
              }}
              onClick={copyEmail}
            >
              {copiedEmail ? "✓ Copied!" : "Hire Me"}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="about"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          padding:
            "clamp(80px,10vw,100px) clamp(16px,4vw,24px) clamp(40px,8vw,60px)",
        }}
      >
        <div className="grid-bg" />
        <div
          className="glow-orb"
          style={{
            width: 500,
            height: 500,
            background: theme.glow1,
            top: -100,
            right: -100,
          }}
        />
        <div
          className="glow-orb"
          style={{
            width: 300,
            height: 300,
            background: theme.glow2,
            bottom: 0,
            left: 100,
          }}
        />

        <div style={{ maxWidth: 1300, margin: "0 auto", width: "100%" }}>
          <div className="hero-grid">
            {/* TEXT COLUMN */}
            <div className="hero-text-col" style={{ textAlign: "left" }}>
              <div className="hero-badge hero-anim-1">
                <div className="dot-anim" />
                Available for opportunities
              </div>

              <h1
                className="hero-anim-2"
                style={{
                  fontSize: "clamp(40px, 7vw, 80px)",
                  fontWeight: 600,
                  lineHeight: 1.05,
                  marginTop: 20,
                  color: theme.textHeading,
                  letterSpacing: "-0.02em",
                }}
              >
                Stalin
                <br />
                <span style={{ color: theme.accent }}>Bhuvanendran</span>
              </h1>

              <p
                className="hero-anim-3"
                style={{
                  fontSize: "clamp(15px, 2vw, 20px)",
                  color: theme.textLight,
                  marginTop: 16,
                  fontWeight: 400,
                  lineHeight: 1.5,
                }}
              >
                Backend Engineer · Java & Spring Boot · Microservices
              </p>

              <p
                className="hero-anim-4"
                style={{
                  maxWidth: 560,
                  marginTop: 20,
                  color: theme.textMuted,
                  lineHeight: 1.8,
                  fontSize: 15,
                }}
              >
                Building production-grade backend systems for{" "}
                <span style={{ color: theme.text, fontWeight: 500 }}>
                  FinTech
                </span>{" "}
                and{" "}
                <span style={{ color: theme.text, fontWeight: 500 }}>
                  enterprise SaaS
                </span>
                . 2.5+ years delivering scalable microservices, Kafka-driven
                event pipelines, and secure multi-tenant APIs from{" "}
                <span style={{ color: theme.text, fontWeight: 500 }}>
                  Chennai
                </span>
                .
              </p>
            </div>

            {/* IMAGE COLUMN — shows between text and buttons on mobile */}
            <div className="hero-image-col hero-anim-5">
              <div className="hero-image-container">
                <img src="/hero-character.png" alt="Stalin Bhuvanendran" />
                <svg
                  style={{
                    position: "absolute",
                    bottom: -2,
                    left: 0,
                    right: 0,
                    width: "100%",
                    height: 60,
                  }}
                  viewBox="0 0 1200 100"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="wg1" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop
                        offset="0%"
                        stopColor={isDark ? "#060D1F" : "#F8FAFC"}
                        stopOpacity="0.3"
                      />
                      <stop
                        offset="100%"
                        stopColor={isDark ? "#060D1F" : "#F8FAFC"}
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,30 Q300,10 600,30 T1200,30 L1200,100 L0,100 Z"
                    fill="url(#wg1)"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* BUTTONS & STATS — full width below grid on mobile, they sit after image */}
          <div
            className="hero-buttons-col hero-anim-5"
            style={{
              display: "flex",
              gap: 12,
              marginTop: 32,
              flexWrap: "wrap",
            }}
          >
            <button className="contact-btn primary" onClick={copyEmail}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 7L2 7" />
              </svg>
              {copiedEmail ? "Email Copied!" : "stalinb1610@gmail.com"}
            </button>
            <a
              href="https://github.com/Stalin-16"
              target="_blank"
              rel="noreferrer"
              className="contact-btn secondary"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
            <a
              href="http://linkedin.com/in/stalinb"
              target="_blank"
              rel="noreferrer"
              className="contact-btn secondary"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
          </div>

          <div
            className="hero-stats-col hero-anim-5"
            style={{
              display: "flex",
              gap: 32,
              marginTop: 40,
              flexWrap: "wrap",
            }}
          >
            {[
              ["2.5+", "Years Experience"],
              ["2", "Companies"],
              ["2", "Key Projects"],
            ].map(([n, l]) => (
              <div key={l}>
                <div
                  className="mono"
                  style={{ fontSize: 28, fontWeight: 500, color: theme.accent }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: theme.statsLabel,
                    marginTop: 2,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        style={{
          padding: "clamp(60px,8vw,100px) clamp(16px,4vw,24px)",
          position: "relative",
        }}
      >
        <div
          className="glow-orb"
          style={{
            width: 400,
            height: 400,
            background: theme.glow3,
            top: 0,
            left: "30%",
          }}
        />
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <AnimSection>
            <div className="section-label">Technical Arsenal</div>
            <h2 className="section-title">Skills & Technologies</h2>
            <p style={{ color: theme.textLight, marginTop: 12, fontSize: 15 }}>
              Technologies I work with to build scalable backend systems.
            </p>
          </AnimSection>

          <AnimSection delay={100}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 32,
              }}
            >
              {Object.keys(SKILLS).map((cat) => (
                <button
                  key={cat}
                  className={`cat-btn ${activeSkillCat === cat ? "active" : ""}`}
                  onClick={() => setActiveSkillCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div
              style={{
                marginTop: 24,
                minHeight: 80,
                padding: "24px",
                background: theme.skillBoxBg,
                borderRadius: 12,
                border: `1px solid ${theme.skillBoxBorder}`,
                boxShadow: isDark ? "none" : "0 1px 4px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ marginBottom: 10 }}>
                <span
                  style={{
                    fontSize: 11,
                    color: theme.skillBoxLabel,
                    fontFamily: "'IBM Plex Mono',monospace",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  {activeSkillCat}
                </span>
              </div>
              <div>
                {SKILLS[activeSkillCat].map((s) => (
                  <span key={s} className="skill-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </AnimSection>

          <AnimSection delay={200}>
            <div
              className="stat-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                gap: 12,
                marginTop: 32,
              }}
            >
              {[
                { label: "Primary Language", value: "Java", icon: "☕" },
                { label: "Core Framework", value: "Spring Boot", icon: "🍃" },
                { label: "Main Database", value: "PostgreSQL", icon: "🐘" },
                { label: "Event Streaming", value: "Apache Kafka", icon: "⚡" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: theme.statCardBg,
                    border: `1px solid ${theme.statCardBorder}`,
                    borderRadius: 12,
                    padding: "20px",
                    boxShadow: isDark ? "none" : "0 1px 4px rgba(0,0,0,0.05)",
                  }}
                >
                  <div style={{ fontSize: 22, marginBottom: 8 }}>
                    {item.icon}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: theme.skillBoxLabel,
                      fontFamily: "'IBM Plex Mono',monospace",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 500,
                      color: theme.text,
                      marginTop: 4,
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        style={{
          padding: "clamp(60px,8vw,100px) clamp(16px,4vw,24px)",
          background: theme.bgSubtle,
        }}
      >
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <AnimSection>
            <div className="section-label">Work History</div>
            <h2 className="section-title">Experience</h2>
          </AnimSection>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              marginTop: 48,
            }}
          >
            {EXPERIENCES.map((exp, i) => (
              <AnimSection key={exp.company} delay={i * 120}>
                <div className={`exp-card ${exp.type}`}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: 12,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <h3
                          style={{
                            fontSize: 18,
                            fontWeight: 500,
                            color: theme.textHeading,
                          }}
                        >
                          {exp.role}
                        </h3>
                        {exp.type === "current" && (
                          <span
                            style={{
                              fontSize: 10,
                              padding: "2px 8px",
                              borderRadius: 10,
                              background: "rgba(34,211,238,0.12)",
                              color: "#22D3EE",
                              fontFamily: "'IBM Plex Mono',monospace",
                              letterSpacing: "0.08em",
                            }}
                          >
                            CURRENT
                          </span>
                        )}
                      </div>
                      <div
                        style={{
                          color: theme.accent,
                          fontSize: 14,
                          fontWeight: 500,
                          marginTop: 2,
                        }}
                      >
                        {exp.company}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div
                        className="mono"
                        style={{ fontSize: 12, color: theme.textLight }}
                      >
                        {exp.period}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: theme.textFaint,
                          marginTop: 2,
                        }}
                      >
                        {exp.location}
                      </div>
                    </div>
                  </div>
                  <ul
                    style={{
                      marginTop: 20,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      paddingLeft: 0,
                      listStyle: "none",
                    }}
                  >
                    {exp.points.map((p, j) => (
                      <li
                        key={j}
                        style={{
                          display: "flex",
                          gap: 12,
                          fontSize: 14,
                          color: theme.textMuted,
                          lineHeight: 1.7,
                        }}
                      >
                        <span
                          style={{
                            color: theme.accentBold,
                            marginTop: 2,
                            flexShrink: 0,
                          }}
                        >
                          ▸
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimSection>
            ))}
          </div>

          <AnimSection delay={200}>
            <div
              style={{
                marginTop: 40,
                padding: "20px 28px",
                background: theme.eduBg,
                border: `1px solid ${theme.eduBorder}`,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                gap: 20,
                flexWrap: "wrap",
                boxShadow: isDark ? "none" : "0 1px 4px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: theme.eduIconBg,
                  border: `1px solid ${theme.eduIconBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 20 }}>🎓</span>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: theme.textHeading,
                  }}
                >
                  Bachelor of Computer Applications (BCA)
                </div>
                <div
                  style={{ fontSize: 13, color: theme.textLight, marginTop: 2 }}
                >
                  KCS Kasi Nadar College of Arts & Science, Chennai · 2019–2022
                  · CGPA: 7.6
                </div>
              </div>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        style={{ padding: "clamp(60px,8vw,100px) clamp(16px,4vw,24px)" }}
      >
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <AnimSection>
            <div className="section-label">What I've Built</div>
            <h2 className="section-title">Key Projects</h2>
            <p style={{ color: theme.textLight, marginTop: 12, fontSize: 15 }}>
              Production systems I've architected and shipped.
            </p>
          </AnimSection>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
              marginTop: 48,
            }}
          >
            {PROJECTS.map((p, i) => (
              <AnimSection key={p.title} delay={i * 150}>
                <div className="project-card">
                  <div
                    style={{
                      padding: "28px 28px 20px",
                      borderBottom: `1px solid ${theme.projectCardBorder}`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div style={{ flex: 1, paddingRight: 12 }}>
                        <span
                          style={{
                            fontSize: 11,
                            padding: "3px 10px",
                            borderRadius: 12,
                            background: `${p.color}18`,
                            color: p.color,
                            fontFamily: "'IBM Plex Mono',monospace",
                            border: `1px solid ${p.color}30`,
                          }}
                        >
                          {p.tag}
                        </span>
                        <h3
                          style={{
                            fontSize: 17,
                            fontWeight: 500,
                            color: theme.textHeading,
                            marginTop: 12,
                            lineHeight: 1.3,
                          }}
                        >
                          {p.title}
                        </h3>
                        <div
                          style={{
                            fontSize: 12,
                            color: theme.textFaint,
                            marginTop: 4,
                          }}
                        >
                          {p.company}
                        </div>
                      </div>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          flexShrink: 0,
                          background: `${p.color}15`,
                          border: `1px solid ${p.color}25`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={p.color}
                          strokeWidth="2"
                        >
                          <polyline points="16 18 22 12 16 6" />
                          <polyline points="8 6 2 12 8 18" />
                        </svg>
                      </div>
                    </div>
                    <p
                      style={{
                        fontSize: 13,
                        color: theme.textLight,
                        marginTop: 14,
                        lineHeight: 1.7,
                      }}
                    >
                      {p.description}
                    </p>
                  </div>
                  <div style={{ padding: "20px 28px" }}>
                    <div
                      style={{
                        fontSize: 11,
                        color: theme.skillBoxLabel,
                        fontFamily: "'IBM Plex Mono',monospace",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        marginBottom: 12,
                      }}
                    >
                      Highlights
                    </div>
                    {p.highlights.map((h, j) => (
                      <div
                        key={j}
                        style={{
                          display: "flex",
                          gap: 10,
                          marginBottom: 8,
                          fontSize: 13,
                          color: theme.textMuted,
                          lineHeight: 1.6,
                        }}
                      >
                        <span style={{ color: p.color, flexShrink: 0 }}>✦</span>
                        <span>{h}</span>
                      </div>
                    ))}
                    <div style={{ marginTop: 20 }}>
                      {p.stack.map((s) => (
                        <span key={s} className="stack-tag">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FOOTER */}
      <section
        style={{
          padding: "clamp(60px,8vw,80px) clamp(16px,4vw,24px)",
          borderTop: `1px solid ${theme.footerBorder}`,
          textAlign: "center",
        }}
      >
        <AnimSection>
          <div
            className="mono"
            style={{
              fontSize: 11,
              color: theme.connectLabel,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Let's Connect
          </div>
          <h2
            style={{
              fontSize: "clamp(28px,4vw,48px)",
              fontWeight: 600,
              color: theme.connectHeading,
            }}
          >
            Open to New Roles
          </h2>
          <p
            style={{
              color: theme.connectBody,
              marginTop: 12,
              fontSize: 15,
              maxWidth: 460,
              margin: "12px auto 0",
            }}
          >
            Looking for a backend engineering role at a product or FinTech
            company where I can own and scale real systems.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              marginTop: 36,
              flexWrap: "wrap",
            }}
          >
            <button
              className="contact-btn primary"
              onClick={copyEmail}
              style={{ fontSize: 15, padding: "14px 28px" }}
            >
              {copiedEmail
                ? "✓ Copied to clipboard!"
                : "📧 stalinb1610@gmail.com"}
            </button>
            <a
              href="tel:+919688336110"
              className="contact-btn secondary"
              style={{ fontSize: 15, padding: "14px 28px" }}
            >
              📞 +91 96883 36110
            </a>
          </div>
          <div
            style={{ marginTop: 16, fontSize: 13, color: theme.locationColor }}
          >
            Chennai / Bangalore
          </div>
          <div
            style={{
              marginTop: 60,
              fontSize: 12,
              color: theme.copyright,
              fontFamily: "'IBM Plex Mono',monospace",
            }}
          >
            © 2025 Stalin Bhuvanendran · Backend Engineer
          </div>
        </AnimSection>
      </section>
    </div>
  );
}
