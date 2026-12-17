// Mini specimen visuals for the "What I do" cards.
// Each is a self-contained, decorative diagram rendered with the design tokens.

export function SystemsVisual() {
  return (
    <div className="font-mono">
      <div className="flex gap-[2.5px] border-b border-rule pb-[3px] mb-1">
        <i className="block w-[3.5px] h-[3.5px] rounded-full bg-rule" />
        <i className="block w-[3.5px] h-[3.5px] rounded-full bg-rule" />
        <i className="block w-[3.5px] h-[3.5px] rounded-full bg-accent" />
      </div>
      <div className="grid grid-cols-[1fr_2.2fr] gap-[3px] mb-[5px]">
        <div className="h-5 bg-paper border border-rule" />
        <div className="h-5 bg-paper border border-rule" />
      </div>
      <div className="flex items-center justify-between gap-[3px] text-[0.52rem] text-ink-muted">
        <span className="flex-1 text-center py-[2px] px-[3px] bg-paper border border-rule whitespace-nowrap transition-colors group-hover/card:border-accent group-hover/card:text-ink">
          Server Logic
        </span>
        <span>→</span>
        <span className="flex-1 text-center py-[2px] px-[3px] bg-paper border border-rule whitespace-nowrap transition-colors group-hover/card:border-accent group-hover/card:text-ink">
          Database
        </span>
      </div>
    </div>
  );
}

export function AgentsVisual() {
  return (
    <div className="n8n-canvas">
      <svg viewBox="0 0 248 96" preserveAspectRatio="xMidYMid meet" fill="none">
        <line x1="34" y1="30" x2="60" y2="30" stroke="#1d1c19" strokeWidth="1.1" />
        <line x1="138" y1="30" x2="164" y2="30" stroke="#1d1c19" strokeWidth="1.1" />
        <path d="M 188 26 C 202 26, 202 15, 216 15" stroke="#1d1c19" strokeWidth="1.1" />
        <path d="M 188 34 C 202 34, 202 45, 216 45" stroke="#9b4328" strokeWidth="1.1" />

        <path className="n8n-pulse" d="M 78 46 C 78 60, 68 58, 68 68" stroke="#8a8478" strokeWidth="1" strokeDasharray="2.5 2" />
        <path className="n8n-pulse" d="M 99 46 L 99 68" stroke="#8a8478" strokeWidth="1" strokeDasharray="2.5 2" />
        <path className="n8n-pulse" d="M 120 46 C 120 60, 130 58, 130 68" stroke="#9b4328" strokeWidth="1" strokeDasharray="2.5 2" />

        <path d="M 20 18 H 34 V 42 H 20 A 12 12 0 0 1 20 18 Z" fill="#f6f4ef" stroke="#1d1c19" strokeWidth="1.1" />
        <polyline points="23,25 19,31 23,31 20,36" stroke="#9b4328" strokeWidth="1.2" fill="none" />

        <rect x="60" y="14" width="78" height="32" rx="3" fill="#f6f4ef" stroke="#1d1c19" strokeWidth="1.2" />
        <rect x="67" y="24" width="11" height="9" rx="1.5" stroke="#9b4328" strokeWidth="1" fill="#fbfaf7" />
        <circle cx="70.5" cy="28.5" r="0.9" fill="#9b4328" />
        <circle cx="74.5" cy="28.5" r="0.9" fill="#9b4328" />
        <text x="83" y="32" fill="#1d1c19" fontSize="8.2" fontFamily="IBM Plex Mono, monospace" fontWeight="500">AI Agent</text>

        <circle cx="78" cy="46" r="1.8" fill="#1d1c19" />
        <circle cx="99" cy="46" r="1.8" fill="#1d1c19" />
        <circle cx="120" cy="46" r="1.8" fill="#9b4328" />

        <circle cx="68" cy="78" r="10" fill="#f6f4ef" stroke="#1d1c19" strokeWidth="1" />
        <text x="68" y="80.5" textAnchor="middle" fill="#666159" fontSize="5.5" fontFamily="IBM Plex Mono, monospace">LLM</text>

        <circle cx="99" cy="78" r="10" fill="#f6f4ef" stroke="#1d1c19" strokeWidth="1" />
        <text x="99" y="80.5" textAnchor="middle" fill="#666159" fontSize="5.5" fontFamily="IBM Plex Mono, monospace">Mem</text>

        <circle cx="130" cy="78" r="10" fill="#f6f4ef" stroke="#9b4328" strokeWidth="1.1" />
        <text x="130" y="80.5" textAnchor="middle" fill="#9b4328" fontSize="5.5" fontFamily="IBM Plex Mono, monospace">Tool</text>

        <rect x="164" y="18" width="24" height="24" rx="3" fill="#f6f4ef" stroke="#1d1c19" strokeWidth="1.1" />
        <path d="M 176 23 V 37 M 176 27 H 182 M 176 32 H 170" stroke="#9b4328" strokeWidth="1.2" />

        <rect x="216" y="6" width="22" height="18" rx="3" fill="#f6f4ef" stroke="#1d1c19" strokeWidth="1" />
        <rect x="221" y="11" width="12" height="8" rx="1" fill="#ece8de" />

        <rect x="216" y="36" width="22" height="18" rx="3" fill="#f6f4ef" stroke="#9b4328" strokeWidth="1" />
        <rect x="221" y="41" width="12" height="8" rx="1" fill="#ece8de" />

        <circle cx="34" cy="30" r="1.8" fill="#1d1c19" />
        <circle cx="60" cy="30" r="1.8" fill="#1d1c19" />
        <circle cx="138" cy="30" r="1.8" fill="#1d1c19" />
        <circle cx="164" cy="30" r="1.8" fill="#1d1c19" />
      </svg>
    </div>
  );
}

export function DataVisual() {
  return (
    <div className="font-mono">
      <div className="flex justify-between items-baseline mb-[0.4rem]">
        <strong className="text-[0.72rem] font-medium">SELECT metrics</strong>
        <span className="text-accent text-[0.62rem]">+24.8%</span>
      </div>
      <div className="flex items-end gap-1 h-[34px]">
        <i className="block flex-1 bg-rule h-[38%]" />
        <i className="block flex-1 bg-rule h-[56%]" />
        <i className="block flex-1 bg-accent h-[76%] transition-all duration-300 group-hover/card:h-[95%]" />
        <i className="block flex-1 bg-rule h-[48%]" />
        <i className="block flex-1 bg-accent h-[84%] transition-all duration-300 group-hover/card:h-[95%]" />
        <i className="block flex-1 bg-rule h-[64%]" />
      </div>
    </div>
  );
}

export function InfrastructureVisual() {
  return (
    <div className="font-mono">
      <div className="flex justify-between text-[0.5rem] text-ink-muted border-b border-rule pb-[3px] mb-[5px]">
        <span>git: main → cluster</span>
        <b className="text-accent font-medium">3/3 pods ✓</b>
      </div>
      <svg viewBox="0 0 220 42" width="100%" fill="none" className="block">
        {/* Pipeline track */}
        <line x1="16" y1="16" x2="112" y2="16" stroke="#1d1c19" strokeWidth="1.1" />
        <polyline points="108,13 113,16 108,19" stroke="#9b4328" strokeWidth="1.1" fill="none" />

        <circle cx="16" cy="16" r="5.5" fill="#fbfaf7" stroke="#1d1c19" strokeWidth="1" />
        <polyline points="14,16 15.5,17.5 18.2,14.5" stroke="#1d1c19" strokeWidth="1" />
        <text x="16" y="32" textAnchor="middle" fill="#666159" fontSize="6.2" fontFamily="IBM Plex Mono">push</text>

        <circle cx="54" cy="16" r="5.5" fill="#fbfaf7" stroke="#1d1c19" strokeWidth="1" />
        <polyline points="52,16 53.5,17.5 56.2,14.5" stroke="#1d1c19" strokeWidth="1" />
        <text x="54" y="32" textAnchor="middle" fill="#666159" fontSize="6.2" fontFamily="IBM Plex Mono">build</text>

        <circle cx="92" cy="16" r="5.5" fill="#9b4328" stroke="#9b4328" strokeWidth="1" />
        <polyline points="90,16 91.5,17.5 94.2,14.5" stroke="#fbfaf7" strokeWidth="1.1" />
        <text x="92" y="32" textAnchor="middle" fill="#9b4328" fontSize="6.2" fontFamily="IBM Plex Mono">deploy</text>

        {/* Cluster */}
        <rect x="118" y="2" width="100" height="38" rx="2" stroke="#c9c3b6" strokeDasharray="3 2" fill="#f6f4ef" />
        <polygon points="142,8 156,14 142,20 128,14" fill="#fbfaf7" stroke="#1d1c19" strokeWidth="1" />
        <polygon points="128,14 142,20 142,32 128,26" fill="#ece8de" stroke="#1d1c19" strokeWidth="1" />
        <polygon points="156,14 142,20 142,32 156,26" fill="#fbfaf7" stroke="#9b4328" strokeWidth="1" />

        <rect x="164" y="7" width="46" height="8" rx="1.5" fill="#fbfaf7" stroke="#1d1c19" strokeWidth="0.9" />
        <circle cx="170" cy="11" r="1.5" fill="#9b4328" />
        <text x="175" y="13" fill="#1d1c19" fontSize="5.5" fontFamily="IBM Plex Mono">pod-01</text>

        <rect x="164" y="17" width="46" height="8" rx="1.5" fill="#fbfaf7" stroke="#1d1c19" strokeWidth="0.9" />
        <circle cx="170" cy="21" r="1.5" fill="#9b4328" />
        <text x="175" y="23" fill="#1d1c19" fontSize="5.5" fontFamily="IBM Plex Mono">pod-02</text>

        <rect x="164" y="27" width="46" height="8" rx="1.5" fill="#fbfaf7" stroke="#9b4328" strokeWidth="0.9" />
        <circle cx="170" cy="31" r="1.5" fill="#9b4328" />
        <text x="175" y="33" fill="#9b4328" fontSize="5.5" fontFamily="IBM Plex Mono">pod-03</text>
      </svg>
    </div>
  );
}
