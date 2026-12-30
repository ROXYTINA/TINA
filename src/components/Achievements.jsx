import { useState, useEffect } from "react";
import { C } from "../theme";
import { SectionHeading } from "./UI";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import competitionimg from "../assets/img.png";
import { FiExternalLink, FiX } from "react-icons/fi";
import { FaAws, FaGoogle } from "react-icons/fa6";

const BADGES = [
  {
    id: "ac402fa1-7e09-4ae6-b76d-f4fa090cc100",
    image: "https://images.credly.com/images/e3541a0c-dd4a-4820-8052-5001006efc85/blob",
    issued: "2026-12-25",
    provider: "AWS",
    title: "Academy Cloud Foundations",
    subtitle: "Architecture, Core Services & Pricing",
    color: "#FF9900"
  },
  {
    id: "9c7678c1-5819-4136-953e-b9df324509aa",
    image: "https://images.credly.com/images/7623fefd-ebbd-4d8f-a053-f41dca852d9e/image.png",
    issued: "2026-09-11",
    provider: "GCP",
    title: "Google Cloud Compute",
    subtitle: "Compute Engine & Virtual Machines",
    color: "#4285F4"
  },
  {
    id: "3fcbd2ad-219b-4723-aad9-752a39580f5c",
    image: "https://images.credly.com/images/e51a8579-188d-4363-8ed1-12ad164ef57b/blob",
    issued: "2026-10-27",
    provider: "AWS",
    title: "Cloud 101 Introduction",
    subtitle: "Cloud Fundamentals & Core Services",
    color: "#FF9900"
  },
  {
    id: "4e5ead71-b999-4f2b-9a34-fef9af72019c",
    image: "https://images.credly.com/images/c2d44375-6567-495a-b868-d17828c62872/blob",
    issued: "2026-10-29",
    provider: "AWS",
    title: "Knowledge: Compute",
    subtitle: "EC2, Auto Scaling & Load Balancing",
    color: "#FF9900"
  },
  {
    id: "f12e555f-6e4d-4554-92a2-b66c845c17fb",
    image: "https://images.credly.com/images/478cdcb9-9b92-4893-9c95-617ad0f28257/blob",
    issued: "2026-10-28",
    provider: "AWS",
    title: "Security Champion",
    subtitle: "IAM, Governance & Threat Modeling",
    color: "#FF9900"
  },
  {
    id: "a51f5a3c-08be-44b4-9f5c-8fe76bdba315",
    image: "https://images.credly.com/images/b6050277-c769-4d17-8c77-3fa963830231/blob",
    issued: "2026-11-02",
    provider: "AWS",
    title: "Events & Workflows",
    subtitle: "EventBridge, Step Functions & SQS",
    color: "#FF9900"
  },
  {
    id: "b25effc3-d81e-4af9-a028-5b6d6e6688f4",
    image: "https://images.credly.com/images/177492fb-f012-48b3-b01b-729f84ef9e2a/blob",
    issued: "2026-11-07",
    provider: "AWS",
    title: "Knowledge: Amazon ECS",
    subtitle: "Containers & Fargate Orchestration",
    color: "#FF9900"
  },
  {
    id: "d4d22fe1-8315-423e-a699-b37d1fcc76c3",
    image: "https://images.credly.com/images/7cf036b0-c609-4378-a7be-9969e1dea7ab/blob",
    issued: "2026-11-07",
    provider: "AWS",
    title: "Cloud Essentials",
    subtitle: "Architecture, Pricing & Security",
    color: "#FF9900"
  },
  {
    id: "80cdd47d-66d5-4e7c-b037-82dac4a92c24",
    image: "https://images.credly.com/images/635449f2-3a53-40b3-bf08-5af4fb95df61/blob",
    issued: "2026-11-07",
    provider: "AWS",
    title: "Knowledge: File Storage",
    subtitle: "Amazon EFS & Distributed FSx",
    color: "#FF9900"
  },
  {
    id: "90d400e8-df3d-4dc7-8a42-ee4e2e4ab088",
    image: "https://images.credly.com/images/e1c202b1-bca1-469a-9149-127b4fe891d7/blob",
    issued: "2026-11-07",
    provider: "AWS",
    title: "Networking Core",
    subtitle: "VPC, Route 53 & Subnets",
    color: "#FF9900"
  },
  {
    id: "38ac965a-f195-4e1a-b9b3-4cae7c6b44a8",
    image: "https://images.credly.com/images/a08cf90b-9838-4f6c-82bd-8db85fb89dd5/blob",
    issued: "2026-11-02",
    provider: "AWS",
    title: "Getting Started Databases",
    subtitle: "Amazon RDS & Relational SQL",
    color: "#FF9900"
  }
];

const ACHIEVEMENT = {
  rank: "TOP 10",
  title: "Techno Innovation Challenge Cambodia",
  subtitle: "National Finalist • 2025",
  team: "Team Skymate",
  description:
    "Engineered an intelligent assistive robotics system using AI computer vision to monitor, assist, and safeguard elderly individuals living independently.",
  image: competitionimg,
  tags: ["Assistive AI", "Computer Vision", "IoT Robotics"]
};

const ISSUERS = {
  AWS: { name: "Amazon Web Services", Icon: FaAws },
  GCP: { name: "Google Cloud", Icon: FaGoogle }
};

const SORTED_BADGES = [...BADGES].sort((a, b) => b.issued.localeCompare(a.issued));

// Group badges by the month they were issued, newest month first
const BADGE_MONTHS = SORTED_BADGES.reduce((months, badge) => {
  const key = badge.issued.slice(0, 7);
  const month = months.find((m) => m.key === key);
  if (month) month.badges.push(badge);
  else months.push({ key, badges: [badge] });
  return months;
}, []);

const parseDate = (iso) => new Date(`${iso}T00:00:00`);
const formatMonth = (key) =>
  parseDate(`${key}-01`).toLocaleDateString("en-US", { month: "short", year: "numeric" });

const EARLIEST = SORTED_BADGES[SORTED_BADGES.length - 1].issued;
const LATEST = SORTED_BADGES[0].issued;
const SPAN = `${parseDate(EARLIEST).toLocaleDateString("en-US", { month: "short" })}–${formatMonth(LATEST.slice(0, 7))}`;

const SR_ONLY = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

const ACH_CSS = `
  .badge-shelf { display: grid; grid-template-columns: minmax(280px, 360px) 1fr; gap: clamp(1.5rem, 4vw, 3.5rem); align-items: start; }
  .badge-inspector { position: sticky; top: 2rem; }
  .badge-stage { perspective: 800px; }
  .badge-tilt { transition: transform .25s ease-out; transform-style: preserve-3d; will-change: transform; }
  .badge-rail { position: relative; padding-left: 1.75rem; }
  .badge-rail::before { content: ""; position: absolute; left: 5px; top: 0.9rem; bottom: 0.9rem; width: 2px; border-radius: 2px;
    background: linear-gradient(to bottom, ${C.pink}, ${C.pinkBorder} 40%, ${C.border}); }
  .badge-month { position: relative; padding-bottom: 1.75rem; }
  .badge-month:last-child { padding-bottom: 0; }
  .badge-node { position: absolute; left: calc(-1.75rem + 1px); top: 0.35rem; width: 10px; height: 10px; border-radius: 50%;
    background: ${C.bg}; border: 2px solid ${C.pink}; }
  .badge-month:first-child .badge-node { background: ${C.pink}; box-shadow: 0 0 0 4px ${C.pinkGlow}, 0 0 14px ${C.pink}; }
  .badge-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 0.75rem; margin-top: 0.85rem; }
  .badge-tile { position: relative; background: rgba(26,26,46,0.55); border: 1px solid ${C.border}; border-radius: 14px; padding: 0.9rem 0.5rem 0.75rem;
    cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 0.55rem; color: ${C.textMuted};
    transition: border-color .2s, background .2s, color .2s, transform .2s, box-shadow .2s; }
  .badge-tile img { width: 78px; height: 78px; object-fit: contain; filter: drop-shadow(0 6px 10px rgba(0,0,0,.5)); }
  .badge-tile:hover { color: ${C.text}; border-color: ${C.pinkBorder}; transform: translateY(-3px); }
  .badge-tile[aria-pressed="true"] { border-color: ${C.pink}; background: linear-gradient(180deg, rgba(255,110,180,0.16), rgba(26,26,46,0.6)); color: ${C.white};
    box-shadow: 0 0 0 1px ${C.pink}, 0 10px 30px -8px rgba(255,110,180,0.45); }
  .badge-tile:focus-visible, .ach-link:focus-visible, .ach-photo:focus-visible { outline: 2px solid ${C.pink}; outline-offset: 3px; }
  .ach-link:hover { color: ${C.pink} !important; }
  .badge-verify:hover { background: ${C.pink} !important; color: ${C.bg} !important; }
  .ach-feature { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: clamp(2rem, 5vw, 4rem); align-items: center; }
  .ach-photo { position: relative; display: block; padding: 0; border: 0; background: none; cursor: zoom-in; transform: rotate(-1.5deg); transition: transform .35s ease; }
  .ach-photo:hover { transform: rotate(0deg) scale(1.01); }
  .ach-photo:hover .ach-seal { transform: rotate(-4deg) scale(1.05); }
  .ach-seal { transition: transform .35s ease; }
  @media (max-width: 820px) {
    .badge-shelf, .ach-feature { grid-template-columns: 1fr; }
    .badge-inspector { position: static; }
  }
  @media (max-width: 480px) {
    .badge-tiles { grid-template-columns: repeat(2, 1fr); }
  }
  @media (prefers-reduced-motion: reduce) {
    .badge-tilt, .badge-tile, .ach-photo, .ach-seal { transition: none !important; }
    .badge-tile:hover { transform: none; }
    .ach-photo, .ach-photo:hover, .ach-photo:hover .ach-seal { transform: none; }
  }
`;

function TerminalChrome({ title, children, style }) {
  return (
    <div
      style={{
        background: "rgba(19,19,31,0.92)",
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 24px 60px -20px rgba(0,0,0,0.7), 0 0 40px -20px rgba(255,110,180,0.35)",
        ...style
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          padding: "0.65rem 0.9rem",
          borderBottom: `1px solid ${C.border}`,
          background: C.surface
        }}
        aria-hidden="true"
      >
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
        <span style={{ marginLeft: "auto", fontFamily: C.mono, fontSize: "0.72rem", color: C.textMuted }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

function BadgeInspector({ badge }) {
  const reduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const issuer = ISSUERS[badge.provider];
  const IssuerIcon = issuer.Icon;

  const handleMove = (e) => {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 22, y: px * 26 });
  };

  const rows = [
    ["name", badge.title, C.white],
    ["issuer", issuer.name, C.text],
    ["issued", badge.issued, C.text],
    ["skills", badge.subtitle, C.text]
  ];

  return (
    <div className="badge-inspector" aria-live="polite">
      <TerminalChrome title={`badge/${badge.id.slice(0, 8)}.json`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={badge.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.22, ease: "easeOut" }}
          >
            <div
              className="badge-stage"
              onMouseMove={handleMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              style={{
                height: 250,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: `radial-gradient(circle at 50% 50%, rgba(255,110,180,0.22) 0%, rgba(255,110,180,0.05) 38%, transparent 62%),
                  repeating-linear-gradient(0deg, transparent 0 23px, rgba(255,255,255,0.025) 23px 24px),
                  repeating-linear-gradient(90deg, transparent 0 23px, rgba(255,255,255,0.025) 23px 24px)`,
                borderBottom: `1px solid ${C.border}`
              }}
            >
              <div
                className="badge-tilt"
                style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
              >
                <img
                  src={badge.image}
                  alt=""
                  style={{
                    display: "block",
                    maxWidth: 190,
                    maxHeight: 190,
                    objectFit: "contain",
                    filter: `drop-shadow(${-tilt.y * 0.6}px ${18 + tilt.x * 0.6}px 22px rgba(0,0,0,0.6)) drop-shadow(0 0 24px rgba(255,110,180,0.25))`
                  }}
                />
              </div>
            </div>

            <div style={{ padding: "1.1rem 1.25rem 1.35rem", fontFamily: C.mono, fontSize: "0.8rem" }}>
              <div style={{ color: C.textMuted, marginBottom: "0.75rem" }}>
                <span style={{ color: C.pink }}>$</span> credly verify {badge.id.slice(0, 8)}
              </div>

              <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "4.5rem 1fr", rowGap: "0.45rem" }}>
                {rows.map(([key, value, color]) => (
                  <div key={key} style={{ display: "contents" }}>
                    <dt style={{ color: C.textMuted }}>{key}</dt>
                    <dd style={{ margin: 0, color, lineHeight: 1.45, display: "flex", alignItems: "center", gap: 6 }}>
                      {key === "issuer" && <IssuerIcon size={14} color={badge.color} aria-hidden="true" />}
                      {value}
                    </dd>
                  </div>
                ))}
                <dt style={{ color: C.textMuted }}>status</dt>
                <dd style={{ margin: 0, color: C.green }}>✓ verified</dd>
              </dl>

              <a
                className="badge-verify"
                href={`https://www.credly.com/badges/${badge.id}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  color: C.pink,
                  border: `1px solid ${C.pink}`,
                  borderRadius: 10,
                  padding: "0.7rem 1rem",
                  textDecoration: "none",
                  transition: "background .2s, color .2s"
                }}
              >
                Verify on Credly <FiExternalLink size={14} aria-hidden="true" />
                <span style={SR_ONLY}>(opens in a new tab)</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </TerminalChrome>
    </div>
  );
}

function SubHeading({ title, note, children }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: "1.75rem"
      }}
    >
      <div>
        <h3 style={{ fontFamily: C.mono, fontSize: "1.2rem", color: C.pink, margin: "0 0 0.25rem" }}>{title}</h3>
        <p style={{ margin: 0, fontSize: "0.88rem", color: C.textMuted }}>{note}</p>
      </div>
      {children}
    </div>
  );
}

function BadgeShelf() {
  const [selectedId, setSelectedId] = useState(SORTED_BADGES[0].id);
  const selected = BADGES.find((b) => b.id === selectedId);

  return (
    <div style={{ marginBottom: "clamp(4rem, 8vw, 6rem)" }}>
      <SubHeading title="Digital badges" note={`${BADGES.length} verified on Credly, earned ${SPAN}`}>
        <a
          className="ach-link"
          href="https://www.credly.com/users/sreng-sopheakanha"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: C.mono,
            fontSize: "0.78rem",
            color: C.textMuted,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            transition: "color .2s"
          }}
        >
          See all on Credly <FiExternalLink size={12} aria-hidden="true" />
          <span style={SR_ONLY}>(opens in a new tab)</span>
        </a>
      </SubHeading>

      <div className="badge-shelf">
        <BadgeInspector badge={selected} />

        <div className="badge-rail">
          {BADGE_MONTHS.map((month) => (
            <div key={month.key} className="badge-month" role="group" aria-label={`Earned ${formatMonth(month.key)}`}>
              <span className="badge-node" aria-hidden="true" />
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: C.mono, fontSize: "0.95rem", fontWeight: 700, color: C.text }}>
                  {formatMonth(month.key)}
                </span>
                <span style={{ fontSize: "0.8rem", color: C.textMuted }}>
                  {month.badges.length} {month.badges.length === 1 ? "badge" : "badges"}
                </span>
              </div>

              <div className="badge-tiles">
                {month.badges.map((badge) => (
                  <button
                    key={badge.id}
                    type="button"
                    className="badge-tile"
                    aria-pressed={badge.id === selectedId}
                    onClick={() => setSelectedId(badge.id)}
                  >
                    <img src={badge.image} alt="" loading="lazy" />
                    <span style={{ fontFamily: C.mono, fontSize: "0.7rem", lineHeight: 1.3, textAlign: "center" }}>
                      {badge.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Circular award seal: event name runs around the ring, rank in the middle
function AwardSeal({ size = 150 }) {
  const ring = "TECHNO INNOVATION CHALLENGE CAMBODIA • NATIONAL FINALIST 2025 • ";
  return (
    <svg className="ach-seal" width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="seal-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill={C.bg} stroke={C.pink} strokeWidth="2.5" />
      <circle cx="100" cy="100" r="88" fill="none" stroke={C.pinkBorder} strokeWidth="1" />
      <circle cx="100" cy="100" r="58" fill="rgba(255,110,180,0.12)" stroke={C.pink} strokeWidth="1.5" />
      <text fill={C.pink} style={{ fontFamily: C.mono, fontSize: 11.2, fontWeight: 700, letterSpacing: 1.4 }}>
        <textPath href="#seal-ring">{ring}</textPath>
      </text>
      <text x="100" y="88" textAnchor="middle" fill={C.text} style={{ fontFamily: C.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3 }}>
        TOP
      </text>
      <text x="100" y="134" textAnchor="middle" fill={C.pink} style={{ fontFamily: C.mono, fontSize: 52, fontWeight: 800 }}>
        10
      </text>
    </svg>
  );
}

function KeyAchievement({ onOpenPhoto }) {
  return (
    <div>
      <SubHeading title="Key achievement" note="Competition honors and robotics" />

      <div className="ach-feature">
        <button type="button" className="ach-photo" onClick={onOpenPhoto} aria-label="Enlarge the team photo">
          <div
            style={{
              borderRadius: 14,
              overflow: "hidden",
              border: `1px solid ${C.pinkBorder}`,
              boxShadow: "0 30px 60px -25px rgba(0,0,0,0.8), 0 0 50px -25px rgba(255,110,180,0.5)",
              aspectRatio: "4 / 3"
            }}
          >
            <img
              src={ACHIEVEMENT.image}
              alt={`${ACHIEVEMENT.team} at the ${ACHIEVEMENT.title}`}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", display: "block" }}
            />
          </div>
          <div style={{ position: "absolute", right: "-1.25rem", bottom: "-1.75rem", lineHeight: 0 }}>
            <AwardSeal size={140} />
          </div>
        </button>

        <div>

          <h4
            style={{
              fontFamily: C.mono,
              fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              color: C.white,
              margin: "0 0 1rem",
              letterSpacing: "-0.01em"
            }}
          >
            {ACHIEVEMENT.title}
          </h4>

          <p style={{ margin: "0 0 1.1rem", fontSize: "1rem", lineHeight: 1.65, color: C.text, maxWidth: "52ch" }}>
            {ACHIEVEMENT.description}
          </p>

          <p style={{ margin: "0 0 1.25rem", fontSize: "0.88rem", color: C.textMuted }}>
            Built with <span style={{ color: C.cyan }}>{ACHIEVEMENT.team}</span>
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {ACHIEVEMENT.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: C.mono,
                  fontSize: "0.75rem",
                  padding: "0.35rem 0.7rem",
                  borderRadius: 8,
                  background: "rgba(255, 110, 180, 0.08)",
                  color: C.pink,
                  border: `1px solid ${C.pinkBorder}`
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Achievements() {
  const [photoOpen, setPhotoOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setPhotoOpen(false);
    };
    if (photoOpen) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [photoOpen]);

  return (
    <section
      id="Achievements"
      style={{
        padding: "clamp(3rem, 6vw, 5rem) clamp(1.25rem, 5vw, 3rem)",
        position: "relative",
        zIndex: 1
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Terminal Header */}
        <SectionHeading
          icon={
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke={C.pink}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="7" />
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
          }
          command="$ ls -la ~/achievements"
        />

        <style>{ACH_CSS}</style>
        <BadgeShelf />

        <KeyAchievement onOpenPhoto={() => setPhotoOpen(true)} />
      </div>

      {/* Simple Image Modal */}
      <AnimatePresence>
        {photoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhotoOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(8, 8, 18, 0.9)",
              backdropFilter: "blur(10px)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem"
            }}
          >
            <div style={{ position: "relative", maxWidth: 840, width: "100%" }}>
              <button
                type="button"
                aria-label="Close photo"
                onClick={() => setPhotoOpen(false)}
                style={{
                  position: "absolute",
                  top: -40,
                  right: 0,
                  background: "transparent",
                  border: "none",
                  color: C.white,
                  cursor: "pointer"
                }}
              >
                <FiX size={24} />
              </button>
              <img
                src={ACHIEVEMENT.image}
                alt={ACHIEVEMENT.title}
                style={{
                  width: "100%",
                  maxHeight: "80vh",
                  objectFit: "contain",
                  borderRadius: 12,
                  border: `1px solid ${C.pinkBorder}`
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
