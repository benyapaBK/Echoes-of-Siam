const MAX_MESSAGE_LENGTH = 1200;
const MAX_HISTORY_LENGTH = 8;

function normalizeChatRequest(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return null;
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return null;
  }

  const history = Array.isArray(body.history)
    ? body.history
        .filter((entry) =>
          entry &&
          typeof entry === 'object' &&
          (entry.role === 'user' || entry.role === 'model') &&
          typeof entry.text === 'string' &&
          entry.text.trim() &&
          entry.text.length <= MAX_MESSAGE_LENGTH
        )
        .slice(-MAX_HISTORY_LENGTH)
        .map((entry) => ({ role: entry.role, text: entry.text.trim() }))
    : [];

  return { message, history };
}

module.exports = { normalizeChatRequest };
