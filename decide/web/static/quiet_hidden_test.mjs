import test from 'node:test';
import assert from 'node:assert/strict';
import { applyResync, applyDelta, emptyState } from './store.js';
import { selectFolder, unreadCount } from './inbox_model.js';
import { feedPosts } from './feed_model.js';
import { channelList } from './sections_model.js';

// The live ledger's shape: nanosecond stamps, one message, read, then hidden.
const note = (archived) => ({
  id: 'N-204', class: 'note', owner: 'ip', state: 'open', question: 'Built',
  createdAt: '2026-12-03T02:04:07.047457808Z',
  messages: [{ author: 'agent', text: 'Built', time: '2026-12-03T02:04:07.047457808Z' }],
  readAt: '2026-12-03T02:06:33.862358117Z',
  ...(archived ? { archivedAt: '2026-12-03T02:14:15.44267659Z' } : {}),
});

test('a quiet-hidden note stays out of the inbox, the feed and the counts through a replayed delta', () => {
  let s = applyResync(emptyState(), { seq: 1240, items: [note(true)] });
  // A reconnect replays older changes; the hiding change is the newest.
  s = applyDelta(s, { seq: 1240, changes: [{ seq: 1233, id: 'N-204', item: note(true) }, { seq: 1227, id: 'N-204', item: note(false) }] });
  // A delta older than what the page has is ignored outright.
  s = applyDelta(s, { seq: 1227, changes: [{ seq: 1227, id: 'N-204', item: note(false) }] });
  const now = Date.parse('2026-12-03T02:25:00Z');
  assert.deepEqual(selectFolder(s.items, 'inbox', now), []);
  assert.deepEqual(selectFolder(s.items, 'done', now).map((it) => it.id), ['N-204']);
  assert.deepEqual(feedPosts(s.items, 'ip', 'inbox', now), []);
  assert.equal(unreadCount(selectFolder(s.items, 'inbox', now)), 0);
  assert.deepEqual(channelList(s.items, now).filter((c) => c.name === 'ip').map((c) => [c.needs, c.fyi]), [[0, 0]]);
});

test('archivedLabel marks a thread that sits in Done and not in the inbox', async () => {
  const { archivedLabel } = await import('./inbox_model.js');
  const A = 'Archived · in Done';
  assert.equal(archivedLabel(note(true)), A, 'quiet-hidden');
  assert.equal(archivedLabel(note(true), true), A, 'quiet-hidden while the inbox keeps settled threads');
  assert.equal(archivedLabel(note(false)), '', 'still in the inbox');
  const done = { ...note(false), state: 'done' };
  assert.equal(archivedLabel(done), A, 'done leaves the inbox when it keeps nothing settled');
  assert.equal(archivedLabel(done, true), '', 'done stays in an inbox that keeps settled threads');
  assert.equal(archivedLabel({ ...note(true), state: 'withdrawn' }), '', 'withdrawn is not in Done');
  const replied = { ...note(true), messages: [...note(true).messages, { author: 'agent', text: 'more', time: '2026-12-03T02:20:00Z' }] };
  assert.equal(archivedLabel(replied), '', 'a message after the archive brings it back');
});
