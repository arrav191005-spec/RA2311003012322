// Load environment variables if they haven't been loaded yet (though server.js loads them first)
require('dotenv').config({ path: '../.env' });

/**
 * Validates strictly required environment variables on startup.
 * Throws a clear error and stops the process if missing.
 */
function validateEnvVars() {
  const requiredVars = ['CLIENT_ID', 'CLIENT_SECRET'];
  const missingVars = [];

  for (const varName of requiredVars) {
    if (!process.env[varName]) {
      missingVars.push(varName);
    }
  }

  if (missingVars.length > 0) {
    // We use standard console.error here because this happens before the app even starts/binds
    // If it fails here, the server cannot run.
    console.error(`\n[CRITICAL ERROR] Missing required environment variables: ${missingVars.join(', ')}`);
    console.error('Please ensure these are defined in your .env file at the project root.\n');
    process.exit(1); // Stop the server immediately
  }
}

// Execute validation on file load
validateEnvVars();

// Export all configuration variables cleanly
module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  evaluationServiceUrl: process.env.EVALUATION_SERVICE_URL,
  logBearerToken: process.env.LOG_BEARER_TOKEN,
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  accessToken: process.env.ACCESS_TOKEN || null
};
