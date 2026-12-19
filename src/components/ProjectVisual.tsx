import { useId } from "react";
import type { Project } from "@/data/content";
import { cn } from "@/utils/cn";

const mono = "JetBrains Mono, monospace";

function RagArt() {
  const id = useId();
  const steps = [
    { x: 18, label: "QUERY", sub: "01" },
    { x: 122, label: "SEARCH", sub: "02" },
    { x: 226, label: "SCORE", sub: "03" },
    { x: 330, label: "REPORT", sub: "04" },
  ];
  return (
    <svg viewBox="0 0 440 270" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E11D2E" stopOpacity="0.15" />
          <stop offset="55%" stopColor="#E11D2E" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FF4757" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor="#E11D2E" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E11D2E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="352" cy="96" r="92" fill={`url(#${id}-glow)`} />
      <path d="M58 118 H330" stroke={`url(#${id}-line)`} strokeWidth="1" />
      <path d="M58 118 H330" stroke="#E11D2E" strokeWidth="1" strokeDasharray="2 8" />
      {steps.map((step, index) => (
        <g key={step.label}>
          <rect
            x={step.x}
            y="88"
            width="92"
            height="60"
            rx="9"
            fill="rgba(11,11,11,0.9)"
            stroke={index === 3 ? "rgba(225,29,46,0.7)" : "rgba(255,255,255,0.16)"}
            strokeWidth="1"
          />
          <text x={step.x + 12} y="110" fill="rgba(255,255,255,0.35)" fontSize="7.5" fontFamily={mono} letterSpacing="1.6">
            {step.sub}
          </text>
          <text x={step.x + 12} y="130" fill="rgba(255,255,255,0.92)" fontSize="10" fontFamily={mono} letterSpacing="0.8">
            {step.label}
          </text>
          <circle cx={step.x + 78} cy="99" r="2.5" fill={index === 3 ? "#E11D2E" : "rgba(255,255,255,0.35)"} />
          {index < 3 && (
            <path
              d={`M${step.x + 92} 118 H${steps[index + 1].x}`}
              stroke="rgba(255,255,255,0.3)"
              strokeDasharray="3 4"
            />
          )}
        </g>
      ))}

      <g transform="translate(18 178)">
        <rect width="266" height="64" rx="8" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.1)" />
        <text x="14" y="21" fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily={mono} letterSpacing="1.5">
          STRUCTURED OUTPUT / CONFIDENCE 0.92
        </text>
        {[44, 30, 36].map((width, index) => (
          <rect
            key={width}
            x="14"
            y={30 + index * 8}
            width={width * 4}
            height="2.5"
            rx="1"
            fill={index === 0 ? "rgba(225,29,46,0.8)" : "rgba(255,255,255,0.18)"}
          />
        ))}
        <text x="270" y="14" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily={mono}>
          PDF
        </text>
      </g>

      <g transform="translate(310 178)">
        <rect width="112" height="64" rx="8" fill="rgba(225,29,46,0.08)" stroke="rgba(225,29,46,0.35)" />
        <text x="12" y="20" fill="rgba(255,71,87,0.95)" fontSize="7" fontFamily={mono} letterSpacing="1.3">
          CHROMADB
        </text>
        {[1, 2, 3].map((line) => (
          <rect key={line} x="12" y={28 + line * 9} width={88 - line * 10} height="2" rx="1" fill="rgba(255,255,255,0.25)" />
        ))}
      </g>

      <text x="18" y="46" fill="rgba(255,255,255,0.22)" fontSize="7" fontFamily={mono} letterSpacing="2">
        PIPELINE — AUTONOMOUS RESEARCH
      </text>
    </svg>
  );
}

function RadarArt() {
  const id = useId();
  return (
    <svg viewBox="0 0 440 270" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sweep`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E11D2E" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#E11D2E" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0%" stopColor="#E11D2E" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#E11D2E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="135" r="112" fill={`url(#${id}-core)`} />
      {[46, 78, 110].map((r) => (
        <circle key={r} cx="150" cy="135" r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="2 5" />
      ))}
      <path d="M150 25 V245 M40 135 H260" stroke="rgba(255,255,255,0.12)" />
      <path d="M150 135 L150 57 A78 78 0 0 1 218 101 Z" fill={`url(#${id}-sweep)`} />
      <circle cx="150" cy="135" r="4" fill="#E11D2E" />
      <circle cx="150" cy="135" r="12" fill="none" stroke="rgba(225,29,46,0.45)" />

      {[
        { x: 96, y: 92 },
        { x: 201, y: 167 },
        { x: 184, y: 76 },
        { x: 74, y: 178 },
      ].map((point, index) => (
        <g key={`${point.x}-${point.y}`}>
          <circle cx={point.x} cy={point.y} r="9" fill="rgba(225,29,46,0.12)" />
          <circle cx={point.x} cy={point.y} r="3" fill={index === 1 ? "#FF4757" : "#E11D2E"} />
        </g>
      ))}

      <text x="288" y="52" fill="rgba(255,255,255,0.22)" fontSize="7" fontFamily={mono} letterSpacing="2">
        QUALIFICATION ENGINE
      </text>
      {["NON-US BASED", "SEED — SERIES A", "FOUNDER EMAIL", "DNS MX VALID"].map((label, index) => (
        <g key={label} transform={`translate(288 ${70 + index * 36})`}>
          <rect width="134" height="28" rx="5" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.1)" />
          <circle cx="14" cy="14" r="3" fill={index < 3 ? "#E11D2E" : "#FF4757"} />
          <text x="26" y="18" fill="rgba(255,255,255,0.6)" fontSize="7" fontFamily={mono} letterSpacing="1">
            {label}
          </text>
          <text x="120" y="18" fill="rgba(255,71,87,0.8)" fontSize="7" fontFamily={mono}>
            ✓
          </text>
        </g>
      ))}
      <text x="288" y="222" fill="rgba(225,29,46,0.8)" fontSize="7.5" fontFamily={mono} letterSpacing="1.4">
        18 QUALIFIED / 240 SCANNED
      </text>
    </svg>
  );
}

function AssistantArt() {
  const id = useId();
  return (
    <svg viewBox="0 0 440 270" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-orb`}>
          <stop offset="0%" stopColor="#FF4757" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#E11D2E" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#E11D2E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="220" cy="118" r="92" fill={`url(#${id}-orb)`} opacity="0.5" />
      {[34, 56, 78, 100].map((r, index) => (
        <circle
          key={r}
          cx="220"
          cy="118"
          r={r}
          fill="none"
          stroke={index === 1 ? "rgba(255,71,87,0.5)" : "rgba(255,255,255,0.12)"}
          strokeDasharray={index % 2 ? "2 6" : undefined}
        />
      ))}
      <circle cx="220" cy="118" r="24" fill="#0B0B0B" stroke="rgba(225,29,46,0.9)" />
      <circle cx="220" cy="118" r="8" fill="#FF4757" />
      <path d="M220 18 V60" stroke="rgba(255,255,255,0.2)" />
      <path d="M220 176 V220" stroke="rgba(255,255,255,0.2)" />

      <g transform="translate(20 42)">
        <rect width="106" height="34" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
        <text x="12" y="15" fill="rgba(255,255,255,0.35)" fontSize="6.5" fontFamily={mono} letterSpacing="1.2">
          YOU / 09:41
        </text>
        <text x="12" y="26" fill="rgba(255,255,255,0.8)" fontSize="8" fontFamily={mono}>
          “Any new mail?”
        </text>
      </g>
      <g transform="translate(312 152)">
        <rect width="108" height="44" rx="8" fill="rgba(225,29,46,0.1)" stroke="rgba(225,29,46,0.4)" />
        <text x="12" y="16" fill="rgba(255,71,87,0.9)" fontSize="6.5" fontFamily={mono} letterSpacing="1.2">
          JARVIS / TOOL CALL
        </text>
        <text x="12" y="27" fill="rgba(255,255,255,0.85)" fontSize="7" fontFamily={mono}>
          gmail.search(unread)
        </text>
        <text x="12" y="37" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily={mono}>
          3 messages found
        </text>
      </g>

      <g transform="translate(120 232)">
        {Array.from({ length: 24 }).map((_, index) => {
          const height = 6 + Math.abs(Math.sin(index * 1.1)) * 22;
          return (
            <rect
              key={index}
              x={index * 9}
              y={-height / 2}
              width="2.5"
              height={height}
              rx="1.25"
              fill={index % 4 === 0 ? "rgba(255,71,87,0.85)" : "rgba(255,255,255,0.28)"}
            />
          );
        })}
      </g>
      <text x="20" y="26" fill="rgba(255,255,255,0.24)" fontSize="7" fontFamily={mono} letterSpacing="2">
        VOICE / TTS / AGENTIC TOOLS
      </text>
    </svg>
  );
}

function CheckerArt() {
  const id = useId();
  return (
    <svg viewBox="0 0 440 270" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-arc`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E11D2E" />
          <stop offset="100%" stopColor="#FF4757" />
        </linearGradient>
      </defs>
      <g transform="translate(142 132)">
        <circle r="78" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
        <circle
          r="78"
          fill="none"
          stroke={`url(#${id}-arc)`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="392 490"
          transform="rotate(-90)"
        />
        <text textAnchor="middle" y="-4" fill="#fff" fontSize="40" fontFamily="Inter Tight, sans-serif" fontWeight="800">
          82
        </text>
        <text textAnchor="middle" y="20" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily={mono} letterSpacing="2">
          READY %
        </text>
        <text textAnchor="middle" y="48" fill="rgba(255,71,87,0.9)" fontSize="7" fontFamily={mono} letterSpacing="1.4">
          PLACEMENT SCORE
        </text>
      </g>
      <g transform="translate(252 58)">
        <text fill="rgba(255,255,255,0.22)" fontSize="7" fontFamily={mono} letterSpacing="2">
          SKILL SIGNALS
        </text>
        {[
          { label: "DSA", width: 108, tone: "#E11D2E" },
          { label: "AI / ML", width: 132, tone: "#FF4757" },
          { label: "SYSTEMS", width: 84, tone: "rgba(255,255,255,0.3)" },
          { label: "COMMS", width: 118, tone: "#E11D2E" },
        ].map((row, index) => (
          <g key={row.label} transform={`translate(0 ${20 + index * 38})`}>
            <text fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily={mono} letterSpacing="1">
              {row.label}
            </text>
            <rect y="10" width="150" height="3" rx="1.5" fill="rgba(255,255,255,0.08)" />
            <rect y="10" width={row.width} height="3" rx="1.5" fill={row.tone} />
            <text x="158" y="14" fill="rgba(255,255,255,0.3)" fontSize="6.5" fontFamily={mono}>
              {Math.round((row.width / 150) * 100)}
            </text>
          </g>
        ))}
      </g>
      <path d="M24 234 H416" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 5" />
      <text x="24" y="252" fill="rgba(255,255,255,0.28)" fontSize="7" fontFamily={mono} letterSpacing="1.6">
        ASSESS → REPORT → IMPROVE
      </text>
    </svg>
  );
}

function DropArt() {
  const id = useId();
  return (
    <svg viewBox="0 0 440 270" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E11D2E" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E11D2E" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[60, 110, 160, 210].map((y) => (
        <path key={y} d={`M24 ${y} H416`} stroke="rgba(255,255,255,0.08)" strokeDasharray="2 6" />
      ))}
      <path
        d="M24 92 L84 84 L140 118 L198 104 L248 148 L304 138 L360 178 L416 168"
        fill="none"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.5"
      />
      <path
        d="M24 92 L84 84 L140 118 L198 104 L248 148 L304 138 L360 178 L416 168 L416 226 L24 226 Z"
        fill={`url(#${id}-fill)`}
      />
      <path
        d="M24 92 L84 84 L140 118 L198 104 L248 148 L304 138 L360 178 L416 168"
        fill="none"
        stroke="#E11D2E"
        strokeWidth="2"
      />
      {[
        { x: 140, y: 118 },
        { x: 248, y: 148 },
        { x: 360, y: 178 },
      ].map((point) => (
        <g key={point.x}>
          <circle cx={point.x} cy={point.y} r="8" fill="rgba(225,29,46,0.16)" />
          <circle cx={point.x} cy={point.y} r="3.5" fill="#E11D2E" />
        </g>
      ))}
      <g transform="translate(272 34)">
        <rect width="144" height="46" rx="7" fill="#111" stroke="rgba(225,29,46,0.4)" />
        <circle cx="15" cy="15" r="3" fill="#FF4757" />
        <text x="26" y="18" fill="rgba(255,255,255,0.8)" fontSize="7" fontFamily={mono}>
          PRICE DROP — 22%
        </text>
        <text x="14" y="34" fill="rgba(255,255,255,0.35)" fontSize="6.5" fontFamily={mono}>
          alert sent · idempotent
        </text>
      </g>
      <text x="24" y="30" fill="rgba(255,255,255,0.22)" fontSize="7" fontFamily={mono} letterSpacing="2">
        WATCH / SCHEDULE / NOTIFY
      </text>
    </svg>
  );
}

function StockArt() {
  const id = useId();
  const candles = [
    { x: 40, y: 136, h: 54, up: false },
    { x: 74, y: 112, h: 42, up: true },
    { x: 108, y: 124, h: 58, up: false },
    { x: 142, y: 94, h: 40, up: true },
    { x: 176, y: 104, h: 46, up: false },
    { x: 210, y: 76, h: 38, up: true },
    { x: 244, y: 88, h: 52, up: false },
    { x: 278, y: 58, h: 36, up: true },
    { x: 312, y: 70, h: 44, up: false },
    { x: 346, y: 40, h: 32, up: true },
    { x: 380, y: 52, h: 40, up: false },
  ];
  return (
    <svg viewBox="0 0 440 270" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-trend`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E11D2E" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#FF4757" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {[60, 100, 140, 180, 220].map((y) => (
        <path key={y} d={`M24 ${y} H416`} stroke="rgba(255,255,255,0.07)" strokeDasharray="2 6" />
      ))}
      {candles.map((candle) => (
        <g key={candle.x}>
          <path d={`M${candle.x + 10} ${candle.y - 10} V${candle.y + candle.h + 10}`} stroke="rgba(255,255,255,0.22)" />
          <rect
            x={candle.x}
            y={candle.y}
            width="20"
            height={candle.h}
            rx="2"
            fill={candle.up ? "rgba(225,29,46,0.75)" : "rgba(255,255,255,0.22)"}
            stroke={candle.up ? "#FF4757" : "rgba(255,255,255,0.3)"}
          />
        </g>
      ))}
      <path
        d="M50 164 L84 138 L118 156 L152 118 L186 132 L220 100 L254 122 L288 84 L322 100 L356 64 L390 80"
        fill="none"
        stroke={`url(#${id}-trend)`}
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <g transform="translate(24 24)">
        <rect width="180" height="38" rx="6" fill="rgba(11,11,11,0.9)" stroke="rgba(255,255,255,0.12)" />
        <text x="12" y="16" fill="rgba(255,255,255,0.35)" fontSize="6.5" fontFamily={mono} letterSpacing="1.4">
          LSTM × RANDOM FOREST
        </text>
        <text x="12" y="29" fill="rgba(255,71,87,0.95)" fontSize="8" fontFamily={mono}>
          ▲ 4.82% · CONF 0.87
        </text>
      </g>
      <text x="24" y="250" fill="rgba(255,255,255,0.22)" fontSize="7" fontFamily={mono} letterSpacing="2">
        FORECAST / ALERT / EXPORT
      </text>
    </svg>
  );
}

export function ProjectVisual({ type, className }: { type: Project["visual"]; className?: string }) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-coal", className)}>
      <div className="project-visual absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/3 h-56 w-56 rounded-full bg-crimson/15 blur-[70px]"
      />
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5">
        {type === "rag" && <RagArt />}
        {type === "radar" && <RadarArt />}
        {type === "assistant" && <AssistantArt />}
        {type === "checker" && <CheckerArt />}
        {type === "drop" && <DropArt />}
        {type === "stock" && <StockArt />}
      </div>
      <span className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[0.45rem] uppercase tracking-[0.2em] text-white/25">
        <span>System diagram</span>
        <span>Fig. {type}</span>
      </span>
    </div>
  );
}
