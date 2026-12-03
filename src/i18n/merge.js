// ─────────────────────────────────────────────────────────────
// Builds a translated content tree from the English one.
//
// The English file (content.js) stays the single source of truth
// for structure, images, themes and numbers. A translation file
// only carries TEXT, in the same shape:
//   • a string replaces the English string;
//   • an object is merged key by key;
//   • an array is merged item by item (by index);
//   • an OBJECT given for an English ARRAY is matched by each
//     item's id / slug / company / title — so reordering projects,
//     sections or nav pills in content.js never breaks the
//     translation;
//   • anything missing falls back to English.
// ─────────────────────────────────────────────────────────────

const itemKey = (item) => item?.id ?? item?.slug ?? item?.company ?? item?.title;

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

export function mergeTranslation(base, over, fixString = (s) => s) {
  if (over === undefined || over === null) return base;

  if (Array.isArray(base)) {
    if (Array.isArray(over)) {
      return base.map((item, i) => mergeTranslation(item, over[i], fixString));
    }
    if (isPlainObject(over)) {
      return base.map((item) => mergeTranslation(item, over[itemKey(item)], fixString));
    }
    return base;
  }

  if (isPlainObject(base) && isPlainObject(over)) {
    const out = { ...base };
    for (const k of Object.keys(over)) {
      out[k] = k in base ? mergeTranslation(base[k], over[k], fixString) : deepFix(over[k], fixString);
    }
    return out;
  }

  return typeof over === 'string' ? fixString(over) : over;
}

function deepFix(v, fixString) {
  if (typeof v === 'string') return fixString(v);
  if (Array.isArray(v)) return v.map((x) => deepFix(x, fixString));
  if (isPlainObject(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepFix(x, fixString)]));
  return v;
}

// French typography: a narrow no-break space before : ; ? ! and
// inside « », so punctuation never wraps onto its own line.
// Translations are written with ordinary spaces; this fixes them.
export function frenchTypography(s) {
  return s
    .replace(/ ([:;?!»])/g, ' $1')
    .replace(/« /g, '« ')
    .replace(/(\d) (?=\d{3}\b)/g, '$1 ') // 63 524 → thousands
    .replace(/(\d) ([%$£€])/g, '$1 $2'); // 23 %, 15 $
}
