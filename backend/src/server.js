import http from 'node:http';
import config from './config.js';
import { bootstrap } from './app.js';

bootstrap().then((app) => {
  const server = http.createServer(app);
  server.listen(config.port, config.host, () => {
    console.log(`Media server listening at http://${config.host}:${config.port}`);
  });
}).catch((error) => {
  console.error('[server] Failed to start', error);
  process.exit(1);
});
