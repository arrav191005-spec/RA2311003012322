# Notification System Design

## 1. System Architecture
The Notification System follows a robust, tiered architecture based on the Model-View-Controller (MVC) paradigm:
- **Client/User Layer**: Triggers APIs to send, retrieve, and delete notifications.
- **API/Controller Layer**: Express routers and controllers validating incoming requests.
- **Service Layer**: Handles core business logic, formatting, and communicating with the data store.
- **Data Layer (Model)**: Abstracted interface managing records. Currently utilizes an in-memory structure for immediate strict evaluation execution.
- **External Logging Service**: A centralized remote logger asynchronously receiving structural logs.

## 2. Flow Diagram (User → Backend → Notification)
```mermaid
sequenceDiagram
    participant User
    participant Controller
    participant Service
    participant Database
    participant RemoteLogger
    
    User->>Controller: POST /notifications { title, message }
    Controller->>RemoteLogger: Log("debug", "Received request")
    Controller->>Service: createNotification()
    Service->>Database: Insert record
    Database-->>Service: Return new notification
    Service->>RemoteLogger: Log("info", "Successfully processed")
    Service-->>Controller: Return result
    Controller->>RemoteLogger: Log("info", "Responded 201 Created")
    Controller-->>User: 201 Created { data }
```

## 3. Database Design
To handle high scale, the production database uses PostgreSQL.
### `notifications` table:
- `id` (SERIAL PRIMARY KEY)
- `title` (VARCHAR 255)
- `message` (TEXT)
- `created_at` (TIMESTAMP)

An index on `created_at DESC` is recommended for efficient feed retrieval.

## 4. Scaling Strategy
- **Horizontal Pod Autoscaling**: Deployed via Kubernetes, the Node.js instances scale automatically based on CPU/Memory load.
- **Database Connection Pooling**: Utilizing pgBouncer to avoid connection exhaustion on the PostgreSQL instances.
- **Caching Layer**: Redis sits in front of the database to cache frequently accessed `GET /notifications` endpoints.

## 5. Failure Handling & Retry Logic
- **Remote Logging Failure**: The custom logging middleware (`httpClient.js`) implements an intelligent retry pattern. If the primary POST request to the evaluation service fails (e.g. network blip or 5xx error), the `postLogWithRetry` function will automatically attempt to send the payload exactly one more time.
- **Graceful Degradation**: Crucially, if the logging service is completely down and the retry fails, the error is swallowed gracefully. This ensures the main Notification Application **does not crash** when the peripheral logging infrastructure is experiencing an outage.
- **Central Error Middleware**: All Express routes are wrapped in try-catch blocks that funnel unexpected errors to a central `errorMiddleware.js`. This prevents raw stack traces from reaching the client and ensures a consistent JSON error schema.
