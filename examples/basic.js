import { toSrt } from 'speech-production-core';

const result = toSrt([
  { startMs: 0, endMs: 1500, text: '第一段。' },
  { startMs: 1700, endMs: 3100, text: '第二段。' }
]);
process.stdout.write(result);
