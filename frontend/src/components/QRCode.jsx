/**
 * QRCode — يرسم نمط QR بصري (SVG) من نص معطى.
 * ملاحظة: نمط تمثيلي ثابت مبني على هاش النص (ليس ماسحًا فعليًا) لأغراض العرض.
 */
function hashToGrid(text, size = 21) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  const cells = [];
  let seed = h || 1;
  const rand = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) cells.push(rand() > 0.5);
  return cells;
}
const isFinder = (x, y, size) => {
  const inBox = (bx, by) => x >= bx && x < bx + 7 && y >= by && y < by + 7;
  return inBox(0, 0) || inBox(size - 7, 0) || inBox(0, size - 7);
};
export default function QRCode({ value = "asala-hub", size = 160 }) {
  const grid = 21; const cell = size / grid; const cells = hashToGrid(value, grid);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-lg bg-white" role="img" aria-label="رمز QR">
      <rect width={size} height={size} fill="#fff" />
      {cells.map((on, i) => {
        const x = i % grid; const y = Math.floor(i / grid);
        const show = isFinder(x, y, grid) ? true : on;
        if (!show) return null;
        return <rect key={i} x={x * cell} y={y * cell} width={cell} height={cell} fill="#454746" />;
      })}
      {/* مربعات الزوايا (Finder patterns) */}
      {[[0,0],[grid-7,0],[0,grid-7]].map(([bx,by],k)=>(
        <g key={k}>
          <rect x={bx*cell} y={by*cell} width={7*cell} height={7*cell} fill="none" stroke="#c0573e" strokeWidth={cell} />
          <rect x={(bx+2)*cell} y={(by+2)*cell} width={3*cell} height={3*cell} fill="#c0573e" />
        </g>
      ))}
    </svg>
  );
}
