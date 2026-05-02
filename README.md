# Strict Evaluation: Notification Backend System

This is a production-ready, highly structured Backend Project utilizing Node.js and Express. It features a custom logging middleware pointing to a remote evaluation service and an MVC-architected Notification API.

## Project Overview
The system provides a RESTful interface for managing notifications. True to the strict evaluation requirements, **all `console.log` statements have been completely eradicated** in favor of a robust, custom `Log()` function that safely dispatches log metadata to a remote service without risking application crashes.

## Folder Structure
```text
RA2311003012322/
├── logging_middleware/
│   ├── config.js         # Validation constants
│   ├── httpClient.js     # Axios logic with retry mechanism
│   └── logger.js         # The core Log() function
├── notification_app_be/
│   ├── config/           # Environment validation & loading
│   ├── controllers/      # Route handlers
│   ├── middleware/       # Global error handling
│   ├── models/           # Data layer
│   ├── routes/           # Express routers
│   ├── services/         # Business logic
│   ├── utils/            # Auth logic (token generation)
│   └── server.js         # Application entry point
├── .env                  # Environment Variables
├── package.json          # Dependencies
├── notification_system_design.md
└── README.md
```

## Setup Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   Open the `.env` file and verify your variables. The application has strict startup validation and will crash if `CLIENT_ID` or `CLIENT_SECRET` are missing.

   Example `.env`:
   ```env
   PORT=3000
   NODE_ENV=development
   EVALUATION_SERVICE_URL=http://20.207.122.201/evaluation-service
   LOG_BEARER_TOKEN=your_secure_bearer_token_here
   CLIENT_ID=your_client_id
   CLIENT_SECRET=your_client_secret
   ACCESS_TOKEN=
   ```

   *(Optional: If you need to generate a new logging token, populate the Auth credentials and run the utility function `generateAccessToken()` inside `notification_app_be/utils/authUtility.js`)*

3. **Start the Server**
   ```bash
   npm start
   ```
   The server will start on port `3000` (or `PORT` specified in `.env`).

## Logging Explanation
The application exclusively uses the custom `Log(stack, level, package, message)` function located in `logging_middleware/logger.js`.
- It validates parameters against strictly allowed enum values (e.g. stack must be "backend" or "frontend").
- It constructs a payload with an automatic timestamp.
- It leverages an isolated HTTP client that makes the POST request with a Bearer Token. If the POST fails, it silently retries exactly once before failing gracefully to ensure the main event loop is never interrupted or crashed by logging telemetry errors.

## API Endpoints

### 1. Create Notification
**POST** `/notifications`
```json
// Request Body
{
  "title": "Welcome",
  "message": "Thanks for joining!"
}

// Response (201 Created)
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Welcome",
    "message": "Thanks for joining!",
    "createdAt": "2026-05-02T10:00:00.000Z"
  }
}
```

### 2. Get All Notifications
**GET** `/notifications`
```json
// Response (200 OK)
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Welcome",
      "message": "Thanks for joining!",
      "createdAt": "2026-05-02T10:00:00.000Z"
    }
  ]
}
```

### 3. Delete Notification
**DELETE** `/notifications/:id`
```json
// Response (200 OK)
{
  "success": true,
  "message": "Notification 1 deleted successfully"
}

// Error Response if Not Found (404 Not Found)
{
  "success": false,
  "error": "Notification not found"
}
```
