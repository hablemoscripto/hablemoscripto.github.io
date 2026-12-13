export const choices = {
  tone: ['night', 'day', 'paper'],
  face: ['inter', 'serif'],
  size: [100, 112, 125, 150],
  rhythm: ['normal', 'comfortable', 'wide'],
} as const;
export type ReadingPreferences = { [K in keyof typeof choices]: (typeof choices)[K][number] };
export const defaults: ReadingPreferences = {
  tone: 'night',
  face: 'inter',
  size: 100,
  rhythm: 'normal',
};
const key = 'hc_reading_preferences';
export function parsePreferences(raw: string | null): ReadingPreferences {
  try {
    const data = raw && JSON.parse(raw);
    if (data?.version === 1)
      return {
        tone: choices.tone.includes(data.tone) ? data.tone : defaults.tone,
        face: choices.face.includes(data.face) ? data.face : defaults.face,
        size: choices.size.includes(data.size) ? data.size : defaults.size,
        rhythm: choices.rhythm.includes(data.rhythm) ? data.rhythm : defaults.rhythm,
      };
  } catch {
    /* Malformed records do not block reading. */
  }
  return defaults;
}

// Retain a failed write across lesson mounts for the lifetime of this tab.
let volatile: ReadingPreferences | undefined;
export function readPreferences() {
  if (volatile) return volatile;
  try {
    return parsePreferences(localStorage.getItem(key));
  } catch {
    return defaults;
  }
}
export function savePreferences(value: ReadingPreferences, reset: boolean) {
  try {
    if (reset) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify({ version: 1, ...value }));
    volatile = undefined;
    return true;
  } catch {
    volatile = value;
    return false;
  }
}

// Load the full Latin pair together. A saved choice can start loading in
// parallel with lesson data. Native FontFaceSet coalesces identical loads.
export let editorialReady = false;
export async function loadEditorialFamily() {
  if (editorialReady) return;
  const faces = await Promise.all(
    ['', 'italic '].map((style) => document.fonts.load(style + '400 18px "Source Serif 4"'))
  );
  if (faces.some((f) => !f.length)) throw new Error('Missing editorial font');
  editorialReady = true;
}
