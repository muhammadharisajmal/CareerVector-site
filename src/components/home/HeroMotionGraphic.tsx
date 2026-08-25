'use client';

import React, { useState } from 'react';

export function HeroMotionGraphic() {
  const [activePath, setActivePath] = useState<string | null>(null);

  return (
    <div className="relative w-full aspect-square max-w-[480px] mx-auto flex items-center justify-center p-4">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 via-indigo-500/10 to-transparent rounded-full blur-3xl animate-pulse-glow" />

      {/* Main SVG Motion Graphic */}
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full relative z-10 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Node Glow Filter */}
          <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Central Radial Gradient */}
          <radialGradient id="center-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
          </radialGradient>

          {/* Path Gradient */}
          <linearGradient id="line-grad-1" x1="50" y1="80" x2="200" y2="200">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>

          <linearGradient id="line-grad-2" x1="350" y1="90" x2="200" y2="200">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>

          <linearGradient id="line-grad-3" x1="80" y1="330" x2="200" y2="200">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>

          <linearGradient id="line-grad-4" x1="320" y1="320" x2="200" y2="200">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Orbit Rings */}
        <circle
          cx="200"
          cy="200"
          r="140"
          stroke="#1E293B"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="opacity-40 animate-orbit-spin origin-center"
        />
        <circle
          cx="200"
          cy="200"
          r="95"
          stroke="#334155"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          className="opacity-30"
        />

        {/* Outer Directional Connectors (SVG Paths with Dash Animations) */}

        {/* Path 1: SKILLS -> CAREER (Top Left) */}
        <path
          d="M 70 90 Q 120 120 200 200"
          stroke="url(#line-grad-1)"
          strokeWidth={activePath === 'skills' ? '3' : '2'}
          strokeDasharray="6 6"
          className="transition-all duration-300 animate-dash-flow"
        />
        
        {/* Path 2: ROADMAP -> CAREER (Top Right) */}
        <path
          d="M 330 90 Q 280 130 200 200"
          stroke="url(#line-grad-2)"
          strokeWidth={activePath === 'roadmap' ? '3' : '2'}
          strokeDasharray="6 6"
          className="transition-all duration-300 animate-dash-flow"
        />

        {/* Path 3: GUIDES -> CAREER (Bottom Left) */}
        <path
          d="M 80 310 Q 140 270 200 200"
          stroke="url(#line-grad-3)"
          strokeWidth={activePath === 'guides' ? '3' : '2'}
          strokeDasharray="6 6"
          className="transition-all duration-300 animate-dash-flow"
        />

        {/* Path 4: MASTERY -> CAREER (Bottom Right) */}
        <path
          d="M 320 310 Q 260 270 200 200"
          stroke="url(#line-grad-4)"
          strokeWidth={activePath === 'mastery' ? '3' : '2'}
          strokeDasharray="6 6"
          className="transition-all duration-300 animate-dash-flow"
        />

        {/* Moving Particles traveling along paths */}
        <circle cx="0" cy="0" r="3.5" fill="#38BDF8" className="filter drop-shadow">
          <animateMotion
            path="M 70 90 Q 120 120 200 200"
            dur="4s"
            repeatCount="indefinite"
          />
        </circle>

        <circle cx="0" cy="0" r="3.5" fill="#A78BFA">
          <animateMotion
            path="M 330 90 Q 280 130 200 200"
            dur="5s"
            repeatCount="indefinite"
          />
        </circle>

        <circle cx="0" cy="0" r="3.5" fill="#34D399">
          <animateMotion
            path="M 80 310 Q 140 270 200 200"
            dur="4.5s"
            repeatCount="indefinite"
          />
        </circle>

        <circle cx="0" cy="0" r="3.5" fill="#FBBF24">
          <animateMotion
            path="M 320 310 Q 260 270 200 200"
            dur="3.8s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Central Pulse Halo */}
        <circle
          cx="200"
          cy="200"
          r="65"
          fill="url(#center-grad)"
          className="animate-pulse-glow origin-center"
        />

        {/* Central Destination Node (CAREER) */}
        <g className="cursor-pointer group">
          <circle
            cx="200"
            cy="200"
            r="44"
            fill="#0F172A"
            stroke="#2563EB"
            strokeWidth="2.5"
            filter="url(#glow-filter)"
            className="transition-all duration-300 group-hover:stroke-blue-400"
          />
          <circle cx="200" cy="200" r="36" fill="#1E293B" />
          
          {/* Directional Vector Arrow Icon */}
          <path
            d="M 192 208 L 200 192 L 208 208"
            stroke="#60A5FA"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="200"
            y="218"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="10"
            fontWeight="800"
            letterSpacing="1.5"
          >
            CAREER
          </text>
        </g>

        {/* Node 1: SKILLS (Top Left) */}
        <g
          className="cursor-pointer transition-transform hover:scale-110"
          onMouseEnter={() => setActivePath('skills')}
          onMouseLeave={() => setActivePath(null)}
        >
          <circle
            cx="70"
            cy="90"
            r="26"
            fill="#090D16"
            stroke="#06B6D4"
            strokeWidth="2"
            filter="url(#glow-filter)"
          />
          <circle cx="70" cy="90" r="20" fill="#164E63" />
          <text x="70" y="93" textAnchor="middle" fill="#E0F2FE" fontSize="9" fontWeight="700" letterSpacing="0.8">
            SKILLS
          </text>
        </g>

        {/* Node 2: ROADMAP (Top Right) */}
        <g
          className="cursor-pointer transition-transform hover:scale-110"
          onMouseEnter={() => setActivePath('roadmap')}
          onMouseLeave={() => setActivePath(null)}
        >
          <circle
            cx="330"
            cy="90"
            r="26"
            fill="#090D16"
            stroke="#8B5CF6"
            strokeWidth="2"
            filter="url(#glow-filter)"
          />
          <circle cx="330" cy="90" r="20" fill="#4C1D95" />
          <text x="330" y="93" textAnchor="middle" fill="#F3E8FF" fontSize="8.5" fontWeight="700" letterSpacing="0.8">
            ROADMAP
          </text>
        </g>

        {/* Node 3: GUIDES (Bottom Left) */}
        <g
          className="cursor-pointer transition-transform hover:scale-110"
          onMouseEnter={() => setActivePath('guides')}
          onMouseLeave={() => setActivePath(null)}
        >
          <circle
            cx="80"
            cy="310"
            r="26"
            fill="#090D16"
            stroke="#10B981"
            strokeWidth="2"
            filter="url(#glow-filter)"
          />
          <circle cx="80" cy="310" r="20" fill="#064E3B" />
          <text x="80" y="313" textAnchor="middle" fill="#D1FAE5" fontSize="9" fontWeight="700" letterSpacing="0.8">
            GUIDES
          </text>
        </g>

        {/* Node 4: OPPORTUNITY / ACTION (Bottom Right) */}
        <g
          className="cursor-pointer transition-transform hover:scale-110"
          onMouseEnter={() => setActivePath('mastery')}
          onMouseLeave={() => setActivePath(null)}
        >
          <circle
            cx="320"
            cy="310"
            r="26"
            fill="#090D16"
            stroke="#F59E0B"
            strokeWidth="2"
            filter="url(#glow-filter)"
          />
          <circle cx="320" cy="310" r="20" fill="#78350F" />
          <text x="320" y="313" textAnchor="middle" fill="#FEF3C7" fontSize="7.5" fontWeight="700" letterSpacing="0.5">
            OPPORTUNITY
          </text>
        </g>
      </svg>
    </div>
  );
}
