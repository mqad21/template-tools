const { runSync } = require('./core/sync_engine');

const TEMPLATE_ID = 'ca1eaacf-e770-40ea-97ed-c92f46b42af1';

runSync(TEMPLATE_ID).catch(err => {
  console.error('Error sinkronisasi server:', err.message);
  process.exit(1);
});
