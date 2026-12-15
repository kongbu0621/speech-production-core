const maxTime = 100 * 60 * 60 * 1000 - 1;

function timestamp(ms) {
  const pair = n => String(n).padStart(2, '0');
  const seconds = Math.floor(ms / 1000);
  return pair(Math.floor(seconds / 3600)) + ':' + pair(Math.floor(seconds / 60) % 60) +
    ':' + pair(seconds % 60) + ',' + String(ms % 1000).padStart(3, '0');
}

/** Convert measured speech intervals to plain SubRip blocks, without guessing boundaries. */
export function toSrt(cues) {
  if (!Array.isArray(cues)) throw new TypeError('expected a cue array');
  const blocks = [];
  let previousEnd = 0;
  for (const cue of cues) {
    const { startMs, endMs, text } = cue ?? {};
    if (!Number.isSafeInteger(startMs) || !Number.isSafeInteger(endMs) ||
        startMs < previousEnd || endMs <= startMs || endMs > maxTime) {
      throw new RangeError('invalid, unordered or overlapping cue interval');
    }
    if (typeof text !== 'string' || /[\x00-\x08\x0b\x0c\x0e-\x1f]/u.test(text)) {
      throw new TypeError('expected plain cue text');
    }
    const lines = text.replace(/\r\n?/gu, '\n').split('\n');
    if (lines.some(line => !line.trim())) throw new TypeError('blank line inside a cue');
    blocks.push([blocks.length + 1, timestamp(startMs) + ' --> ' + timestamp(endMs),
      ...lines].join('\n'));
    previousEnd = endMs;
  }
  return blocks.length ? blocks.join('\n\n') + '\n' : '';
}
