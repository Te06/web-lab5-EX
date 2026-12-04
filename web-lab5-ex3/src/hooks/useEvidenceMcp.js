import { useEffect, useState } from 'react';
import { createSupportApi, createSupportTool } from '../agent/sendSupportMessage.js';

export const sampleClips = Object.freeze([
  Object.freeze({ id: 'demo-01', player: 'Alex Demo', title: 'Practice clip A' }),
  Object.freeze({ id: 'demo-02', player: 'Riley Demo', title: 'Practice clip B' }),
  Object.freeze({ id: 'demo-03', player: 'Alex Demo', title: 'Practice clip C' }),
]);

export function getModelContext(doc, nav) {
  return [doc?.modelContext, nav?.modelContext]
    .find((context) => typeof context?.registerTool === 'function');
}

export function createSearchTool(lifetime) {
  return {
    name: 'searchEvidenceClips',
    description: 'Search fictional evidence clip records by player name.',
    inputSchema: {
      type: 'object',
      properties: { player: { type: 'string', minLength: 1, maxLength: 100 } },
      required: ['player'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    async execute(input, client) {
      lifetime.throwIfAborted();
      client?.signal?.throwIfAborted();
      const player = input?.player;
      if (typeof player !== 'string' || player.length > 100 || !player.trim()
        || Object.keys(input).some((key) => key !== 'player')) {
        throw new Error('A valid player search is required.');
      }

      const query = player.trim().toLowerCase();
      const clips = sampleClips.filter((clip) => clip.player.toLowerCase().includes(query));
      return { source: 'fictional sample data', clips: clips.map((clip) => ({ ...clip })) };
    },
  };
}

export function registerEvidenceTools(context, options) {
  const controller = new AbortController();
  const legacy = typeof context.unregisterTool === 'function';
  const registered = [];
  const tools = [
    createSearchTool(controller.signal),
    createSupportTool({ ...options, lifetime: controller.signal }),
  ];

  function dispose() {
    controller.abort();
    for (const name of registered.splice(0)) context.unregisterTool(name);
  }

  const ready = (async () => {
    try {
      for (const tool of tools) {
        controller.signal.throwIfAborted();
        if (legacy) {
          context.registerTool(tool);
          registered.push(tool.name);
        } else {
          await context.registerTool(tool, { signal: controller.signal });
        }
      }
    } catch (error) {
      dispose();
      throw error;
    }
  })();

  return { ready, dispose };
}

const defaultSubmit = createSupportApi();

export function useEvidenceMcp(submit = defaultSubmit) {
  const [status, setStatus] = useState('Checking browser support…');

  useEffect(() => {
    const context = getModelContext(globalThis.document, globalThis.navigator);
    if (!context) {
      setStatus('Native WebMCP is unavailable in this browser.');
      return;
    }

    let active = true;
    const { ready, dispose } = registerEvidenceTools(context, {
      submit,
      confirm: globalThis.window?.confirm?.bind(globalThis.window),
    });
    ready.then(
      () => { if (active) setStatus('Tools registered. Sending requires compatible consent and API access.'); },
      () => { if (active) setStatus('WebMCP tool registration failed.'); },
    );

    return () => {
      active = false;
      dispose();
    };
  }, [submit]);

  return status;
}
