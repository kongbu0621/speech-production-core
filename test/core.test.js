import test from 'node:test';
import assert from 'node:assert/strict';
import { toSrt } from 'speech-production-core';

const cue = (startMs, endMs, text = '甲') => ({startMs,endMs,text});

test('empty captions yield empty text', () => assert.equal(toSrt([]), ''));
test('millisecond precision, sequential IDs and adjacency', () => {
  const rows = Object.freeze([cue(0,1),cue(1,60001,'乙')]);
  assert.equal(toSrt(rows),'1\n00:00:00,000 --> 00:00:00,001\n甲\n\n2\n00:00:00,001 --> 00:01:00,001\n乙\n');
});
test('hour boundary and maximum two-digit hour', () => {
  assert.equal(toSrt([cue(3600000,359999999)]), '1\n01:00:00,000 --> 99:59:59,999\n甲\n');
});
test('Unicode and multiline input normalize CRLF and CR', () => {
  assert.ok(toSrt([cue(123,456,'🎙️\r\n中文\rline')]).endsWith('🎙️\n中文\nline\n'));
});
test('reject overlap and reversed order', () => {
  for (const b of [cue(9,11),cue(1,2)]) assert.throws(()=>toSrt([cue(5,10),b]), RangeError);
});
test('reject invalid time ranges and non-integers', () => {
  for (const [a,b] of [[-1,1],[5,5],[1,0],[0.1,2],[0,360000000],[NaN,1],[0,Infinity],['0',1]]) {
    assert.throws(()=>toSrt([cue(a,b)]), RangeError);
  }
});
test('reject malformed data or blank lines that split blocks', () => {
  for (const t of [null,'  ','a\n\nb','a\r \rb','a\x00b','a\n']) {
    assert.throws(()=>toSrt([cue(0,1,t)]), TypeError);
  }
  for (const bad of [null,{},new Array(2),[null]]) assert.throws(()=>toSrt(bad));
});
