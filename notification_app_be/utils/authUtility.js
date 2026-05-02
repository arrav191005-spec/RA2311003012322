const axios = require('axios');
const { Log } = require('../../logging_middleware/logger');

/**
 * Utility to generate an access token for logging service.
 * Makes a POST to http://20.207.122.201/evaluation-service/auth
 * Note: This script is intended to be run manually or as a pre-start hook.
 * The token should be copied to the .env file.
 */
async function generateAccessToken() {
  const url = `${process.env.EVALUATION_SERVICE_URL}/auth`;
  const payload = {
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET
  };

  try {
    const response = await axios.post(url, payload, {
      headers: { 'Content-Type': 'application/json' }
    });
    
    // Using standard node output here since this is a dev script, not standard app flow
    process.stdout.write(`Token successfully generated: ${response.data.token}\n`);
    process.stdout.write('Please copy this token into your .env file as LOG_BEARER_TOKEN.\n');
    
    return response.data.token;
  } catch (error) {
    // If we are testing the logger, we can try to log this failure, but it might fail without a token
    process.stderr.write(`Failed to generate token: ${error.message}\n`);
    throw error;
  }
}

module.exports = { generateAccessToken };
