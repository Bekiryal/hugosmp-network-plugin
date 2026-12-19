// Network Manager UI and tunnel commands are mediated by the Core API.
// The isolated worker has no filesystem or process-spawn permissions.
export async function activate(api) {
  const saved = await api.storage.get('profiles');
  api.log.info(`Network Manager bereit (${Array.isArray(saved) ? saved.length : 0} gespeicherte Profile).`);
  return async () => api.log.info('Network Manager deaktiviert.');
}
