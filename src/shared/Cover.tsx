import type { Post } from "@/lib/blog";

// a picture for posts without one: the isometric plates of the home page, placed differently for every post
export default function Cover({ post }: { post: Post }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (post.cover) return <span className="cover"><img src={post.cover} alt="" loading="lazy" /></span>;
  let seed = [...post.slug].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const next = (n: number) => (seed = (seed * 1103515245 + 12345) >>> 0) % n;
  const x = 120 + next(160), lit = next(3);
  return (
    <span className="cover" aria-hidden="true">
      <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
        <circle className="halo" cx={x} cy="90" r="110" />
        {[2, 1, 0].map((k) => (
          <g key={k} className="slab" style={{ "--k": k } as React.CSSProperties} transform={`translate(${x} ${62 + k * 34})`}>
            <path className={k === lit ? "on" : ""} d="M0 -46L80 0L0 46L-80 0Z" />
          </g>
        ))}
        {Array.from({ length: 9 }, (_, i) => <circle key={i} className="dot" cx={next(400)} cy={next(210)} r={1 + next(3) / 2} />)}
      </svg>
    </span>
  );
}
