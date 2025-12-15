/**
 * Global teardown to ensure clean shutdown
 * This helps prevent timeout issues during test teardown
 */
async function globalTeardown() {
  // Any global cleanup needed
  // For now, just ensure we exit cleanly
  console.log('Global teardown completed');
}

export default globalTeardown;

