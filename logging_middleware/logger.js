const { ALLOWED_STACKS, ALLOWED_LEVELS, ALLOWED_PACKAGES } = require('./config');
const { postLogWithRetry } = require('./httpClient');

/**
 * Validates the inputs and posts the log to the evaluation service.
 * @param {string} stack - Allowed: "backend", "frontend"
 * @param {string} level - Allowed: "debug", "info", "warn", "error", "fatal"
 * @param {string} pkg - Allowed (backend): "cache", "controller", "cron_job", "db", "domain", "handler", "repository", "route", "service"
 * @param {string} message - Any custom message
 */
async function Log(stack, level, pkg, message) {
  // Validate Inputs
  if (!ALLOWED_STACKS.includes(stack)) {
    return { success: false, error: `Invalid stack: ${stack}. Allowed: ${ALLOWED_STACKS.join(', ')}` };
  }
  if (!ALLOWED_LEVELS.includes(level)) {
    return { success: false, error: `Invalid level: ${level}. Allowed: ${ALLOWED_LEVELS.join(', ')}` };
  }
  if (stack === 'backend' && !ALLOWED_PACKAGES.includes(pkg)) {
    return { success: false, error: `Invalid package: ${pkg}. Allowed: ${ALLOWED_PACKAGES.join(', ')}` };
  }

  // Add timestamp automatically to message
  const timestampedMessage = `[${new Date().toISOString()}] ${message}`;

  // Build Payload (strictly matching required format)
  const payload = {
    stack,
    level,
    package: pkg,
    message: timestampedMessage
  };

  // Perform Network Call
  return await postLogWithRetry(payload);
}

module.exports = Log;
