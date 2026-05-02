const axios = require('axios');

/**
 * Makes an HTTP POST request to the remote evaluation logging service.
 * Implements a single retry if the first request fails.
 * Does not crash the application on failure.
 */
async function postLogWithRetry(payload) {
  const url = `${process.env.EVALUATION_SERVICE_URL}/logs`;
  const token = process.env.ACCESS_TOKEN;

  const config = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    // Prevent axios from throwing an error on 4xx/5xx responses to handle gracefully
    validateStatus: () => true 
  };

  try {
    let response = await axios.post(url, payload, config);

    // If request failed, retry exactly once
    if (response.status >= 400) {
      response = await axios.post(url, payload, config);
    }

    if (response.status >= 200 && response.status < 300) {
      return { success: true, data: response.data };
    } else {
      return { success: false, status: response.status, data: response.data };
    }

  } catch (error) {
    // Network error or absolute failure (like connection refused), retry once
    try {
      const retryResponse = await axios.post(url, payload, config);
      if (retryResponse.status >= 200 && retryResponse.status < 300) {
        return { success: true, data: retryResponse.data };
      }
      return { success: false, status: retryResponse.status, error: 'Retry also failed' };
    } catch (retryError) {
      // Gracefully return failure, do NOT crash
      return { success: false, error: retryError.message };
    }
  }
}

module.exports = { postLogWithRetry };
