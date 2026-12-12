import { createServer } from 'vite';

// Use the project's installed TS resolver. No HTTP listener, file watcher,
// package downloads or application services are needed by the catalog tests.
export async function runClassroomModule(name) {
  const vite = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    await vite.ssrLoadModule('/scripts/' + name + '.mjs');
  } finally {
    await vite.close();
  }
}
