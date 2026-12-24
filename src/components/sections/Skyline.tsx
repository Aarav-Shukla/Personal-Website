// Original Chicago lakefront drawing. Reuse facade patterns across towers.
export default function Skyline() {
  const towers = [
    [14, 181, 19],
    [36, 155, 20],
    [49, 170, 26],
    [73, 136, 20],
    [98, 100, 21],
    [125, 146, 22],
    [146, 122, 20],
    [165, 61, 30],
    [195, 112, 18],
    [213, 142, 25],
    [233, 89, 21],
    [258, 104, 25],
    [289, 130, 19],
    [307, 72, 27],
    [339, 152, 20],
    [357, 143, 16],
    [377, 174, 24],
    [401, 189, 14],
  ];
  return (
    <svg
      aria-hidden
      className="city"
      viewBox="0 0 430 285"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 4L4 0" strokeWidth=".7" />
        </pattern>
        <pattern id="rows" width="5" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 1H5M2 3v1" strokeWidth=".8" />
        </pattern>
        <pattern id="cols" width="4" height="6" patternUnits="userSpaceOnUse">
          <path d="M2 0v6" strokeWidth=".8" />
        </pattern>
        <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r=".8" stroke="none" fill="currentColor" />
        </pattern>
      </defs>
      <circle cx="228" cy="119" r="103" fill="var(--lav)" stroke="none" />
      <circle
        cx="228"
        cy="119"
        r="103"
        fill="url(#dots)"
        stroke="none"
        opacity=".35"
      />
      <g opacity=".56">
        <path d="M22 130h58m-48-6h25m-12-6h44m-13-9h7m26-45h41m-21-5h32m110 23h26m50 28h52m-34-6h25m-39 12h20M8 166h20m366-14h27" />
      </g>
      <path d="M58 79q6-2 10 4 2-6 10-7m10-10q4-1 7 2 3-4 7-4m238-28q5 0 8 5 3-6 10-6m-94 18q5-1 8 3 3-5 8-5" />
      <g fill="var(--bg)">
        <path d="M170 64V49h20v15m-16-15V10m12 39V16m-9 33V35m-13 62h-9v77m42-65h6v42M240 92V70h6v22m-3-22V39M313 78V44m15 34V39M102 104v-9l6-16 6 16v9" />
        {towers.map(([x, y, w], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <rect width={w} height={216 - y} />
            <rect
              width={w}
              height={216 - y}
              fill={i % 2 ? "url(#cols)" : "url(#rows)"}
            />
            <rect
              x={w * 0.7}
              width={w * 0.3}
              height={216 - y}
              fill="url(#hatch)"
            />
            {i === 13 && (
              <path
                d="M0 0l27 36-27 36 27 36-27 36M27 0L0 36l27 36-27 36 27 36"
                strokeWidth="2"
              />
            )}
          </g>
        ))}
        {Array.from({ length: 15 }, (_, i) => (
          <g
            key={i}
            transform={`translate(${44 + i * 23} ${185 - ((i * 43) % 32)})`}
          >
            <rect width="24" height={31 + ((i * 43) % 32)} />
            <rect width="19" height={31 + ((i * 43) % 32)} fill="url(#rows)" />
          </g>
        ))}
        <path d="M14 216h402M4 222h422M78 216v-8h274v8M101 208q42-40 85 0m39 0q43-40 86 0" />
        <path
          d="M88 208q56-72 110 0m15 0q56-72 110 0M88 208h235"
          fill="url(#hatch)"
        />
        <path d="M99 208q44-56 88 0m37 0q45-56 88 0" />
        <path d="M116 199v8m14-16v16m14-22v22m14-16v16m14-9v9m69-9v9m14-16v16m14-22v22m14-16v16m14-9v9" />
      </g>
      <g opacity=".7">
        {Array.from({ length: 60 }, (_, i) => {
          const y = (i * 17) % 46;
          return (
            <path
              key={i}
              d={`M${30 + y * 2 + ((i * 67) % (340 - y * 4))} ${228 + y}h${5 + ((i * 29) % 33)}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
