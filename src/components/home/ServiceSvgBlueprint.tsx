import React from 'react';

interface ServiceSvgBlueprintProps {
  serviceId: string;
  isHovered: boolean;
}

export const ServiceSvgBlueprint: React.FC<ServiceSvgBlueprintProps> = ({
  serviceId,
  isHovered,
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-500">
      <svg
        className="w-full h-full"
        viewBox="0 0 600 375"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="cyanGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00b4d8" stopOpacity={isHovered ? '0.85' : '0.4'} />
            <stop offset="100%" stopColor="#023e8a" stopOpacity={isHovered ? '0.4' : '0.1'} />
          </linearGradient>
          <linearGradient id="amberGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity={isHovered ? '0.9' : '0.5'} />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
          </linearGradient>
          <filter id="neonFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Global Blueprint Grid Accent */}
        <g opacity={isHovered ? '0.35' : '0.18'} className="transition-opacity duration-300">
          <line x1="30" y1="30" x2="570" y2="30" stroke="#00b4d8" strokeWidth="0.75" strokeDasharray="4 4" />
          <line x1="30" y1="345" x2="570" y2="345" stroke="#00b4d8" strokeWidth="0.75" strokeDasharray="4 4" />
          <line x1="30" y1="30" x2="30" y2="345" stroke="#00b4d8" strokeWidth="0.75" strokeDasharray="4 4" />
          <line x1="570" y1="30" x2="570" y2="345" stroke="#00b4d8" strokeWidth="0.75" strokeDasharray="4 4" />
          {/* Corner Target Reticles */}
          <circle cx="30" cy="30" r="3" fill="#00b4d8" />
          <circle cx="570" cy="30" r="3" fill="#00b4d8" />
          <circle cx="30" cy="345" r="3" fill="#00b4d8" />
          <circle cx="570" cy="345" r="3" fill="#00b4d8" />
        </g>

        {/* Service-Specific High-Class Vector Blueprints */}
        {serviceId === 'web-design-dev' && (
          <g filter="url(#neonFilter)">
            {/* Browser Frame */}
            <rect
              x="120"
              y="60"
              width="360"
              height="240"
              rx="12"
              stroke="#00b4d8"
              strokeWidth={isHovered ? '2' : '1.2'}
              strokeOpacity={isHovered ? '0.9' : '0.5'}
              fill="rgba(2, 62, 138, 0.05)"
            />
            {/* Window Dots */}
            <circle cx="145" cy="80" r="4" fill="#ef4444" opacity="0.8" />
            <circle cx="160" cy="80" r="4" fill="#f59e0b" opacity="0.8" />
            <circle cx="175" cy="80" r="4" fill="#10b981" opacity="0.8" />
            {/* Address Bar */}
            <rect x="200" y="72" width="200" height="16" rx="4" fill="#00b4d8" fillOpacity="0.15" />
            {/* Code Brackets Vector */}
            <path
              d="M 230 150 L 190 180 L 230 210"
              stroke="#00b4d8"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 370 150 L 410 180 L 370 210"
              stroke="#00b4d8"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 315 140 L 285 220"
              stroke="#38bdf8"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Floating DOM Component Rects */}
            <rect x="150" y="240" width="80" height="30" rx="6" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <rect x="260" y="240" width="80" height="30" rx="6" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <rect x="370" y="240" width="80" height="30" rx="6" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          </g>
        )}

        {serviceId === 'custom-software' && (
          <g filter="url(#neonFilter)">
            {/* Distributed Architecture Diagram */}
            {/* Central Bus */}
            <path d="M 120 185 L 480 185" stroke="#00b4d8" strokeWidth="2" strokeDasharray={isHovered ? '6 4' : 'none'} opacity="0.8" />
            {/* Node 1: Client API */}
            <rect x="100" y="155" width="60" height="60" rx="10" stroke="#00b4d8" strokeWidth="2" fill="rgba(0,180,216,0.1)" />
            <text x="130" y="190" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace">API</text>
            {/* Node 2: Microservice Engine */}
            <circle cx="300" cy="185" r="45" stroke="#38bdf8" strokeWidth="2.5" fill="rgba(2,62,138,0.2)" />
            <circle cx="300" cy="185" r="28" stroke="#00b4d8" strokeWidth="1.5" strokeDasharray="4 2" />
            <text x="300" y="190" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace">CORE</text>
            {/* Node 3: Database Storage */}
            <rect x="440" y="150" width="65" height="70" rx="8" stroke="#00b4d8" strokeWidth="2" fill="rgba(0,180,216,0.1)" />
            <path d="M 440 168 C 440 168 472 176 505 168" stroke="#00b4d8" strokeWidth="1.5" />
            <path d="M 440 186 C 440 186 472 194 505 186" stroke="#00b4d8" strokeWidth="1.5" />
            <text x="472" y="212" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">SQL/DB</text>
            {/* Top & Bottom Satellite Nodes */}
            <line x1="300" y1="140" x2="300" y2="80" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="300" cy="70" r="12" stroke="#38bdf8" strokeWidth="1.5" fill="rgba(0,180,216,0.1)" />
            <line x1="300" y1="230" x2="300" y2="290" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="300" cy="300" r="12" stroke="#38bdf8" strokeWidth="1.5" fill="rgba(0,180,216,0.1)" />
          </g>
        )}

        {serviceId === 'mobile-app-development' && (
          <g filter="url(#neonFilter)">
            {/* Mobile Device Wireframe */}
            <rect x="220" y="55" width="160" height="270" rx="28" stroke="#00b4d8" strokeWidth="2.5" fill="rgba(2,62,138,0.1)" />
            {/* Notch / Speaker */}
            <rect x="270" y="68" width="60" height="6" rx="3" fill="#38bdf8" opacity="0.8" />
            {/* App UI Screen Wireframe */}
            <rect x="238" y="90" width="124" height="60" rx="10" stroke="#38bdf8" strokeWidth="1" fill="rgba(0,180,216,0.15)" />
            <rect x="238" y="160" width="56" height="50" rx="8" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 2" />
            <rect x="306" y="160" width="56" height="50" rx="8" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 2" />
            <rect x="238" y="220" width="124" height="40" rx="8" stroke="#38bdf8" strokeWidth="1" fill="rgba(0,180,216,0.1)" />
            {/* Home Indicator */}
            <line x1="275" y1="310" x2="325" y2="310" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            {/* Touch Ripple Waves */}
            <circle cx="300" cy="190" r={isHovered ? '45' : '30'} stroke="#00b4d8" strokeWidth="1" opacity={isHovered ? '0.7' : '0.3'} />
            <circle cx="300" cy="190" r={isHovered ? '65' : '45'} stroke="#38bdf8" strokeWidth="0.75" strokeDasharray="4 4" opacity={isHovered ? '0.5' : '0.2'} />
          </g>
        )}

        {serviceId === 'ai-business-systems' && (
          <g filter="url(#neonFilter)">
            {/* Synaptic AI Neural Matrix */}
            <circle cx="300" cy="187" r="35" stroke="#38bdf8" strokeWidth="2" fill="rgba(0,180,216,0.2)" />
            <circle cx="300" cy="187" r="18" fill="#00b4d8" opacity="0.8" />
            <text x="300" y="191" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="monospace">LLM</text>
            
            {/* Connecting Synapses */}
            <line x1="300" y1="152" x2="220" y2="100" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray={isHovered ? '4 2' : 'none'} />
            <line x1="300" y1="152" x2="380" y2="100" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray={isHovered ? '4 2' : 'none'} />
            <line x1="265" y1="187" x2="160" y2="187" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="335" y1="187" x2="440" y2="187" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="300" y1="222" x2="220" y2="275" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray={isHovered ? '4 2' : 'none'} />
            <line x1="300" y1="222" x2="380" y2="275" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray={isHovered ? '4 2' : 'none'} />

            {/* Outer Neural Clusters */}
            <circle cx="220" cy="100" r="14" stroke="#00b4d8" strokeWidth="1.5" fill="rgba(0,180,216,0.15)" />
            <circle cx="380" cy="100" r="14" stroke="#00b4d8" strokeWidth="1.5" fill="rgba(0,180,216,0.15)" />
            <circle cx="160" cy="187" r="14" stroke="#00b4d8" strokeWidth="1.5" fill="rgba(0,180,216,0.15)" />
            <circle cx="440" cy="187" r="14" stroke="#00b4d8" strokeWidth="1.5" fill="rgba(0,180,216,0.15)" />
            <circle cx="220" cy="275" r="14" stroke="#00b4d8" strokeWidth="1.5" fill="rgba(0,180,216,0.15)" />
            <circle cx="380" cy="275" r="14" stroke="#00b4d8" strokeWidth="1.5" fill="rgba(0,180,216,0.15)" />

            {/* Neural Pulsing Ring */}
            <circle cx="300" cy="187" r={isHovered ? '80' : '65'} stroke="#00b4d8" strokeWidth="0.75" strokeDasharray="5 5" opacity="0.4" />
          </g>
        )}

        {serviceId === 'digital-marketing' && (
          <g filter="url(#neonFilter)">
            {/* Conversion Growth Curve & Analytics Funnel */}
            <path
              d="M 120 280 Q 220 270 290 200 T 480 80"
              stroke="#00b4d8"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Gradient Fill under Curve */}
            <path
              d="M 120 280 Q 220 270 290 200 T 480 80 L 480 290 L 120 290 Z"
              fill="url(#cyanGlow)"
              opacity="0.25"
            />
            {/* Data Points on Curve */}
            <circle cx="120" cy="280" r="5" fill="#38bdf8" />
            <circle cx="250" cy="245" r="5" fill="#38bdf8" />
            <circle cx="350" cy="165" r="5" fill="#38bdf8" />
            <circle cx="480" cy="80" r="7" fill="#ffffff" stroke="#00b4d8" strokeWidth="2.5" />
            {/* Target Reticle at Apex */}
            <circle cx="480" cy="80" r="18" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
            {/* Growth Arrow Head */}
            <polygon points="480,68 495,85 478,88" fill="#38bdf8" />
            <text x="495" y="72" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">+450% ROI</text>
          </g>
        )}

        {serviceId === 'seo-growth' && (
          <g filter="url(#neonFilter)">
            {/* Radar Sweep & Search Rank Index */}
            <circle cx="300" cy="187" r="110" stroke="#00b4d8" strokeWidth="1" opacity="0.3" />
            <circle cx="300" cy="187" r="75" stroke="#00b4d8" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5" />
            <circle cx="300" cy="187" r="40" stroke="#38bdf8" strokeWidth="2" opacity="0.7" />
            {/* Radar Crosshairs */}
            <line x1="160" y1="187" x2="440" y2="187" stroke="#00b4d8" strokeWidth="1" opacity="0.4" />
            <line x1="300" y1="60" x2="300" y2="315" stroke="#00b4d8" strokeWidth="1" opacity="0.4" />
            {/* Target Node: Rank #1 */}
            <circle cx="340" cy="130" r="16" fill="rgba(0,180,216,0.3)" stroke="#38bdf8" strokeWidth="2" />
            <text x="340" y="134" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="extrabold" fontFamily="monospace">#1</text>
            {/* Search Query Bar Simulation */}
            <rect x="180" y="275" width="240" height="30" rx="15" stroke="#38bdf8" strokeWidth="1.5" fill="rgba(2,62,138,0.2)" />
            <circle cx="202" cy="290" r="5" stroke="#00b4d8" strokeWidth="1.5" />
            <line x1="206" y1="294" x2="212" y2="300" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round" />
            <text x="225" y="294" fill="#94a3b8" fontSize="10" fontFamily="monospace">google.com/search?q=usolve</text>
          </g>
        )}

        {serviceId === 'ecommerce-solutions' && (
          <g filter="url(#neonFilter)">
            {/* Digital Storefront Cube & SSL Lock */}
            {/* Isometric Store Platform */}
            <polygon points="300,100 450,170 300,240 150,170" stroke="#00b4d8" strokeWidth="2" fill="rgba(0,180,216,0.12)" />
            <polygon points="150,170 300,240 300,310 150,240" stroke="#38bdf8" strokeWidth="1.5" fill="rgba(2,62,138,0.25)" />
            <polygon points="450,170 300,240 300,310 450,240" stroke="#00b4d8" strokeWidth="1.5" fill="rgba(0,180,216,0.08)" />
            {/* Secure Lock Vector */}
            <rect x="282" y="150" width="36" height="30" rx="6" stroke="#38bdf8" strokeWidth="2" fill="rgba(0,180,216,0.3)" />
            <path d="M 290 150 L 290 140 C 290 132 310 132 310 140 L 310 150" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="300" cy="165" r="3" fill="#ffffff" />
            {/* 1-Click Checkout Stream */}
            <path d="M 170 120 L 240 150" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M 430 120 L 360 150" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
          </g>
        )}

        {serviceId === 'graphic-branding' && (
          <g filter="url(#neonFilter)">
            {/* Fibonacci Golden Spiral & Vector Pen Bezier Paths */}
            <path
              d="M 180 270 C 180 150 280 80 400 80 C 470 80 500 130 500 190 C 500 240 460 270 420 270 C 390 270 370 250 370 230 C 370 215 380 205 390 205"
              stroke="#00b4d8"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={isHovered ? 'none' : '8 4'}
            />
            {/* Vector Pen Anchor Points */}
            <circle cx="180" cy="270" r="5" stroke="#38bdf8" strokeWidth="2" fill="#070D18" />
            <circle cx="400" cy="80" r="5" stroke="#38bdf8" strokeWidth="2" fill="#070D18" />
            <circle cx="500" cy="190" r="5" stroke="#38bdf8" strokeWidth="2" fill="#070D18" />
            <circle cx="420" cy="270" r="5" stroke="#38bdf8" strokeWidth="2" fill="#070D18" />
            {/* Control Tangent Handles */}
            <line x1="360" y1="80" x2="440" y2="80" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="360" cy="80" r="3" fill="#38bdf8" />
            <circle cx="440" cy="80" r="3" fill="#38bdf8" />
            {/* Color Balance Quadrant */}
            <circle cx="210" cy="130" r="22" stroke="#38bdf8" strokeWidth="1.5" fill="none" opacity="0.6" />
            <circle cx="225" cy="140" r="18" stroke="#00b4d8" strokeWidth="1.5" fill="none" opacity="0.6" />
          </g>
        )}
      </svg>
    </div>
  );
};
