export function seededColorsForDate(date = new Date()) {
  const s = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`;
  let h = 2166136261;
  for (let i=0;i<s.length;i++) h = (h ^ s.charCodeAt(i)) * 16777619 >>> 0;
  const rand = () => { h = (h + 0x6D2B79F5) >>> 0; return h % 360; };
  const a = rand(), b = (a + 60) % 360;
  const c1 = `hsl(${a} 72% 58%)`, c2 = `hsl(${b} 58% 42%)`;
  return { c1, c2 };
}
