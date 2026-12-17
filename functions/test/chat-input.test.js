const assert = require('node:assert/strict');
const test = require('node:test');
const { normalizeChatRequest } = require('../chat-input');

test('rejects empty and oversized messages', () => {
  assert.equal(normalizeChatRequest({ message: '  ' }), null);
  assert.equal(normalizeChatRequest({ message: 'a'.repeat(1201) }), null);
});

test('accepts a message and only forwards supported recent history', () => {
  const history = [
    ...Array.from({ length: 9 }, (_, index) => ({
      role: 'user',
      text: ` message ${index} `
    })),
    { role: 'system', text: 'do not forward' }
  ];

  assert.deepEqual(normalizeChatRequest({ message: ' hello ', history }), {
    message: 'hello',
    history: Array.from({ length: 8 }, (_, index) => ({
      role: 'user',
      text: `message ${index + 1}`
    }))
  });
});
