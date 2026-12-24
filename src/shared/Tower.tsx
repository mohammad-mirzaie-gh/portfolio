import type { CSSProperties } from "react";

export const LAYERS = [
  { name: "Interface", text: "React and Next.js front-ends that stay fast and accessible.", tech: "React · Next.js · Tailwind" },
  { name: "API", text: "Clear contracts, validated input, consistent errors.", tech: "REST · GraphQL · gRPC · WebSocket" },
  { name: "Services", text: "Business rules in modules that are easy to test and change.", tech: "NestJS · Node.js · BullMQ" },
  { name: "Data", text: "Schemas that age well, caching where it pays off.", tech: "PostgreSQL · Redis · MongoDB" },
  { name: "Infrastructure", text: "Containers, reverse proxy and a hardened Linux underneath.", tech: "Docker · Nginx · Linux" },
];

// what is printed on the top face of each plate, drawn flat and then laid down in isometry
const faces = [
  <g key="0" transform="translate(-84 -46) scale(.35 .21)">
    <polygon fill="#f4eeee" points="0,35 60,0 240,103 420,0 480,35 480,312 420,278 420,70 240,173" />
    <polygon fill="#2dd4c7" points="0,100 422,345 362,379 0,170" />
    <polygon fill="#2dd4c7" points="0,242 299,415 240,450 0,312" />
  </g>,
  <g key="1">{[-60, -20, 20, 60].map((y, i) => <g key={y}><rect x="-80" y={y - 9} width="34" height="18" rx="4" /><rect x="-36" y={y - 4} width={[110, 80, 100, 64][i]} height="8" rx="4" opacity=".45" /></g>)}</g>,
  <g key="2">{[-64, 0, 64].flatMap((x) => [-64, 0, 64].map((y) => <rect key={`${x}${y}`} x={x - 24} y={y - 24} width="48" height="48" rx="8" opacity={(x + y) % 128 ? 0.4 : 1} />))}</g>,
  <g key="3" fill="none" strokeWidth="8" stroke="currentColor">{[-48, 48].flatMap((x) => [-48, 48].map((y) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="30" /><circle cx={x} cy={y} r="12" opacity=".5" /></g>))}</g>,
  <g key="4">{[-75, -45, -15, 15, 45, 75].flatMap((x) => [-75, -45, -15, 15, 45, 75].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" />))}</g>,
];

export default function Tower({ label = "A system drawn as five stacked layers" }: { label?: string }) {
  return (
    <svg className="tower" viewBox="-240 -350 480 720" role="img" aria-label={label}>
      <path className="beam" d="M0 -300V320" />
      {[4, 3, 2, 1, 0].map((k) => (
        <g key={k} className={`plate pl${k}`} style={{ "--k": k } as CSSProperties}>
          <g className="drop">
            <path className="left" d="M-200 0L0 115.5V135.5L-200 20Z" />
            <path className="right" d="M200 0L0 115.5V135.5L200 20Z" />
            <path className="top" d="M0 -115.5L200 0L0 115.5L-200 0Z" />
            <g className="face" transform={k ? "matrix(.866 .5 -.866 .5 0 0)" : undefined}>{faces[k]}</g>
          </g>
        </g>
      ))}
    </svg>
  );
}
