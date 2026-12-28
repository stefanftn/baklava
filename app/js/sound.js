// Short recordings of words. Played through Web Audio: an <audio> element on Safari asks for parts of a file,
// which a site kept on the device cannot answer. Without a recording the device's own Turkish voice is used, if it has one.
let ctx = null, now = null, turn = 0;
const ready = new Map();
const load = (src) => {
  if (!ready.has(src)) ready.set(src, fetch(src).then((r) => { if (!r.ok) throw new Error(`${r.status} ${src}`); return r.arrayBuffer(); }).then((b) => new Promise((ok, no) => { ctx.decodeAudioData(b, ok, no); })).catch((e) => { ready.delete(src); throw e; }));
  return ready.get(src);
};
const voices = () => window.speechSynthesis?.getVoices() || [];
const turkish = () => voices().find((v) => /^tr\b/i.test(v.lang));
voices(); // some browsers fill the list only after the first question
export const canSay = (word) => Boolean(word.audio || turkish());

export function hush() { turn += 1; try { now?.stop(); } catch { /* it has already ended */ } now = null; window.speechSynthesis?.cancel(); }
// Resolves when the word has been said: true if it was heard, false if something went wrong or another word came in between
export async function say(word) {
  hush();
  const mine = turn;
  if (word.audio) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iPhone: also when the ringer is off
      ctx ||= new Ctx();
      if (ctx.state !== 'running') await ctx.resume();
      const buffer = await load(`audio/${word.audio}.mp3`);
      if (mine !== turn) return false;
      const s = ctx.createBufferSource();
      s.buffer = buffer; s.connect(ctx.destination); s.start(); now = s;
      return await new Promise((ok) => { s.onended = () => ok(mine === turn); });
    } catch (e) { if (!turkish()) return false; }
  }
  const v = turkish();
  if (!v || mine !== turn) return false;
  const u = new SpeechSynthesisUtterance(word.tr);
  u.voice = v; u.lang = v.lang; u.rate = 0.85;
  return new Promise((ok) => { u.onend = () => ok(mine === turn); u.onerror = () => ok(false); speechSynthesis.speak(u); });
}
