const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseConfig(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).some((key) => key !== 'selectedProjectIds') ||
      !Array.isArray(value.selectedProjectIds) ||
      value.selectedProjectIds.some((id) => typeof id !== 'string' || !UUID.test(id))) {
    throw new Error('Invalid configuration');
  }
  const ids = value.selectedProjectIds.map((id) => id.toLowerCase());
  if (new Set(ids).size !== ids.length) throw new Error('Invalid configuration');
  return { selectedProjectIds: ids };
}

// A configured ID match is not proof of an observed session's identity.
export function isConfiguredRootId(config, rootId) {
  const parsed = parseConfig(config);
  if (typeof rootId !== 'string' || !UUID.test(rootId)) {
    throw new Error('Invalid root ID');
  }
  return parsed.selectedProjectIds.includes(rootId.toLowerCase());
}

// Selection is only intent, not verified membership or permission to send.
export function status(config) {
  const parsed = parseConfig(config);
  return {
    selectedProjects: parsed.selectedProjectIds.length,
    forwarding: 'disabled',
    reason: 'Unsupported project identity and Pulse ingress adapters',
  };
}
