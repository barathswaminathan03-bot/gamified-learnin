import { app } from './app.js'; import { connectDatabase } from './config/database.js'; import { env } from './config/env.js';
connectDatabase().then(() => app.listen(env.port, () => console.log(`LearnQuest API listening on ${env.port}`))).catch((error) => { console.error('Database connection failed:', error.message); process.exit(1); });
