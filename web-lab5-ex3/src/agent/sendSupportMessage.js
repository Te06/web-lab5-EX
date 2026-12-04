const roomPattern = /^[A-Za-z0-9_-]{1,64}$/;

export function createSupportApi({ getIdToken, fetchRequest = globalThis.fetch } = {}) {
  return async ({ roomId, message }, signal) => {
    if (typeof getIdToken !== 'function') throw new Error('Message API is not configured.');
    const token = await getIdToken();
    signal.throwIfAborted();
    if (typeof token !== 'string' || !token.trim()) throw new Error('A Firebase ID token is required.');

    const response = await fetchRequest('/api/v2/messages', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId, text: message }),
      redirect: 'error',
      signal,
    });

    if (!response.ok) throw new Error('Message submission failed.');
    const result = await response.json();
    if (typeof result?._id !== 'string') throw new Error('Unexpected message response.');
    return { _id: result._id };
  };
}

export function createSupportTool({ submit, confirm, lifetime }) {
  return {
    name: 'sendSupportMessage',
    description: 'Submit a support message to a room after explicit human confirmation.',
    inputSchema: {
      type: 'object',
      properties: {
        roomId: { type: 'string', pattern: roomPattern.source },
        message: { type: 'string', minLength: 1, maxLength: 2000 },
      },
      required: ['roomId', 'message'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, consequentialHint: true },
    async execute(input, client) {
      const { roomId, message } = input ?? {};
      if (typeof roomId !== 'string' || !roomPattern.test(roomId)
        || typeof message !== 'string' || message.length > 2000 || !message.trim()
        || Object.keys(input).some((key) => key !== 'roomId' && key !== 'message')) {
        throw new Error('Valid roomId and message are required.');
      }

      const signal = client?.signal ? AbortSignal.any([lifetime, client.signal]) : lifetime;
      signal.throwIfAborted();
      if (typeof client?.requestUserInteraction !== 'function' || typeof confirm !== 'function') {
        throw new Error('Human confirmation is unavailable.');
      }

      const payload = { roomId, message: message.trim() };
      let approved = false;
      const result = await client.requestUserInteraction(async () => {
        signal.throwIfAborted();
        approved = confirm('Send this message publicly to room ' + roomId + '?\n\n' + payload.message) === true;
        return approved;
      });
      signal.throwIfAborted();
      if (!approved || result !== true) throw new Error('Message submission was not approved.');

      return submit(payload, signal);
    },
  };
}
