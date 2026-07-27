import { createApp } from './app.js';
import { initDb } from './db/connection.js';

const PORT = process.env.PORT || 4000;

await initDb();
const app = createApp();

app.listen(PORT, () => {
  console.log(`Falcon server listening on http://localhost:${PORT}`);
});
