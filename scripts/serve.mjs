// Usage: node scripts/serve.mjs [dir] [port]
import { startServer } from './static-server.mjs';
const { url } = await startServer(process.argv[2] || '_site', Number(process.argv[3] || 8080));
console.log(url);
