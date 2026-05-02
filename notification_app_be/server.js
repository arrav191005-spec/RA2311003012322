require('dotenv').config({ path: '../.env' });

const config = require('./config/index.js');
const express = require('express');
const cors = require('cors');

const notificationRoutes = require('./routes/notification.routes');
const globalErrorHandler = require('./middleware/errorMiddleware');

const Log = require('../logging_middleware/logger');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/notifications', notificationRoutes);

app.get('/', async (req, res) => {
  await Log("backend", "info", "route", "Root API hit");

  res.status(200).json({
    status: 'OK',
    message: 'Notification App Backend Running'
  });
});

app.use(async (req, res, next) => {
  await Log(
    "backend",
    "warn",
    "route",
    `Route not found: ${req.method} ${req.originalUrl}`
  );

  res.status(404).json({ error: 'Route not found' });
});

app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);

  await Log(
    "backend",
    "info",
    "route",
    `Server successfully started on port ${PORT}`
  );
});