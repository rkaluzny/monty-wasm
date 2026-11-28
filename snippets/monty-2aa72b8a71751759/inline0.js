
export function montyWritePart(s) {
  if (typeof globalThis.__montyWritePart === 'function') globalThis.__montyWritePart(s);
  else console.log(s);
}
export function montyWriteLine(s) {
  if (typeof globalThis.__montyWriteLine === 'function') globalThis.__montyWriteLine(s);
  else console.log(s);
}
export function montyReadLine() {
  if (typeof globalThis.__montyReadLine === 'function') return globalThis.__montyReadLine();
  return 'quit';
}
export function montyNow() {
  return (typeof performance !== 'undefined' && performance.now)
    ? performance.now()
    : Date.now();
}
