import Link from "next/link";
import { BookOpen, CodeXml, Flag, Route } from "lucide-react";

const points = [
  ["Skills", "/skills", CodeXml],
  ["Roadmap", "/roadmaps", Route],
  ["Guides", "/guides", BookOpen],
  ["Opportunity", "/careers", Flag],
] as const;

export function HeroMotionGraphic() {
  return (
    <div className="compass">
      <svg viewBox="0 0 500 410" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="bloom">
            <stop stopColor="#4564ef" stopOpacity=".6" />
            <stop offset="1" stopColor="#3924bb" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dial" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#8dafff" />
            <stop offset=".5" stopColor="#5044be" />
            <stop offset="1" stopColor="#45e7d3" />
          </linearGradient>
          <linearGradient id="needle" x2=".8" y2="1">
            <stop stopColor="#f4ffff" />
            <stop offset=".55" stopColor="#62e8ff" />
            <stop offset="1" stopColor="#6179fe" />
          </linearGradient>
        </defs>
        <g transform="translate(250 205)">
          <circle r="240" fill="url(#bloom)" />
          <g stroke="url(#dial)">
            <circle r="191" opacity=".35" />
            <circle r="163" strokeDasharray="1 6" strokeWidth="3" />
            <circle r="142" opacity=".5" />
            <circle r="117" strokeWidth="1.5" />
            <circle r="98" strokeDasharray="1 4" strokeWidth="6" opacity=".7" />
            <path
              d="M-220 0H220M0-200V200"
              stroke="#c5d7ff"
              opacity=".26"
              strokeDasharray="3 6"
            />
            <ellipse rx="238" ry="134" transform="rotate(-29)" opacity=".65" />
          </g>
          {[0, 90, 180, 270].map((a) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              fill="#abcaff"
              d="M0 -109l4 14h-8Z"
            />
          ))}
          <g className="orbit" fill="#8ffbff">
            <circle cx="142" r="4" />
            <circle cx="-142" r="4" />
            <circle cx="142" r="10" fillOpacity=".18" />
            <circle cx="-142" r="10" fillOpacity=".18" />
          </g>
          <g className="pointer">
            <path
              d="M-66 66L-23 -23 66 -66 24 24Z"
              fill="#5542dd"
              stroke="#b7b3ff"
            />
            <path d="M-66 66L-23 -23 0 0Z" fill="#9c90ff" />
            <path d="M-23 -23L66 -66 24 24Z" fill="url(#needle)" />
            <path d="M-23 -23L66 -66 0 0Z" fill="#ecfeff" />
            <circle r="13" fill="#141c51" stroke="white" strokeWidth="2" />
            <circle r="5" fill="#82e8fc" />
          </g>
        </g>
      </svg>
      <Link className="dial-label" href="/quiz">
        Career
      </Link>
      {points.map(([name, href, Icon]) => (
        <Link key={name} href={href} className="pin">
          <Icon size={17} aria-hidden />
          {name}
        </Link>
      ))}
    </div>
  );
}
